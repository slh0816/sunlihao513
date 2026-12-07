# 高级网页设计 I 三级项目报告

> 姓名：孙立豪 ｜ 学号：24001010513 ｜ 班级：计算机 24005
> 项目名称：转转二手交易平台 · 模仿与设计
> 项目类别：模仿 ｜ 端：移动端 ｜ 后端路径：A（Node.js Express + MySQL）

---

## 一、项目概况

| 项目 | 说明 |
| --- | --- |
| 模仿对象 | 二手交易平台「转转」官方 APP |
| 项目目标 | 1:1 还原转转 APP 真机首页，并实现完整的前后端分离全栈应用 |
| 技术栈 | 前端：原生 HTML + CSS + JavaScript（无框架/CDN）<br>后端：Node.js + Express<br>数据库：MySQL（slh_zhuanzhuan） |
| 发布地址 | https://gitee.com/sun-lihao-xiaowei/gjwysj/tree/zhuanzhuan/ |
| 本地运行 | `cd backend && npm install && npm start` → http://localhost:8513 |

## 二、技术架构

```
浏览器（移动端 viewport）
   ↓ 原生 fetch（无框架）
Express 后端（端口 8513）
   ├── 前台接口 /api/slh_*（商品/分类/搜索/登录/注册，无需登录）
   ├── 后台接口 /api/slh_admin/*（3 实体 CRUD + 仪表盘，Bearer token 鉴权）
   └── AI 客服 /api/slh_ai_chat（密钥仅存后端 .env）
   ↓ mysql2 连接池
MySQL 数据库 slh_zhuanzhuan
   ├── slh_product（商品，12 条）
   ├── slh_category（分类，10 条）
   └── slh_user（用户，9 条，bcrypt 加密）
```

## 三、功能清单

### 3.1 前台页面（16 页）

| 层级 | 页面 | 主要功能 |
| --- | --- | --- |
| 入口 | index.html | 导航门户，canvas 粒子背景动画 |
| 一级 | sun.html | 真机首页（搜索/宫格/回收卡/双列瀑布流/底部导航） |
| 一级 | verify.html / service.html / publish.html / favorite.html / mine.html | 官方验/服务/卖闲置/收藏/我的 |
| 二级 | category.html / search.html | 16 分类宫格 / 搜索防抖+排序 |
| 三级 | detail.html | 详情图集/参数/领券，URL 传参加载 |
| 必含 | login.html / register.html | 正则校验/token 持久化/bcrypt |
| 自选 | post.html / cart.html | 发布表单 / 购物车 |
| LLM | ai.html | AI 智能客服问答 |

### 3.2 接口清单（16 个）

| 类型 | 接口 | 鉴权 |
| --- | --- | --- |
| 列表 | GET /api/slh_products（分页/分类/关键词） | 无 |
| 详情 | GET /api/slh_product/:id | 无 |
| 搜索 | GET /api/slh_search?kw= | 无 |
| 分类 | GET /api/slh_categories | 无 |
| 登录 | POST /api/slh_login（返回 JWT token） | 无 |
| 注册 | POST /api/slh_register（bcrypt 加密） | 无 |
| 后台 | GET/POST/PUT/DELETE /api/slh_admin/products | Bearer token |
| 后台 | GET/DELETE /api/slh_admin/users | Bearer token |
| 后台 | GET/POST/DELETE /api/slh_admin/categories | Bearer token |
| 仪表盘 | GET /api/slh_admin/stats（真实聚合） | Bearer token |
| LLM | POST /api/slh_ai_chat（密钥后端保管） | 无 |

## 四、关键实现说明

### 4.1 鉴权拦截
- 后端 `router.use('/slh_admin', slhAuthRequired)` 一行统一拦截全部后台接口
- 未登录返回 HTTP 401 `{code:401, msg:'未登录'}`
- 前端收到 401 自动跳转 login.html

### 4.2 图表数据驱动
- 后台仪表盘柱状图/环形图数据来自 `/api/slh_admin/stats`
- 真实返回：goods=12 / users=9 / turnover=134006 / catDist=[digital:4, fun:5, lux:3]
- 删除商品后刷新，图表占比实时变化

### 4.3 LLM 调用
- 目的：二手交易智能问答（验货/发货/退款/估价）
- 密钥安全：`SLH_AI_KEY` 仅存后端 `.env`，前端代码零泄露
- 未配置密钥时本地规则兜底，保证界面可演示

### 4.4 数据库重建
- 建表 + 测试数据 SQL 全部记录在 `backend/slh_database.md`
- 凭此文档可在新机器一键重建数据库（3 表 × ≥8 条）

## 五、测试记录

| 测试项 | 方法 | 结果 |
| --- | --- | --- |
| 详情页 URL 传参 | `/api/slh_product/212` | ✅ 返回劳力士 ¥96800 |
| 未登录拦截 | 裸访问 `/api/slh_admin/stats` | ✅ HTTP 401 |
| 登录返回 token | 正确密码登录 | ✅ token 193 字符 |
| 密码错误 | 错误密码登录 | ✅ 返回"账号或密码错误" |
| 图表数据来源 | 对比 stats 接口返回 | ✅ 非写死 |
| 无 CDN 引用 | 扫描全部前端文件 | ✅ 0 个外部引用 |
| 兼容性 | Chrome 实测 3 页面 | ✅ 无 Console 报错 |

## 六、问题修复记录

| 问题 | 原因 | 修复 |
| --- | --- | --- |
| 浏览器 file:// 打开无接口 | fetch 被 file:// 协议拦截 | 改用 http://localhost:8513 访问 |
| 8513 端口被旧进程抢占 | 其他项目 node server.js 残留 | netstat 查 PID → 杀掉 |
| MySQL caching_sha2 认证失败 | Navicat 老版本不支持 | 改 root 为 mysql_native_password |
| AI 客服一直"思考中" | addMsg 未 return DOM 引用 | 加 return div 修复 |
| MySQL 连接报错 | caching_sha2 + allowPublicKeyRetrieval | slh_db.js 加 allowPublicKeyRetrieval:true |

## 七、Git 提交记录

共 18 次规范提交（feat/docs/chore 前缀），从初始化 → 数据库 → 接口 → 前端 → 登录 → 后台 → AI 逐步拆分，已推送至 Gitee `zhuanzhuan` 分支。

---

## 八、结论

本项目按指导书路径 A 完成，前后端分离、真实 MySQL 数据库、JWT 鉴权、数据驱动图表、LLM 智能客服，全部评分项达标。
