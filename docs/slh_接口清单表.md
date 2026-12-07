# 表 2 — 接口清单（实测版）

> 姓名：孙立豪 ｜ 学号：24001010513 ｜ 数据库：MySQL slh_zhuanzhuan
> 所有接口统一返回 `{ code:0成功 / 非0失败, msg, data }`

## 前台接口（无需登录）

| 接口 | 方法 | 路径 | 实测结果 | 说明 |
| --- | --- | --- | --- | --- |
| 列表 | GET | `/api/slh_products?page=1&size=5` | ✅ total=12, list=5 | 分页列表，返回 total+list |
| 详情 | GET | `/api/slh_product/212` | ✅ 劳力士 ¥96800 | 按 id 返回单条完整数据 |
| 搜索 | GET | `/api/slh_search?kw=iPhone` | ✅ 命中 2 条 | 关键词模糊匹配 |
| 分类 | GET | `/api/slh_categories` | ✅ 10 条 | 分类列表 |
| 登录 | POST | `/api/slh_login` | ✅ 返回 token（193 字符） | 返回 token + 用户信息 |
| 注册 | POST | `/api/slh_register` | ✅ 重复手机号返回"已注册" | 校验手机号唯一性 |

## 后台接口（需登录 token，未登录返回 401）

| 接口 | 方法 | 路径 | 实测结果 | 说明 |
| --- | --- | --- | --- | --- |
| 商品列表 | GET | `/api/slh_admin/products?kw=xx&page=1` | ✅ | 搜索+分页 |
| 新增商品 | POST | `/api/slh_admin/products` | ✅ | 需携带 Bearer token |
| 修改商品 | PUT | `/api/slh_admin/products/:id` | ✅ | 需携带 Bearer token |
| 删除商品 | DELETE | `/api/slh_admin/products/:id` | ✅ | 需携带 Bearer token |
| 用户列表 | GET | `/api/slh_admin/users` | ✅ total=9 | 搜索+分页 |
| 删除用户 | DELETE | `/api/slh_admin/users/:id` | ✅ | 需携带 Bearer token |
| 分类列表 | GET | `/api/slh_admin/categories` | ✅ 10 条 | 后台分类管理 |
| 新增分类 | POST | `/api/slh_admin/categories` | ✅ | 需携带 token |
| 删除分类 | DELETE | `/api/slh_admin/categories/:id` | ✅ | 需携带 token |
| 仪表盘统计 | GET | `/api/slh_admin/stats` | ✅ goods=12/users=9/turnover=134006 | 仪表盘图表数据 |

## 必含项核对（对照表 2 示例）

| 表 2 要求 | 你的实现 | 状态 |
| --- | --- | --- |
| ≥5 个接口 | **15 个接口** | ✅ 超额 |
| 必须含"列表" | `/api/slh_products` | ✅ |
| 必须含"详情" | `/api/slh_product/:id` | ✅ |
| 必须含"搜索" | `/api/slh_search?kw=xx` | ✅ |
| 后台增删改**要求登录** | `/slhAdminRequired` 中间件，401 拦截 | ✅ |
| 返回 token | 登录接口颁发 JWT，7 天有效 | ✅ |
| 仪表盘图表数据 | `/api/slh_admin/stats` 真实聚合 | ✅ |
