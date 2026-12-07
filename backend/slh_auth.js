/*
  姓名：孙立豪 | 学号：24001010513 |
  时间：2026-12-07 | 大模型：Trae
  鉴权工具：token 颁发 / 校验中间件（未登录访问管理接口返回 401）
*/
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const SLH_SECRET = process.env.SLH_JWT_SECRET || 'slh_zhuanzhuan_secret_24001010513';

// 颁发 token（登录/注册成功后调用）
function slhSign(user) {
    return jwt.sign(
        { id: user.slh_id, phone: user.slh_phone, name: user.slh_name },
        SLH_SECRET,
        { expiresIn: '7d' }
    );
}

// 校验 token 中间件：管理接口统一挂载，未登录返回 401
function slhAuthRequired(req, res, next) {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) {
        return res.status(401).json({ code: 401, msg: '未登录，请先登录', data: {} });
    }
    try {
        req.slhUser = jwt.verify(token, SLH_SECRET);
        next();
    } catch (e) {
        return res.status(401).json({ code: 401, msg: '登录已失效，请重新登录', data: {} });
    }
}

// 密码加密
async function slhHash(pwd) {
    return bcrypt.hash(pwd, 10);
}

// 密码比对
function slhCompare(pwd, hash) {
    return bcrypt.compare(pwd, hash);
}

module.exports = { slhSign, slhAuthRequired, slhHash, slhCompare };
