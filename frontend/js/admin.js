/* ==========================================================================
   24001010513 孙立豪 后台管理脚本 admin.js
   数据来自 mock 接口 data/admin.json
   JS 效果：①统计数字滚动动画 ②Canvas 柱状图（近 7 日流量/成交）
            ③Canvas 环形图（分类成交占比） ④商品上下架 / 删除操作
   ========================================================================== */
(function () {
    'use strict';

    var SUN_PIE_COLORS = [ '#f03b2f', '#ffcf3f', '#4a90e2', '#ff7a45', '#9254de' ];

    sunRequest('data/admin.json').then(function (data) {
        renderStats(data.stats);
        renderBar(data.trend);
        renderPie(data.pie);
        renderTable(data.products);
        $sun('#sunAdminTime').textContent = '数据更新于 ' + new Date().toLocaleString('zh-CN', { hour12: false });
    }).catch(function (err) {
        $sun('#sunAdminBody').innerHTML = '<p class="sun_error_row">后台数据加载失败（' + err.message + '）</p>';
    });

    function renderStats(stats) {
        var map = {
            sunStatVisitors: stats.visitors,
            sunStatGoods: stats.goods,
            sunStatOrders: stats.orders,
            sunStatTurnover: stats.turnover
        };
        Object.keys(map).forEach(function (id) {
            sunCountUp($sun('#' + id), map[id], 900);
        });
    }

    /* ---------- Canvas 高清适配 ---------- */
    function sunCanvas(id) {
        var cv = $sun('#' + id);
        var dpr = window.devicePixelRatio || 1;
        var w = cv.clientWidth || 300;
        var h = cv.clientHeight || 190;
        cv.width = w * dpr;
        cv.height = h * dpr;
        var ctx = cv.getContext('2d');
        ctx.scale(dpr, dpr);
        return { ctx: ctx, w: w, h: h };
    }

    function cssVar(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    /* ---------- 效果②：柱状图 ---------- */
    function renderBar(trend) {
        var c = sunCanvas('sunBarChart');
        var ctx = c.ctx;
        var padL = 8, padB = 22, padT = 10;
        var max = Math.max.apply(null, trend.map(function (t) { return t.views; })) * 1.15;
        var groupW = (c.w - padL * 2) / trend.length;
        var barW = Math.min(12, groupW * 0.28);

        /* 网格线 */
        ctx.strokeStyle = cssVar('--sun-line') || '#eceef1';
        ctx.lineWidth = 1;
        for (var g = 0; g <= 4; g++) {
            var gy = padT + (c.h - padT - padB) * g / 4;
            ctx.beginPath();
            ctx.moveTo(padL, gy);
            ctx.lineTo(c.w - padL, gy);
            ctx.stroke();
        }

        trend.forEach(function (t, i) {
            var cx = padL + groupW * i + groupW / 2;
            var usable = c.h - padT - padB;
            var vh = t.views / max * usable;
            var dh = t.deals / max * usable;
            /* 浏览量柱 */
            ctx.fillStyle = '#f03b2f';
            roundBar(ctx, cx - barW - 2, c.h - padB - vh, barW, vh);
            /* 成交量柱 */
            ctx.fillStyle = '#ffcf3f';
            roundBar(ctx, cx + 2, c.h - padB - dh, barW, dh);
            /* x 轴标签 */
            ctx.fillStyle = cssVar('--sun-sub') || '#8a9099';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(t.day, cx, c.h - 8);
        });

        function roundBar(ctx2, x, y, w, h) {
            var r = Math.min(3, w / 2, h / 2);
            ctx2.beginPath();
            ctx2.moveTo(x, y + h);
            ctx2.lineTo(x, y + r);
            ctx2.arcTo(x, y, x + r, y, r);
            ctx2.lineTo(x + w - r, y);
            ctx2.arcTo(x + w, y, x + w, y + r, r);
            ctx2.lineTo(x + w, y + h);
            ctx2.closePath();
            ctx2.fill();
        }
    }

    /* ---------- 效果③：环形图 ---------- */
    function renderPie(pie) {
        var c = sunCanvas('sunPieChart');
        var ctx = c.ctx;
        var total = pie.reduce(function (s, p) { return s + p.value; }, 0);
        var cx = c.w / 2, cy = c.h / 2;
        var rOut = Math.min(c.w, c.h) / 2 - 10;
        var rIn = rOut * 0.62;
        var angle = -Math.PI / 2;
        pie.forEach(function (p, i) {
            var sweep = p.value / total * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx, cy, rOut, angle, angle + sweep);
            ctx.arc(cx, cy, rIn, angle + sweep, angle, true);
            ctx.closePath();
            ctx.fillStyle = SUN_PIE_COLORS[i % SUN_PIE_COLORS.length];
            ctx.fill();
            angle += sweep;
        });
        ctx.fillStyle = cssVar('--sun-ink') || '#1c1f24';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('100%', cx, cy - 7);
        ctx.font = '10px sans-serif';
        ctx.fillStyle = cssVar('--sun-sub') || '#8a9099';
        ctx.fillText('成交占比', cx, cy + 10);

        $sun('#sunPieLegend').innerHTML = pie.map(function (p, i) {
            return '<span><i style="background:' + SUN_PIE_COLORS[i % SUN_PIE_COLORS.length] + '"></i>' +
                p.name + ' ' + p.value + '%</span>';
        }).join('');
    }

    /* ---------- 效果④：商品管理列表 ---------- */
    var sunProducts = [];
    function renderTable(products) {
        sunProducts = products;
        var tbody = $sun('#sunAdminTbody');
        tbody.innerHTML = sunProducts.map(function (p, i) {
            return '<div class="sun_admin_grid" data-i="' + i + '">' +
                '<span><img src="' + p.img + '" alt="' + p.title + '"></span>' +
                '<span class="sun_t_title">' + p.title + '</span>' +
                '<span>' + sunPrice(p.price) + '</span>' +
                '<span>' + p.stock + '</span>' +
                '<span><i class="sun_admin_status ' + p.status + '">' + (p.status === 'on' ? '销售中' : '已下架') + '</i></span>' +
                '<span><div class="sun_admin_op">' +
                '<button class="sun_admin_toggle" type="button" data-role="toggle">' + (p.status === 'on' ? '下架' : '上架') + '</button>' +
                '<button class="sun_admin_del" type="button" data-role="del">删除</button></div></span></div>';
        }).join('');
    }

    $sun('#sunAdminTbody').addEventListener('click', function (e) {
        var tr = e.target.closest('.sun_admin_grid');
        if (!tr) return;
        var i = Number(tr.getAttribute('data-i'));
        var p = sunProducts[i];
        if (e.target.closest('[data-role="toggle"]')) {
            p.status = p.status === 'on' ? 'off' : 'on';
            renderTable(sunProducts);
            sunToast(p.status === 'on' ? '「' + p.title + '」已上架' : '「' + p.title + '」已下架');
        } else if (e.target.closest('[data-role="del"]')) {
            sunProducts.splice(i, 1);
            renderTable(sunProducts);
            sunToast('商品已删除');
        }
    });
})();
