/*
  姓名：孙立豪 | 学号：24001010513 |
  时间：2026-12-07 | 大模型：Trae
  后端入口：Express + MySQL，RESTful + MVC，端口固定 8513
*/
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = 8513;

// 课程作业用：开放全部跨域访问
app.use(cors());
app.use(express.json());

// 托管 frontend/ 静态资源目录
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// 商品图上传目录
const SLH_UPLOAD_DIR = path.join(__dirname, '..', 'frontend', 'images', 'uploads');
if (!fs.existsSync(SLH_UPLOAD_DIR)) fs.mkdirSync(SLH_UPLOAD_DIR, { recursive: true });

// multer 配置：保存到 uploads 目录，文件名用时间戳
const slhUpload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, SLH_UPLOAD_DIR),
        filename: (req, file, cb) => {
            const ext = path.extname(file.originalname).toLowerCase() || '.png';
            cb(null, 'slh_' + Date.now() + ext);
        }
    }),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        if (/^image\//.test(file.mimetype)) cb(null, true);
        else cb(new Error('只能上传图片'));
    }
});

// 上传接口：返回图片 URL
app.post('/api/slh_upload', slhUpload.single('img'), (req, res) => {
    if (!req.file) return res.json({ code: 1, msg: '未收到图片', data: {} });
    res.json({
        code: 0,
        msg: '上传成功',
        data: { url: 'images/uploads/' + req.file.filename }
    });
});

// 统一 JSON 响应格式：{ code, msg, data }
app.get('/api/slh_ping', (req, res) => {
  res.json({ code: 0, msg: 'slh 后端服务正常', data: { port: PORT, student: '24001010513' } });
});

// 业务路由（商品 / 分类 / 登录 / 注册）
app.use('/api', require('./slh_routes'));

// 兜底 SPA 路由（未匹配的非 /api 路径回退到前端首页）
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api/')) {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
  } else {
    res.status(404).json({ code: 404, msg: '接口不存在', data: {} });
  }
});

app.listen(PORT, () => {
  console.log(`[slh] 后端已启动: http://localhost:${PORT}`);
});
