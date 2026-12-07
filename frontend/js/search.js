/* ==========================================================================
   24001010513 孙立豪 —— 搜索页脚本 search.js
   效果①：搜索范围自定义下拉   效果②：历史搜索 localStorage 增删 + 清空
   效果③：历史词超过两行的展开/收起   效果④：输入实时联想
   效果⑤：结果多字段排序筛选   效果⑥：结果图片懒加载
   数据接口：fetch('data/search.json')
   ========================================================================== */
(function () {
    'use strict';

    var HIS_KEY = 'sun_search_history';
    var data = null, scopeIdx = 0, sortKey = 'reco';

    /* ---------------- 效果①：搜索范围下拉 ---------------- */
    function bindScope() {
        var box = $sun('#sunScope'), menu = $sun('#sunScopeMenu');
        menu.innerHTML = data.scopes.map(function (s, i) {
            return '<li' + (i === 0 ? ' class="on"' : '') + ' data-i="' + i + '">' + s + '</li>';
        }).join('');
        box.addEventListener('click', function (e) {
            var li = e.target.closest('li');
            if (li) {
                scopeIdx = +li.getAttribute('data-i');
                $sun('#sunScopeTxt').textContent = data.scopes[scopeIdx];
                $$sun('li', menu).forEach(function (n) { n.classList.toggle('on', n === li); });
            }
            box.classList.toggle('open');
            e.stopPropagation();
        });
        document.addEventListener('click', function () { box.classList.remove('open'); });
    }

    /* ---------------- 效果②③：历史搜索 ---------------- */
    function history() { return sunStore.get(HIS_KEY, data.history); }

    function renderHistory() {
        var box = $sun('#sunHistory');
        var list = history();
        if (!list.length) {
            box.innerHTML = '<p class="sun_word" style="background:transparent;color:#b6babf">暂无搜索历史</p>';
            return;
        }
        box.innerHTML = list.map(function (w) {
            return '<a class="sun_word" href="#" data-w="' + w + '">' + w + '</a>';
        }).join('') + '<button class="sun_word_expand" id="sunHisExpand" type="button" aria-label="展开"><svg class="sun_icon"><use href="#i-chevron-d"/></svg></button>';

        // 超过两行才显示展开按钮
        var btn = $sun('#sunHisExpand');
        btn.hidden = box.scrollHeight <= 84;
        btn.addEventListener('click', function () { box.classList.toggle('open'); });
        box.addEventListener('click', function (e) {
            var a = e.target.closest('.sun_word');
            if (!a || !a.getAttribute('data-w')) return;
            e.preventDefault();
            doSearch(a.getAttribute('data-w'));
        });
    }

    function addHistory(word) {
        var list = history().filter(function (w) { return w !== word; });
        list.unshift(word);
        sunStore.set(HIS_KEY, list.slice(0, 12));
    }

    function bindClear() {
        $sun('#sunClearHis').addEventListener('click', function () {
            sunStore.set(HIS_KEY, []);
            renderHistory();
            sunToast('已清空搜索历史');
        });
    }

    /* ---------------- 推荐搜索 + 品类榜单 ---------------- */
    function renderWords() {
        $sun('#sunRecommend').innerHTML = data.recommend.map(function (w) {
            return '<a class="sun_word" href="#" data-w="' + w + '">' + w + '</a>';
        }).join('');
        $sun('#sunRecommend').addEventListener('click', function (e) {
            var a = e.target.closest('.sun_word');
            if (!a) return;
            e.preventDefault();
            doSearch(a.getAttribute('data-w'));
        });
        $sun('#sunBoards').innerHTML = data.boards.map(function (b) {
            return '<section class="sun_board"><h2>' + b.title + '</h2><div class="sun_board_cards">' +
                b.items.map(function (it) {
                    return '<a class="sun_board_card" href="' + it.link + '"><i><img data-src="' + it.img + '" alt="' + it.name + '"></i><span>' + it.name + '</span></a>';
                }).join('') + '</div></section>';
        }).join('');
        sunLazy($sun('#sunBoards'));
    }

    /* ---------------- 效果④：输入实时联想 ---------------- */
    function bindInput() {
        var q = $sun('#sunQ');
        q.addEventListener('input', function () {
            var kw = q.value.trim();
            if (!kw) { showPanel(); return; }
            doSearch(kw, true);
        });
        q.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') doSearch(q.value.trim());
        });
        $sun('#sunCancel').addEventListener('click', function () {
            q.value = '';
            showPanel();
        });
    }

    function showPanel() {
        $sun('#sunResult').hidden = true;
        $sun('#sunPanel').hidden = false;
    }

    /* ---------------- 效果⑤：搜索与排序 ---------------- */
    function doSearch(kw, quiet) {
        if (!kw) return;
        $sun('#sunQ').value = kw;
        if (!quiet) addHistory(kw);
        var hits = data.results.filter(function (g) {
            return (g.title + g.desc + (g.tags || []).join('')).toLowerCase().indexOf(kw.toLowerCase()) > -1;
        });
        if (!quiet) renderHistory();

        var panel = $sun('#sunPanel'), result = $sun('#sunResult');
        panel.hidden = true;
        result.hidden = false;
        $sun('#sunResultHead').innerHTML =
            '<span>' + data.scopes[scopeIdx] + ' · 共 <b>' + hits.length + '</b> 件相关商品</span>';
        $sun('#sunResultList').innerHTML = hits.length
            ? hits.map(function (g) { return sunGoodsCard(g); }).join('')
            : '<p class="sun_error_row">没有找到「' + kw + '」相关商品，为你推荐</p>' +
              data.results.slice(0, 8).map(function (g) { return sunGoodsCard(g); }).join('');
        sunLazy(result);

        if (hits.length) {
            var sorts = [['reco', '综合'], ['new', '最新'], ['price', '价格从低到高']];
            $sun('#sunResultHead').insertAdjacentHTML('afterend',
                '<div class="sun_filter" id="sunFilter">' + sorts.map(function (s, i) {
                    return '<button data-k="' + s[0] + '"' + (i === 0 ? ' class="on"' : '') + '>' + s[1] + '</button>';
                }).join('') + '</div>');
            $sun('#sunFilter').addEventListener('click', function (e) {
                var b = e.target.closest('button');
                if (!b) return;
                sortKey = b.getAttribute('data-k');
                $$sun('button', this).forEach(function (n) { n.classList.toggle('on', n === b); });
                var arr = hits.slice();
                if (sortKey === 'price') arr.sort(function (a, c) { return a.price - c.price; });
                if (sortKey === 'new') arr.sort(function (a, c) { return c.id - a.id; });
                $sun('#sunResultList').innerHTML = arr.map(function (g) { return sunGoodsCard(g); }).join('');
                sunLazy($sun('#sunResultList'));
            });
        }
    }

    /* ---------------- 初始化 ---------------- */
    sunRequest('data/search.json').then(function (d) {
        data = d;
        bindScope();
        renderHistory();
        renderWords();
        bindClear();
        bindInput();
        $sun('#sunQ').placeholder = d.placeholder;

        var m = /[?&]kw=([^&]+)/.exec(location.search);
        if (m) doSearch(decodeURIComponent(m[1]));
    }).catch(function (err) {
        $sun('#sunPanel').innerHTML = '<p class="sun_error_row">搜索数据加载失败：' + err.message + '</p>';
    });
})();
