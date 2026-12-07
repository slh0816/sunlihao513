/* 24001010513 孙立豪 —— 由 data/home.json 的瀑布流商品派生 data/detail.json 详情页数据
   真机详情页字段：实拍图集 / 到手价 / 已享受 / 可再享 / 成色标题 / 参数四列 / 服务 / 配送 */
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || '.';
const home = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'home.json'), 'utf8'));

/* 各品类参数模板（真机详情页「参数」四列） */
const PARAMS = {
    digital: [
        { v: '1920*1080', k: '分辨率' }, { v: '144Hz', k: '屏幕刷新率' },
        { v: 'IPS', k: '面板类型' }, { v: '23.8英寸', k: '屏幕尺寸' }
    ],
    phone: [
        { v: '256G', k: '存储容量' }, { v: '92%', k: '电池健康' },
        { v: '国行', k: '版本类型' }, { v: '全网通5G', k: '网络制式' }
    ],
    lens: [
        { v: 'F2.8', k: '最大光圈' }, { v: '70-200mm', k: '焦距' },
        { v: 'E卡口', k: '卡口类型' }, { v: '1405g', k: '重量' }
    ],
    gpu: [
        { v: '1725MHz', k: '核心频率' }, { v: 'GDDR6', k: '显存类型' },
        { v: '8GB', k: '显存' }, { v: '256bit', k: '显存位宽' }
    ],
    luxury: [
        { v: '95新', k: '成色等级' }, { v: '附证书', k: '鉴定报告' },
        { v: '无磨损', k: '五金状态' }, { v: '箱说全', k: '附件' }
    ],
    sport: [
        { v: '42.5码', k: '尺码' }, { v: '正品', k: '鉴定结果' },
        { v: '高帮', k: '鞋型' }, { v: '橡胶', k: '鞋底材质' }
    ]
};
const SERVICES = {
    digital: '一年质保·7天无理由·极速退款·清洁消毒',
    phone: '一年质保·7天无理由·极速退款·电池检测',
    lens: '一年质保·7天无理由·极速退款· CMOS 检测',
    gpu: '一年质保·7天无理由·极速退款·顺丰包邮·清洁消毒',
    luxury: '一物一验·7天无理由·极速退款·假一赔三',
    sport: '一物一验·7天无理由·极速退款·假一赔三'
};

/* 依据标题关键词挑选参数模板 */
function pickType(g) {
    const t = g.title;
    if (/RTX|显卡/.test(t)) return 'gpu';
    if (/镜头|mm F/.test(t)) return 'lens';
    if (/iPhone|华为|小米|红米|Mate/.test(t)) return 'phone';
    if (/Jordan|运动鞋|卫衣|羽绒服/.test(t)) return 'sport';
    if (/LV|Prada|劳力士|珍珠|项链|包/.test(t)) return 'luxury';
    return 'digital';
}

const IMGS = {
    201: ['images/products/monitor_aoc.png', 'images/cats/monitor.png', 'images/products/monitor_aoc.png', 'images/cats/monitor.png', 'images/products/monitor_aoc.png', 'images/cats/monitor.png'],
    202: ['images/products/gpu_zotac.png', 'images/cats/gpu.png', 'images/products/gpu_zotac.png', 'images/cats/gpu.png', 'images/products/gpu_zotac.png', 'images/cats/gpu.png', 'images/cats/gpu.png']
};

const items = {};
/* 各品类质检报告行（详情页「官方质检报告」折叠面板） */
const REPORT = {
    digital: [
        { k: '成色等级', v: '95新', note: '边框细微使用痕迹' },
        { k: '功能检测', v: '42 项全部通过', note: '亮点、坏点、接口均正常' },
        { k: '真伪鉴定', v: '正品', note: '序列号与官方备案一致' },
        { k: '维修史', v: '无拆无修', note: '防拆标签完好' },
        { k: '清洁消毒', v: '已出厂清洁', note: '紫外线消毒 30 分钟' }
    ],
    phone: [
        { k: '成色等级', v: '95新', note: '背板轻微划痕' },
        { k: '功能检测', v: '58 项全部通过', note: '面容识别、无线充正常' },
        { k: '真伪鉴定', v: '正品', note: '序列号与官方备案一致' },
        { k: '电池健康', v: '92%', note: '循环 318 次' },
        { k: '维修史', v: '无拆无修', note: '防拆标签完好' }
    ],
    gpu: [
        { k: '成色等级', v: '9成新', note: '散热鳍片轻微氧化' },
        { k: '烤机测试', v: '30 分钟无花屏', note: '核心温度峰值 71℃' },
        { k: '真伪鉴定', v: '正品', note: 'SN 码可官网查询' },
        { k: '显存检测', v: '无坏块', note: 'MemTest 全绿' },
        { k: '附件', v: '裸卡', note: '不含原盒' }
    ],
    lens: [
        { k: '成色等级', v: '9成新', note: '镜身漆面轻微磨损' },
        { k: '镜片检测', v: '无霉无雾', note: '微灰不影响成像' },
        { k: '真伪鉴定', v: '正品', note: '编号与保修卡一致' },
        { k: '功能检测', v: '自动对焦正常', note: '防抖组件正常' },
        { k: '附件', v: '含前后盖', note: '不含原盒' }
    ],
    luxury: [
        { k: '成色等级', v: '95新', note: '四角无磨损' },
        { k: '真伪鉴定', v: '正品', note: '中检合作机构出具报告' },
        { k: '五金状态', v: '无明显氧化', note: '拉链顺滑' },
        { k: '内里清洁', v: '已专业清洁', note: '无异味' },
        { k: '附件', v: '箱说全', note: '含防尘袋与鉴定证书' }
    ],
    sport: [
        { k: '成色等级', v: '9成新', note: '鞋头轻微褶皱' },
        { k: '真伪鉴定', v: '正品', note: '支持线上复核' },
        { k: '鞋底磨损', v: '前掌约 10%', note: '后跟几乎无磨损' },
        { k: '尺码', v: '42.5 码', note: '实测内长 27.0cm' },
        { k: '附件', v: '含鞋盒', note: '附购买凭证' }
    ]
};

home.goods.forEach(g => {
    const type = pickType(g);
    const imgs = IMGS[g.id] || [g.img, g.img, g.img];
    items[g.id] = {
        id: g.id,
        imgs: imgs,
        stockTip: '库存仅此一件，先到先得',
        price: g.price,
        finalLabel: '到手价',
        oldPrice: Math.round(g.price * 1.11),
        enjoyed: [g.promo].filter(Boolean),
        extra: ['京东白条立减¥' + Math.max(5, Math.round(g.price * 0.01)), '国家贴息'],
        cond: g.cond,
        grade: g.grade,
        title: g.title,
        chips: g.tags,
        params: PARAMS[type],
        service: SERVICES[type],
        delivery: {
            way: '快递上门',
            time: '预计4天后(10月20日)送达',
            from: '深圳市发至大连市',
            note: '送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达'
        },
        report: { code: 'ZZ-YJ-240010105' + String(g.id % 10), rows: REPORT[type] },
        desc: g.desc,
        hot: g.hot || ''
    };
});

const recommend = home.goods.slice(0, 4);
const out = {
    items: items,
    verify: { title: '官方验', text: '验成色 · 验功能 · 验真假', stamp: '已验' },
    recommend: recommend
};

fs.writeFileSync(path.join(ROOT, 'data', 'detail.json'), JSON.stringify(out, null, 2), 'utf8');
console.log('detail.json 已生成，商品数：', Object.keys(items).length);
