/*
  姓名：孙立豪 | 学号：24001010513 |
  时间：2026-12-07 | 大模型：Trae
  路由集合（路径 A：Express + MySQL）
  - 前台：商品列表 / 详情 / 分类 / 搜索 / 登录 / 注册
  - 后台：商品 / 分类 / 用户 三实体 CRUD（增删改查+搜索+分页）+ 仪表盘统计
  统一返回 { code:0成功/非0失败, msg, data }
*/
const express = require('express');
const pool = require('./slh_db');
const { slhSign, slhAuthRequired, slhHash, slhCompare } = require('./slh_auth');
const router = express.Router();

/* ==================== 工具：行转对象 ==================== */
function slhProductRow(r) {
    return {
        id: r.slh_id, cat: r.slh_cat, img: r.slh_img,
        cond: r.slh_cond, grade: r.slh_grade,
        title: r.slh_title, desc: r.slh_desc,
        price: Number(r.slh_price), promo: r.slh_promo,
        tags: r.slh_tags ? r.slh_tags.split(',').filter(Boolean) : [],
        hot: r.slh_hot
    };
}

/* ==================== 前台接口（无需登录） ==================== */

/* 商品列表：/api/slh_products?cat=digital&page=1&size=10&kw=xx */
router.get('/slh_products', async (req, res) => {
    try {
        const cat = req.query.cat;
        const kw = (req.query.kw || '').trim();
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 50));
        const offset = (page - 1) * size;

        let sql = 'SELECT * FROM slh_product WHERE 1=1';
        const params = [];
        if (cat && cat !== 'reco') { sql += ' AND slh_cat = ?'; params.push(cat); }
        if (kw) { sql += ' AND slh_title LIKE ?'; params.push('%' + kw + '%'); }

        const [countRows] = await pool.query(sql.replace('SELECT *', 'SELECT COUNT(*) AS total'), params);
        const total = countRows[0].total;

        sql += ' ORDER BY slh_price DESC LIMIT ? OFFSET ?';
        const [rows] = await pool.query(sql, [...params, size, offset]);

        res.json({ code: 0, msg: 'ok', data: { list: rows.map(slhProductRow), total, page, size } });
    } catch (e) {
        res.json({ code: 1, msg: '查询商品失败：' + e.message, data: { list: [], total: 0 } });
    }
});

/* 商品详情：/api/slh_product/:id */
router.get('/slh_product/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM slh_product WHERE slh_id = ?', [req.params.id]);
        if (!rows.length) return res.json({ code: 404, msg: '商品不存在', data: {} });
        res.json({ code: 0, msg: 'ok', data: slhProductRow(rows[0]) });
    } catch (e) {
        res.json({ code: 1, msg: '查询详情失败：' + e.message, data: {} });
    }
});

/* 搜索：/api/slh_search?kw=xx（标题模糊匹配，覆盖列表接口能力） */
router.get('/slh_search', async (req, res) => {
    try {
        const kw = (req.query.kw || '').trim();
        if (!kw) return res.json({ code: 0, msg: 'ok', data: [] });
        const [rows] = await pool.query(
            'SELECT * FROM slh_product WHERE slh_title LIKE ? ORDER BY slh_price DESC LIMIT 30',
            ['%' + kw + '%']
        );
        res.json({ code: 0, msg: 'ok', data: rows.map(slhProductRow) });
    } catch (e) {
        res.json({ code: 1, msg: '搜索失败：' + e.message, data: [] });
    }
});

/* 分类列表：/api/slh_categories */
router.get('/slh_categories', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM slh_category ORDER BY slh_sort ASC');
        res.json({ code: 0, msg: 'ok', data: rows.map(r => ({ key: r.slh_key, name: r.slh_name, img: r.slh_img, sort: r.slh_sort })) });
    } catch (e) {
        res.json({ code: 1, msg: '查询分类失败：' + e.message, data: [] });
    }
});

/* 登录：POST /api/slh_login {phone, password} */
router.post('/slh_login', async (req, res) => {
    try {
        const { phone, password } = req.body || {};
        if (!phone || !password) return res.json({ code: 1, msg: '请输入账号和密码', data: {} });
        const [rows] = await pool.query('SELECT * FROM slh_user WHERE slh_phone = ?', [phone]);
        if (!rows.length) return res.json({ code: 1, msg: '账号不存在', data: {} });
        const u = rows[0];
        // 兼容旧明文 + 新 bcrypt 加密两种密码
        const ok = (u.slh_password === password) || await slhCompare(password, u.slh_password).catch(() => false);
        if (!ok) return res.json({ code: 1, msg: '账号或密码错误', data: {} });
        const token = slhSign(u);
        res.json({ code: 0, msg: '登录成功', data: { token, id: u.slh_id, phone: u.slh_phone, name: u.slh_name, avatar: u.slh_avatar } });
    } catch (e) {
        res.json({ code: 1, msg: '登录失败：' + e.message, data: {} });
    }
});

/* 注册：POST /api/slh_register {phone, name, password} */
router.post('/slh_register', async (req, res) => {
    try {
        const { phone, name, password } = req.body || {};
        if (!phone || !name || !password) return res.json({ code: 1, msg: '请填写完整信息', data: {} });
        const [exists] = await pool.query('SELECT slh_id FROM slh_user WHERE slh_phone = ?', [phone]);
        if (exists.length) return res.json({ code: 1, msg: '该手机号已注册', data: {} });
        const hash = await slhHash(password); // 密码加密存储
        const [ret] = await pool.query(
            'INSERT INTO slh_user (slh_phone, slh_name, slh_password) VALUES (?, ?, ?)',
            [phone, name, hash]
        );
        const token = slhSign({ slh_id: ret.insertId, slh_phone: phone, slh_name: name });
        res.json({ code: 0, msg: '注册成功', data: { token, id: ret.insertId, phone, name } });
    } catch (e) {
        res.json({ code: 1, msg: '注册失败：' + e.message, data: {} });
    }
});

/* ==================== 后台管理接口（需登录 token） ==================== */
router.use('/slh_admin', slhAuthRequired); // 以下所有 /slh_admin/* 均需登录

/* ---- 仪表盘统计：/api/slh_admin/stats ---- */
router.get('/slh_admin/stats', async (req, res) => {
    try {
        const [[goods]] = await pool.query('SELECT COUNT(*) AS cnt FROM slh_product');
        const [[users]] = await pool.query('SELECT COUNT(*) AS cnt FROM slh_user');
        const [[cats]] = await pool.query('SELECT COUNT(*) AS cnt FROM slh_category');
        const [[turnover]] = await pool.query('SELECT COALESCE(SUM(slh_price),0) AS s FROM slh_product');
        // 分类商品占比（真实聚合）
        const [catDist] = await pool.query('SELECT slh_cat AS name, COUNT(*) AS value FROM slh_product GROUP BY slh_cat');
        res.json({
            code: 0, msg: 'ok',
            data: {
                goods: goods.cnt, users: users.cnt, categories: cats.cnt,
                turnover: Number(turnover.s),
                catDist: catDist.map(c => ({ name: c.name, value: c.value }))
            }
        });
    } catch (e) {
        res.json({ code: 1, msg: '统计失败：' + e.message, data: {} });
    }
});

/* ---- 商品管理：列表（搜索+分页） / 新增 / 修改 / 删除 ---- */
router.get('/slh_admin/products', async (req, res) => {
    try {
        const kw = (req.query.kw || '').trim();
        const cat = req.query.cat;
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 10));
        const offset = (page - 1) * size;
        let sql = 'SELECT * FROM slh_product WHERE 1=1';
        const params = [];
        if (kw) { sql += ' AND slh_title LIKE ?'; params.push('%' + kw + '%'); }
        if (cat) { sql += ' AND slh_cat = ?'; params.push(cat); }
        const [countRows] = await pool.query(sql.replace('SELECT *', 'SELECT COUNT(*) AS total'), params);
        sql += ' ORDER BY slh_id ASC LIMIT ? OFFSET ?';
        const [rows] = await pool.query(sql, [...params, size, offset]);
        res.json({ code: 0, msg: 'ok', data: { list: rows.map(slhProductRow), total: countRows[0].total, page, size } });
    } catch (e) {
        res.json({ code: 1, msg: '查询失败：' + e.message, data: { list: [], total: 0 } });
    }
});

router.post('/slh_admin/products', async (req, res) => {
    try {
        const b = req.body || {};
        if (!b.title) return res.json({ code: 1, msg: '商品标题必填', data: {} });
        // 自动生成新 id：取当前最大 id + 1
        const [maxRow] = await pool.query('SELECT IFNULL(MAX(slh_id), 200) AS maxId FROM slh_product');
        const newId = maxRow[0].maxId + 1;
        await pool.query(
            'INSERT INTO slh_product (slh_id, slh_cat, slh_img, slh_cond, slh_grade, slh_title, slh_desc, slh_price, slh_promo, slh_tags, slh_hot) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
            [newId, b.cat || 'reco', b.img || '', b.cond || 95, b.grade || 'B', b.title, b.desc || '', b.price || 0, b.promo || '', (b.tags || []).join(','), b.hot || '']
        );
        res.json({ code: 0, msg: '新增成功', data: { id: newId } });
    } catch (e) {
        res.json({ code: 1, msg: '新增失败：' + e.message, data: {} });
    }
});

router.put('/slh_admin/products/:id', async (req, res) => {
    try {
        const b = req.body || {};
        await pool.query(
            'UPDATE slh_product SET slh_cat=?, slh_title=?, slh_desc=?, slh_price=?, slh_grade=? WHERE slh_id=?',
            [b.cat, b.title, b.desc, b.price, b.grade, req.params.id]
        );
        res.json({ code: 0, msg: '修改成功', data: {} });
    } catch (e) {
        res.json({ code: 1, msg: '修改失败：' + e.message, data: {} });
    }
});

router.delete('/slh_admin/products/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM slh_product WHERE slh_id = ?', [req.params.id]);
        res.json({ code: 0, msg: '删除成功', data: {} });
    } catch (e) {
        res.json({ code: 1, msg: '删除失败：' + e.message, data: {} });
    }
});

/* ---- 用户管理：列表（搜索+分页）/ 删除 ---- */
router.get('/slh_admin/users', async (req, res) => {
    try {
        const kw = (req.query.kw || '').trim();
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const size = Math.min(50, Math.max(1, parseInt(req.query.size) || 10));
        const offset = (page - 1) * size;
        let sql = 'SELECT slh_id, slh_phone, slh_name, slh_avatar, slh_created_at FROM slh_user WHERE 1=1';
        const params = [];
        if (kw) { sql += ' AND (slh_name LIKE ? OR slh_phone LIKE ?)'; params.push('%' + kw + '%', '%' + kw + '%'); }
        const [countRows] = await pool.query(sql.replace('SELECT slh_id, slh_phone, slh_name, slh_avatar, slh_created_at', 'SELECT COUNT(*) AS total'), params);
        sql += ' ORDER BY slh_id ASC LIMIT ? OFFSET ?';
        const [rows] = await pool.query(sql, [...params, size, offset]);
        res.json({ code: 0, msg: 'ok', data: { list: rows, total: countRows[0].total, page, size } });
    } catch (e) {
        res.json({ code: 1, msg: '查询失败：' + e.message, data: { list: [], total: 0 } });
    }
});

router.delete('/slh_admin/users/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM slh_user WHERE slh_id = ?', [req.params.id]);
        res.json({ code: 0, msg: '删除成功', data: {} });
    } catch (e) {
        res.json({ code: 1, msg: '删除失败：' + e.message, data: {} });
    }
});

/* ---- 分类管理：列表 / 新增 / 删除 ---- */
router.get('/slh_admin/categories', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM slh_category ORDER BY slh_sort ASC');
        res.json({ code: 0, msg: 'ok', data: rows });
    } catch (e) {
        res.json({ code: 1, msg: '查询失败：' + e.message, data: [] });
    }
});

router.post('/slh_admin/categories', async (req, res) => {
    try {
        const b = req.body || {};
        if (!b.key || !b.name) return res.json({ code: 1, msg: '分类 key 和名称必填', data: {} });
        await pool.query('INSERT INTO slh_category (slh_key, slh_name, slh_img, slh_sort) VALUES (?,?,?,?)', [b.key, b.name, b.img || '', b.sort || 0]);
        res.json({ code: 0, msg: '新增成功', data: {} });
    } catch (e) {
        res.json({ code: 1, msg: '新增失败：' + e.message, data: {} });
    }
});

router.delete('/slh_admin/categories/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM slh_category WHERE slh_id = ?', [req.params.id]);
        res.json({ code: 0, msg: '删除成功', data: {} });
    } catch (e) {
        res.json({ code: 1, msg: '删除失败：' + e.message, data: {} });
    }
});

/* ==================== AI 智能客服（LLM 调用） ==================== */
/*
  目的：为二手交易平台提供智能问答（售后/验货/发货/估价）
  实现：密钥仅存后端 .env（SLH_AI_KEY），不暴露前端；
        前端只调 /api/slh_ai_chat，后端代调大模型；
        未配置密钥时用本地规则兜底（保证界面可演示）
*/
router.post('/slh_ai_chat', async (req, res) => {
    try {
        const q = (req.body && req.body.question || '').trim();
        if (!q) return res.json({ code: 1, msg: '请输入问题', data: {} });

        // 1) 若配置了大模型密钥，则真实调用（OpenAI 兼容协议示例）
        const AI_KEY = process.env.SLH_AI_KEY;
        const AI_URL = process.env.SLH_AI_URL || 'https://api.openai.com/v1/chat/completions';
        if (AI_KEY) {
            const https = require('https');
            const payload = JSON.stringify({
                model: process.env.SLH_AI_MODEL || 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: '你是转转二手交易平台的智能客服，回答简短友好，围绕验货、发货、售后、估价。' },
                    { role: 'user', content: q }
                ],
                max_tokens: 200
            });
            const aiRes = await new Promise((resolve, reject) => {
                const u = new URL(AI_URL);
                const rq = https.request({
                    hostname: u.hostname, path: u.pathname, method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + AI_KEY }
                }, (rr) => {
                    let d = '';
                    rr.on('data', (c) => d += c);
                    rr.on('end', () => resolve(d));
                });
                rq.on('error', reject);
                rq.write(payload); rq.end();
            });
            const parsed = JSON.parse(aiRes);
            const answer = parsed.choices && parsed.choices[0] && parsed.choices[0].message.content;
            if (answer) return res.json({ code: 0, msg: 'ok', data: { answer: answer, from: 'llm' } });
        }

        // 2) 未配置密钥：本地规则兜底（演示界面）
        const rules = [
            { k: ['验货', '验机', '真假'], a: '转转提供官方验机服务，收货后 7 天内可发起复检，假一赔三。' },
            { k: ['发货', '快递', '物流'], a: '付款后 48 小时内发货，默认顺丰/京东，物流单号会推送至消息中心。' },
            { k: ['退款', '退货', '售后'], a: '支持 7 天无理由退货（不影响二次销售），退款原路返回，1-3 个工作日到账。' },
            { k: ['估价', '回收', '值多少钱'], a: '可在"卖闲置"页一键估价，根据成色、型号、市场行情给出参考价。' }
        ];
        let hit = rules.find(r => r.k.some(k => q.includes(k)));
        const answer = hit ? hit.a : '您好，我是转转智能客服小转～您可以问我：验货、发货、退款、估价相关问题，或转人工客服（工作日 9:00-21:00）。';
        res.json({ code: 0, msg: 'ok', data: { answer, from: 'rule' } });
    } catch (e) {
        res.json({ code: 1, msg: '客服繁忙：' + e.message, data: {} });
    }
});

module.exports = router;
