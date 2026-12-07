/* ==========================================================================
   24001010513 孙立豪 —— 全部分类页脚本 category.js
   效果①：左侧一级分类点击 → 右侧平滑滚动到对应分组
   效果②：右侧滚动 scroll-spy → 左侧一级分类自动高亮
   效果③：分组进入视口淡入   效果④：图片懒加载（IntersectionObserver）
   数据接口：fetch('data/category.json')
   ========================================================================== */
(function () {
    'use strict';

    var side, main, groups = [];

    function renderBanner(b) {
        $sun('#sunCatBanner').innerHTML =
            '<img src="' + b.img + '" alt="质检工程师">' +
            '<span>' + b.text + '</span>' +
            '<svg class="sun_icon"><use href="#i-play"/></svg>';
    }

    function renderSide(list) {
        side.innerHTML = list.map(function (c, i) {
            return '<a class="sun_side_item' + (i === 0 ? ' on' : '') + '" data-id="' + c.id + '" href="#g-' + c.id + '">' + c.name + '</a>';
        }).join('');
        // 效果①：点击左侧 → 右侧滚动定位
        side.addEventListener('click', function (e) {
            var a = e.target.closest('.sun_side_item');
            if (!a) return;
            e.preventDefault();
            var target = document.getElementById('g-' + a.getAttribute('data-id'));
            if (!target) return;
            setActive(a.getAttribute('data-id'));
            main.scrollTo({ top: target.offsetTop - main.offsetTop - 4, behavior: 'smooth' });
        });
    }

    /* 条目渲染：图片款 / 品牌文字 logo 款 / 图书封面款 */
    function itemNode(it) {
        var box;
        if (it.type === 'brand') {
            box = '<i class="sun_brand_logo" style="--bc:' + it.bg + ';--bf:' + it.fg + ';--bs:' + it.fs + 'px">' + it.logo + '</i>';
        } else if (it.type === 'book') {
            box = '<i class="sun_book_cover" style="--bc:' + it.bg + '">' + it.name + '</i>';
        } else {
            box = '<i><img data-src="' + it.img + '" alt="' + it.name + '"></i>';
        }
        return '<a class="sun_cat_item" href="' + it.link + '">' + box + '<span>' + it.name + '</span></a>';
    }

    function renderMain(groupsMap, side) {
        var html = side.map(function (c) {
            var gs = groupsMap[c.id] || [];
            return '<section class="sun_cat_group" id="g-' + c.id + '" data-id="' + c.id + '">' +
                gs.map(function (g) {
                    return '<h2>' + g.title + '</h2><div class="sun_cat_grid">' +
                        g.items.map(itemNode).join('') +
                        '</div>';
                }).join('') +
                '</section>';
        }).join('');
        html += '<p class="sun_cat_hint"><svg class="sun_icon"><use href="#i-arrow-up"/></svg>上拉继续浏览 <b>品牌</b></p>';
        main.innerHTML = html;
        groups = $$sun('.sun_cat_group', main);
        sunLazy(main);
    }

    function setActive(id) {
        $$sun('.sun_side_item', side).forEach(function (n) {
            var on = n.getAttribute('data-id') === id;
            n.classList.toggle('on', on);
            if (on) n.scrollIntoView({ block: 'nearest' });
        });
    }

    /* 效果②：右侧滚动联动左侧 */
    function bindSpy() {
        var ticking = false;
        main.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                var top = main.scrollTop + 8;
                var cur = groups[0];
                groups.forEach(function (g) { if (g.offsetTop - main.offsetTop <= top) cur = g; });
                if (cur) setActive(cur.getAttribute('data-id'));
                ticking = false;
            });
        }, { passive: true });
    }

    /* 效果③：分组淡入 */
    function bindReveal() {
        if (!('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add('sun_fadeup');
                    io.unobserve(en.target);
                }
            });
        }, { root: main, rootMargin: '0px 0px -10% 0px' });
        groups.forEach(function (g) { io.observe(g); });
    }

    sunRequest('data/category.json').then(function (d) {
        side = $sun('#sunCatSide');
        main = $sun('#sunCatMain');
        renderBanner(d.banner);
        renderSide(d.side);
        renderMain(d.groups, d.side);
        bindSpy();
        bindReveal();

        // 支持 index.html 宫格带 ?cat=phone 直接定位到对应分类
        var m = /[?&]cat=([a-z]+)/.exec(location.search);
        if (m) {
            var t = document.getElementById('g-' + m[1]);
            if (t) {
                setActive(m[1]);
                main.scrollTop = t.offsetTop - main.offsetTop - 4;
            }
        }
    }).catch(function (err) {
        $sun('#sunCatMain').innerHTML = '<p class="sun_error_row">分类数据加载失败：' + err.message + '</p>';
    });
})();
