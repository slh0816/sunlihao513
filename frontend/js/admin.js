/* ==========================================================================
   24001010513 孙立豪 后台管理脚本 admin.js
   数据来自真实后端接口 /api/slh_admin/*（需登录 token）
   JS 效果：①统计数字滚动动画 ②Canvas 柱状图 ③Canvas 环形图
            ④商品/用户/分类 三实体表格增删改查
   ========================================================================== */
(function () {
    'use strict';

    var SUN_PIE_COLORS = ['#f03b2f', '#ffcf3f', '#4a90e2', '#ff7a45', '#9254de', '#36cfc9'];

    /* ---------- 带 token 的后台请求 ---------- */
    function slhAdmin(path, options) {
        options = options || {};
        var token = localStorage.getItem('slh_token');
        return fetch('http://localhost:8513/api/' + path, {
            method: options.method || 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token ? ('Bearer ' + token) : ''
            },
            body: options.body ? JSON.stringify(options.body) : undefined
        })
            .then(function (res) { return res.json(); })
            .then(function (json) {
                console.log('[admin]', path, json);
                if (json.code === 401) {
                    sunToast('登录已过期，请重新登录');
                    setTimeout(function () { location.href = 'login.html'; }, 1200);
                    throw new Error('未登录');
                }
                if (json.code !== 0) throw new Error(json.msg || '接口错误');
                return json.data;
            });
    }

    /* ---------- 初始化：并行加载仪表盘 + 商品 + 用户 + 分类 ---------- */
    Promise.all([
        slhAdmin('slh_admin/stats'),
        slhAdmin('slh_admin/products?size=50'),
        slhAdmin('slh_admin/users?size=50'),
        slhAdmin('slh_admin/categories')
    ]).then(function (results) {
        var stats = results[0];
        var products = results[1].list;
        var users = results[2].list;
        var cats = results[3];

        renderStats(stats, products.length, users.length, cats.length);
        renderPie(stats.catDist);
        renderBar(products);
        renderProductTable(products);
        renderUserTable(users);
        renderCatTable(cats);

        $sun('#sunAdminTime').textContent = '数据更新于 ' + new Date().toLocaleString('zh-CN', { hour12: false });
    }).catch(function (err) {
        $sun('#sunAdminBody').innerHTML = '<p class="sun_error_row">后台数据加载失败：' + err.message + '</p>';
    });

    /* ---------- ① 统计数字滚动 ---------- */
    function renderStats(stats, goodsCnt, userCnt, catCnt) {
        sunCountUp($sun('#sunStatGoods'), goodsCnt, 900);
        sunCountUp($sun('#sunStatOrders'), userCnt, 900);
        sunCountUp($sun('#sunStatCats'), catCnt, 900);
        sunCountUp($sun('#sunStatTurnover'), stats.turnover, 900);
    }

    /* ---------- Canvas 高清适配 ---------- */
    function sunCanvas(id) {
        var cv = $sun('#' + id);
        var dpr = window.devicePixelRatio || 1;
        var w = cv.clientWidth || 300;
        var h = cv.clientHeight || 190;
        cv.width = w * dpr;
        cv.height = h * dpr;
        var ctx = cv.getContext('2d');
        ctx.scale(dpr, dpr);
        return { ctx: ctx, w: w, h: h };
    }
    function cssVar(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    /* ---------- ② 柱状图（商品价格分布） ---------- */
    function renderBar(products) {
        var c = sunCanvas('sunBarChart');
        var ctx = c.ctx;
        var padL = 8, padB = 22, padT = 10;
        var trend = products.slice(0, 7).map(function (p, i) {
            return { day: '#' + p.id, price: p.price };
        });
        if (!trend.length) trend = [{ day: '-', price: 0 }];
        var max = Math.max.apply(null, trend.map(function (t) { return t.price; })) * 1.15 || 1;
        var groupW = (c.w - padL * 2) / trend.length;
        var barW = Math.min(16, groupW * 0.4);

        ctx.strokeStyle = cssVar('--sun-line') || '#eceef1';
        ctx.lineWidth = 1;
        for (var g = 0; g <= 4; g++) {
            var gy = padT + (c.h - padT - padB) * g / 4;
            ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(c.w - padL, gy); ctx.stroke();
        }
        trend.forEach(function (t, i) {
            var cx = padL + groupW * i + groupW / 2;
            var usable = c.h - padT - padB;
            var vh = t.price / max * usable;
            ctx.fillStyle = '#f03b2f';
            roundBar(ctx, cx - barW / 2, c.h - padB - vh, barW, vh);
            ctx.fillStyle = cssVar('--sun-sub') || '#8a9099';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(t.day, cx, c.h - 8);
        });
        function roundBar(ctx2, x, y, w, h) {
            var r = Math.min(3, w / 2, h / 2);
            ctx2.beginPath();
            ctx2.moveTo(x, y + h); ctx2.lineTo(x, y + r);
            ctx2.arcTo(x, y, x + r, y, r); ctx2.lineTo(x + w - r, y);
            ctx2.arcTo(x + w, y, x + w, y + r, r); ctx2.lineTo(x + w, y + h);
            ctx2.closePath(); ctx2.fill();
        }
    }

    /* ---------- ③ 环形图（分类商品占比） ---------- */
    function renderPie(catDist) {
        if (!catDist || !catDist.length) catDist = [{ name: '无', value: 1 }];
        var c = sunCanvas('sunPieChart');
        var ctx = c.ctx;
        var total = catDist.reduce(function (s, p) { return s + p.value; }, 0) || 1;
        var cx = c.w / 2, cy = c.h / 2;
        var rOut = Math.min(c.w, c.h) / 2 - 10;
        var rIn = rOut * 0.62;
        var angle = -Math.PI / 2;
        catDist.forEach(function (p, i) {
            var sweep = p.value / total * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx, cy, rOut, angle, angle + sweep);
            ctx.arc(cx, cy, rIn, angle + sweep, angle, true);
            ctx.closePath();
            ctx.fillStyle = SUN_PIE_COLORS[i % SUN_PIE_COLORS.length];
            ctx.fill();
            angle += sweep;
        });
        ctx.fillStyle = cssVar('--sun-ink') || '#1c1f24';
        ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(total + '件', cx, cy - 7);
        ctx.font = '10px sans-serif'; ctx.fillStyle = cssVar('--sun-sub') || '#8a9099';
        ctx.fillText('分类占比', cx, cy + 10);

        $sun('#sunPieLegend').innerHTML = catDist.map(function (p, i) {
            return '<span><i style="background:' + SUN_PIE_COLORS[i % SUN_PIE_COLORS.length] + '"></i>' +
                p.name + ' ' + p.value + '件</span>';
        }).join('');
    }

    /* ---------- ④a 商品表格 ---------- */
    var sunProducts = [];
    function renderProductTable(products) {
        sunProducts = products;
        var box = $sun('#sunAdminTbody');
        if (!box) return;
        box.innerHTML = sunProducts.map(function (p, i) {
            return '<tr data-i="' + i + '">' +
                '<td><img class="sun_row_img" src="' + p.img + '" alt=""></td>' +
                '<td class="sun_cell_title" title="' + p.title + '">' + p.title + '</td>' +
                '<td>¥' + p.price + '</td>' +
                '<td>' + p.cond + '%</td>' +
                '<td class="sun_op">' +
                '<button class="btn_edit" data-role="edit" type="button">编辑</button> ' +
                '<button class="btn_del" data-role="del" type="button">删除</button>' +
                '</td></tr>';
        }).join('');
    }
    document.addEventListener('click', function (e) {
        var btnDel = e.target.closest('[data-role="del"]');
        if (btnDel && btnDel.closest('#sunAdminTbody')) {
            var tr = btnDel.closest('tr');
            var i = Number(tr.getAttribute('data-i'));
            var p = sunProducts[i];
            if (!confirm('确定删除「' + p.title + '」？删除后前台首页将下架该商品')) return;
            slhAdmin('slh_admin/products/' + p.id, { method: 'DELETE' }).then(function () {
                sunToast('商品已删除，前台已下架');
                sunProducts.splice(i, 1);
                renderProductTable(sunProducts);
                // 刷新统计
                slhAdmin('slh_admin/stats').then(function (stats) {
                    sunCountUp($sun('#sunStatGoods'), sunProducts.length, 500);
                    sunCountUp($sun('#sunStatTurnover'), stats.turnover, 500);
                });
            }).catch(function (err) { sunToast('删除失败：' + err.message); });
        }

        // 编辑按钮
        var btnEdit = e.target.closest('[data-role="edit"]');
        if (btnEdit && btnEdit.closest('#sunAdminTbody')) {
            var tr2 = btnEdit.closest('tr');
            var i2 = Number(tr2.getAttribute('data-i'));
            var p2 = sunProducts[i2];
            openEditModal(p2);
        }
    });

    /* ---------- 编辑弹窗 ---------- */
    var slhEditingId = null;
    function openEditModal(p) {
        slhEditingId = p.id;
        $sun('#sunEditTitle').value = p.title;
        $sun('#sunEditPrice').value = p.price;
        $sun('#sunEditCond').value = p.cond;
        $sun('#sunEditDesc').value = p.desc || '';
        $sun('#sunEditMask').hidden = false;
    }
    function closeEditModal() {
        $sun('#sunEditMask').hidden = true;
        slhEditingId = null;
    }
    $sun('#sunEditCancel').addEventListener('click', closeEditModal);
    $sun('#sunEditSave').addEventListener('click', function () {
        if (!slhEditingId) return;
        var body = {
            title: $sun('#sunEditTitle').value.trim(),
            price: Number($sun('#sunEditPrice').value) || 0,
            grade: (Number($sun('#sunEditCond').value) >= 95 ? 'A' : Number($sun('#sunEditCond').value) >= 90 ? 'B' : 'C'),
            desc: $sun('#sunEditDesc').value.trim(),
            cat: 'reco'
        };
        if (!body.title) { sunToast('标题不能为空'); return; }
        slhAdmin('slh_admin/products/' + slhEditingId, { method: 'PUT', body: body }).then(function () {
            sunToast('已保存，前台刷新后同步更新');
            closeEditModal();
            // 本地更新表格
            var idx = sunProducts.findIndex(function (x) { return x.id === slhEditingId; });
            if (idx >= 0) {
                sunProducts[idx].title = body.title;
                sunProducts[idx].price = body.price;
                sunProducts[idx].cond = Number($sun('#sunEditCond').value);
                sunProducts[idx].desc = body.desc;
                renderProductTable(sunProducts);
            }
        }).catch(function (err) { sunToast('保存失败：' + err.message); });
    });

    /* ---------- 新增商品弹窗 ---------- */
    // 可用商品图（来自 images/products 和 images/cats）
    var SUN_GOODS_IMGS = [
        'images/products/iphone17pm.png',
        'images/products/iphone14pm.png',
        'images/products/watch.png',
        'images/products/laptop.png',
        'images/products/tablet.png',
        'images/products/headphones.png',
        'images/products/keyboard.png',
        'images/products/monitor_aoc.png',
        'images/products/sneakers.png',
        'images/products/camera.png',
        'images/products/bike.png',
        'images/products/guitar.png',
        'images/products/telephoto_lens.png',
        'images/products/gpu_zotac.png',
        'images/cats/lv_bag.png',
        'images/cats/gold_watch.png',
        'images/cats/smart_watch.png',
        'images/cats/sneaker_bw.png',
        'images/cats/pop_toy.png',
        'images/cats/pool_cue.png'
    ];
    var sunPickedImg = SUN_GOODS_IMGS[0];

    // 渲染图片选择器
    function renderImgPicker() {
        var box = $sun('#sunImgPicker');
        if (!box) return;
        box.innerHTML = SUN_GOODS_IMGS.map(function (src, i) {
            var picked = (src === sunPickedImg) ? ' sun_picked' : '';
            return '<img src="' + src + '" data-img="' + src + '" class="' + picked + '" alt="">';
        }).join('');
    }
    document.addEventListener('click', function (e) {
        var img = e.target.closest('#sunImgPicker img');
        if (!img) return;
        sunPickedImg = img.getAttribute('data-img');
        var all = $sun('#sunImgPicker').querySelectorAll('img');
        all.forEach(function (x) { x.classList.remove('sun_picked'); });
        img.classList.add('sun_picked');
        // 选了已有图就隐藏上传预览
        $sun('#sunImgPreview').hidden = true;
    });

    // 上传新图片
    $sun('#sunUploadInput').addEventListener('change', function () {
        var file = this.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) { sunToast('图片不能超过 5MB'); return; }
        var fd = new FormData();
        fd.append('img', file);
        $sun('#sunUploadTip').textContent = '上传中...';
        fetch('http://localhost:8513/api/slh_upload', { method: 'POST', body: fd })
            .then(function (r) { return r.json(); })
            .then(function (json) {
                if (json.code !== 0) throw new Error(json.msg);
                sunPickedImg = json.data.url;
                $sun('#sunUploadTip').textContent = '✅ 已上传：' + file.name;
                $sun('#sunImgPreview').hidden = false;
                $sun('#sunImgPreview').innerHTML = '<img src="' + json.data.url + '" alt=""><span>已选中此图</span>';
                // 取消已有缩略图的高亮
                var all = $sun('#sunImgPicker').querySelectorAll('img');
                all.forEach(function (x) { x.classList.remove('sun_picked'); });
            })
            .catch(function (err) {
                sunToast('上传失败：' + err.message);
                $sun('#sunUploadTip').textContent = '上传失败，请重试';
            });
        this.value = '';
    });

    $sun('#sunAddBtn').addEventListener('click', function () {
        $sun('#sunAddTitle').value = '';
        $sun('#sunAddPrice').value = '';
        $sun('#sunAddCond').value = 95;
        $sun('#sunAddCat').value = 'reco';
        $sun('#sunAddPromo').value = '';
        $sun('#sunAddDesc').value = '';
        $sun('#sunUploadTip').textContent = '支持 JPG/PNG，≤5MB';
        $sun('#sunImgPreview').hidden = true;
        sunPickedImg = SUN_GOODS_IMGS[0];
        renderImgPicker();
        $sun('#sunAddMask').hidden = false;
    });
    $sun('#sunAddCancel').addEventListener('click', function () {
        $sun('#sunAddMask').hidden = true;
    });
    $sun('#sunAddSave').addEventListener('click', function () {
        var title = $sun('#sunAddTitle').value.trim();
        var price = Number($sun('#sunAddPrice').value) || 0;
        var cond = Number($sun('#sunAddCond').value) || 95;
        var body = {
            title: title,
            price: price,
            cond: cond,
            grade: cond >= 95 ? 'A' : cond >= 90 ? 'B' : 'C',
            cat: $sun('#sunAddCat').value,
            desc: $sun('#sunAddDesc').value.trim(),
            img: sunPickedImg,
            promo: $sun('#sunAddPromo').value.trim() || '新品上架',
            hot: '刚刚发布'
        };
        if (!body.title) { sunToast('请输入商品标题'); return; }
        if (!body.price) { sunToast('请输入商品价格'); return; }
        slhAdmin('slh_admin/products', { method: 'POST', body: body }).then(function (data) {
            sunToast('商品已添加，前台刷新后可见');
            $sun('#sunAddMask').hidden = true;
            // 重新拉一遍商品列表（不刷新页面）
            return slhAdmin('slh_admin/products?size=50').then(function (res) {
                renderProductTable(res.list);
                slhAdmin('slh_admin/stats').then(function (stats) {
                    sunCountUp($sun('#sunStatGoods'), res.list.length, 500);
                    sunCountUp($sun('#sunStatTurnover'), stats.turnover, 500);
                    renderBar(res.list);
                });
            });
        }).catch(function (err) { sunToast('添加失败：' + err.message); });
    });

    /* ---------- ④b 用户表格 ---------- */
    function renderUserTable(users) {
        var box = $sun('#sunAdminUserTbody');
        if (!box) return;
        box.innerHTML = users.map(function (u) {
            var t = u.slh_created_at ? String(u.slh_created_at).slice(0, 10) : '-';
            return '<tr data-uid="' + u.slh_id + '">' +
                '<td class="sun_cell_title">' + (u.slh_name || '-') + '</td>' +
                '<td>' + u.slh_phone + '</td>' +
                '<td>' + t + '</td>' +
                '<td class="sun_op"><button class="btn_del" data-role="userdel" type="button">删除</button></td>' +
                '</tr>';
        }).join('');
    }
    document.addEventListener('click', function (e) {
        if (!e.target.closest('[data-role="userdel"]')) return;
        var tr = e.target.closest('tr[data-uid]');
        if (!tr) return;
        var id = tr.getAttribute('data-uid');
        if (!confirm('确定删除该用户？')) return;
        slhAdmin('slh_admin/users/' + id, { method: 'DELETE' }).then(function () {
            sunToast('用户已删除');
            tr.remove();
        }).catch(function (err) { sunToast('删除失败：' + err.message); });
    });

    /* ---------- ④c 分类表格 ---------- */
    function renderCatTable(cats) {
        var box = $sun('#sunAdminCatTbody');
        if (!box) return;
        box.innerHTML = cats.map(function (c) {
            return '<tr>' +
                '<td class="sun_cell_title">' + c.slh_key + '</td>' +
                '<td>' + c.slh_name + '</td>' +
                '<td>' + (c.slh_sort || 0) + '</td>' +
                '</tr>';
        }).join('');
    }
})();
