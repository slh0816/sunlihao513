/* ==========================================================================
   24001010513 孙立豪 收藏页脚本 favorite.js
   数据来自 mock 接口 data/favorite.json 与 data/detail.json，
   并与详情页写入 localStorage 的收藏（sun_fav）、足迹（sun_foot）实时合并。
   效果①三 Tab 切换 + 红色下划线滑块 ②本机收藏/足迹与接口数据合并
   ③管理模式批量删除 ④足迹品类筛选 ⑤领券弹层 ⑥删除动画 + 懒加载
   ========================================================================== */
(function () {
    'use strict';

    var TAB_KEY = ['sub', 'fav', 'foot'];
    var state = { tab: 'fav', cat: 0, managing: false, detail: null };
    var data = null;

    /* ---------------- 效果②：本机行为与接口数据合并 ---------------- */
    function fromDetail(id) {
        var g = state.detail.items[id];
        if (!g) return null;
        return {
            id: g.id, img: g.imgs[0], cond: g.cond, grade: g.grade, title: g.title,
            desc: g.desc, price: g.price, promo: (g.enjoyed || [])[0] || '',
            tags: g.chips, hot: g.hot
        };
    }

    function favList() {
        var list = data.favorites.slice();
        sunStore.get('sun_fav', []).forEach(function (id) {
            if (list.some(function (g) { return g.id === id; })) return;
            var g = fromDetail(id);
            if (g) list.push(g);
        });
        return list;
    }

    function footList() {
        var groups = data.footprints.map(function (g) {
            return { date: g.date, list: g.list.slice() };
        });
        sunStore.get('sun_foot', []).forEach(function (r) {
            var g = fromDetail(r.id);
            if (!g) return;
            var label = dayLabel(r.ts);
            var grp = groups.filter(function (x) { return x.date === label; })[0];
            if (!grp) { grp = { date: label, list: [] }; groups.push(grp); }
            if (!grp.list.some(function (x) { return x.id === g.id; })) grp.list.unshift(g);
        });
        return groups;
    }

    function dayLabel(ts) {
        var t = new Date(ts), n = new Date();
        var diff = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate())
            - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 86400000);
        return diff <= 0 ? '今天' : diff === 1 ? '昨天' : '更早';
    }

    /* ---------------- 商品横卡 ---------------- */
    function hashTags(tags) {
        if (!tags || !tags.length) return '';
        return '<div class="sun_fav_hash">' + tags.map(function (t) {
            return '<span>#' + t + '</span>';
        }).join('') + '</div>';
    }

    function favCard(g, opts) {
        var kw = encodeURIComponent(g.title.split(' ')[0]);
        var promo = g.promo
            ? '<i class="sun_fav_promo">' + g.promo + '</i>' +
              (g.coupon ? '<i class="sun_fav_coupon">' + g.coupon + '</i>' : '')
            : '';
        var hot = g.hot
            ? '<p class="sun_goods_wants"><svg class="sun_icon"><use href="#i-fire"/></svg>' + g.hot + '</p>'
            : '';
        var foot = opts.actions
            ? '<div class="sun_fav_foot">' +
              '<a class="sun_fav_same" href="search.html?kw=' + kw + '">' +
              '<svg class="sun_icon"><use href="#i-scan"/></svg>找同款</a>' +
              '<button class="sun_btn sun_btn_plain sun_fav_buy" type="button" data-buy="' + g.id + '">领券购买</button>' +
              '</div>'
            : '';
        return '<article class="sun_fav_card" data-id="' + g.id + '">' +
            '<i class="sun_pick"><svg class="sun_icon"><use href="#i-check"/></svg></i>' +
            '<a class="sun_fav_main" href="detail.html?id=' + g.id + '">' +
            '  <div class="sun_fav_img"><div class="sun_sk"></div><img data-src="' + g.img + '" alt="' + g.title + '"></div>' +
            '  <div class="sun_fav_body">' +
            '    <h3>' + sunCondBadge(g) + g.title + '</h3>' +
            (g.desc ? '<p class="sun_fav_desc">' + g.desc + '</p>' : '') +
            (opts.hash ? hashTags(g.tags) : '') +
            '    <div class="sun_fav_price"><b class="sun_price sun_price_lg">' + g.price + '</b>' + promo + '</div>' +
            hot +
            '  </div>' +
            '</a>' + foot +
            '</article>';
    }

    function emptyBlock(msg) {
        return '<div class="sun_empty"><img src="images/state/empty_box.png" alt="空空如也"><p>' +
            msg + '</p><a class="sun_btn" href="index.html">去逛逛</a></div>';
    }

    /* ---------------- 效果④：足迹品类筛选 ---------------- */
    var CAT_WORDS = { '电脑设备': ['显示器', '显卡', '笔记本', 'Mac', '键盘'] };

    function filterCat(list) {
        if (state.cat === 0) return list;
        var keys = CAT_WORDS[data.fpFilters[state.cat]] || [data.fpFilters[state.cat]];
        return list.filter(function (g) {
            return keys.some(function (k) { return g.title.indexOf(k) > -1; });
        });
    }

    /* ---------------- 各 Tab 渲染 ---------------- */
    function renderPane() {
        var pane = $sun('#sunFavPane');
        var html = '', tip = '';

        if (state.tab === 'fav') {
            var fav = favList();
            tip = '<b>共' + fav.length + '件</b><i></i><span>' + data.favTip + '</span>';
            html = fav.length
                ? fav.map(function (g) { return favCard(g, { actions: true }); }).join('')
                : emptyBlock('还没有收藏的宝贝，去逛逛吧');
        } else if (state.tab === 'foot') {
            var groups = footList();
            var total = groups.reduce(function (s, g) { return s + g.list.length; }, 0);
            tip = '<b>共' + total + '条</b><i></i><span>浏览记录保存在本机，可在管理中清空</span>';
            html = '<div class="sun_fav_cats show">' + data.fpFilters.map(function (c, i) {
                return '<button class="sun_fav_cat ' + (i === state.cat ? 'on' : '') +
                    '" type="button" data-cat="' + i + '">' + c + '</button>';
            }).join('') + '</div>' +
                (groups.map(function (g) {
                    var list = filterCat(g.list);
                    return list.length
                        ? '<h3 class="sun_fav_date">' + g.date + '</h3>' +
                          list.map(function (x) { return favCard(x, { hash: true }); }).join('')
                        : '';
                }).join('') || emptyBlock('该分类下暂无浏览记录'));
        } else {
            var sub = data.subscribe;
            tip = '<b>共' + sub.length + '个</b><i></i><span>取消订阅后可在此重新开启上新提醒</span>';
            html = sub.map(function (s) {
                return '<div class="sun_sub_item"><img src="' + s.img + '" alt="' + s.name + '">' +
                    '<div class="sun_sub_body"><strong>' + s.name + '</strong><span>' + s.desc + '</span></div>' +
                    '<button class="sun_sub_off" type="button">已订阅</button></div>';
            }).join('');
        }

        $sun('#sunFavTip').innerHTML = tip;
        pane.innerHTML = '<div class="sun_fav_list' + (state.managing ? ' managing' : '') +
            '" id="sunFavList">' + html + '</div>';
        sunLazy(pane);
        syncBar();
    }

    /* ---------------- 精选推荐双列流 ---------------- */
    function renderRecommend() {
        var box = $sun('#sunFavRec');
        box.innerHTML = data.recommend.map(function (g) { return sunGoodsCard(g); }).join('');
        sunLazy(box);
        $$sun('.sun_goods_card', box).forEach(function (el, i) {
            el.style.animationDelay = (i * 90) + 'ms';
            el.classList.add('sun_fadeup');
        });
    }

    /* ---------------- 效果①：Tab 切换 + 下划线滑块 ---------------- */
    function renderTabs() {
        $sun('#sunFavTabs').innerHTML = data.tabs.map(function (t, i) {
            return '<button class="sun_fav_tab" type="button" data-tab="' + TAB_KEY[i] +
                '" role="tab">' + t + '</button>';
        }).join('');
        $sun('#sunFavTabs').addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_fav_tab');
            if (btn) setTab(btn.getAttribute('data-tab'));
        });
        window.addEventListener('resize', moveSlider);
        setTab((/[?&]tab=(\w+)/.exec(location.search) || [, 'fav'])[1]);
    }

    function setTab(key) {
        if (TAB_KEY.indexOf(key) < 0) key = 'fav';
        state.tab = key;
        state.managing = false;
        $$sun('.sun_fav_tab').forEach(function (b) {
            b.classList.toggle('on', b.getAttribute('data-tab') === key);
        });
        moveSlider();
        $sun('#sunMgrBtn').classList.toggle('show', key !== 'sub');
        $sun('#sunMgrBtn').textContent = '管理';
        $sun('#sunFavBar').classList.remove('on');
        renderPane();
    }

    function moveSlider() {
        var on = $sun('.sun_fav_tab.on'), slider = $sun('#sunFavSlider');
        if (!on || !slider) return;
        var w = 22;
        var a = on.getBoundingClientRect(), b = $sun('.sun_fav_head').getBoundingClientRect();
        slider.style.width = w + 'px';
        slider.style.transform = 'translateX(' + (a.left - b.left + a.width / 2 - w / 2) + 'px)';
    }

    /* ---------------- 效果③：管理模式 + 批量删除 ---------------- */
    function toggleManage() {
        state.managing = !state.managing;
        $sun('#sunMgrBtn').textContent = state.managing ? '完成' : '管理';
        $sun('#sunFavList').classList.toggle('managing', state.managing);
        $sun('#sunFavBar').classList.toggle('on', state.managing);
        syncBar();
    }

    function syncBar() {
        $sun('#sunFavSelCount').textContent = $$sun('.sun_fav_card.picked').length;
    }

    function removePicked() {
        var cards = $$sun('.sun_fav_card.picked');
        if (!cards.length) { sunToast('请先勾选要删除的宝贝'); return; }
        var ids = cards.map(function (c) { return Number(c.getAttribute('data-id')); });
        cards.forEach(function (c) { c.classList.add('removing'); });
        setTimeout(function () {
            if (state.tab === 'fav') {
                sunStore.set('sun_fav', sunStore.get('sun_fav', []).filter(function (id) {
                    return ids.indexOf(id) < 0;
                }));
                data.favorites = data.favorites.filter(function (g) { return ids.indexOf(g.id) < 0; });
            } else {
                sunStore.set('sun_foot', sunStore.get('sun_foot', []).filter(function (r) {
                    return ids.indexOf(r.id) < 0;
                }));
                data.footprints.forEach(function (grp) {
                    grp.list = grp.list.filter(function (g) { return ids.indexOf(g.id) < 0; });
                });
            }
            state.managing = false;
            $sun('#sunMgrBtn').textContent = '管理';
            $sun('#sunFavBar').classList.remove('on');
            renderPane();
            sunToast('已删除 ' + ids.length + ' 项');
        }, 320);
    }

    /* ---------------- 效果⑤：领券弹层 ---------------- */
    function bindEvents() {
        var mask = $sun('#sunCouponMask');
        sunSheet.bind(mask, $sun('#sunCouponClose'));

        $sun('#sunMgrBtn').addEventListener('click', toggleManage);
        $sun('#sunFavDel').addEventListener('click', removePicked);

        $sun('#sunFavPane').addEventListener('click', function (e) {
            var cat = e.target.closest('.sun_fav_cat');
            if (cat) {
                state.cat = Number(cat.getAttribute('data-cat'));
                renderPane();
                return;
            }
            var pick = e.target.closest('.sun_pick');
            if (pick) {
                e.preventDefault();
                pick.closest('.sun_fav_card').classList.toggle('picked');
                syncBar();
                return;
            }
            var off = e.target.closest('.sun_sub_off');
            if (off) {
                off.textContent = off.textContent === '已订阅' ? '已取消' : '已订阅';
                sunToast(off.textContent === '已订阅' ? '已重新开启上新提醒' : '已取消订阅');
                return;
            }
            var buy = e.target.closest('[data-buy]');
            if (!buy) return;
            e.preventDefault();
            var id = Number(buy.getAttribute('data-buy'));
            var g = favList().filter(function (x) { return x.id === id; })[0] || fromDetail(id);
            var full = state.detail.items[id] || {};
            $sun('#sunCouponSub').textContent = g ? g.title : '';
            $sun('#sunCouponList').innerHTML = (full.enjoyed || []).concat(full.extra || []).slice(0, 3)
                .map(function (t) { return '<li><span>' + t + '</span><s>点击领取</s></li>'; })
                .join('') || '<li><span>官方验补贴 ¥50</span><s>满 398 可用</s></li>';
            mask.classList.add('on');
        });

        $sun('#sunCouponOk').addEventListener('click', function () {
            mask.classList.remove('on');
            sunToast('优惠券已领取，正在跳转下单…（课程演示）');
        });
    }

    /* ---------------- 初始化：请求收藏数据接口 ---------------- */
    Promise.all([sunRequest('data/favorite.json'), sunRequest('data/detail.json', 120)])
        .then(function (res) {
            data = res[0];
            state.detail = res[1];
            bindEvents();
            renderTabs();
            renderRecommend();
        })
        .catch(function (err) {
            $sun('#sunFavPane').innerHTML = '<p class="sun_error_row">收藏数据加载失败：' + err.message + '</p>';
        });
})();
