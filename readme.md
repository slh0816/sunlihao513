# 转转二手交易平台 · 模仿与设计（高级网页设计 I 期末项目）

> 学号：24001010513 ｜ 姓名：孙立豪 ｜ 班级：计算机 24005
> 项目类别：**模仿**（以二手交易平台「转转」APP 为原型，真机界面 1:1 还原）

## 一、项目介绍

本项目为高级网页设计 I 期末项目，模仿二手交易平台「转转」APP，使用
**原生 HTML + CSS + JavaScript**（无任何第三方框架、库、CDN）完成移动端网页，
并配套 **Node.js + Express + MySQL** 后端提供 RESTful 接口。

- 前端页面共 **14 个**：真机核心 6 页、二级页面 2 页、详情/发布/购物车/后台 4 页、登录注册 2 页
- 项目入口导航门户：`frontend/index.html`（canvas 粒子背景动画 + 全部页面链接导航）
- 真机首页（APP 首页 1:1 还原）：`frontend/sun.html`

## 二、技术架构

| 层 | 技术 |
| --- | --- |
| 前端 | 原生 HTML / CSS / JavaScript，`css/` + `js/` + `images/` + `fonts/` 目录 |
| 后端 | Node.js + Express，RESTful + MVC，端口固定 **8513**，统一响应 `{ code, msg, data }` |
| 数据库 | MySQL，账号 `root`，连接配置写于 `backend/.env`（`DB_USER` / `DB_PASSWORD` / `DB_HOST` / `DB_NAME`） |

## 三、目录结构

```
zhuanzhuan/
├── readme.md            项目说明（本文件）
├── AGENTS.md            项目开发规则
├── frontend/            前端（静态资源由后端 express.static 托管）
│   ├── index.html       ★ 项目导航门户（canvas 粒子背景 + 页面链接导航）
│   ├── sun.html         真机首页（APP 首页 还原）
│   ├── verify.html / service.html / publish.html / favorite.html / mine.html
│   ├── category.html / search.html / detail.html
│   ├── post.html / cart.html / admin.html / login.html / register.html
│   ├── css/  js/  fonts/  images/  data/  test/
├── backend/             后端服务
│   ├── server.js       Express 入口（端口 8513）
│   ├── package.json     依赖清单
│   └── .env            数据库凭据（不进版本库）
└── tools/               开发辅助脚本
```

## 四、运行方式

```bash
cd backend
npm install
npm start
# 浏览器打开 http://localhost:8513
```

前端页面也可直接双击 `frontend/` 内任意 html 浏览（`file://` 模式下自动回退内置 mock 数据）。

## 五、命名规范

- CSS 类名 / JS 变量名 / 数据库表名统一以 `slh_` 开头（孙）
- 每个文件头部注释块包含：姓名 孙立豪 ｜ 学号 24001010513 ｜ 时间 ｜ 使用的大模型
- 开发记录：`sunlihao_prompt.md`（指令记录）、`backend/slh_interface.md`（接口记录）、`backend/slh_database.md`（SQL 记录）
