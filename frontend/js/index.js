/* ==========================================================================
   24001010513 孙立豪 —— 首页脚本 index.js
   效果①：搜索热词竖向轮播   效果②：一级频道切换（带骨架屏）
   效果③：瀑布流图片懒加载   效果④：IntersectionObserver 上滑自动加载更多
   效果⑤：AI 助手悬浮球拖拽吸边   效果⑥：返回顶部（base.js）
   数据接口：fetch('data/home.json')
   ========================================================================== */
(function () {
    'use strict';

    var PAGE_SIZE = 6;
    var state = { chan: 'reco', all: [], shown: 0, ad: null, loading: false };

    /* ---------------- 效果①：搜索热词竖向轮播 ---------------- */
    function startHotWords(words) {
        var el = $sun('#sunHotWord');
        if (!el || words.length < 2) return;
        var i = 0;
        setInterval(function () {
            el.style.transform = 'translateY(-22px)';
            el.style.opacity = '0';
            setTimeout(function () {
                i = (i + 1) % words.length;
                el.textContent = words[i];
                el.style.transition = 'none';
                el.style.transform = 'translateY(22px)';
                // 下一帧恢复过渡，形成向上滚入的循环
                requestAnimationFrame(function () {
                    el.style.transition = '';
                    el.style.transform = 'translateY(0)';
                    el.style.opacity = '1';
                });
            }, 420);
        }, 3200);
    }

    /* ---------------- 一级频道 ---------------- */
    function renderChannels(list) {
        var box = $sun('#sunChannel');
        box.innerHTML = list.map(function (c) {
            return '<a class="sun_chan' + (c.id === state.chan ? ' on' : '') + '" data-chan="' + c.id + '" href="#sunFeed">' +
                '<img src="' + c.icon + '" alt="' + c.name + '"><span>' + c.name + '</span></a>';
        }).join('');
        box.addEventListener('click', function (e) {
            var a = e.target.closest('.sun_chan');
            if (!a) return;
            e.preventDefault();
            var id = a.getAttribute('data-chan');
            if (id === state.chan) return;
            $$sun('.sun_chan', box).forEach(function (n) { n.classList.toggle('on', n === a); });
            state.chan = id;
            document.body.setAttribute('data-tab', id);
            loadFeed(true);
            $sun('#sunFeed').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    /* ---------------- 分类宫格（两行） ---------------- */
    function renderCats(rows) {
        var html = rows.reduce(function (a, r) { return a.concat(r); }, [])
            .map(function (c) {
                return '<a class="sun_cat" href="' + c.link + '"><i><img src="' + c.img + '" alt="' + c.name + '"></i><span>' + c.name + '</span></a>';
            });
        // 宫格按「先第一行、再第二行」给出，这里重排成横向滚动时的列顺序
        var colCount = rows[0].length;
        var ordered = [];
        for (var i = 0; i < colCount; i++) {
            ordered.push(html[i], html[colCount + i]);
        }
        $sun('#sunCats').innerHTML = ordered.join('');
    }

    /* ---------------- 转转回收卡 ---------------- */
    function renderRecycle(r) {
        var p = r.phone;
        $sun('#sunRecycle').innerHTML =
            '<h2 class="sun_rc_head">' + r.title + '<svg class="sun_icon"><use href="#i-chevron"/></svg></h2>' +
            '<div class="sun_rc_row">' +
            '  <div class="sun_rc_main">' +
            '    <div class="sun_rc_prod"><i><img src="' + p.img + '" alt="' + p.name + '"><em class="sun_rc_corner">' + p.corner + '</em></i>' +
            '      <div><div class="sun_rc_name"><b>' + p.name + '</b><s class="sun_rc_change">' + p.tag + '</s></div>' +
            '      <div class="sun_price sun_rc_price">' + p.price + '</div></div></div>' +
            '    <p class="sun_rc_desc">' + p.desc + '</p>' +
            '  </div>' +
            r.tiles.map(function (t) {
                return '<a class="sun_rc_tile" href="' + t.link + '">' +
                    (t.badge ? '<em>' + t.badge + '</em>' : '') +
                    '<img src="' + t.img + '" alt="' + t.name + '"><span>' + t.name + '</span></a>';
            }).join('') +
            '</div>';
    }

    /* ---------------- 广告卡（混排在瀑布流中） ---------------- */
    function adCard(ad) {
        return '<a class="sun_ad" href="' + ad.link + '">' +
            '<div class="sun_goods_imgwrap" style="aspect-ratio:3/4"><div class="sun_sk"></div><img data-src="' + ad.img + '" alt="' + ad.title + '"></div>' +
            '<div class="sun_ad_txt">' +
            '  <h3>冬季潮流<br>风向标</h3>' +
            '  <p class="sun_ad_year">' + ad.year + '</p>' +
            '  <span class="sun_ad_brand">' + ad.brand + '</span><br>' +
            '  <span class="sun_ad_line">' + ad.line + '</span>' +
            '  <span class="sun_ad_btn">' + ad.btn + '<svg class="sun_icon"><use href="#i-chevron"/></svg></span>' +
            '</div></a>';
    }

    /* ---------------- 当前频道的数据源 ---------------- */
    function chanList() {
        if (state.chan === 'reco') return state.all;
        return state.all.filter(function (g) { return g.cat === state.chan; });
    }

    /* ---------------- 效果②③④：瀑布流渲染 + 懒加载 + 自动加载更多 ---------------- */
    function loadFeed(reset) {
        var box = $sun('#sunFeed');
        var moreBtn = $sun('#sunLoadMore');
        if (reset) {
            state.shown = 0;
            box.innerHTML = '<div class="sun_goods_card"><div class="sun_goods_imgwrap"><div class="sun_sk"></div></div>' +
                '<div class="sun_goods_body"><div class="sun_sk" style="position:static;height:14px"></div></div></div>'.repeat(4);
            setTimeout(function () { paint(box, moreBtn); }, 260);
            return;
        }
        paint(box, moreBtn);
    }

    function paint(box, moreBtn) {
        var list = chanList();
        var next = list.slice(state.shown, state.shown + PAGE_SIZE);
        if (state.shown === 0) {
            var html = '';
            next.forEach(function (g, i) {
                html += sunGoodsCard(g);
                if (i === 0 && state.ad) html += adCard(state.ad);   // 广告卡混排在首位之后
            });
            box.innerHTML = html;
        } else {
            next.forEach(function (g) { box.insertAdjacentHTML('beforeend', sunGoodsCard(g)); });
        }
        state.shown += next.length;
        sunLazy(box);
        var left = list.length - state.shown;
        moreBtn.textContent = left > 0 ? '加载更多（剩余 ' + left + ' 件）' : '没有更多了';
        moreBtn.disabled = left <= 0;
        $sun('#sunFeedMore').textContent = left > 0 ? '上拉加载更多' : '— 已经到底啦 —';
        box.parentElement.classList.remove('sun_fadeup');
        void box.offsetWidth;
        box.classList.add('sun_fadeup');
    }

    function bindInfinite() {
        var moreBtn = $sun('#sunLoadMore');
        var sentinel = $sun('#sunFeedMore');
        moreBtn.addEventListener('click', function () {
            if (moreBtn.disabled || state.loading) return;
            state.loading = true;
            moreBtn.textContent = '加载中…';
            setTimeout(function () {
                loadFeed(false);
                state.loading = false;
            }, 420);
        });
        // 效果④：滚动到哨兵自动触发
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) moreBtn.click();
            }, { rootMargin: '120px' }).observe(sentinel);
        }
    }

    /* ---------------- 初始化：优先请求后端接口，失败回退本地 json ---------------- */
    var useBackend = (location.protocol === 'http:' || location.protocol === 'https:');

    // 后端商品列表（MySQL slh_product）成功后，用其覆盖首页商品瀑布流
    function hydrateFromBackend() {
        return slhApi('slh_products?size=50').then(function (resp) {
            // 接口返回 { list: [...], total, page, size }
            var goods = Array.isArray(resp) ? resp : (resp.list || []);
            if (goods.length) {
                console.log('[首页] 已使用后端 MySQL 商品数据，共', goods.length, '条');
                state.all = goods;
                return true;
            }
            return false;
        }).catch(function (e) {
            console.warn('[首页] 后端商品接口不可用，回退本地 json:', e.message);
            return false;
        });
    }

    sunRequest('data/home.json').then(function (d) {
        state.ad = d.ad;
        startHotWords(d.hotWords);
        renderChannels(d.channels);
        renderCats(d.catRows);
        renderRecycle(d.recycle);

        // 本地 json 商品数据先兜底渲染
        state.all = d.goods;
        loadFeed(true);
        bindInfinite();

        // http(s) 环境下再请求后端接口，拿到后用真实数据库商品覆盖
        if (useBackend) {
            hydrateFromBackend().then(function (ok) {
                if (ok) {
                    // 重新加载第一页（清空现有瀑布流）
                    state.page = 0;
                    state.done = false;
                    var feed = $sun('#sunFeed');
                    feed.innerHTML = '';
                    loadFeed(true);
                    bindInfinite();
                }
            });
        }
    }).catch(function (err) {
        $sun('#sunFeed').innerHTML = '<p class="sun_error_row">首页数据加载失败：' + err.message + '</p>';
    });
})();
