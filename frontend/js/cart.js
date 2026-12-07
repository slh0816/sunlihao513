/* ==========================================================================
   24001010513 孙立豪 想买清单（购物车）脚本 cart.js
   数据来自 mock 接口 data/cart.json，并合并详情页「加购物车」写入的本地条目
   效果①勾选/全选/合计数字滚动 ②左滑删除 ③管理态批量删除
   效果④优惠券一键领取 ⑤本地条目回写 localStorage ⑥推荐位进场
   ========================================================================== */
(function () {
    'use strict';

    var SWIPE = 72;
    var items = [];
    var local = sunStore.get('sun_cart', []);
    var managing = false;
    var opened = null;

    var list = $sun('#sunCartList');
    list.classList.add('sun_cart_list');

    /* ---------------- 渲染 ---------------- */
    function rowHtml(it, i) {
        return '<div class="sun_cart_row" data-i="' + i + '">' +
            '<div class="sun_cart_item' + (it.checked ? ' on' : '') + '">' +
            '  <label class="sun_cart_check"><i><svg class="sun_icon"><use href="#i-check"/></svg></i></label>' +
            '  <div class="sun_cart_img"><img src="' + it.img + '" alt="' + it.title + '"></div>' +
            '  <div class="sun_cart_info">' +
            '    <h3 class="sun_cart_title">' + sunCondBadge(it) + it.title + '</h3>' +
            (it.desc ? '<p class="sun_cart_desc">' + it.desc + '</p>' : '') +
            '    <div class="sun_cart_meta"><span class="sun_price sun_price_md">' + it.price + '</span>' +
            (it.promo ? '<span class="sun_promo">' + it.promo + '</span>' : '') + '</div>' +
            '    <div class="sun_cart_ops"><button type="button" data-role="sim">找同款</button>' +
            '    <button type="button" data-role="del">删除</button></div>' +
            '  </div>' +
            '</div>' +
            '<button class="sun_cart_slide" type="button" data-role="del">删除</button>' +
            '</div>';
    }

    function render() {
        if (!items.length) {
            list.innerHTML = '<div class="sun_empty"><img src="images/state/empty_box.png" alt="清单是空的">' +
                '<p>想买清单空空如也</p><a class="sun_btn" href="index.html">去逛逛</a></div>';
            $sun('#sunCartBar').hidden = true;
            return;
        }
        $sun('#sunCartBar').hidden = false;
        list.innerHTML = items.map(rowHtml).join('');
        opened = null;
        updateTotal(false);
    }

    /* ---------------- 效果①：勾选 / 全选 / 合计 ---------------- */
    function picked() {
        return items.filter(function (it) { return it.checked; });
    }

    function updateTotal(animate) {
        var sel = picked();
        var total = sel.reduce(function (s, it) { return s + it.price; }, 0);
        var el = $sun('#sunCartTotal');
        if (animate) sunCountUp(el, total, 420);
        else el.textContent = total.toLocaleString('zh-CN');
        $sun('#sunCartCount').textContent = '共 ' + sel.length + ' 件 · 二手单品每款仅 1 件';
        $sun('#sunCartAllWrap').classList.toggle('on', items.length > 0 && sel.length === items.length);
        $$sun('.sun_cart_item', list).forEach(function (row, i) {
            row.classList.toggle('on', !!items[i].checked);
        });
    }

    function indexOfRow(el) {
        return Number(el.closest('.sun_cart_row').getAttribute('data-i'));
    }

    /* ---------------- 效果⑤：删除后回写本地存储 ---------------- */
    function syncLocal() {
        var ids = items.map(function (it) { return it.id; });
        local = local.filter(function (it) { return ids.indexOf(it.id) > -1; });
        sunStore.set('sun_cart', local);
    }

    function removeAt(i) {
        var row = list.children[i];
        if (!row) return;
        row.classList.add('removing');
        setTimeout(function () {
            items.splice(i, 1);
            render();
            syncLocal();
        }, 280);
    }

    /* ---------------- 效果②：左滑删除 ---------------- */
    function bindSwipe() {
        var dragging = false, startX = 0, base = 0, moved = 0, card = null;

        function shift(px) {
            card.style.transform = 'translateX(' + Math.max(-SWIPE, Math.min(0, px)) + 'px)';
        }

        list.addEventListener('pointerdown', function (e) {
            if (managing || e.target.closest('.sun_cart_slide')) return;
            card = e.target.closest('.sun_cart_item');
            if (!card) return;
            dragging = true;
            moved = 0;
            startX = e.clientX;
            base = opened === card ? -SWIPE : 0;
            card.style.transition = 'none';
            card.setPointerCapture(e.pointerId);
        });
        list.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            var dx = e.clientX - startX;
            moved = Math.max(moved, Math.abs(dx));
            shift(base + dx);
        });
        ['pointerup', 'pointercancel'].forEach(function (type) {
            list.addEventListener(type, function () {
                if (!dragging) return;
                dragging = false;
                card.style.transition = '';
                var x = parseFloat((card.style.transform.match(/-?[\d.]+/) || [0])[0]);
                var open = x < -SWIPE / 2;
                card.style.transform = 'translateX(' + (open ? -SWIPE : 0) + 'px)';
                if (opened && opened !== card) opened.style.transform = 'translateX(0)';
                opened = open ? card : null;
            });
        });
        /* 点击别处收起已滑开的行 */
        list.addEventListener('click', function (e) {
            if (moved > 6) { moved = 0; return; }
            if (opened && !e.target.closest('.sun_cart_slide')) {
                opened.style.transform = 'translateX(0)';
                opened = null;
            }
        });
    }

    /* ---------------- 效果③：管理态批量删除 ---------------- */
    function bindManage() {
        $sun('#sunCartMgr').addEventListener('click', function () {
            managing = !managing;
            list.classList.toggle('managing', managing);
            this.textContent = managing ? '完成' : '管理';
            $sun('#sunCartPay').hidden = managing;
            $sun('#sunCartDelBtn').hidden = !managing;
            if (opened) { opened.style.transform = 'translateX(0)'; opened = null; }
        });
        $sun('#sunCartDelBtn').addEventListener('click', function () {
            var n = picked().length;
            if (!n) return sunToast('请先勾选要删除的宝贝');
            items = items.filter(function (it) { return !it.checked; });
            render();
            syncLocal();
            sunToast('已删除 ' + n + ' 件宝贝');
        });
    }

    /* ---------------- 效果④：优惠券领取 ---------------- */
    function renderCoupons(data) {
        $sun('#sunCartCoupons').innerHTML = (data.coupons || []).map(function (c) {
            return '<div class="sun_cart_coupon"><i><svg class="sun_icon"><use href="#i-coupon"/></svg></i>' +
                c.name + '<span>' + c.from + '</span><button type="button">领取</button></div>';
        }).join('');
        $sun('#sunCartCoupons').addEventListener('click', function (e) {
            var btn = e.target.closest('button');
            if (!btn) return;
            var box = btn.closest('.sun_cart_coupon');
            box.classList.add('got');
            btn.previousElementSibling.remove();
            box.lastChild.textContent = '已领取';
            sunToast('优惠券已领取，结算时自动抵扣');
        });
    }

    /* ---------------- 效果⑥：推荐位 ---------------- */
    function renderRec(data) {
        if (!data.recommend || !data.recommend.length) return;
        $sun('#sunCartRecWrap').hidden = false;
        $sun('#sunCartRec').innerHTML = data.recommend.map(function (g, i) {
            return sunGoodsCard(g, 'sun_fadeup');
        }).join('');
        $$sun('#sunCartRec .sun_goods_card').forEach(function (card, i) {
            card.style.animationDelay = (i * 90) + 'ms';
        });
        sunLazy($sun('#sunCartRec'));
    }

    /* ---------------- 初始化 ---------------- */
    sunRequest('data/cart.json').then(function (data) {
        $sun('#sunCartTip').textContent = data.tip;
        items = data.items.map(function (it) {
            it.checked = true;
            return it;
        });
        local.forEach(function (it) {
            if (!items.some(function (x) { return x.id === it.id; })) {
                items.push({ id: it.id, img: it.img, title: it.title, price: it.price, checked: true });
            }
        });
        renderCoupons(data);
        renderRec(data);
        render();
        bindSwipe();
        bindManage();

        list.addEventListener('click', function (e) {
            var role = e.target.getAttribute('data-role');
            if (!role) {
                if (e.target.closest('.sun_cart_check')) {
                    var it = items[indexOfRow(e.target)];
                    it.checked = !it.checked;
                    updateTotal(true);
                }
                return;
            }
            var i = indexOfRow(e.target);
            if (role === 'del') removeAt(i);
            if (role === 'sim') {
                location.href = 'search.html?q=' + encodeURIComponent(items[i].title.split(' ')[0]);
            }
        });

        $sun('#sunCartAllWrap').addEventListener('click', function () {
            var on = !this.classList.contains('on');
            items.forEach(function (it) { it.checked = on; });
            updateTotal(true);
        });

        $sun('#sunCartPay').addEventListener('click', function () {
            var sel = picked();
            if (!sel.length) return sunToast('请先勾选想买的宝贝');
            sunToast('已提交 ' + sel.length + ' 件宝贝，合计 ' +
                sunPrice(sel.reduce(function (s, it) { return s + it.price; }, 0)) + '（课程演示）');
        });
    }).catch(function (err) {
        list.innerHTML = '<p class="sun_error_row">购物车数据加载失败（' + err.message + '）</p>';
    });
})();
