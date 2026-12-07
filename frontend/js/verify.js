/* ==========================================================================
   24001010513 孙立豪 官方验页脚本 verify.js
   数据来自 mock 接口 data/verify.json
   效果①质检清单分类切换+项数滚动 ②验机报告逐行揭示 ③流程时间轴滚动进度
   ④在售商品品类筛选 ⑤报告编号一键复制 ⑥图片懒加载+小节进场
   ========================================================================== */
(function () {
    'use strict';

    var d = null;

    /* ---------------- 效果③：流程时间轴 ---------------- */
    function renderFlow() {
        $sun('#sunVfSteps').innerHTML = d.flow.map(function (f) {
            return '<li class="sun_vf_step"><b>' + f.no + '</b><strong>' + f.name +
                '</strong><span>' + f.desc + '</span></li>';
        }).join('');
    }

    function bindFlowProgress() {
        var steps = $sun('#sunVfSteps').children;
        var prog = $sun('#sunVfProg');
        var onScroll = function () {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var p = max > 0 ? Math.min(1, window.scrollY / max) : 1;
            prog.style.width = (p * 100).toFixed(1) + '%';
            var lit = Math.min(steps.length, Math.max(1, Math.ceil(p * steps.length * 1.6)));
            for (var i = 0; i < steps.length; i++) {
                steps[i].classList.toggle('on', i < lit);
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ---------------- 效果①：质检清单分类切换 + 项数滚动 ---------------- */
    function renderItems(idx) {
        var c = d.checks[idx];
        var box = $sun('#sunVfItems');
        box.innerHTML = c.items.map(function (name) {
            return '<li><svg class="sun_icon"><use href="#i-check"/></svg>' + name + '</li>';
        }).join('');
        sunCountUp($sun('#sunVfCount'), c.count);
        $$sun('li', box).forEach(function (li, i) {
            setTimeout(function () { li.classList.add('in'); }, 60 * i);
        });
    }

    function renderTabs() {
        var box = $sun('#sunVfTabs');
        box.innerHTML = d.checks.map(function (c, i) {
            return '<button class="sun_vf_tab' + (i === 0 ? ' on' : '') + '" type="button" role="tab" data-idx="' +
                i + '">' + c.cat + '</button>';
        }).join('');
        box.addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_vf_tab');
            if (!btn) return;
            $$sun('.sun_vf_tab', box).forEach(function (b) {
                b.classList.toggle('on', b === btn);
            });
            renderItems(Number(btn.getAttribute('data-idx')));
        });
        renderItems(0);
    }

    /* ---------------- 效果②⑤：验机报告 ---------------- */
    function renderReport() {
        var r = d.report, g = r.goods;
        $sun('#sunVfCode').innerHTML = '编号 ' + r.code +
            '<svg class="sun_icon" style="width:12px;height:12px"><use href="#i-edit"/></svg>';

        $sun('#sunVfGoods').innerHTML =
            '<img data-src="' + g.img + '" alt="' + g.title + '">' +
            '<div class="sun_vf_goods_body"><h3>' + sunCondBadge(g) + g.title + '</h3>' +
            '<p>' + g.desc + '</p>' +
            '<span class="sun_price sun_price_md">' + g.price + '</span></div>';

        $sun('#sunVfRows').innerHTML = r.rows.map(function (row) {
            return '<li><i>' + row.k + '</i><div><b>' + row.v + '</b><s>' + row.note +
                '</s></div><span class="sun_vf_pass"><svg class="sun_icon"><use href="#i-check"/></svg></span></li>';
        }).join('');
    }

    function bindCodeCopy() {
        $sun('#sunVfCode').addEventListener('click', function () {
            var code = d.report.code;
            if (navigator.clipboard) navigator.clipboard.writeText(code).catch(function () { });
            sunToast('验机编号 ' + code + ' 已复制');
        });
    }

    /* ---------------- 效果④：官方验在售 + 品类筛选 ---------------- */
    var CATS = [
        { key: 'all', name: '全部' },
        { key: 'digital', name: '手机数码' },
        { key: 'lux', name: '奢品潮玩' }
    ];

    function listHtml(key) {
        var goods = d.goods.filter(function (g) { return key === 'all' || g.cat === key; });
        $sun('#sunVfList').innerHTML = goods.map(function (g, i) {
            return sunGoodsCard(g, 'sun_fadeup');
        }).join('') || '<p class="sun_error_row">该品类暂无官方验商品</p>';
        $$sun('.sun_goods_card', $sun('#sunVfList')).forEach(function (card, i) {
            card.style.animationDelay = (i * 80) + 'ms';
        });
        sunLazy($sun('#sunVfList'));
    }

    function renderFilter() {
        var box = $sun('#sunVfFilter');
        box.innerHTML = CATS.map(function (c, i) {
            return '<button class="sun_vf_chip' + (i === 0 ? ' on' : '') + '" type="button" data-key="' +
                c.key + '">' + c.name + '</button>';
        }).join('');
        box.addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_vf_chip');
            if (!btn) return;
            $$sun('.sun_vf_chip', box).forEach(function (b) {
                b.classList.toggle('on', b === btn);
            });
            listHtml(btn.getAttribute('data-key'));
        });
        listHtml('all');
    }

    /* ---------------- 效果⑥：小节进场淡入 ---------------- */
    function bindReveal() {
        if (!('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add('in');
                io.unobserve(en.target);
            });
        }, { rootMargin: '-30px' });
        $$sun('.sun_vf_rows li').forEach(function (li) { io.observe(li); });

        var fo = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add('sun_fadeup');
                fo.unobserve(en.target);
            });
        }, { rootMargin: '-40px' });
        $$sun('.sun_vf_flow, .sun_vf_checks, .sun_vf_report').forEach(function (el) { fo.observe(el); });
    }

    /* ---------------- 初始化：请求官方验数据接口 ---------------- */
    sunRequest('data/verify.json').then(function (res) {
        d = res;
        $sun('#sunVfTitle').innerHTML = d.hero.title +
            '<i class="sun_vf_shield"><svg class="sun_icon"><use href="#i-shield"/></svg></i>';
        $sun('#sunVfSlogan').textContent = d.hero.slogan;
        $sun('#sunVfDesc').textContent = d.hero.desc;
        $sun('.sun_vf_hero_bg img').setAttribute('data-src', d.hero.img);

        renderFlow();
        renderTabs();
        renderReport();
        renderFilter();
        bindFlowProgress();
        bindCodeCopy();
        bindReveal();
        sunLazy(document);
    }).catch(function (err) {
        $sun('#sunVfSteps').innerHTML = '<p class="sun_error_row">官方验数据加载失败：' + err.message + '</p>';
    });
})();
