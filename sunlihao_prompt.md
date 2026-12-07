# sunlihao_prompt.md - 开发指令记录

姓名：孙立豪 | 学号：24001010513

2026-12-07 | 初始化项目：git init + .gitignore + 首次提交；按 AGENTS.md 建前后端目录骨架、装依赖；创建前端首页 index.html（含姓名学号项目名、canvas 背景动画、页面链接导航）；创建 readme.md | Trae
2026-12-07 | 浏览器运行出来没有接口的路径？（排查 file:// 协议直接打开 html 导致 fetch 被拦截、回退本地 mock 的问题）| Trae
2026-12-07 | 好的，执行吧（把前端商品数据从静态 json 联调打通到 MySQL 后端 /api/slh_* 接口）| Trae
2026-12-07 | 为什么运行出来是别的？（排查 8513 端口被旧项目 node server.js 进程抢占，杀掉旧进程重启）| Trae
2026-12-07 | 把其他的都断了，就跑这一个（清理占用端口的旧 node 进程，只保留本项目后端）| Trae
2026-12-07 | 修改 .vscode/launch.json，实现"运行哪个 html 就调试哪个页面"（用 ${fileBasename} 变量）| Trae
2026-12-07 | 点击返回，返回到首页的页面（login/register 页加返回按钮跳回 sun.html）| Trae
2026-12-07 | 这个按键也是返回首页（cart/category/detail 页返回按钮统一改为指向 sun.html 真机首页）| Trae
2026-12-07 | 根据《高级网页设计I三级项目实验指导书》路径A要求补齐：后端 3 实体 CRUD + 搜索分页 + token 鉴权拦截 + 仪表盘 + 密码加密 + 搜索接口 | Trae
2026-12-07 | 登录完了这个跳转主页面（login/register 接真实 /api/slh_login、保存 token 到 localStorage、登录成功跳 sun.html）| Trae
2026-12-07 | 好的，执行吧（把常用手机号 15209005098/123456 用 bcrypt 加密写入 slh_user 测试库）| Trae
2026-12-07 | 把后台 admin.html 接上真实接口让数据在页面表格里显示（Bearer token + 商品/用户/分类真实表格 + 图表用 stats 接口数据）| Trae
2026-12-07 | 提交的次数还能再分开一点，详细一点的提交过程（把 5 次粗提交重构成 14 次细粒度 feat/docs/chore 提交并强制推送 Gitee zhuanzhuan 分支）| Trae
2026-12-07 | 逐页实现：所有页面统一引用姓名全拼 CSS sunlihao.css、补 viewport 与文件头注释（姓名/学号/时间）| Trae
2026-12-07 | 列表与详情：详情页通过 URL id 加载后端单条商品数据（/api/slh_product/:id）| Trae
2026-12-07 | 登录与注册、后台鉴权、仪表盘图表数据来自统计接口——按指导书逐项核查并补齐 | Trae
