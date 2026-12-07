/*
  姓名：孙立豪 | 学号：24001010513 |
  时间：2026-12-07 | 大模型：Trae
  数据接口层：
  ① sunRequest(path) —— 既有静态 json 请求（data/*.json），file:// 下回退 fallback.js
  ② slhApi(path, options) —— 新增的后端 REST 接口请求（/api/slh_*），返回统一 { code, msg, data }
*/

/* ---------- ① 原静态 json 请求（保留兼容） ---------- */
function sunRequest(path, delay) {
    delay = delay == null ? 240 : delay;
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            fetch(path)
                .then(function (res) {
                    if (!res.ok) {
                        throw new Error('接口请求失败：' + path + '（HTTP ' + res.status + '）');
                    }
                    return res.json();
                })
                .then(resolve)
                .catch(function (err) {
                    var offline = window.sunMockData && window.sunMockData[path];
                    if (offline) {
                        console.log('[sunRequest] 离线回退内置数据:', path);
                        resolve(JSON.parse(JSON.stringify(offline)));
                        return;
                    }
                    reject(err);
                });
        }, delay);
    });
}

/* ---------- ② 后端 REST 接口请求（新增） ---------- */
var SLH_API_BASE = 'http://localhost:8513';

function slhApi(path, options) {
    options = options || {};
    var url = /^https?:\/\//.test(path) ? path : (SLH_API_BASE + '/api/' + path);
    console.log('[slhApi] 请求:', url, options);
    return fetch(url, {
        method: options.method || 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: options.body ? JSON.stringify(options.body) : undefined
    })
        .then(function (res) { return res.json(); })
        .then(function (json) {
            console.log('[slhApi] 响应:', url, json);
            if (json.code !== 0) throw new Error(json.msg || '接口返回错误');
            return json.data;
        });
}
