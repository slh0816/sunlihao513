/* ==========================================================================
   24001010513 孙立豪 我要卖表单脚本 post.js
   数据来自 mock 接口 data/publish.json
   效果①图片上传即时预览(FileReader) ②分类点选 ③标题字数统计
   ④价格与同款参考价实时比对建议 ⑤表单校验+提交跳转 ⑥草稿本地自动保存
   ========================================================================== */
(function () {
    'use strict';

    var MAX_PIC = 4;
    var pics = [];
    var cat = '';
    var ref = 0;
    var d = null;
    var saveTimer = null;

    var F = {
        title: '#sunPostTitleInput',
        price: '#sunPostPrice',
        desc: '#sunPostDesc'
    };

    /* ---------------- 效果①：图片上传预览 ---------------- */
    function renderPics() {
        $sun('#sunUpload').innerHTML = pics.map(function (src, i) {
            return '<div class="sun_upload_item"><img src="' + src + '" alt="待发布图片">' +
                '<button class="sun_upload_del" type="button" data-i="' + i + '" aria-label="删除图片">×</button></div>';
        }).join('') +
            (pics.length < MAX_PIC
                ? '<label class="sun_upload_add"><svg class="sun_icon"><use href="#i-camera"/></svg>' +
                  '<span>添加图片</span><input type="file" accept="image/*" multiple hidden></label>'
                : '');
        $sun('#sunPicNum').textContent = pics.length + '/' + MAX_PIC;
    }

    /* change 事件会冒泡，委托在容器上，重建 label 后无需重新绑定 */
    function bindUpload() {
        var box = $sun('#sunUpload');
        box.addEventListener('change', function (e) {
            if (!e.target.matches('input[type=file]')) return;
            var files = Array.prototype.slice.call(e.target.files || []);
            var room = MAX_PIC - pics.length;
            if (files.length > room) sunToast('最多上传 ' + MAX_PIC + ' 张图片');
            files.slice(0, room).forEach(function (file) {
                var reader = new FileReader();
                reader.onload = function (ev) {
                    pics.push(ev.target.result);
                    renderPics();
                    saveDraft();
                };
                reader.readAsDataURL(file);
            });
        });
        box.addEventListener('click', function (e) {
            var del = e.target.closest('.sun_upload_del');
            if (!del) return;
            pics.splice(Number(del.getAttribute('data-i')), 1);
            renderPics();
        });
    }

    /* ---------------- 效果②：分类点选 ---------------- */
    function renderCats() {
        $sun('#sunPostCats').innerHTML = d.post.cats.map(function (c) {
            return '<button class="sun_post_cat" type="button" data-ref="' + c.ref + '">' + c.name + '</button>';
        }).join('');
        $sun('#sunPostCats').addEventListener('click', function (e) {
            var btn = e.target.closest('.sun_post_cat');
            if (!btn) return;
            $$sun('.sun_post_cat', this).forEach(function (b) { b.classList.toggle('on', b === btn); });
            cat = btn.textContent;
            ref = Number(btn.getAttribute('data-ref'));
            advise();
        });
    }

    /* ---------------- 效果③：标题字数统计 ---------------- */
    function bindCounter() {
        var input = $sun(F.title);
        input.addEventListener('input', function () {
            $sun('#sunTitleLen').textContent = input.value.trim().length;
            saveDraft();
        });
    }

    /* ---------------- 效果④：定价建议 ---------------- */
    function advise() {
        var box = $sun('#sunAdvice');
        var price = Number($sun(F.price).value);
        box.className = 'sun_post_advice';
        if (!price) {
            box.textContent = cat ? '同款 8 成新参考价约 ' + sunPrice(ref) : '先选分类，我们帮你看看价格';
            return;
        }
        if (!cat) {
            box.textContent = '请先选择宝贝分类，才能对比同款价格';
            return;
        }
        var r = price / ref;
        if (r <= 0.7) {
            box.classList.add('good');
            box.textContent = '价格很有优势，预计 1 天内卖出';
        } else if (r <= 1) {
            box.classList.add('good');
            box.textContent = '价格合理，同款近 7 天成交 ' + (Math.round(ref / 60) + 12) + ' 笔';
        } else if (r <= 1.3) {
            box.classList.add('warn');
            box.textContent = '略高于参考价 ' + sunPrice(ref) + '，降一点更好出';
        } else {
            box.classList.add('bad');
            box.textContent = '明显偏高，同款参考价约 ' + sunPrice(ref);
        }
    }

    /* ---------------- 效果⑥：草稿本地自动保存 ---------------- */
    function saveDraft() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            var data = {
                pics: pics,
                cat: cat,
                title: $sun(F.title).value,
                price: $sun(F.price).value,
                desc: $sun(F.desc).value,
                ts: Date.now()
            };
            try {
                sunStore.set('sun_draft', data);
                paintDraft(data);
            } catch (err) {
                /* 图片 base64 超出配额时只存文本字段 */
                var light = { pics: [], cat: cat, title: data.title, price: data.price, desc: data.desc, ts: data.ts };
                sunStore.set('sun_draft', light);
                paintDraft(light);
            }
        }, 500);
    }

    function paintDraft(data) {
        var has = data.title || data.desc || data.price || data.cat || data.pics.length;
        $sun('.sun_post_draft').classList.toggle('off', !has);
        $sun('#sunDraftTip').textContent = has
            ? '· 最近保存 ' + new Date(data.ts).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
            : '';
    }

    function restoreDraft() {
        var data = sunStore.get('sun_draft', null);
        if (!data) return;
        pics = data.pics || [];
        cat = data.cat || '';
        $sun(F.title).value = data.title || '';
        $sun(F.price).value = data.price || '';
        $sun(F.desc).value = data.desc || '';
        renderPics();
        $sun('#sunTitleLen').textContent = (data.title || '').trim().length;
        if (cat) {
            $$sun('.sun_post_cat').forEach(function (b) {
                var on = b.textContent === cat;
                b.classList.toggle('on', on);
                if (on) ref = Number(b.getAttribute('data-ref'));
            });
        }
        advise();
        paintDraft(data);
        if (data.title || data.desc) sunToast('已恢复上次未发布的草稿');
    }

    function bindDraftClear() {
        $sun('#sunDraftClear').addEventListener('click', function () {
            sunStore.remove('sun_draft');
            pics = [];
            cat = '';
            ref = 0;
            $sun(F.title).value = '';
            $sun(F.price).value = '';
            $sun(F.desc).value = '';
            renderPics();
            $$sun('.sun_post_cat').forEach(function (b) { b.classList.remove('on'); });
            $sun('#sunTitleLen').textContent = '0';
            advise();
            paintDraft({ title: '', desc: '', price: '', cat: '', pics: [], ts: Date.now() });
            sunToast('草稿已清空');
        });
    }

    /* ---------------- 效果⑤：表单校验 + 提交 ---------------- */
    function bindSubmit() {
        $sun(F.price).addEventListener('input', function () { advise(); saveDraft(); });
        $sun(F.desc).addEventListener('input', saveDraft);

        $sun('#sunPostForm').addEventListener('submit', function (e) {
            e.preventDefault();
            var title = $sun(F.title).value.trim();
            var desc = $sun(F.desc).value.trim();
            var price = Number($sun(F.price).value);
            if (!pics.length) return sunToast('请至少上传一张宝贝图片');
            if (!cat) return sunToast('请选择宝贝分类');
            if (title.length < 5) return sunToast('标题至少 5 个字，写清楚更好卖');
            if (!price || price <= 0) return sunToast('请输入正确的出售价格');
            if (desc.length < 10) return sunToast('描述至少 10 个字，买家更放心');

            /* 发布成功的宝贝并入购物车契约，供「我的-我发布的」演示 */
            var mine = sunStore.get('sun_mine_post', []);
            mine.unshift({
                id: 'P' + Date.now(),
                title: title,
                price: price,
                cat: cat,
                img: pics[0],
                ts: Date.now()
            });
            sunStore.set('sun_mine_post', mine.slice(0, 10));
            sunStore.remove('sun_draft');

            $sun('#sunPostSubmit').textContent = '发布成功，正在跳转…';
            setTimeout(function () { location.href = 'mine.html'; }, 900);
        });
    }

    /* ---------------- 初始化：按入口类型改标题，再请求数据 ---------------- */
    var type = (location.search.match(/type=(\w+)/) || [])[1];
    if (type === 'consign') $sun('#sunPostTitle').textContent = '平台寄卖';
    if (type === 'self') $sun('#sunPostTitle').textContent = '自己卖';

    sunRequest('data/publish.json').then(function (res) {
        d = res;
        renderCats();
        renderPics();
        bindUpload();
        bindCounter();
        bindSubmit();
        bindDraftClear();
        restoreDraft();
        advise();
    }).catch(function (err) {
        $sun('#sunPostCats').innerHTML = '<p class="sun_error_row">分类数据加载失败：' + err.message + '</p>';
    });
})();
