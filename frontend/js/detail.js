/* ==========================================================================
   24001010513 孙立豪 —— 商品内容页脚本 detail.js
   效果①：实拍图集指针拖拽轮播 + 「实拍 n/N」索引
   效果②：到手价数字滚动（requestAnimationFrame）
   效果③：顶栏滚动吸顶变色
   效果④：收藏 / 加购物车（localStorage 持久化）
   效果⑤：质检报告折叠面板   效果⑥：领券底部弹层
   数据接口：fetch('data/detail.json')
   ========================================================================== */
(function () {
    'use strict';

    var cur = 0, total = 0, item = null;

    /* ---------------- 效果①：图集轮播 ---------------- */
    function renderGallery(imgs) {
        var track = $sun('#sunGalTrack');
        total = imgs.length;
        track.innerHTML = imgs.map(function (s) {
            return '<img src="' + s + '" alt="商品实拍图">';
        }).join('');
        go(0);

        var gal = $sun('#sunGallery'), startX = 0, dx = 0, dragging = false;
        gal.addEventListener('pointerdown', function (e) {
            dragging = true; startX = e.clientX; dx = 0;
            track.style.transition = 'none';
            gal.setPointerCapture(e.pointerId);
        });
        gal.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            dx = e.clientX - startX;
            track.style.transform = 'translateX(' + (dx - cur * gal.clientWidth) + 'px)';
        });
        function end() {
            if (!dragging) return;
            dragging = false;
            track.style.transition = '';
            if (Math.abs(dx) > gal.clientWidth * 0.18) go(cur + (dx < 0 ? 1 : -1));
            else go(cur);
        }
        gal.addEventListener('pointerup', end);
        gal.addEventListener('pointercancel', end);
        gal.addEventListener('click', function (e) {
            if (Math.abs(dx) > 6) return;
            go(cur + 1);   // 单击翻页
        });
    }
    function go(i) {
        cur = Math.max(0, Math.min(total - 1, i));
        var gal = $sun('#sunGallery');
        $sun('#sunGalTrack').style.transform = 'translateX(' + (-cur * gal.clientWidth) + 'px)';
        $sun('#sunGalIndex').textContent = '实拍 ' + (cur + 1) + '/' + total;
    }
    window.addEventListener('resize', function () { go(cur); });

    /* ---------------- 浏览足迹：写入本机供收藏页「足迹」Tab 读取 ---------------- */
    function recordFoot(id) {
        var list = sunStore.get('sun_foot', []).filter(function (r) { return r.id !== id; });
        list.unshift({ id: id, ts: Date.now() });
        sunStore.set('sun_foot', list.slice(0, 20));
    }

    function favIds() { return sunStore.get('sun_fav', []); }
    function bindFav() {
        var btn = $sun('#sunFav');
        function paint() {
            var on = favIds().indexOf(item.id) > -1;
            btn.classList.toggle('on', on);
            btn.querySelector('span').textContent = on ? '已收藏' : '收藏';
        }
        btn.addEventListener('click', function () {
            var list = favIds(), i = list.indexOf(item.id);
            if (i > -1) { list.splice(i, 1); sunToast('已取消收藏'); }
            else { list.push(item.id); sunToast('收藏成功，二手商品仅 1 件，先付先得'); }
            sunStore.set('sun_fav', list);
            paint();
        });
        paint();
    }
    function bindCart() {
        $sun('#sunAddCart').addEventListener('click', function () {
            var list = sunStore.get('sun_cart', []);
            var hit = list.filter(function (c) { return c.id === item.id; })[0];
            if (hit) hit.num += 1; else list.push({ id: item.id, num: 1, img: item.imgs[0], title: item.title, price: item.price });
            sunStore.set('sun_cart', list);
            sunToast('已加入购物车，共 ' + list.length + ' 件');
            setTimeout(function () { location.href = 'cart.html'; }, 900);
        });
    }

    /* ---------------- 效果⑤：质检报告折叠 ---------------- */
    function bindReport(rep) {
        $sun('#sunRepHead').querySelector('span').textContent = '官方质检报告 · ' + rep.code;
        $sun('#sunRepBody').innerHTML = rep.rows.map(function (r) {
            return '<div class="sun_rep_row"><i>' + r.k + '</i><span><b>' + r.v + '</b><s>' + r.note + '</s></span></div>';
        }).join('');
        $sun('#sunRepHead').addEventListener('click', function () {
            var open = this.classList.toggle('on');
            $sun('#sunRepBody').classList.toggle('on', open);
        });
    }

    /* ---------------- 效果⑥：领券底部弹层 ---------------- */
    function bindCoupon(list) {
        var mask = $sun('#sunCouponMask');
        $sun('#sunCouponList').innerHTML = list.map(function (c) {
            return '<li><span>' + c.name + '</span><s>' + c.from + ' · 点击领取</s></li>';
        }).join('');
        function open() { mask.classList.add('on'); }
        sunSheet.bind(mask, $sun('#sunCouponClose'));
        $sun('#sunBuy').addEventListener('click', open);
        $sun('#sunCouponOk').addEventListener('click', function () {
            mask.classList.remove('on');
            sunToast('优惠券已领取，正在跳转下单…（课程演示）');
        });
        $sun('#sunService2').addEventListener('click', function (e) {
            e.preventDefault();
            sunToast('客服小转为您服务：工作日 9:00-21:00');
        });
    }

    /* ---------------- 初始化 ---------------- */
    var id = (/[?&]id=(\d+)/.exec(location.search) || [, '201'])[1];

    sunRequest('data/detail.json').then(function (d) {
        item = d.items[id] || d.items['201'];

        /* http(s) 环境下，用后端真实商品数据（按 URL id）覆盖标题/价格/图片 */
        if (location.protocol === 'http:' || location.protocol === 'https:') {
            slhApi('slh_product/' + id).then(function (p) {
                if (p && p.id) {
                    console.log('[详情页] 已使用后端真实商品:', p);
                    document.title = '转转二手 · ' + p.title + ' | 24001010513 孙立豪';
                    $sun('#sunTitle').innerHTML = sunCondBadge(p) + p.title;
                    sunCountUp($sun('#sunPrice'), p.price);
                    if (p.img) renderGallery([p.img, p.img, p.img]);
                }
            }).catch(function (e) { console.warn('[详情页] 后端单条接口不可用，用本地数据:', e.message); });
        }
        document.title = '转转二手 · ' + item.title + ' | 24001010513 孙立豪';

        $sun('#sunStock').textContent = item.stockTip;
        renderGallery(item.imgs);
        sunCountUp($sun("#sunPrice"), item.price);
        $sun('#sunFinalLabel').textContent = item.finalLabel;
        $sun('#sunOldPrice').textContent = '¥' + item.oldPrice;

        $sun('#sunEnjoyed').innerHTML = item.enjoyed.map(function (t) {
            return '<span class="sun_promo_pill"><svg class="sun_icon"><use href="#i-coupon"/></svg>' + t + '</span>';
        }).join('');
        $sun('#sunExtra').innerHTML = item.extra.map(function (t) {
            return '<span class="sun_chip sun_chip_fill">' + t + '</span>';
        }).join('');

        $sun('#sunTitle').innerHTML = sunCondBadge(item) + item.title;
        $sun('#sunChips').innerHTML = item.chips.map(function (t) {
            return '<span class="sun_chip">' + t + '<svg class="sun_icon"><use href="#i-chevron"/></svg></span>';
        }).join('');

        var v = d.verify;
        $sun('#sunVerify').innerHTML =
            '<span class="sun_vf_logo"><svg class="sun_icon"><use href="#i-flash"/></svg></span><b>' + v.title + '</b>' +
            '<em>' + v.stamp + '</em><span>' + v.text + '</span><svg class="sun_icon sun_arrow"><use href="#i-chevron"/></svg>';

        $sun('#sunParams').innerHTML =
            '<label>参数</label><div class="sun_row_body">' +
            item.params.map(function (p) { return '<span class="sun_param_cell"><b>' + p.v + '</b><s>' + p.k + '</s></span>'; }).join('') +
            '</div><svg class="sun_icon sun_arrow"><use href="#i-chevron"/></svg>';

        $sun('#sunService').innerHTML =
            '<label>服务</label><div class="sun_row_body"><span class="sun_srv">' +
            item.service.split('·').join('<s>·</s>') + '</span></div><svg class="sun_icon sun_arrow"><use href="#i-chevron"/></svg>';

        $sun('#sunDelivery').innerHTML =
            '<label>配送</label><div class="sun_row_body"><span class="sun_srv">' + item.delivery.way +
            '<s> ｜ </s>' + item.delivery.time + '</span>' +
            '<span class="sun_del_badge"><svg class="sun_icon"><use href="#i-box"/></svg>在仓直发</span>' +
            '<span class="sun_srv"><s>' + item.delivery.from + '</s></span></div>' +
            '<svg class="sun_icon sun_arrow"><use href="#i-chevron"/></svg>';

        $sun('#sunDelivery').insertAdjacentHTML('afterend',
            '<p class="sun_del_note">' + item.delivery.note + '<svg class="sun_icon sun_help"><use href="#i-help"/></svg></p>');

        bindReport(item.report);

        $sun('#sunSeller').innerHTML =
            '<img src="images/avatars/avatar2.png" alt="卖家头像"><div><b>转转官方仓</b>' +
            '<p>好评率 99.2% ｜ 在售 1.4 万件</p></div><button class="sun_btn sun_btn_plain" type="button" onclick="sunToast(\'已关注该店铺\')">关注</button>';

        $sun('#sunRecommend').innerHTML = d.recommend.map(function (g) { return sunGoodsCard(g); }).join('');
        sunLazy($sun('#sunRecommend'));

        recordFoot(item.id);
        bindFav();
        bindCart();
        bindCoupon([
            { name: item.enjoyed[0] || '满398减50', from: '商品券' },
            { name: '叠加满158再减10', from: '平台券' },
            { name: '新人专属立减¥30', from: '新人券' }
        ]);
    }).catch(function (err) {
        $sun('#sunRecommend').innerHTML = '<p class="sun_error_row">详情数据加载失败：' + err.message + '</p>';
    });

    /* 效果③：顶栏吸顶变色 */
    window.addEventListener('scroll', function () {
        $sun('#sunDtTop').classList.toggle('sun_stuck', window.scrollY > 120);
    }, { passive: true });
})();
