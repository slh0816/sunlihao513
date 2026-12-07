# slh_interface.md — 接口变更记录

> 姓名：孙立豪 | 学号：24001010513 | 班级：计算机 24005
> 统一响应：`{ code:0成功/非0失败, msg, data }`，端口 8513，前缀 `/api`

## 2026-12-07  新增全部业务接口

| 接口路径 | 方法 | 请求参数 | 响应示例 | 修改时间 |
| --- | --- | --- | --- | --- |
| /api/slh_ping | GET | 无 | `{"code":0,"msg":"slh 后端服务正常","data":{"port":8513,"student":"24001010513"}}` | 2026-12-07 |
| /api/slh_products | GET | `?cat=digital`（可选，cat 不传或 reco 返回全部） | `{"code":0,"msg":"ok","data":[{"id":201,"cat":"digital","price":598,...}]}` | 2026-12-07 |
| /api/slh_product/:id | GET | 路径参数 id，如 `/api/slh_product/212` | `{"code":0,"msg":"ok","data":{"id":212,"title":"劳力士...","price":96800,...}}` | 2026-12-07 |
| /api/slh_categories | GET | 无 | `{"code":0,"msg":"ok","data":[{"key":"digital","name":"电子城","sort":3}]}` | 2026-12-07 |
| /api/slh_login | POST | body `{"phone":"13911112222","password":"123456"}` | 成功 `{"code":0,"msg":"登录成功","data":{"token":"eyJ...","id":4,"name":"孙立豪"}}`；失败 `{"code":1,"msg":"账号或密码错误"}` | 2026-12-07 |
| /api/slh_register | POST | body `{"phone":"13000000000","name":"新用户","password":"123456"}` | 成功 `{"code":0,"msg":"注册成功","data":{"token":"eyJ...","id":9}}`；手机号已注册 `{"code":1,"msg":"该手机号已注册"}`（密码 bcrypt 加密存储） | 2026-12-07 |

## 2026-12-07  按三级项目指导书补齐（分页 / 搜索 / 后台 CRUD / 鉴权 / 仪表盘）

| 接口路径 | 方法 | 请求参数 | 响应示例 | 修改时间 |
| --- | --- | --- | --- | --- |
| /api/slh_products | GET | `?cat=digital&page=1&size=10&kw=键盘` | `{"code":0,"data":{"list":[...],"total":12,"page":1,"size":10}}` | 2026-12-07 |
| /api/slh_search | GET | `?kw=iPhone` | `{"code":0,"data":[{"id":207,"title":"iPhone 17 Pro Max..."}]}` | 2026-12-07 |
| /api/slh_admin/stats | GET（需 token） | Header `Authorization: Bearer <token>` | `{"code":0,"data":{"goods":12,"users":8,"categories":10,"turnover":134006,"catDist":[{"name":"digital","value":5}]}}` | 2026-12-07 |
| /api/slh_admin/products | GET（需 token） | `?page=1&size=10&kw=xx&cat=xx` | `{"code":0,"data":{"list":[...],"total":12,"page":1,"size":10}}` | 2026-12-07 |
| /api/slh_admin/products | POST（需 token） | body 商品字段 JSON | `{"code":0,"msg":"新增成功","data":{"id":300}}` | 2026-12-07 |
| /api/slh_admin/products/:id | PUT（需 token） | body 待改字段 | `{"code":0,"msg":"修改成功"}` | 2026-12-07 |
| /api/slh_admin/products/:id | DELETE（需 token） | 路径 id | `{"code":0,"msg":"删除成功"}` | 2026-12-07 |
| /api/slh_admin/users | GET（需 token） | `?page=1&size=10&kw=孙` | `{"code":0,"data":{"list":[{slh_id,slh_phone,slh_name}],"total":8}}` | 2026-12-07 |
| /api/slh_admin/users/:id | DELETE（需 token） | 路径 id | `{"code":0,"msg":"删除成功"}` | 2026-12-07 |
| /api/slh_admin/categories | GET（需 token） | 无 | `{"code":0,"data":[{slh_id,slh_key,slh_name}]}` | 2026-12-07 |
| /api/slh_admin/categories | POST（需 token） | body `{key,name,img,sort}` | `{"code":0,"msg":"新增成功"}` | 2026-12-07 |
| /api/slh_admin/categories/:id | DELETE（需 token） | 路径 id | `{"code":0,"msg":"删除成功"}` | 2026-12-07 |

> 鉴权说明：所有 `/api/slh_admin/*` 接口统一经过 `slhAuthRequired` 中间件校验 token，未登录/失效返回 `401 {"code":401,"msg":"未登录，请先登录"}`。

---

## AI 智能客服（LLM 调用）

### POST /api/slh_ai_chat

- 用途：二手交易平台智能问答（验货/发货/退款/估价），大模型能力演示
- 密钥安全：API Key 仅存后端 .env（SLH_AI_KEY），**不暴露前端**；前端只调本接口，后端代调大模型
- 请求示例：
```json
{ "question": "验货靠谱吗" }
```
- 响应示例：
```json
{ "code": 0, "msg": "ok", "data": { "answer": "转转提供官方验机服务...", "from": "rule" } }
```
- 说明：配置 SLH_AI_KEY 后走真实大模型（OpenAI 兼容协议）；未配置时本地规则兜底，保证界面可演示
- 修改时间：2026-12-07
