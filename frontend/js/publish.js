/* ==========================================================================
   24001010513 孙立豪 卖闲置页脚本 publish.js
   数据来自 mock 接口 data/publish.json
   效果①累计卖出件数滚动 ②回收 banner 自动轮播+拖拽 ③回收品类点选
   ④在线估价弹层实时折算 ⑤卖法卡片跳转寄卖 ⑥流程步骤条进场
   ========================================================================== */
(function () {
    'use strict';

    var d = null;
    var pick = { cat: '手机数码' };

    /* ---------------- 效果①：累计卖出件数滚动 ---------------- */
    function renderHead() {
        $sun('.sun_pub_head h1').firstChild.nodeValue = d.head.title;
        $sun('.sun_pub_head p').innerHTML = d.head.sub +
            '<b id="sunPubCount">0</b>件';
        sunCountUp($sun('#sunPubCount'), d.head.total, 1400);
    }

    /* ---------------- 效果②：回收 banner 轮播 ---------------- */
    var slide = 0;
    var timer = null;

    function paintSlide() {
        var b = d.recycle.banners[slide];
        $sun('#sunPubBanner').innerHTML = '<img src="' + b.img + '" alt="' + b.tag + '">' +
            '<em><b>' + b.tag + '</b> ' + b.text + '</em>';
        $$sun('#sunPubDots i').forEach(function (dot, i) {
            dot.classList.toggle('on', i === slide);
        });
    }

    function goSlide(i) {
        slide = (i + d.recycle.banners.length) % d.recycle.banners.length;
        paintSlide();
    }

    function renderBanner() {
        $sun('#sunPubDots').innerHTML = d.recycle.banners.map(function () {
            return '<i></i>';
        }).join('');
        paintSlide();

        /* 圆点手动切换 */
        $sun('#sunPubDots').addEventListener('click', function (e) {
            var i = $$sun('#sunPubDots i').indexOf(e.target);
            if (i < 0) return;
            goSlide(i);
            restart();
        });

        /* 左右拖拽切换 */
        var box = $sun('#sunPubBanner');
        var startX = 0, travel = 0;
        box.addEventListener('pointerdown', function (e) {
            startX = e.clientX;
            travel = 0;
            box.setPointerCapture(e.pointerId);
            clearInterval(timer);
        });
        box.addEventListener('pointermove', function (e) {
            if (!startX) return;
            travel = Math.max(travel, Math.abs(e.clientX - startX));
        });
        box.addEventListener('pointerup', function (e) {
            if (travel > 24) goSlide(slide + (e.clientX < startX ? 1 : -1));
            startX = 0;
            restart();
        });

        restart();
    }

    function restart() {
        clearInterval(timer);
        timer = setInterval(function () { goSlide(slide + 1); }, 4000);
    }

    /* ---------------- 效果③：回收品类点选 ---------------- */
    function renderCats() {
        $sun('#sunPubCats').innerHTML = d.recycle.cats.map(function (c, i) {
            var inner = c.img
                ? '<img src="' + c.img + '" alt="' + c.name + '">'
                : c.text;
            return '<button class="sun_pub_cat' + (i === 0 ? ' on' : '') +
                '" type="button" data-cat="' + c.name + '"><i>' + inner +
                '</i><span>' + c.name + '</span></button>';
        }).join('');

        $sun('#sunPubCats').addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_pub_cat');
            if (!btn) return;
            $$sun('.sun_pub_cat', this).forEach(function (b) {
                b.classList.toggle('on', b === btn);
            });
            pick.cat = btn.getAttribute('data-cat');
            $sun('#sunQuoteCat').textContent = pick.cat;
        });
    }

    /* ---------------- 效果④：在线估价弹层 ---------------- */
    var chosen = [];

    function quotePrice() {
        var p = d.quote.base;
        d.quote.options.forEach(function (row, i) {
            p *= row.rates[chosen[i]];
        });
        return Math.round(p / 5) * 5;
    }

    function renderQuote() {
        $sun('#sunQuoteForm').innerHTML = d.quote.options.map(function (row, ri) {
            chosen[ri] = row.def;
            return '<div class="sun_quote_row"><label>' + row.k + '</label><div class="sun_quote_opts" data-row="' + ri + '">' +
                row.v.map(function (v, vi) {
                    return '<button type="button"' + (vi === row.def ? ' class="on"' : '') +
                        ' data-v="' + vi + '">' + v + '</button>';
                }).join('') + '</div></div>';
        }).join('');
        refreshQuote(false);
    }

    function refreshQuote(animate) {
        var val = $sun('#sunQuoteVal');
        if (animate) {
            sunCountUp(val, quotePrice(), 500);
        } else {
            val.textContent = quotePrice().toLocaleString('zh-CN');
        }
    }

    function bindQuote() {
        var mask = $sun('#sunQuoteMask');
        sunSheet.bind(mask, $sun('#sunQuoteClose'));

        $sun('#sunQuoteForm').addEventListener('click', function (e) {
            var btn = e.target.closest('button[data-v]');
            if (!btn) return;
            var group = btn.parentElement;
            var ri = Number(group.getAttribute('data-row'));
            chosen[ri] = Number(btn.getAttribute('data-v'));
            $$sun('button', group).forEach(function (b) { b.classList.toggle('on', b === btn); });
            refreshQuote(true);
        });

        $sun('#sunPubGo').addEventListener('click', function () {
            $sun('#sunQuoteCat').textContent = pick.cat;
            mask.classList.add('on');
        });
        $sun('#sunQuoteOk').addEventListener('click', function () {
            mask.classList.remove('on');
            sunToast('已预约上门回收，工程师 30 分钟内联系您');
        });
    }

    /* ---------------- 效果⑤：平台寄卖 / 自己卖 ---------------- */
    function renderModes() {
        var modes = [
            { m: d.consign, link: 'post.html?type=consign', icon: 'i-tag' },
            { m: d.selfSell, link: 'post.html?type=self', icon: 'i-camera' }
        ];
        $sun('#sunPubModes').innerHTML = modes.map(function (x, i) {
            return '<section class="sun_pub_card gray sun_pub_mode" data-href="' + x.link + '">' +
                '<h2>' + x.m.title + '<svg class="sun_icon"><use href="#i-chevron"/></svg></h2>' +
                '<p class="sun_pub_lines">' + x.m.lines.join('<br>') + '</p>' +
                '<span class="sun_pub_more"><svg class="sun_icon"><use href="#' + x.icon +
                '"/></svg>' + x.m.btn + '</span></section>';
        }).join('');

        $sun('#sunPubModes').addEventListener('click', function (e) {
            var card = e.target.closest('[data-href]');
            if (card) location.href = card.getAttribute('data-href');
        });
    }

    /* ---------------- 效果⑥：流程步骤条进场 ---------------- */
    function renderSteps() {
        $sun('#sunPubSteps').innerHTML = d.steps.map(function (s) {
            return '<div class="sun_pub_step"><b>' + s.no + '</b><strong>' + s.name +
                '</strong><p>' + s.desc + '</p></div>';
        }).join('');
        if (!('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                $$sun('.sun_pub_step').forEach(function (el, i) {
                    el.style.animationDelay = (i * 110) + 'ms';
                    el.classList.add('sun_fadeup');
                });
                io.unobserve(en.target);
            });
        }, { rootMargin: '-30px' });
        io.observe($sun('.sun_pub_steps'));
    }

    /* ---------------- 初始化：请求卖闲置数据接口 ---------------- */
    sunRequest('data/publish.json').then(function (res) {
        d = res;
        renderHead();
        renderBanner();
        renderCats();
        renderQuote();
        bindQuote();
        renderModes();
        renderSteps();
    }).catch(function (err) {
        $sun('#sunPubModes').innerHTML = '<p class="sun_error_row">卖闲置数据加载失败：' + err.message + '</p>';
    });
})();
