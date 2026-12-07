/* ==========================================================================
   24001010513 孙立豪 我的页脚本 mine.js
   数据来自 mock 接口 data/mine.json
   效果①五列数据数字滚动 ②测一测实时估价弹层 ③服务图标 scroll-snap 分页
   ④精选推荐懒加载 + 逐卡淡入 ⑤设置抽屉 + 深色模式持久化 ⑥绑定提示可关闭
   ========================================================================== */
(function () {
    'use strict';

    /* ---------------- 效果①：红包/收藏/足迹/购物车/订阅 数字滚动 ---------------- */
    function renderStats(stats) {
        var box = $sun('#sunMeStats');
        /* 收藏、购物车数量以本机 localStorage 的真实状态为准 */
        var live = {
            '收藏': sunStore.get('sun_fav', []).length,
            '购物车': sunStore.get('sun_cart', []).length
        };
        box.innerHTML = stats.map(function (s) {
            var v = live[s.k] == null ? s.v : live[s.k];
            return '<a class="sun_me_stat" href="' + s.link + '"><span>' + s.k + '</span><b data-v="' + v + '">0</b></a>';
        }).join('');
        $$sun('.sun_me_stat b', box).forEach(function (el, i) {
            setTimeout(function () { sunCountUp(el, Number(el.getAttribute('data-v')), 620); }, 90 * i);
        });
    }

    /* ---------------- 购买 / 出售订单入口 ---------------- */
    function renderOrders(orders) {
        $sun('#sunOrdRow').innerHTML = orders.map(function (o) {
            var cls = o.title === '购买' ? 'sun_me_ord_buy' : 'sun_me_ord_sell';
            var items = o.items.map(function (it) {
                var badge = it.badge ? '<em>' + it.badge + '</em>' : '';
                return '<a class="sun_me_ord_item" href="javascript:;"><i><svg class="sun_icon"><use href="#' +
                    it.icon + '"/></svg>' + badge + '</i><span>' + it.name + '</span></a>';
            }).join('');
            return '<div class="sun_me_ord ' + cls + '"><h2>' + o.title +
                '</h2><div class="sun_me_ord_list">' + items + '</div></div>';
        }).join('');
    }

    function renderEarn(earn) {
        $sun('#sunEarn').innerHTML = '<i><svg class="sun_icon"><use href="#' + earn.icon +
            '"/></svg></i><strong>' + earn.title + '</strong><span>' + earn.desc +
            '</span><svg class="sun_icon"><use href="#i-chevron"/></svg>';
    }

    /* ---------------- 效果②：我的资产 + 测一测实时估价 ---------------- */
    var quote = null;
    var qPick = { model: 0, cond: 1, extras: [] };

    function renderAsset(a) {
        $sun('#sunAssetTitle').textContent = a.title;
        $sun('#sunAssetAsk').textContent = a.ask;
        $sun('#sunQuoteBtn').textContent = a.btn;
        var g = a.goods;
        $sun('#sunQuoteImg').src = g.img;
        $sun('#sunQuoteCorner').textContent = g.corner;
        $sun('#sunQuoteLabel').textContent = g.label;
        $sun('#sunQuoteName').textContent = g.name + '｜' + g.sub;
        sunCountUp($sun('#sunQuotePrice'), g.price, 900);
    }

    function estimate() {
        var m = quote.models[qPick.model];
        var c = quote.conds[qPick.cond];
        var add = qPick.extras.reduce(function (s, i) { return s + quote.extras[i].add; }, 0);
        return {
            val: Math.round((m.base * c.rate + add) / 5) * 5,
            tip: m.name + ' · ' + c.name + ' · 含新人专属补贴 ¥' + quote.subsidy
        };
    }

    function renderQuoteForm() {
        var row = function (label, cls, html) {
            return '<div class="sun_quote_row"><label>' + label + '</label><div class="sun_quote_opts ' +
                cls + '">' + html + '</div></div>';
        };
        $sun('#sunQuoteForm').innerHTML =
            row('选择机型', 'q-model', quote.models.map(function (m, i) {
                return '<button type="button" data-i="' + i + '" class="' + (i === qPick.model ? 'on' : '') + '">' + m.name + '</button>';
            }).join('')) +
            row('机身成色', 'q-cond', quote.conds.map(function (c, i) {
                return '<button type="button" data-i="' + i + '" class="' + (i === qPick.cond ? 'on' : '') + '">' + c.name + '</button>';
            }).join('')) +
            row('加分项（可多选）', 'q-extra', quote.extras.map(function (e, i) {
                return '<button type="button" data-i="' + i + '" class="' + (qPick.extras.indexOf(i) > -1 ? 'on' : '') + '">' + e.name + '</button>';
            }).join(''));
    }

    function refreshQuote() {
        var r = estimate();
        sunCountUp($sun('#sunQuoteVal'), r.val, 460);
        $sun('#sunQuoteTip').textContent = r.tip;
    }

    function bindQuoteForm() {
        $sun('#sunQuoteForm').addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_quote_opts button');
            if (!btn) return;
            var i = Number(btn.getAttribute('data-i'));
            var cls = btn.parentElement.className;
            if (cls.indexOf('q-extra') > -1) {
                var at = qPick.extras.indexOf(i);
                if (at > -1) qPick.extras.splice(at, 1); else qPick.extras.push(i);
            } else {
                qPick[cls.indexOf('q-cond') > -1 ? 'cond' : 'model'] = i;
            }
            renderQuoteForm();
            refreshQuote();
        });
    }

    /* ---------------- 效果③：服务图标分页 + 指示点联动 ---------------- */
    function renderServices(pages) {
        var pager = $sun('#sunServPager');
        pager.innerHTML = pages.map(function (page) {
            return '<div class="sun_me_serv_page">' + page.map(function (s) {
                return '<a class="sun_me_serv_item" href="javascript:;"><i><svg class="sun_icon"><use href="#' +
                    s.icon + '"/></svg>' + (s.dot ? '<em></em>' : '') + '</i><span>' + s.name + '</span></a>';
            }).join('') + '</div>';
        }).join('');
        var dots = $sun('#sunServDots');
        dots.innerHTML = pages.map(function (_, i) {
            return '<i class="' + (i === 0 ? 'on' : '') + '"></i>';
        }).join('');
        pager.addEventListener('scroll', function () {
            var idx = Math.round(pager.scrollLeft / pager.clientWidth);
            $$sun('i', dots).forEach(function (d, i) { d.classList.toggle('on', i === idx); });
        }, { passive: true });
        dots.addEventListener('click', function (e) {
            var i = $$sun('i', dots).indexOf(e.target.closest('i'));
            if (i > -1) pager.scrollTo({ left: i * pager.clientWidth, behavior: 'smooth' });
        });
    }

    /* ---------------- 金融模块 + 效果⑥：绑定提示可关闭 ---------------- */
    function renderFinance(list, bind) {
        $sun('#sunFin').innerHTML = list.map(function (f) {
            var top = f.tag ? '<em>' + f.tag + '</em>' : '';
            var val = f.icon
                ? '<i class="sun_me_fin_v"><svg class="sun_icon"><use href="#' + f.icon + '"/></svg></i>'
                : '<i class="sun_me_fin_v">' + f.v + (f.unit ? '<s>' + f.unit + '</s>' : '') + '</i>';
            return '<a class="sun_me_fin_item" href="javascript:;">' + top + val +
                '<span class="sun_me_fin_k">' + f.k + '</span></a>';
        }).join('');

        var bar = $sun('#sunBind');
        bar.innerHTML = '<svg class="sun_icon"><use href="#i-close"/></svg><span>' + bind.text +
            '</span><b>' + bind.btn + '<svg class="sun_icon"><use href="#i-chevron"/></svg></b>';
        bar.addEventListener('click', function (e) {
            if (e.target.closest('b')) { sunToast('已跳转到收款账户绑定页（课程演示）'); return; }
            bar.classList.add('off');
            sunToast('提示已关闭');
        });
    }

    /* ---------------- 效果④：精选推荐懒加载 + 逐卡错峰淡入 ---------------- */
    function renderRecommend(title, list) {
        $sun('#sunRecTitle').textContent = title;
        var box = $sun('#sunMeRec');
        box.innerHTML = list.map(function (g) { return sunGoodsCard(g); }).join('');
        sunLazy(box);
        $$sun('.sun_goods_card', box).forEach(function (el, i) {
            el.style.animationDelay = (i * 90) + 'ms';
            el.classList.add('sun_fadeup');
        });
    }

    /* ---------------- 效果⑤：设置抽屉 + 深色模式持久化 ---------------- */
    function bindSettings() {
        var mask = $sun('#sunSetMask');
        sunSheet.bind(mask, $sun('#sunSetClose'));
        $sun('#sunMeSet').addEventListener('click', function () { mask.classList.add('on'); });

        var theme = $sun('#sunThemeSwitch');
        theme.classList.toggle('on', document.documentElement.classList.contains('sun_dark'));
        theme.setAttribute('aria-checked', theme.classList.contains('on') ? 'true' : 'false');
        theme.addEventListener('click', function () {
            var on = !theme.classList.contains('on');
            theme.classList.toggle('on', on);
            theme.setAttribute('aria-checked', on ? 'true' : 'false');
            document.documentElement.classList.toggle('sun_dark', on);
            sunStore.set('sun_theme', on);
            sunToast(on ? '已切换到深色模式' : '已切换到浅色模式');
        });

        $sun('#sunNotifySwitch').addEventListener('click', function () {
            this.classList.toggle('on');
            sunToast(this.classList.contains('on') ? '消息通知已开启' : '消息通知已关闭');
        });

        $$sun('.sun_set_list li')[2].addEventListener('click', function () {
            ['sun_fav', 'sun_cart', 'sun_search_history'].forEach(function (k) { sunStore.remove(k); });
            sunToast('本地缓存已清空，刷新后恢复初始数据');
        });
    }

    /* ---------------- 初始化：请求我的页数据接口 ---------------- */
    sunRequest('data/mine.json').then(function (d) {
        $sun('#sunNick').textContent = d.user.name;
        $sun('#sunAvatar').src = d.user.avatar;
        renderStats(d.stats);
        renderOrders(d.orders);
        renderEarn(d.earn);
        renderAsset(d.asset);
        renderFinance(d.finance, d.bindTip);
        renderServices(d.services);
        renderRecommend(d.recommendTitle, d.recommend);

        quote = d.quote;
        $sun('#sunQuoteTitle').textContent = quote.title;
        renderQuoteForm();
        bindQuoteForm();
        refreshQuote();

        var qMask = $sun('#sunQuoteMask');
        sunSheet.bind(qMask, $sun('#sunQuoteClose'));
        $sun('#sunQuoteBtn').addEventListener('click', function () { qMask.classList.add('on'); });
        $sun('#sunQuoteGo').addEventListener('click', function () {
            qMask.classList.remove('on');
            location.href = 'publish.html';
        });
    }).catch(function (err) {
        $sun('#sunMeStats').innerHTML = '<p class="sun_error_row">我的数据加载失败：' + err.message + '</p>';
    });

    bindSettings();
})();
