/*
  姓名：孙立豪 | 学号：24001010513 |
  时间：2026-12-07 | 大模型：Trae
  一次性初始化脚本：建库 slh_zhuanzhuan + 建表（slh_product / slh_category / slh_user）+ 插入测试数据
  运行：node slh_init_db.js
*/
require('dotenv').config();
const mysql = require('mysql2/promise');

(async () => {
    const conn = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        multipleStatements: true
    });

    const dbName = process.env.DB_NAME;
    console.log('[slh] 创建数据库', dbName);
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` DEFAULT CHARSET utf8mb4`);
    await conn.query(`USE \`${dbName}\``);

    // ============ 1. 商品表 ============
    console.log('[slh] 建表 slh_product');
    await conn.query(`
        CREATE TABLE IF NOT EXISTS slh_product (
            slh_id INT PRIMARY KEY COMMENT '商品ID',
            slh_cat VARCHAR(32) NOT NULL COMMENT '频道分类: digital/lux/fun/reco',
            slh_img VARCHAR(255) NOT NULL DEFAULT '' COMMENT '图片路径',
            slh_cond TINYINT NOT NULL DEFAULT 95 COMMENT '成色(百分比)',
            slh_grade CHAR(2) NOT NULL DEFAULT 'B' COMMENT '评级: S/A/B/C',
            slh_title VARCHAR(128) NOT NULL COMMENT '商品标题',
            slh_desc VARCHAR(255) DEFAULT '' COMMENT '商品描述',
            slh_price DECIMAL(10,2) NOT NULL COMMENT '价格',
            slh_promo VARCHAR(64) DEFAULT '' COMMENT '优惠',
            slh_tags VARCHAR(255) DEFAULT '' COMMENT '标签(逗号分隔)',
            slh_hot VARCHAR(64) DEFAULT '' COMMENT '热度描述',
            INDEX idx_cat (slh_cat)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='转转商品表'
    `);

    await conn.query(`TRUNCATE TABLE slh_product`);
    const products = [
        [201, 'digital', 'images/products/monitor_aoc.png', 90, 'B', 'AOC 24G2 黑红色 23.8英寸', '分辨率1920*1080｜屏幕刷新率144Hz', 598, '满398减50', '在仓直发,IPS技术,适合游戏电竞', '浏览量 1千+'],
        [202, 'digital', 'images/products/gpu_zotac.png', 95, 'C', '索泰 RTX 3070 8GD6 霹雳版 HA 显卡', 'TDP功耗220W｜流处理器数5888', 1948, '满1998减280', '在仓直发', '浏览量 8百+'],
        [205, 'digital', 'images/products/iphone14pm.png', 95, 'S', 'iPhone 14 Pro Max 256G 暗紫色 国行', '电池健康92%｜支持面容ID', 4280, '官方验机补贴200', '在仓直发,一年质保', '人气商品，超900人浏览'],
        [206, 'fun', 'images/products/telephoto_lens.png', 90, 'B', '索尼 70-200mm F2.8 GM 二代 长焦镜头', '对焦次数少｜镜身轻微使用痕迹', 8680, '满5000减200', '在仓直发,镜头推荐', ''],
        [207, 'digital', 'images/products/iphone17pm.png', 99, 'S', 'iPhone 17 Pro Max 512G 星宇橙色', '箱说全｜支持以旧换新', 8280, '国家贴息', '在仓直发,分期商城', ''],
        [210, 'lux', 'images/cats/sneaker.png', 90, 'A', 'Air Jordan 1 高帮 黑红配色 42.5码', '正品保障｜附购买凭证', 1280, '满999减60', '潮奢大牌,一物一验', ''],
        [211, 'lux', 'images/cats/lv_bag.png', 95, 'S', 'LV 老花 枕头包 PM 全配', '附鉴定证书｜五金无明显磨损', 6980, '满5000减200', '一物一验,7天无理由', ''],
        [212, 'lux', 'images/cats/gold_watch.png', 90, 'A', '劳力士 间金绿圈 自动机械 41mm', '表扣年份2019｜走时精准', 96800, '官方验补贴500', '一物一验,在仓直发', '人气商品，超2千人浏览'],
        [215, 'fun', 'images/cats/pop_toy.png', 99, 'S', '泡泡玛特 MEGA 珍藏系列 1000%', '盒说全｜未拆封', 1580, '满999减60', '兴趣玩具', ''],
        [216, 'fun', 'images/cats/bike.png', 90, 'B', '捷安特 公路车 22速 碳叉', '骑行里程约800km｜已保养', 1880, '满999减60', '运动户外,同城自提', ''],
        [217, 'fun', 'images/cats/pool_cue.png', 95, 'A', '奥秘 台球杆 小头 1/2 分体', '杆头已修整｜附杆桶', 1180, '满999减60', '运动户外', ''],
        [218, 'fun', 'images/cats/guitar.png', 90, 'B', '雅马哈 F310 民谣吉他 41寸', '面板无磕碰｜附琴包背带', 520, '满398减50', '乐器', '']
    ];
    await conn.query(
        `INSERT INTO slh_product (slh_id, slh_cat, slh_img, slh_cond, slh_grade, slh_title, slh_desc, slh_price, slh_promo, slh_tags, slh_hot) VALUES ?`,
        [products]
    );
    console.log('[slh] slh_product 插入', products.length, '条');

    // ============ 2. 分类表 ============
    console.log('[slh] 建表 slh_category');
    await conn.query(`
        CREATE TABLE IF NOT EXISTS slh_category (
            slh_id INT PRIMARY KEY AUTO_INCREMENT,
            slh_key VARCHAR(32) UNIQUE NOT NULL COMMENT '分类key',
            slh_name VARCHAR(32) NOT NULL COMMENT '分类名',
            slh_img VARCHAR(255) DEFAULT '' COMMENT '图标',
            slh_sort INT DEFAULT 0 COMMENT '排序'
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='转转分类表'
    `);
    await conn.query(`TRUNCATE TABLE slh_category`);
    const cats = [
        ['reco', '推荐', 'images/icons/tab_reco.png', 1],
        ['lux', '奢品馆', 'images/icons/tab_luxury.png', 2],
        ['digital', '电子城', 'images/icons/tab_digital.png', 3],
        ['fun', '玩乐好物', 'images/icons/tab_fun.png', 4],
        ['phone', '手机', 'images/cats/phone_apple.png', 11],
        ['pad', '平板', 'images/cats/tablet.png', 12],
        ['notebook', '笔记本', 'images/cats/laptop.png', 13],
        ['watch', '智能手表', 'images/cats/smart_watch.png', 14],
        ['bag', '包袋', 'images/cats/lv_bag.png', 15],
        ['camera', '摄影航拍', 'images/cats/camera.png', 16]
    ];
    await conn.query(`INSERT INTO slh_category (slh_key, slh_name, slh_img, slh_sort) VALUES ?`, [cats]);
    console.log('[slh] slh_category 插入', cats.length, '条');

    // ============ 3. 用户表 ============
    console.log('[slh] 建表 slh_user');
    await conn.query(`
        CREATE TABLE IF NOT EXISTS slh_user (
            slh_id INT PRIMARY KEY AUTO_INCREMENT,
            slh_phone VARCHAR(20) UNIQUE NOT NULL COMMENT '手机号/账号',
            slh_name VARCHAR(32) NOT NULL COMMENT '昵称',
            slh_password VARCHAR(64) NOT NULL COMMENT '密码',
            slh_avatar VARCHAR(255) DEFAULT '' COMMENT '头像',
            slh_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_phone (slh_phone)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='转转用户表'
    `);
    await conn.query(`TRUNCATE TABLE slh_user`);
    const users = [
        ['13800138001', '张三', '123456', 'images/avatars/avatar1.png'],
        ['13800138002', '李四', '123456', 'images/avatars/avatar2.png'],
        ['13800138003', '王五', '123456', 'images/avatars/avatar3.png'],
        ['13911112222', '孙立豪', '123456', 'images/avatars/avatar1.png'],
        ['13566667777', '数码爱好者', '123456', 'images/avatars/avatar2.png'],
        ['13788889999', '潮玩收藏家', '123456', 'images/avatars/avatar3.png'],
        ['13612345678', '二手卖家小王', '123456', 'images/avatars/avatar1.png'],
        ['15099998888', '镜头玩家', '123456', 'images/avatars/avatar2.png']
    ];
    await conn.query(`INSERT INTO slh_user (slh_phone, slh_name, slh_password, slh_avatar) VALUES ?`, [users]);
    console.log('[slh] slh_user 插入', users.length, '条');

    await conn.end();
    console.log('[slh] 数据库初始化完成 ✅');
})().catch(e => { console.error('[slh] 初始化失败:', e.message); process.exit(1); });
