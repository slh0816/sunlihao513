/* ==========================================================================
   24001010513 孙立豪 公共脚本 base.js
   内联 SVG 图标库 / Toast 轻提示 / 返回顶部 / 图片懒加载 / 本地存储封装
   ========================================================================== */
(function () {
    'use strict';

    /* ---------- 内联 SVG 图标库（symbol 复用，实现图标全部本地化） ---------- */
    var SUN_ICONS =
        '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">' +
        '<symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11.2 12 4l8 7.2V19a1.6 1.6 0 0 1-1.6 1.6h-3.8v-5.2h-5.2v5.2H5.6A1.6 1.6 0 0 1 4 19z"/></symbol>' +
        '<symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.6"/></symbol>' +
        '<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>' +
        '<symbol id="i-cart" viewBox="0 0 24 24"><path d="M3.5 4.5h2.2l2.1 10.4h9.9l1.9-7.6H7.1"/><circle cx="10.2" cy="19.4" r="1.4" fill="currentColor" stroke="none"/><circle cx="16.8" cy="19.4" r="1.4" fill="currentColor" stroke="none"/></symbol>' +
        '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.2" r="3.7"/><path d="M5 20c1.3-3.2 3.9-4.8 7-4.8s5.7 1.6 7 4.8"/></symbol>' +
        '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.2"/><path d="m16.2 16.2 4.3 4.3"/></symbol>' +
        '<symbol id="i-back" viewBox="0 0 24 24"><path d="M14.5 5.5 8 12l6.5 6.5"/></symbol>' +
        '<symbol id="i-more" viewBox="0 0 24 24"><path d="m9 6.5 6.5 5.5L9 17.5"/></symbol>' +
        '<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20.2S4.3 15.6 2.6 11A5.1 5.1 0 0 1 12 6.6 5.1 5.1 0 0 1 21.4 11c-1.7 4.6-9.4 9.2-9.4 9.2z"/></symbol>' +
        '<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 6.6 12 6.6 21.5 12 21.5 12 18 17.4 12 17.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/></symbol>' +
        '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/></symbol>' +
        '<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.3-5.4-6.3-10A6.3 6.3 0 0 1 12 4.7 6.3 6.3 0 0 1 18.3 11c0 4.6-6.3 10-6.3 10z"/><circle cx="12" cy="11" r="2.2"/></symbol>' +
        '<symbol id="i-list" viewBox="0 0 24 24"><path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.3" cy="6.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.3" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.3" cy="17.5" r="1.1" fill="currentColor" stroke="none"/></symbol>' +
        '<symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 20h16"/><path d="M7.2 20v-5.5M12 20V6.8M16.8 20v-8.6"/></symbol>' +
        '<symbol id="i-pie" viewBox="0 0 24 24"><path d="M12 3.6a8.4 8.4 0 1 0 8.4 8.4H12z"/><path d="M14.6 3.2A8.4 8.4 0 0 1 20.8 9.4h-6.2z"/></symbol>' +
        '<symbol id="i-edit" viewBox="0 0 24 24"><path d="m4.5 19.5.9-3.6L16.8 4.5a1.9 1.9 0 0 1 2.7 0l-.1-.1a1.9 1.9 0 0 1 0 2.7L8 18.6z"/></symbol>' +
        '<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4.5 7h15M9.5 7V4.8h5V7M6.3 7l.9 12.4h9.6L17.7 7"/><path d="M10.2 11v5.2M13.8 11v5.2"/></symbol>' +
        '<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.7 4.7L19 7.5"/></symbol>' +
        '<symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z"/></symbol>' +
        '<symbol id="i-fire" viewBox="0 0 24 24"><path d="M12 3.5s5 3.9 5 8.6a5 5 0 0 1-10 0c0-1.9.9-3.4 1.9-4.8.4 1.4 1.4 2 2.6 2-.4-1.9 0-3.9.5-5.8z"/></symbol>' +
        '<symbol id="i-order" viewBox="0 0 24 24"><path d="m4.5 8.2 7.5-4 7.5 4v7.6l-7.5 4-7.5-4z"/><path d="m4.5 8.2 7.5 3.8 7.5-3.8M12 12v7.6"/></symbol>' +
        '<symbol id="i-box" viewBox="0 0 24 24"><path d="M3.8 8 12 3.6 20.2 8v8L12 20.4 3.8 16z"/><path d="m3.8 8 8.2 4 8.2-4M12 12v8.2"/></symbol>' +
        '<symbol id="i-msg" viewBox="0 0 24 24"><path d="M4 6.5h16v10H9.5L4 20.2z"/></symbol>' +
        '<symbol id="i-wallet" viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="13" rx="2"/><path d="M3.5 9.5h17"/><circle cx="16.8" cy="14.5" r="1.2" fill="currentColor" stroke="none"/></symbol>' +
        '<symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4A2.6 2.6 0 0 1 12 7.8c1.4 0 2.6 1 2.6 2.3 0 1.7-2.2 1.9-2.2 3.6"/><circle cx="12.4" cy="17" r=".4" fill="currentColor" stroke="none"/></symbol>' +
        '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3.5 19 6v5.2c0 4.3-3 7.4-7 9.3-4-1.9-7-5-7-9.3V6z"/><path d="m8.8 11.8 2.3 2.3 4.1-4.1"/></symbol>' +
        '<symbol id="i-tag" viewBox="0 0 24 24"><path d="m3.5 12.5 8-9h9v9l-8 9z"/><circle cx="16.2" cy="7.8" r="1.3"/></symbol>' +
        '<symbol id="i-phone" viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10.8 17.8h2.4"/></symbol>' +
        '<symbol id="i-laptop" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="10" rx="1.4"/><path d="M3 18.6h18"/></symbol>' +
        '<symbol id="i-bike" viewBox="0 0 24 24"><circle cx="6" cy="16.5" r="3"/><circle cx="18" cy="16.5" r="3"/><path d="m6 16.5 3.4-6.5h4.6l3.4 5.4M10 10 8.5 6.5h2.8"/></symbol>' +
        '<symbol id="i-camera" viewBox="0 0 24 24"><path d="M4 8.5h3.2l1.8-2.4h6l1.8 2.4H20V18H4z"/><circle cx="12" cy="13" r="3.1"/></symbol>' +
        '<symbol id="i-shoe" viewBox="0 0 24 24"><path d="M3 16.2c3-.4 4.5-2 5.5-3.6 1.6 1.6 4 2.4 6.5 2.4 2.5 0 4.2.6 6 1.8v2H3z"/><path d="M8.5 12.6V8.4M11.5 13.5V9"/></symbol>' +
        '<symbol id="i-guitar" viewBox="0 0 24 24"><path d="M11 21a5 5 0 0 1-5-5c0-1.9.9-3 2-4.2V7h6v4.8c1.1 1.2 2 2.3 2 4.2a5 5 0 0 1-5 5z"/><path d="M10.5 7V3.4h3V7"/><circle cx="12" cy="15" r="1.8"/></symbol>' +
        '<symbol id="i-watch" viewBox="0 0 24 24"><rect x="9" y="7.4" width="6" height="9.2" rx="2"/><path d="M10.5 7.4V3.6h3v3.8M10.5 16.6v3.8h3v-3.8"/><circle cx="12" cy="12" r="1.4"/></symbol>' +
        '<symbol id="i-top" viewBox="0 0 24 24"><path d="M12 19V6M6.5 11.5 12 6l5.5 5.5"/></symbol>' +
        '<symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>' +
        /* —— 1:1 还原新增：底部导航 + 各页面功能图标 —— */
        '<symbol id="i-verify" viewBox="0 0 24 24"><path d="M6.5 4.5H3.6v15h2.9M17.5 4.5h2.9v15h-2.9"/><path d="m13.4 7.6-3.1 4.6h3.2l-2.6 4.4"/></symbol>' +
        '<symbol id="i-service" viewBox="0 0 24 24"><path d="M4 8.6h16V19a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 19z"/><path d="M4 8.6 6 4.6h12l2 4"/><path d="M9.6 20.4v-5.2h4.8v5.2"/></symbol>' +
        '<symbol id="i-fav" viewBox="0 0 24 24"><path d="M3.6 6.4h6l1.8 2.4h9v9.4a1.6 1.6 0 0 1-1.6 1.6H5.2a1.6 1.6 0 0 1-1.6-1.6z"/><path d="m13.4 12.2 1.1 2.2 2.4.3-1.8 1.7.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.7 2.4-.3z"/></symbol>' +
        '<symbol id="i-me" viewBox="0 0 24 24"><circle cx="12" cy="7.6" r="3.9"/><path d="M4.6 20.4c1.2-4 4-6 7.4-6s6.2 2 7.4 6"/></symbol>' +
        '<symbol id="i-scan" viewBox="0 0 24 24"><path d="M4 8.6V5.4A1.4 1.4 0 0 1 5.4 4h3.2M15.4 4h3.2A1.4 1.4 0 0 1 20 5.4v3.2M20 15.4v3.2a1.4 1.4 0 0 1-1.4 1.4h-3.2M8.6 20H5.4A1.4 1.4 0 0 1 4 18.6v-3.2"/><circle cx="12" cy="12" r="2.8"/></symbol>' +
        '<symbol id="i-coupon" viewBox="0 0 24 24"><path d="M3.6 7.4h16.8v3a1.9 1.9 0 0 0 0 3.8v3H3.6v-3a1.9 1.9 0 0 0 0-3.8z"/><path d="M12 8.4v1.8M12 11.6v1.8M12 14.8v1.6"/></symbol>' +
        '<symbol id="i-chevron" viewBox="0 0 24 24"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></symbol>' +
        '<symbol id="i-chevron-d" viewBox="0 0 24 24"><path d="m5.5 9 6.5 6.5L18.5 9"/></symbol>' +
        '<symbol id="i-headset" viewBox="0 0 24 24"><path d="M4.6 15v-3a7.4 7.4 0 0 1 14.8 0v3"/><path d="M4.6 14h2.2v5.4H6.1A1.5 1.5 0 0 1 4.6 18zM19.4 14h-2.2v5.4h.7a1.5 1.5 0 0 0 1.5-1.5z"/></symbol>' +
        '<symbol id="i-cart-add" viewBox="0 0 24 24"><path d="M3.6 4.6h2.1l2 10h9.8l1.9-7.4H6.9"/><circle cx="10" cy="19.2" r="1.4"/><circle cx="16.6" cy="19.2" r="1.4"/><path d="M13.4 5.6v4M11.4 7.6h4"/></symbol>' +
        '<symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3.8 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.9l5.8-.8z"/></symbol>' +
        '<symbol id="i-shop" viewBox="0 0 24 24"><path d="M4 9.4h16v9.2a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 18.6z"/><path d="M4 9.4 6.2 5h11.6l2.2 4.4"/><path d="M4 13.6c1.6 0 1.6-1.4 3.2-1.4s1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4 1.6 1.4 3.2 1.4 1.6-1.4 3.2-1.4"/></symbol>' +
        '<symbol id="i-door" viewBox="0 0 24 24"><path d="M4.6 20.4V4.6A1.6 1.6 0 0 1 6.2 3h9.6a1.6 1.6 0 0 1 1.6 1.6v17.2"/><path d="M3 20.4h18.6"/><circle cx="13.2" cy="12.4" r="1"/></symbol>' +
        '<symbol id="i-return" viewBox="0 0 24 24"><path d="M4.6 4.6v5.2h5.2"/><path d="M5.4 10.4A7.8 7.8 0 1 1 12 19.8a7.9 7.9 0 0 1-5.6-2.3"/></symbol>' +
        '<symbol id="i-truck" viewBox="0 0 24 24"><path d="M3.6 7h9.6v9H3.6z"/><path d="M13.2 10.2h3.6l3.2 3v2.8h-6.8"/><circle cx="7.2" cy="18" r="1.7"/><circle cx="17" cy="18" r="1.7"/></symbol>' +
        '<symbol id="i-wechat" viewBox="0 0 24 24"><path d="M9.2 4.4c3.4 0 6.1 2.2 6.1 5 0 .4 0 .7-.1 1a5.6 5.6 0 0 0-1.6-.2c-3.1 0-5.6 2-5.6 4.5 0 .5.1 1 .3 1.4A6.4 6.4 0 0 1 3.2 11c0-3.6 2.7-6.6 6-6.6z"/><path d="M20.8 14.6c0-2.4-2.3-4.4-5.2-4.4s-5.2 2-5.2 4.4 2.3 4.4 5.2 4.4a6 6 0 0 0 1.7-.2l2.1 1.2-.5-1.7a4.1 4.1 0 0 0 1.9-3.7z"/></symbol>' +
        '<symbol id="i-call" viewBox="0 0 24 24"><path d="M6.4 3.6h3l1.5 3.8-2 1.4a11.6 11.6 0 0 0 5.3 5.3l1.4-2 3.8 1.5v3a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.4 5.8a2 2 0 0 1 2-2.2z"/></symbol>' +
        '<symbol id="i-redpacket" viewBox="0 0 24 24"><rect x="5" y="3.6" width="14" height="16.8" rx="2"/><path d="M5 8.6c2.9 1.8 6.1 1.8 9 0"/><circle cx="12" cy="13.4" r="2.2"/></symbol>' +
        '<symbol id="i-card" viewBox="0 0 24 24"><rect x="3.4" y="6" width="17.2" height="12" rx="2"/><path d="M3.4 10h17.2"/><path d="M16.4 14.4h2.4"/></symbol>' +
        '<symbol id="i-setting" viewBox="0 0 24 24"><path d="M12 3.6 14 4l1.4 1.9 2.1-.5 1.6 1.6-.5 2.1L20.4 12l-.5 2.1.5 2.1-1.6 1.6-2.1-.5L14 20l-2 .4"/><circle cx="12" cy="12" r="3"/></symbol>' +
        '<symbol id="i-bell" viewBox="0 0 24 24"><path d="M12 4a6 6 0 0 1 6 6v4l1.6 2.4H4.4L6 14v-4a6 6 0 0 1 6-6z"/><path d="M10 19.4a2 2 0 0 0 4 0"/></symbol>' +
        '<symbol id="i-play" viewBox="0 0 24 24"><path d="M8.4 5.6 18 12l-9.6 6.4z"/></symbol>' +
        '<symbol id="i-arrow-up" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M12 15.6V8.4M8.8 11.2 12 8l3.2 3.2"/></symbol>' +
        '<symbol id="i-lens" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.4"/><circle cx="12" cy="12" r="3"/><path d="M12 4.6V2.4M19.4 12h2.2M12 19.4v2.2M4.6 12H2.4"/></symbol>' +
        '<symbol id="i-flash" viewBox="0 0 24 24"><path d="M13.4 3 6.6 13h4.8l-1.6 8 7.6-10.6h-5z"/></symbol>' +
        '<symbol id="i-coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M9.4 8.6h5.2M9.4 11.6h5.2M12 11.6v4.2M9.8 15.8h4.4"/></symbol>' +
        '<symbol id="i-lock" viewBox="0 0 24 24"><rect x="5.5" y="10" width="13" height="9.5" rx="1.8"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/><circle cx="12" cy="14.5" r="1.3" fill="currentColor" stroke="none"/></symbol>' +
        '</svg>';
    document.body.insertAdjacentHTML('afterbegin', SUN_ICONS);

    /* ---------- 常用小工具 ---------- */
    window.$sun = function (sel, el) { return (el || document).querySelector(sel); };
    window.$$sun = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
    window.sunPrice = function (num) {
        return '¥' + Number(num).toLocaleString('zh-CN');
    };

    /* ---------- localStorage 封装 ---------- */
    window.sunStore = {
        get: function (key, def) {
            try {
                var raw = localStorage.getItem(key);
                return raw == null ? def : JSON.parse(raw);
            } catch (err) {
                return def;
            }
        },
        set: function (key, val) {
            localStorage.setItem(key, JSON.stringify(val));
        },
        remove: function (key) {
            localStorage.removeItem(key);
        }
    };

    /* ---------- 启动时恢复已保存的主题（我的-设置中切换） ---------- */
    if (window.sunStore.get('sun_theme', false)) {
        document.documentElement.classList.add('sun_dark');
    }

    /* ---------- Toast 轻提示 ---------- */
    var sunToastTimer = null;
    window.sunToast = function (msg) {
        var box = $sun('#sunToast');
        if (!box) return;
        box.textContent = msg;
        box.classList.add('on');
        clearTimeout(sunToastTimer);
        sunToastTimer = setTimeout(function () {
            box.classList.remove('on');
        }, 1800);
    };

    /* ---------- file:// 直开提示（此时走 js/fallback.js 内置数据） ---------- */
    if (location.protocol === 'file:') {
        setTimeout(function () {
            window.sunToast('离线模式：已加载内置数据，建议用 Live Server 预览');
        }, 900);
    }

    /* ---------- 返回顶部（滚动显隐 + 平滑滚动） ---------- */
    var sunTopBtn = $sun('#sunTop');
    if (sunTopBtn) {
        window.addEventListener('scroll', function () {
            sunTopBtn.classList.toggle('on', window.scrollY > 320);
        }, { passive: true });
        sunTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- 底部导航当前页高亮 ---------- */
    var curTab = document.body.getAttribute('data-tab');
    if (curTab) {
        var tabEl = $sun('.sun_tab[data-tab="' + curTab + '"]');
        if (tabEl) tabEl.classList.add('on');
    }

    /* ---------- 图片懒加载（IntersectionObserver + 骨架屏） ---------- */
    window.sunLazy = function (scope) {
        var imgs = $$sun('img[data-src]', scope || document);
        if (!('IntersectionObserver' in window)) {
            imgs.forEach(function (img) {
                img.src = img.getAttribute('data-src');
                img.classList.add('sun_img_on');
                var sk = img.parentElement && img.parentElement.querySelector('.sun_sk');
                if (sk) sk.remove();
            });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var img = entry.target;
                img.src = img.getAttribute('data-src');
                img.addEventListener('load', function () {
                    img.classList.add('sun_img_on');
                    var sk = img.parentElement && img.parentElement.querySelector('.sun_sk');
                    if (sk) sk.remove();
                });
                io.unobserve(img);
            });
        }, { rootMargin: '60px' });
        imgs.forEach(function (img) { io.observe(img); });
    };

    /* ---------- 成色角标：9新 + B（真机：深蓝底数字 + 橙底等级） ---------- */
    window.sunCondBadge = function (g) {
        if (!g.cond) return '';
        return '<span class="sun_cond"><b>' + g.cond + '</b>' +
            (g.grade ? '<s>新</s><em>' + g.grade + '</em>' : '<s>新</s>') +
            '</span>';
    };

    /* ---------- 渲染商品卡片（首页瀑布流 / 精选推荐 / 收藏复用） ---------- */
    window.sunGoodsCard = function (g, extraClass) {
        var chips = (g.tags || []).map(function (t) {
            return '<span class="sun_chip' + (t === '在仓直发' ? ' sun_chip_red' : '') + '">' + t + '</span>';
        }).join('');
        var promo = g.promo ? '<span class="sun_promo">' + g.promo + '</span>' : '';
        var desc = g.desc
            ? '<p class="sun_goods_desc">' + g.desc + '</p>'
            : '';
        var hot = g.hot
            ? '<p class="sun_goods_wants"><svg class="sun_icon"><use href="#i-fire"/></svg>' + g.hot + '</p>'
            : '';
        return '' +
            '<a class="sun_goods_card ' + (extraClass || '') + '" href="detail.html?id=' + g.id + '">' +
            '  <div class="sun_goods_imgwrap"><div class="sun_sk"></div><img data-src="' + g.img + '" alt="' + g.title + '"></div>' +
            '  <div class="sun_goods_body">' +
            '    <h3 class="sun_goods_title">' + sunCondBadge(g) + g.title + '</h3>' +
            desc +
            '    <div class="sun_goods_meta"><span class="sun_price sun_price_md">' + g.price + '</span>' + promo + '</div>' +
            (chips ? '    <div class="sun_goods_tags">' + chips + '</div>' : '') +
            hot +
            '  </div>' +
            '</a>';
    };

    /* ---------- 数字滚动（价格 / 统计卡复用） ---------- */
    window.sunCountUp = function (el, to, dur) {
        if (!el) return;
        dur = dur || 760;
        var t0 = performance.now();
        (function step(now) {
            var p = Math.min(1, (now - t0) / dur);
            var v = Math.round(to * (1 - Math.pow(1 - p, 3)));
            el.textContent = v.toLocaleString('zh-CN');
            if (p < 1) requestAnimationFrame(step);
        })(t0);
    };

    /* ---------- 底部弹层：点遮罩或关闭按钮收起 ---------- */
    window.sunSheet = {
        bind: function (mask, closeBtn) {
            if (!mask) return;
            if (closeBtn) {
                closeBtn.addEventListener('click', function () { mask.classList.remove('on'); });
            }
            mask.addEventListener('click', function (e) {
                if (e.target === mask) mask.classList.remove('on');
            });
        }
    };

    /* ---------- AI 助手悬浮球：拖拽 + 松手吸边 ---------- */
    (function sunBindAiDrag() {
        var ai = $sun('#sunAi');
        if (!ai) return;
        var dragging = false, moved = 0, sx = 0, sy = 0, ox = 0, oy = 0;
        ai.addEventListener('click', function (e) {
            /* 拖拽松手不触发跳转（moved>6 视为拖动），否则跳转 AI 智能客服页 */
            if (moved > 6) { e.preventDefault(); return; }
            window.location.href = 'ai.html';
        });
        ai.addEventListener('pointerdown', function (e) {
            dragging = true;
            moved = 0;
            sx = e.clientX; sy = e.clientY;
            ox = ai.offsetLeft; oy = ai.offsetTop;
            ai.setPointerCapture(e.pointerId);
            ai.style.transition = 'none';
        });
        ai.addEventListener('pointermove', function (e) {
            if (!dragging) return;
            var dx = e.clientX - sx, dy = e.clientY - sy;
            moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
            ai.style.left = (ox + dx) + 'px';
            ai.style.top = (oy + dy) + 'px';
            ai.style.right = 'auto';
            ai.style.bottom = 'auto';
        });
        ai.addEventListener('pointerup', function () {
            if (!dragging) return;
            dragging = false;
            ai.style.transition = '';
            var toRight = (ai.offsetLeft + ai.offsetWidth / 2) > window.innerWidth / 2;
            ai.style.left = 'auto';
            ai.style.right = toRight ? '10px' : 'auto';
            ai.style.bottom = (window.innerHeight - ai.offsetTop - ai.offsetHeight) + 'px';
            ai.style.top = 'auto';
        });
    })();
})();
