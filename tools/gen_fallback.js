/* 24001010513 孙立豪 —— 由 data/*.json 生成 js/fallback.js（file:// 直开兜底数据） */
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || '.';
const dataDir = path.join(ROOT, 'data');
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json')).sort();

const obj = {};
for (const f of files) {
    obj['data/' + f] = JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8'));
}

const out = `/* ==========================================================================
   24001010513 孙立豪 高级网页设计I 期末项目 —— 离线兜底数据 fallback.js
   由 tools/gen_fallback.js 依据 data/*.json 自动生成，共 ${files.length} 个接口
   作用：双击 HTML 以 file:// 协议直开时，fetch 被浏览器拦截，改读本文件内置数据
   ========================================================================== */
window.sunMockData = ${JSON.stringify(obj, null, 2).replace(/\n/g, '\n')};
`;

fs.writeFileSync(path.join(ROOT, 'js', 'fallback.js'), out, 'utf8');
console.log('fallback.js 已生成，接口：', files.map(f => 'data/' + f).join(', '));
