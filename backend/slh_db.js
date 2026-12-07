/*
  姓名：孙立豪 | 学号：24001010513 |
  时间：2026-12-07 | 大模型：Trae
  MySQL 连接池：从 .env 读取凭据，供所有路由复用
*/
require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    charset: 'utf8mb4',
    // MySQL8 caching_sha2_password 在非 TLS 下需允许获取公钥（本地开发库）
    allowPublicKeyRetrieval: true
});

module.exports = pool;
