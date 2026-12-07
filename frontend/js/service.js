/* ==========================================================================
   24001010513 孙立豪 服务页脚本 service.js
   数据来自 mock 接口 data/service.json
   效果①入口点击平滑滚动 ②滚动 scroll-spy 反向高亮入口 ③章节进场淡入
   ④品牌店横滑卡片 pointer 拖拽 ⑤更多门店底部弹层 ⑥店长联系一键复制
   ========================================================================== */
(function () {
    'use strict';

    var d = null;

    /* ---------------- 章节渲染 ---------------- */
    function storeCard(s, i, withMore) {
        return '<div class="sun_svc_store">' +
            '<div class="sun_svc_store_img"><img src="' + s.img + '" alt="' + s.name + '"></div>' +
            '<div class="sun_svc_store_body">' +
            '  <div class="sun_svc_store_head"><h3>' + s.name + '</h3>' +
            (withMore ? '<button class="sun_svc_more" type="button" data-more="' + i +
                '">更多门店<svg class="sun_icon"><use href="#i-chevron"/></svg></button>' : '') +
            '  </div>' +
            '  <p>营业时间: ' + s.hours + '</p>' +
            '  <p class="sun_svc_addr">' + s.dist + '<i>|</i>' + s.addr +
            '<svg class="sun_icon"><use href="#i-chevron"/></svg></p>' +
            '</div></div>';
    }

    function sheetStore(s) {
        return '<div class="sun_svc_sheet_store"><img src="' + s.img + '" alt="' + s.name + '">' +
            '<div><strong>' + s.name + '</strong>' +
            '<p>营业时间 ' + s.hours + '</p><p>' + s.dist + ' ｜ ' + s.addr + '</p></div></div>';
    }

    function secHead(sec) {
        return '<div class="sun_svc_sec" id="' + sec.id + '"><h2><span>' + sec.no + '</span><i>/</i>' +
            '<em>' + sec.title + '</em></h2><p>' + sec.sub + '</p></div>';
    }

    function renderSections() {
        var sec = d.sections;
        var html = '';

        /* 01 转转品牌店 */
        html += secHead(sec[0]);
        html += '<div class="sun_svc_tip"><img src="' + d.tip.avatar + '" alt="店长">' +
            '<span>' + d.tip.text + '</span>' +
            '<button type="button" data-contact="wechat" aria-label="微信联系"><svg class="sun_icon"><use href="#i-wechat"/></svg></button>' +
            '<button type="button" data-contact="phone" aria-label="电话联系"><svg class="sun_icon"><use href="#i-call"/></svg></button></div>';
        html += d.stores.map(function (s, i) { return storeCard(s, i, i === 0); }).join('');
        html += '<div class="sun_svc_acts">' + d.storeActs.map(function (a) {
            return '<div class="sun_svc_act"><strong>' + a.title + '</strong><span>' + a.sub +
                '</span><img src="' + a.img + '" alt="' + a.title + '"></div>';
        }).join('') + '</div>';
        html += '<div class="sun_svc_brands" id="sunSvcBrands">' + d.brandStores.map(function (b) {
            return '<a class="sun_svc_brand" href="category.html"><img src="' + b.img + '" alt="' + b.name +
                '"><b>' + b.tag + '</b><em><svg class="sun_icon"><use href="#i-flash"/></svg></em>' +
                '<s>' + b.name + '</s></a>';
        }).join('') + '</div>';

        /* 02 售后保障 */
        html += secHead(sec[1]);
        html += '<div class="sun_svc_rules">' + d.afterRules.map(function (r, i) {
            return '<div class="sun_svc_rule"><i><svg class="sun_icon"><use href="#' +
                ['i-shield', 'i-return', 'i-wallet', 'i-check'][i] + '"/></svg></i>' +
                '<div><strong>' + r.title + '</strong><span>' + r.desc + '</span></div>' +
                '<svg class="sun_icon" style="width:14px;height:14px;color:var(--sun-sub)"><use href="#i-chevron"/></svg></div>';
        }).join('') + '</div>';

        /* 03 上门服务 */
        html += secHead(sec[2]);
        html += '<div class="sun_svc_home">' + d.homeServices.map(function (h) {
            return '<div class="sun_svc_home_item"><i><svg class="sun_icon"><use href="#' + h.icon +
                '"/></svg></i><strong>' + h.title + '</strong><span>' + h.desc + '</span></div>';
        }).join('') + '</div>';

        $sun('#svcMain').innerHTML = html;
    }

    /* ---------------- 效果①：入口点击平滑滚动到章节 ---------------- */
    function renderEntries(entries) {
        $sun('#sunSvcEntries').innerHTML = entries.map(function (e) {
            return '<button class="sun_svc_entry" type="button" data-anchor="' + e.anchor +
                '"><svg class="sun_icon"><use href="#' + e.icon + '"/></svg><span>' + e.name + '</span></button>';
        }).join('');
        $sun('#sunSvcEntries').addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_svc_entry');
            if (!btn) return;
            var target = document.getElementById(btn.getAttribute('data-anchor'));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 10, behavior: 'smooth' });
                setActive(btn.getAttribute('data-anchor'));
            }
        });
    }

    /* ---------------- 效果②：scroll-spy 反向高亮 ---------------- */
    function setActive(id) {
        $$sun('.sun_svc_entry').forEach(function (b) {
            b.classList.toggle('on', b.getAttribute('data-anchor') === id);
        });
    }

    function bindSpy() {
        var secs = d.sections.map(function (s) { return document.getElementById(s.id); });
        window.addEventListener('scroll', function () {
            var y = window.scrollY + 140, cur = secs[0].id;
            secs.forEach(function (el) { if (el.offsetTop <= y) cur = el.id; });
            setActive(cur);
        }, { passive: true });
    }

    /* ---------------- 效果③：章节与卡片进场淡入 ---------------- */
    function bindReveal() {
        var items = $$sun('.sun_svc_sec, .sun_svc_store, .sun_svc_acts, .sun_svc_rules, .sun_svc_home');
        if (!('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add('sun_fadeup');
                io.unobserve(en.target);
            });
        }, { rootMargin: '-40px' });
        items.forEach(function (el) { io.observe(el); });
    }

    /* ---------------- 效果④：品牌店横滑卡片 pointer 拖拽 ---------------- */
    function bindDragRail() {
        var rail = $sun('#sunSvcBrands');
        if (!rail) return;
        var down = false, startX = 0, startLeft = 0, travel = 0;
        rail.addEventListener('pointerdown', function (e) {
            down = true;
            travel = 0;
            startX = e.clientX;
            startLeft = rail.scrollLeft;
            rail.classList.add('dragging');
            rail.setPointerCapture(e.pointerId);
        });
        rail.addEventListener('pointermove', function (e) {
            if (!down) return;
            var dx = e.clientX - startX;
            travel = Math.max(travel, Math.abs(dx));
            rail.scrollLeft = startLeft - dx;
        });
        ['pointerup', 'pointercancel'].forEach(function (type) {
            rail.addEventListener(type, function () {
                down = false;
                rail.classList.remove('dragging');
            });
        });
        /* 拖拽后抑制误触发的点击跳转 */
        rail.addEventListener('click', function (e) {
            if (travel > 8) { e.preventDefault(); travel = 0; }
        });
    }

    /* ---------------- 效果⑤：更多门店底部弹层 ---------------- */
    function bindStoreSheet() {
        var mask = $sun('#sunStoreMask');
        sunSheet.bind(mask, $sun('#sunStoreClose'));
        $sun('#sunStoreSheet').innerHTML = d.stores.map(sheetStore).join('');
        $sun('#svcMain').addEventListener('click', function (e) {
            if (e.target.closest('[data-more]')) mask.classList.add('on');
        });
    }

    /* ---------------- 效果⑥：店长联系方式 ---------------- */
    function bindContact() {
        var map = { wechat: 'zz_service_24001010513', phone: '400-836-0010' };
        $sun('#svcMain').addEventListener('click', function (e) {
            var btn = e.target.closest('[data-contact]');
            if (!btn) return;
            var key = btn.getAttribute('data-contact');
            var text = map[key];
            if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () { });
            sunToast((key === 'wechat' ? '店长微信 ' : '服务热线 ') + text + '（已复制）');
        });
    }

    /* ---------------- 初始化：请求服务数据接口 ---------------- */
    sunRequest('data/service.json').then(function (res) {
        d = res;
        $sun('#sunSvcTitle').innerHTML = d.title +
            '<i class="sun_svc_badge"><svg class="sun_icon"><use href="#i-flash"/></svg></i>';
        $sun('#sunSvcSlogan').innerHTML = d.slogan.join('<br>');
        renderSections();
        renderEntries(d.entries);
        bindSpy();
        bindReveal();
        bindDragRail();
        bindStoreSheet();
        bindContact();
        setActive(d.sections[0].id);
    }).catch(function (err) {
        $sun('#svcMain').innerHTML = '<p class="sun_error_row">服务数据加载失败：' + err.message + '</p>';
    });
})();
