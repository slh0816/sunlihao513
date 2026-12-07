/* ==========================================================================
   24001010513 孙立豪 高级网页设计I 期末项目 —— 离线兜底数据 fallback.js
   由 tools/gen_fallback.js 依据 data/*.json 自动生成，共 11 个接口
   作用：双击 HTML 以 file:// 协议直开时，fetch 被浏览器拦截，改读本文件内置数据
   ========================================================================== */
window.sunMockData = {
  "data/admin.json": {
    "stats": {
      "visitors": 1286,
      "goods": 328,
      "orders": 86,
      "turnover": 56230
    },
    "trend": [
      {
        "day": "10-09",
        "views": 820,
        "deals": 45
      },
      {
        "day": "10-10",
        "views": 960,
        "deals": 52
      },
      {
        "day": "10-11",
        "views": 1105,
        "deals": 61
      },
      {
        "day": "10-12",
        "views": 1240,
        "deals": 58
      },
      {
        "day": "10-13",
        "views": 1310,
        "deals": 72
      },
      {
        "day": "10-14",
        "views": 1490,
        "deals": 80
      },
      {
        "day": "10-15",
        "views": 1660,
        "deals": 86
      }
    ],
    "pie": [
      {
        "name": "手机数码",
        "value": 36
      },
      {
        "name": "电脑办公",
        "value": 22
      },
      {
        "name": "运动户外",
        "value": 18
      },
      {
        "name": "生活玩物",
        "value": 12
      },
      {
        "name": "摄影摄像",
        "value": 12
      }
    ],
    "products": [
      {
        "id": 101,
        "img": "images/products/phone.png",
        "title": "iPhone 13 128G",
        "price": 2680,
        "stock": 5,
        "status": "on"
      },
      {
        "id": 106,
        "img": "images/products/headphones.png",
        "title": "头戴式降噪耳机",
        "price": 199,
        "stock": 12,
        "status": "on"
      },
      {
        "id": 105,
        "img": "images/products/sneakers.png",
        "title": "高帮潮流板鞋",
        "price": 159,
        "stock": 8,
        "status": "on"
      },
      {
        "id": 102,
        "img": "images/products/laptop.png",
        "title": "MacBook Air M1",
        "price": 3980,
        "stock": 2,
        "status": "off"
      },
      {
        "id": 109,
        "img": "images/products/guitar.png",
        "title": "民谣吉他 41 寸",
        "price": 320,
        "stock": 4,
        "status": "on"
      },
      {
        "id": 110,
        "img": "images/products/keyboard.png",
        "title": "机械键盘 87 键茶轴",
        "price": 89,
        "stock": 20,
        "status": "on"
      }
    ]
  },
  "data/cart.json": {
    "tip": "购物车内的商品均为二手单品，库存 1 件，下单前请确认成色",
    "items": [
      {
        "id": 201,
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "num": 1,
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      },
      {
        "id": 202,
        "img": "images/products/gpu_zotac.png",
        "cond": "95",
        "grade": "C",
        "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
        "desc": "TDP功耗220W｜流处理器数5888",
        "price": 1948,
        "promo": "满1998减280",
        "num": 1,
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 210,
        "img": "images/cats/sneaker.png",
        "cond": "9",
        "grade": "A",
        "title": "Air Jordan 1 高帮 黑红配色 42.5码",
        "desc": "正品保障｜附购买凭证",
        "price": 1280,
        "promo": "满999减60",
        "num": 1,
        "tags": [
          "一物一验"
        ]
      }
    ],
    "coupons": [
      {
        "name": "满398减50",
        "from": "商品券"
      },
      {
        "name": "满1998减280",
        "from": "平台券"
      }
    ],
    "recommend": [
      {
        "id": 203,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "95",
        "grade": "B",
        "title": "AOC 27G2SP 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率165Hz",
        "price": 588,
        "promo": "满398减50",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 204,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 27B1H 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率60Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "IPS技术"
        ]
      }
    ]
  },
  "data/category.json": {
    "banner": {
      "img": "images/store/staff_manager.png",
      "text": "一物一验 · 正品保障 · 7天无理由"
    },
    "side": [
      {
        "id": "pick",
        "name": "精选"
      },
      {
        "id": "brand",
        "name": "品牌"
      },
      {
        "id": "phone",
        "name": "手机"
      },
      {
        "id": "pad",
        "name": "平板"
      },
      {
        "id": "notebook",
        "name": "笔记本"
      },
      {
        "id": "watch",
        "name": "手表"
      },
      {
        "id": "earphone",
        "name": "耳机"
      },
      {
        "id": "appliance",
        "name": "家电"
      },
      {
        "id": "office",
        "name": "电脑办公"
      },
      {
        "id": "game",
        "name": "游戏娱乐"
      },
      {
        "id": "av",
        "name": "数码影音"
      },
      {
        "id": "camera",
        "name": "摄影摄像"
      },
      {
        "id": "book",
        "name": "图书"
      },
      {
        "id": "goldwatch",
        "name": "腕表"
      },
      {
        "id": "bag",
        "name": "包袋"
      },
      {
        "id": "jewel",
        "name": "饰品"
      }
    ],
    "groups": {
      "pick": [
        {
          "title": "售卖",
          "items": [
            {
              "name": "闪电回收",
              "img": "images/cats/recycle_digital.png",
              "link": "publish.html"
            },
            {
              "name": "平台寄卖",
              "img": "images/cats/consignment.png",
              "link": "publish.html"
            }
          ]
        },
        {
          "title": "热卖",
          "items": [
            {
              "name": "iPhone 17 Pro Max",
              "img": "images/cats/phone_orange.png",
              "link": "detail.html?id=207"
            },
            {
              "name": "华为 Mate80",
              "img": "images/cats/phone_navy.png",
              "link": "detail.html?id=205"
            },
            {
              "name": "小米 17 Pro",
              "img": "images/cats/phone_green.png",
              "link": "detail.html?id=207"
            },
            {
              "name": "红米 K50",
              "img": "images/cats/phone_purple.png",
              "link": "detail.html?id=205"
            },
            {
              "name": "iPad 8 (2020) 10.2",
              "img": "images/cats/pad_gray.png",
              "link": "detail.html?id=203"
            },
            {
              "name": "20年13寸 Air (M1)",
              "img": "images/cats/laptop_silver.png",
              "link": "detail.html?id=209"
            },
            {
              "name": "Apple Watch",
              "img": "images/cats/watch_sq_black.png",
              "link": "detail.html?id=205"
            },
            {
              "name": "华为 FreeBuds 3",
              "img": "images/cats/buds_white_case.png",
              "link": "detail.html?id=208"
            },
            {
              "name": "卡西欧 CASIO",
              "img": "images/cats/watch_round_steel.png",
              "link": "detail.html?id=212"
            },
            {
              "name": "乐器",
              "img": "images/cats/guitar.png",
              "link": "detail.html?id=218"
            },
            {
              "name": "摄影",
              "img": "images/cats/camera_mirrorless.png",
              "link": "detail.html?id=206"
            },
            {
              "name": "戴森 dyson",
              "img": "images/cats/vacuum_stick.png",
              "link": "detail.html?id=215"
            },
            {
              "name": "SKG",
              "img": "images/cats/watch_rect_silver.png",
              "link": "search.html?kw=skg"
            }
          ]
        },
        {
          "title": "潮奢大牌",
          "items": [
            {
              "name": "腕表",
              "img": "images/cats/gold_watch.png",
              "link": "detail.html?id=212"
            },
            {
              "name": "单肩包",
              "img": "images/cats/blue_bag.png",
              "link": "detail.html?id=213"
            },
            {
              "name": "项链",
              "img": "images/cats/pearl_necklace.png",
              "link": "detail.html?id=214"
            },
            {
              "name": "羽绒服",
              "img": "images/cats/puffer_jacket.png",
              "link": "detail.html?id=219"
            },
            {
              "name": "卫衣",
              "img": "images/cats/hoodie.png",
              "link": "detail.html?id=220"
            },
            {
              "name": "运动鞋",
              "img": "images/cats/sneaker_bw.png",
              "link": "detail.html?id=210"
            }
          ]
        }
      ],
      "brand": [
        {
          "title": "手机数码",
          "items": [
            {
              "name": "苹果",
              "type": "brand",
              "logo": "Apple",
              "fs": 11,
              "bg": "#f2f3f5",
              "fg": "#1d1d1f",
              "link": "search.html?kw=apple"
            },
            {
              "name": "华为",
              "type": "brand",
              "logo": "HUAWEI",
              "fs": 10,
              "bg": "#fdf0f0",
              "fg": "#c1121f",
              "link": "search.html?kw=华为"
            },
            {
              "name": "小米",
              "type": "brand",
              "logo": "小米",
              "fs": 15,
              "bg": "#ff6900",
              "fg": "#ffffff",
              "link": "search.html?kw=小米"
            },
            {
              "name": "荣耀",
              "type": "brand",
              "logo": "HONOR",
              "fs": 10,
              "bg": "#eaf2ff",
              "fg": "#1b6ef5",
              "link": "search.html?kw=荣耀"
            },
            {
              "name": "VIVO",
              "type": "brand",
              "logo": "vivo",
              "fs": 13,
              "bg": "#415fff",
              "fg": "#ffffff",
              "link": "search.html?kw=vivo"
            },
            {
              "name": "OPPO",
              "type": "brand",
              "logo": "OPPO",
              "fs": 11,
              "bg": "#0f8a4d",
              "fg": "#ffffff",
              "link": "search.html?kw=oppo"
            },
            {
              "name": "一加",
              "type": "brand",
              "logo": "1+",
              "fs": 17,
              "bg": "#eb0028",
              "fg": "#ffffff",
              "link": "search.html?kw=一加"
            },
            {
              "name": "三星",
              "type": "brand",
              "logo": "SAMSUNG",
              "fs": 9,
              "bg": "#0b3a86",
              "fg": "#ffffff",
              "link": "search.html?kw=三星"
            },
            {
              "name": "佳能",
              "type": "brand",
              "logo": "Canon",
              "fs": 11,
              "bg": "#d0021b",
              "fg": "#ffffff",
              "link": "search.html?kw=佳能"
            }
          ]
        },
        {
          "title": "品牌家电",
          "items": [
            {
              "name": "小米",
              "type": "brand",
              "logo": "小米",
              "fs": 15,
              "bg": "#ff6900",
              "fg": "#ffffff",
              "link": "search.html?kw=小米家电"
            },
            {
              "name": "米家",
              "type": "brand",
              "logo": "米家",
              "fs": 15,
              "bg": "#ff8a00",
              "fg": "#ffffff",
              "link": "search.html?kw=米家"
            },
            {
              "name": "康佳",
              "type": "brand",
              "logo": "KONKA",
              "fs": 10,
              "bg": "#0b57a4",
              "fg": "#ffffff",
              "link": "search.html?kw=康佳"
            },
            {
              "name": "创维",
              "type": "brand",
              "logo": "创维",
              "fs": 15,
              "bg": "#0057b8",
              "fg": "#ffffff",
              "link": "search.html?kw=创维"
            },
            {
              "name": "海尔",
              "type": "brand",
              "logo": "Haier",
              "fs": 11,
              "bg": "#0066b3",
              "fg": "#ffffff",
              "link": "search.html?kw=海尔"
            },
            {
              "name": "小天鹅",
              "type": "brand",
              "logo": "小天鹅",
              "fs": 13,
              "bg": "#0f7ec4",
              "fg": "#ffffff",
              "link": "search.html?kw=小天鹅"
            },
            {
              "name": "dyson",
              "type": "brand",
              "logo": "dyson",
              "fs": 12,
              "bg": "#17181a",
              "fg": "#ffffff",
              "link": "search.html?kw=戴森"
            },
            {
              "name": "SKG",
              "type": "brand",
              "logo": "SKG",
              "fs": 13,
              "bg": "#c9a06a",
              "fg": "#ffffff",
              "link": "search.html?kw=skg"
            }
          ]
        }
      ],
      "phone": [
        {
          "title": "旗舰热销",
          "items": [
            {
              "name": "iPhone 17 Pro Max",
              "img": "images/cats/phone_orange.png",
              "link": "detail.html?id=207"
            },
            {
              "name": "iPhone 17 Pro",
              "img": "images/cats/phone_titanium.png",
              "link": "detail.html?id=207"
            },
            {
              "name": "小米 17 Pro Max",
              "img": "images/cats/phone_green.png",
              "link": "search.html?kw=小米17"
            },
            {
              "name": "华为 Mate80",
              "img": "images/cats/phone_navy.png",
              "link": "search.html?kw=华为mate80"
            },
            {
              "name": "vivo X300 Pro",
              "img": "images/cats/phone_purple.png",
              "link": "search.html?kw=vivo x300"
            },
            {
              "name": "OPPO Find X9 Pro",
              "img": "images/cats/phone_gold_pair.png",
              "link": "search.html?kw=find x9"
            },
            {
              "name": "一加 15",
              "img": "images/cats/phone_apple.png",
              "link": "search.html?kw=一加15"
            },
            {
              "name": "华为 Pura",
              "img": "images/cats/phone_purple.png",
              "link": "search.html?kw=华为pura"
            },
            {
              "name": "vivo iQOO",
              "img": "images/cats/phone_green.png",
              "link": "search.html?kw=iqoo"
            },
            {
              "name": "vivo iQOO Neo 10 Pro",
              "img": "images/cats/phone_navy.png",
              "link": "search.html?kw=iqoo neo10"
            },
            {
              "name": "vivo iQOO Z10 Turbo",
              "img": "images/cats/phone_orange.png",
              "link": "search.html?kw=iqoo z10"
            },
            {
              "name": "华为 Mate X6",
              "img": "images/cats/phone_titanium.png",
              "link": "search.html?kw=mate x6"
            }
          ]
        },
        {
          "title": "游戏畅玩",
          "items": [
            {
              "name": "iPhone 16 Pro Max",
              "img": "images/cats/phone_navy.png",
              "link": "search.html?kw=iphone 16 pro max"
            },
            {
              "name": "iPhone 16 Pro",
              "img": "images/cats/phone_titanium.png",
              "link": "search.html?kw=iphone 16 pro"
            },
            {
              "name": "红米 K80",
              "img": "images/cats/phone_green.png",
              "link": "search.html?kw=红米k80"
            },
            {
              "name": "iQOO 13",
              "img": "images/cats/phone_orange.png",
              "link": "search.html?kw=iqoo 13"
            },
            {
              "name": "一加 Ace 5",
              "img": "images/cats/phone_gold_pair.png",
              "link": "search.html?kw=ace5"
            },
            {
              "name": "真我 GT7 Pro",
              "img": "images/cats/phone_purple.png",
              "link": "search.html?kw=gt7"
            }
          ]
        }
      ],
      "pad": [
        {
          "title": "安卓平板",
          "items": [
            {
              "name": "荣耀平板",
              "img": "images/cats/pad_purple.png",
              "link": "search.html?kw=荣耀平板"
            },
            {
              "name": "小米平板",
              "img": "images/cats/pad_gray.png",
              "link": "search.html?kw=小米平板"
            },
            {
              "name": "VIVO平板",
              "img": "images/cats/pad_purple.png",
              "link": "search.html?kw=vivo平板"
            },
            {
              "name": "oppo平板",
              "img": "images/cats/pad_gray.png",
              "link": "search.html?kw=oppo平板"
            }
          ]
        },
        {
          "title": "高端旗舰",
          "items": [
            {
              "name": "iPad Air5",
              "img": "images/cats/tablet.png",
              "link": "search.html?kw=ipad air5"
            },
            {
              "name": "iPad Pro 22款",
              "img": "images/cats/pad_gray.png",
              "link": "search.html?kw=ipad pro 2022"
            },
            {
              "name": "iPad Pro 21款",
              "img": "images/cats/tablet.png",
              "link": "search.html?kw=ipad pro 2021"
            },
            {
              "name": "iPad mini6",
              "img": "images/cats/pad_purple.png",
              "link": "search.html?kw=ipad mini6"
            },
            {
              "name": "iPad 10",
              "img": "images/cats/pad_gray.png",
              "link": "search.html?kw=ipad 10"
            }
          ]
        },
        {
          "title": "学习办公",
          "items": [
            {
              "name": "MatePad",
              "img": "images/cats/tablet.png",
              "link": "search.html?kw=matepad"
            },
            {
              "name": "vivo iQOO Pad",
              "img": "images/cats/pad_purple.png",
              "link": "search.html?kw=iqoo pad"
            },
            {
              "name": "联想 小新平板",
              "img": "images/cats/pad_gray.png",
              "link": "search.html?kw=小新平板"
            },
            {
              "name": "儿童学习平板",
              "img": "images/cats/pad_kid.png",
              "link": "search.html?kw=学习机"
            }
          ]
        }
      ],
      "notebook": [
        {
          "title": "热销品牌",
          "items": [
            {
              "name": "神舟",
              "img": "images/cats/laptop_red_hex.png",
              "link": "search.html?kw=神舟"
            },
            {
              "name": "机械革命",
              "img": "images/cats/laptop_nebula.png",
              "link": "search.html?kw=机械革命"
            },
            {
              "name": "荣耀",
              "img": "images/cats/laptop_silver.png",
              "link": "search.html?kw=荣耀笔记本"
            },
            {
              "name": "联想",
              "img": "images/cats/laptop_dragon.png",
              "link": "search.html?kw=联想"
            },
            {
              "name": "华硕",
              "img": "images/cats/laptop_tiger.png",
              "link": "search.html?kw=华硕"
            },
            {
              "name": "惠普",
              "img": "images/cats/laptop_lion.png",
              "link": "search.html?kw=惠普"
            }
          ]
        },
        {
          "title": "游戏本",
          "items": [
            {
              "name": "拯救者 R9000P 21",
              "img": "images/cats/laptop_dragon.png",
              "link": "search.html?kw=r9000p"
            },
            {
              "name": "拯救者 Y9000P 22",
              "img": "images/cats/laptop_tiger.png",
              "link": "search.html?kw=y9000p"
            },
            {
              "name": "拯救者 Y7000P",
              "img": "images/cats/laptop_lion.png",
              "link": "detail.html?id=209"
            },
            {
              "name": "华硕 天选 3",
              "img": "images/cats/laptop_anime_teal.png",
              "link": "search.html?kw=天选3"
            },
            {
              "name": "华硕 天选 4",
              "img": "images/cats/laptop_anime_white.png",
              "link": "search.html?kw=天选4"
            },
            {
              "name": "华硕 天选 2",
              "img": "images/cats/laptop_anime_teal.png",
              "link": "search.html?kw=天选2"
            },
            {
              "name": "机械革命 极光 Pro",
              "img": "images/cats/laptop_nebula.png",
              "link": "search.html?kw=极光pro"
            },
            {
              "name": "机械革命 极光 X",
              "img": "images/cats/laptop_red_hex.png",
              "link": "search.html?kw=极光x"
            },
            {
              "name": "机械革命 蛟龙 16Pro",
              "img": "images/cats/laptop_dragon.png",
              "link": "search.html?kw=蛟龙16pro"
            },
            {
              "name": "Redmi G 2022",
              "img": "images/cats/laptop_silver.png",
              "link": "search.html?kw=redmi g"
            },
            {
              "name": "七彩虹 将星 X15",
              "img": "images/cats/laptop_tiger.png",
              "link": "search.html?kw=将星x15"
            }
          ]
        }
      ],
      "watch": [
        {
          "title": "智能手表",
          "items": [
            {
              "name": "苹果手表 S10",
              "img": "images/cats/watch_sq_black.png",
              "link": "search.html?kw=苹果手表s10"
            },
            {
              "name": "华为 WATCH GT 5",
              "img": "images/cats/watch_round_steel.png",
              "link": "search.html?kw=watch gt5"
            },
            {
              "name": "华为 WATCH 4 Pro",
              "img": "images/cats/watch_round_blue.png",
              "link": "search.html?kw=watch 4 pro"
            },
            {
              "name": "OPPO Watch X2",
              "img": "images/cats/watch_sq_black.png",
              "link": "search.html?kw=oppo watch x2"
            },
            {
              "name": "小米手表 S3",
              "img": "images/cats/watch_round_beige.png",
              "link": "search.html?kw=小米手表s3"
            },
            {
              "name": "苹果手表 Ultra 2",
              "img": "images/cats/watch_ultra_orange.png",
              "link": "search.html?kw=ultra 2"
            }
          ]
        },
        {
          "title": "运动手表",
          "items": [
            {
              "name": "Apple Watch",
              "img": "images/cats/watch_sq_black.png",
              "link": "detail.html?id=205"
            },
            {
              "name": "华为 WATCH 2",
              "img": "images/cats/watch_round_steel.png",
              "link": "search.html?kw=华为watch2"
            },
            {
              "name": "OPPO Watch 2",
              "img": "images/cats/watch_sport_ring.png",
              "link": "search.html?kw=oppo watch2"
            },
            {
              "name": "小米手表",
              "img": "images/cats/watch_round_beige.png",
              "link": "search.html?kw=小米手表"
            },
            {
              "name": "荣耀 WatchMagic",
              "img": "images/cats/watch_round_blue.png",
              "link": "search.html?kw=荣耀手表"
            },
            {
              "name": "Redmi Watch 2",
              "img": "images/cats/watch_sport_ring.png",
              "link": "search.html?kw=redmi watch"
            }
          ]
        }
      ],
      "earphone": [
        {
          "title": "降噪耳机",
          "items": [
            {
              "name": "华为 FreeBuds 3",
              "img": "images/cats/buds_white_case.png",
              "link": "detail.html?id=208"
            },
            {
              "name": "Apple AirPods Pro",
              "img": "images/cats/buds_white_case.png",
              "link": "search.html?kw=airpods pro"
            },
            {
              "name": "华为 FreeBuds",
              "img": "images/cats/buds_gray_case.png",
              "link": "search.html?kw=freebuds"
            },
            {
              "name": "华为 FreeBuds 4",
              "img": "images/cats/buds_blue_case.png",
              "link": "search.html?kw=freebuds 4"
            },
            {
              "name": "Beats Studio Buds",
              "img": "images/cats/buds_square_case.png",
              "link": "search.html?kw=beats buds"
            },
            {
              "name": "Beats Studio 3",
              "img": "images/cats/hp_black_fold.png",
              "link": "search.html?kw=beats studio3"
            }
          ]
        },
        {
          "title": "音乐耳机",
          "items": [
            {
              "name": "华为 FreeLace",
              "img": "images/cats/neck_black.png",
              "link": "search.html?kw=freelace"
            },
            {
              "name": "Apple AirPods 二代",
              "img": "images/cats/buds_white_case.png",
              "link": "search.html?kw=airpods 2"
            },
            {
              "name": "Beats FLEX",
              "img": "images/cats/buds_gray_case.png",
              "link": "search.html?kw=beats flex"
            },
            {
              "name": "索尼 WF-1000X",
              "img": "images/cats/buds_blue_case.png",
              "link": "search.html?kw=wf-1000x"
            },
            {
              "name": "Beats Solo3 Wireless",
              "img": "images/cats/hp_cream.png",
              "link": "search.html?kw=solo3"
            },
            {
              "name": "Apple AirPods 三代",
              "img": "images/cats/buds_square_case.png",
              "link": "search.html?kw=airpods 3"
            }
          ]
        }
      ],
      "appliance": [
        {
          "title": "厨房电器",
          "items": [
            {
              "name": "空气炸锅",
              "img": "images/cats/air_fryer.png",
              "link": "search.html?kw=空气炸锅"
            },
            {
              "name": "电磁炉",
              "img": "images/cats/induction_cooker.png",
              "link": "search.html?kw=电磁炉"
            },
            {
              "name": "电煮锅",
              "img": "images/cats/cook_pot_pink.png",
              "link": "search.html?kw=电煮锅"
            },
            {
              "name": "烤箱",
              "img": "images/cats/oven_pink.png",
              "link": "search.html?kw=烤箱"
            },
            {
              "name": "养生壶",
              "img": "images/cats/tea_kettle.png",
              "link": "search.html?kw=养生壶"
            },
            {
              "name": "破壁机",
              "img": "images/cats/blender.png",
              "link": "search.html?kw=破壁机"
            }
          ]
        },
        {
          "title": "生活电器",
          "items": [
            {
              "name": "吸尘器",
              "img": "images/cats/vacuum_stick.png",
              "link": "search.html?kw=吸尘器"
            },
            {
              "name": "扫地机器人",
              "img": "images/cats/robot_vacuum.png",
              "link": "search.html?kw=扫地机器人"
            },
            {
              "name": "电风扇",
              "img": "images/cats/desk_fan.png",
              "link": "search.html?kw=电风扇"
            },
            {
              "name": "加湿器",
              "img": "images/cats/humidifier.png",
              "link": "search.html?kw=加湿器"
            },
            {
              "name": "空气净化器",
              "img": "images/cats/air_purifier.png",
              "link": "search.html?kw=空气净化器"
            },
            {
              "name": "除螨仪",
              "img": "images/cats/mite_remover.png",
              "link": "search.html?kw=除螨仪"
            }
          ]
        }
      ],
      "office": [
        {
          "title": "电脑配件",
          "items": [
            {
              "name": "索泰 RTX 3070",
              "img": "images/cats/gpu.png",
              "link": "detail.html?id=202"
            },
            {
              "name": "技嘉 RTX 4070 Ti",
              "img": "images/cats/gpu.png",
              "link": "detail.html?id=208"
            },
            {
              "name": "AOC 显示器",
              "img": "images/cats/monitor.png",
              "link": "detail.html?id=201"
            },
            {
              "name": "机械键盘",
              "img": "images/cats/keyboard.png",
              "link": "search.html?kw=机械键盘"
            },
            {
              "name": "装机主机",
              "img": "images/cats/pc_case_rgb.png",
              "link": "search.html?kw=装机"
            },
            {
              "name": "双屏笔记本",
              "img": "images/cats/dual_screen.png",
              "link": "detail.html?id=209"
            }
          ]
        },
        {
          "title": "办公装备",
          "items": [
            {
              "name": "MacBook Pro 14",
              "img": "images/cats/laptop_silver.png",
              "link": "search.html?kw=macbook pro"
            },
            {
              "name": "ThinkPad X1",
              "img": "images/cats/laptop_lion.png",
              "link": "search.html?kw=thinkpad"
            },
            {
              "name": "27寸高刷屏",
              "img": "images/cats/monitor.png",
              "link": "search.html?kw=显示器"
            },
            {
              "name": "无线键鼠",
              "img": "images/cats/keyboard.png",
              "link": "search.html?kw=键鼠"
            }
          ]
        }
      ],
      "game": [
        {
          "title": "掌机娱乐",
          "items": [
            {
              "name": "任天堂",
              "img": "images/cats/switch_neon.png",
              "link": "search.html?kw=switch"
            },
            {
              "name": "索尼",
              "img": "images/cats/ps5_white.png",
              "link": "search.html?kw=ps5"
            },
            {
              "name": "微软",
              "img": "images/cats/xbox_white.png",
              "link": "search.html?kw=xbox"
            },
            {
              "name": "VR",
              "img": "images/cats/vr_headset.png",
              "link": "search.html?kw=vr眼镜"
            }
          ]
        },
        {
          "title": "游戏周边",
          "items": [
            {
              "name": "任天堂 游戏卡",
              "img": "images/cats/gamecase_red.png",
              "link": "search.html?kw=switch游戏卡"
            },
            {
              "name": "索尼游戏卡",
              "img": "images/cats/gamecase_blue.png",
              "link": "search.html?kw=ps5游戏盘"
            },
            {
              "name": "游戏手柄",
              "img": "images/cats/pad_black.png",
              "link": "search.html?kw=游戏手柄"
            },
            {
              "name": "街机摇杆",
              "img": "images/cats/arcade_stick.png",
              "link": "search.html?kw=摇杆"
            },
            {
              "name": "游戏账号",
              "img": "images/cats/pop_toy.png",
              "link": "search.html?kw=游戏账号"
            }
          ]
        }
      ],
      "av": [
        {
          "title": "影音设备",
          "items": [
            {
              "name": "蓝牙音箱",
              "img": "images/cats/speaker_white.png",
              "link": "search.html?kw=蓝牙音箱"
            },
            {
              "name": "Hi-Fi 音响",
              "img": "images/cats/hp_cream.png",
              "link": "search.html?kw=音响"
            },
            {
              "name": "智能投影仪",
              "img": "images/cats/monitor.png",
              "link": "search.html?kw=投影仪"
            }
          ]
        },
        {
          "title": "教育数码",
          "items": [
            {
              "name": "学习机",
              "img": "images/cats/pad_kid.png",
              "link": "search.html?kw=学习机"
            },
            {
              "name": "词典笔",
              "img": "images/cats/keyboard.png",
              "link": "search.html?kw=词典笔"
            },
            {
              "name": "早教故事机",
              "img": "images/cats/pop_toy.png",
              "link": "search.html?kw=早教机"
            },
            {
              "name": "听力耳机",
              "img": "images/cats/buds_blue_case.png",
              "link": "search.html?kw=听力耳机"
            }
          ]
        }
      ],
      "camera": [
        {
          "title": "微单相机",
          "items": [
            {
              "name": "单电/微单机",
              "img": "images/cats/camera_mirrorless.png",
              "link": "search.html?kw=微单"
            },
            {
              "name": "单电/微单",
              "img": "images/cats/camera.png",
              "link": "search.html?kw=单电相机"
            },
            {
              "name": "索尼微单 A6400",
              "img": "images/cats/camera_mirrorless.png",
              "link": "search.html?kw=索尼微单"
            },
            {
              "name": "佳能微单",
              "img": "images/cats/camera.png",
              "link": "search.html?kw=佳能微单"
            }
          ]
        },
        {
          "title": "数码相机",
          "items": [
            {
              "name": "CCD 相机",
              "img": "images/cats/camera_compact.png",
              "link": "search.html?kw=ccd相机"
            },
            {
              "name": "卡片相机",
              "img": "images/cats/camera_compact.png",
              "link": "search.html?kw=卡片机"
            },
            {
              "name": "运动相机",
              "img": "images/cats/camera.png",
              "link": "search.html?kw=大疆 osmoaction6"
            },
            {
              "name": "拍立得",
              "img": "images/cats/camera.png",
              "link": "search.html?kw=拍立得"
            }
          ]
        },
        {
          "title": "相机镜头",
          "items": [
            {
              "name": "相机镜头",
              "img": "images/cats/camera_lens.png",
              "link": "search.html?kw=镜头"
            },
            {
              "name": "长焦镜头",
              "img": "images/products/telephoto_lens.png",
              "link": "detail.html?id=206"
            }
          ]
        }
      ],
      "book": [
        {
          "title": "热销分类",
          "items": [
            {
              "name": "儿童文学",
              "type": "book",
              "bg": "#3f7fbf",
              "link": "search.html?kw=儿童文学"
            },
            {
              "name": "精装绘本",
              "type": "book",
              "bg": "#e0803a",
              "link": "search.html?kw=绘本"
            },
            {
              "name": "亲子教育",
              "type": "book",
              "bg": "#4ba98a",
              "link": "search.html?kw=亲子教育"
            },
            {
              "name": "近现代小说",
              "type": "book",
              "bg": "#8b5cb0",
              "link": "search.html?kw=近现代小说"
            },
            {
              "name": "推理悬疑",
              "type": "book",
              "bg": "#2f3a4a",
              "link": "search.html?kw=推理悬疑"
            },
            {
              "name": "科幻小说",
              "type": "book",
              "bg": "#1f6f8b",
              "link": "search.html?kw=科幻小说"
            }
          ]
        },
        {
          "title": "文学作品",
          "items": [
            {
              "name": "名家随笔",
              "type": "book",
              "bg": "#b0574f",
              "link": "search.html?kw=名家随笔"
            },
            {
              "name": "传记",
              "type": "book",
              "bg": "#6b7f3a",
              "link": "search.html?kw=传记"
            },
            {
              "name": "外国文学",
              "type": "book",
              "bg": "#39466b",
              "link": "search.html?kw=外国文学"
            },
            {
              "name": "现代诗歌",
              "type": "book",
              "bg": "#c2708f",
              "link": "search.html?kw=现代诗歌"
            },
            {
              "name": "古代诗词",
              "type": "book",
              "bg": "#8a6a3f",
              "link": "search.html?kw=古代诗词"
            }
          ]
        }
      ],
      "goldwatch": [
        {
          "title": "女士腕表",
          "items": [
            {
              "name": "卡地亚 蓝气球",
              "img": "images/cats/watch_round_beige.png",
              "link": "search.html?kw=卡地亚"
            },
            {
              "name": "DW 经典黑",
              "img": "images/cats/watch_classic_black.png",
              "link": "search.html?kw=dw手表"
            },
            {
              "name": "西铁城 光动能",
              "img": "images/cats/watch_gold_green.png",
              "link": "search.html?kw=西铁城"
            },
            {
              "name": "阿玛尼 满天星",
              "img": "images/cats/watch_rect_silver.png",
              "link": "search.html?kw=阿玛尼手表"
            }
          ]
        },
        {
          "title": "男士腕表",
          "items": [
            {
              "name": "劳力士 间金绿圈",
              "img": "images/cats/gold_watch.png",
              "link": "detail.html?id=212"
            },
            {
              "name": "劳力士 水鬼",
              "img": "images/cats/watch_round_blue.png",
              "link": "search.html?kw=劳力士"
            },
            {
              "name": "欧米茄 海马",
              "img": "images/cats/watch_classic_black.png",
              "link": "search.html?kw=欧米茄"
            },
            {
              "name": "万国 葡萄牙人",
              "img": "images/cats/watch_rect_silver.png",
              "link": "search.html?kw=万国"
            },
            {
              "name": "天梭 力洛克",
              "img": "images/cats/watch_round_steel.png",
              "link": "search.html?kw=天梭"
            },
            {
              "name": "浪琴 名匠",
              "img": "images/cats/watch_gold_green.png",
              "link": "search.html?kw=浪琴"
            }
          ]
        }
      ],
      "bag": [
        {
          "title": "女士包袋",
          "items": [
            {
              "name": "LV 枕头包",
              "img": "images/cats/lv_bag.png",
              "link": "detail.html?id=211"
            },
            {
              "name": "Prada 单肩包",
              "img": "images/cats/blue_bag.png",
              "link": "detail.html?id=213"
            },
            {
              "name": "香奈儿 口盖包",
              "img": "images/cats/lv_bag.png",
              "link": "search.html?kw=香奈儿包"
            },
            {
              "name": "Gucci 托特包",
              "img": "images/cats/blue_bag.png",
              "link": "search.html?kw=gucci"
            },
            {
              "name": "包袋百元捡漏",
              "img": "images/cats/lv_bag.png",
              "link": "search.html?kw=包袋"
            },
            {
              "name": "1折大牌包",
              "img": "images/cats/blue_bag.png",
              "link": "search.html?kw=大牌包"
            }
          ]
        },
        {
          "title": "钱包·卡包",
          "items": [
            {
              "name": "长款钱包",
              "img": "images/cats/lv_bag.png",
              "link": "search.html?kw=钱包"
            },
            {
              "name": "短款卡包",
              "img": "images/cats/blue_bag.png",
              "link": "search.html?kw=卡包"
            },
            {
              "name": "信封包",
              "img": "images/cats/lv_bag.png",
              "link": "search.html?kw=信封包"
            }
          ]
        }
      ],
      "jewel": [
        {
          "title": "黄金",
          "items": [
            {
              "name": "投资金条",
              "img": "images/cats/gold_bar.png",
              "link": "publish.html"
            },
            {
              "name": "黄金手镯",
              "img": "images/cats/gold_bar.png",
              "link": "search.html?kw=黄金手镯"
            },
            {
              "name": "黄金吊坠",
              "img": "images/cats/gold_bar.png",
              "link": "search.html?kw=黄金吊坠"
            },
            {
              "name": "黄金戒指",
              "img": "images/cats/gold_bar.png",
              "link": "search.html?kw=黄金戒指"
            }
          ]
        },
        {
          "title": "时尚饰品",
          "items": [
            {
              "name": "珍珠项链",
              "img": "images/cats/pearl_necklace.png",
              "link": "detail.html?id=214"
            },
            {
              "name": "翡翠手链",
              "img": "images/cats/pearl_necklace.png",
              "link": "search.html?kw=翡翠"
            },
            {
              "name": "银饰手镯",
              "img": "images/cats/gold_bar.png",
              "link": "search.html?kw=银手镯"
            },
            {
              "name": "名表配件",
              "img": "images/cats/gold_watch.png",
              "link": "search.html?kw=表带"
            }
          ]
        }
      ]
    }
  },
  "data/detail.json": {
    "items": {
      "201": {
        "id": 201,
        "imgs": [
          "images/products/monitor_aoc.png",
          "images/cats/monitor.png",
          "images/products/monitor_aoc.png",
          "images/cats/monitor.png",
          "images/products/monitor_aoc.png",
          "images/cats/monitor.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 598,
        "finalLabel": "到手价",
        "oldPrice": 664,
        "enjoyed": [
          "满398减50"
        ],
        "extra": [
          "京东白条立减¥6",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "chips": [
          "在仓直发",
          "IPS技术",
          "适合游戏电竞"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101051",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "hot": "浏览量 1千+"
      },
      "202": {
        "id": 202,
        "imgs": [
          "images/products/gpu_zotac.png",
          "images/cats/gpu.png",
          "images/products/gpu_zotac.png",
          "images/cats/gpu.png",
          "images/products/gpu_zotac.png",
          "images/cats/gpu.png",
          "images/cats/gpu.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 1948,
        "finalLabel": "到手价",
        "oldPrice": 2162,
        "enjoyed": [
          "满1998减280"
        ],
        "extra": [
          "京东白条立减¥19",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "C",
        "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
        "chips": [
          "在仓直发"
        ],
        "params": [
          {
            "v": "1725MHz",
            "k": "核心频率"
          },
          {
            "v": "GDDR6",
            "k": "显存类型"
          },
          {
            "v": "8GB",
            "k": "显存"
          },
          {
            "v": "256bit",
            "k": "显存位宽"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·顺丰包邮·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101052",
          "rows": [
            {
              "k": "成色等级",
              "v": "9成新",
              "note": "散热鳍片轻微氧化"
            },
            {
              "k": "烤机测试",
              "v": "30 分钟无花屏",
              "note": "核心温度峰值 71℃"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "SN 码可官网查询"
            },
            {
              "k": "显存检测",
              "v": "无坏块",
              "note": "MemTest 全绿"
            },
            {
              "k": "附件",
              "v": "裸卡",
              "note": "不含原盒"
            }
          ]
        },
        "desc": "TDP功耗220W｜流处理器数5888",
        "hot": "浏览量 8百+"
      },
      "203": {
        "id": 203,
        "imgs": [
          "images/cats/monitor.png",
          "images/cats/monitor.png",
          "images/cats/monitor.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 588,
        "finalLabel": "到手价",
        "oldPrice": 653,
        "enjoyed": [
          "满398减50"
        ],
        "extra": [
          "京东白条立减¥6",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "B",
        "title": "AOC 27G2SP 黑色 27.0英寸",
        "chips": [
          "在仓直发",
          "适合游戏电竞"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101053",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "分辨率1920*1080｜屏幕刷新率165Hz",
        "hot": ""
      },
      "204": {
        "id": 204,
        "imgs": [
          "images/cats/monitor.png",
          "images/cats/monitor.png",
          "images/cats/monitor.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 598,
        "finalLabel": "到手价",
        "oldPrice": 664,
        "enjoyed": [
          "满398减50"
        ],
        "extra": [
          "京东白条立减¥6",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "B",
        "title": "AOC 27B1H 黑色 27.0英寸",
        "chips": [
          "在仓直发",
          "IPS技术"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101054",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "分辨率1920*1080｜屏幕刷新率60Hz",
        "hot": ""
      },
      "205": {
        "id": 205,
        "imgs": [
          "images/products/iphone14pm.png",
          "images/products/iphone14pm.png",
          "images/products/iphone14pm.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 4280,
        "finalLabel": "到手价",
        "oldPrice": 4751,
        "enjoyed": [
          "官方验机补贴200"
        ],
        "extra": [
          "京东白条立减¥43",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "S",
        "title": "iPhone 14 Pro Max 256G 暗紫色 国行",
        "chips": [
          "在仓直发",
          "一年质保"
        ],
        "params": [
          {
            "v": "256G",
            "k": "存储容量"
          },
          {
            "v": "92%",
            "k": "电池健康"
          },
          {
            "v": "国行",
            "k": "版本类型"
          },
          {
            "v": "全网通5G",
            "k": "网络制式"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·电池检测",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101055",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "背板轻微划痕"
            },
            {
              "k": "功能检测",
              "v": "58 项全部通过",
              "note": "面容识别、无线充正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "电池健康",
              "v": "92%",
              "note": "循环 318 次"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            }
          ]
        },
        "desc": "电池健康92%｜支持面容ID",
        "hot": "人气商品，超900人浏览"
      },
      "206": {
        "id": 206,
        "imgs": [
          "images/products/telephoto_lens.png",
          "images/products/telephoto_lens.png",
          "images/products/telephoto_lens.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 8680,
        "finalLabel": "到手价",
        "oldPrice": 9635,
        "enjoyed": [
          "满5000减200"
        ],
        "extra": [
          "京东白条立减¥87",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "B",
        "title": "索尼 70-200mm F2.8 GM 二代 长焦镜头",
        "chips": [
          "在仓直发",
          "镜头推荐"
        ],
        "params": [
          {
            "v": "F2.8",
            "k": "最大光圈"
          },
          {
            "v": "70-200mm",
            "k": "焦距"
          },
          {
            "v": "E卡口",
            "k": "卡口类型"
          },
          {
            "v": "1405g",
            "k": "重量"
          }
        ],
        "service": "一年质保·7天无理由·极速退款· CMOS 检测",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101056",
          "rows": [
            {
              "k": "成色等级",
              "v": "9成新",
              "note": "镜身漆面轻微磨损"
            },
            {
              "k": "镜片检测",
              "v": "无霉无雾",
              "note": "微灰不影响成像"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "编号与保修卡一致"
            },
            {
              "k": "功能检测",
              "v": "自动对焦正常",
              "note": "防抖组件正常"
            },
            {
              "k": "附件",
              "v": "含前后盖",
              "note": "不含原盒"
            }
          ]
        },
        "desc": "对焦次数少｜镜身轻微使用痕迹",
        "hot": ""
      },
      "207": {
        "id": 207,
        "imgs": [
          "images/products/iphone17pm.png",
          "images/products/iphone17pm.png",
          "images/products/iphone17pm.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 8280,
        "finalLabel": "到手价",
        "oldPrice": 9191,
        "enjoyed": [
          "国家贴息"
        ],
        "extra": [
          "京东白条立减¥83",
          "国家贴息"
        ],
        "cond": "99",
        "grade": "S",
        "title": "iPhone 17 Pro Max 512G 星宇橙色",
        "chips": [
          "在仓直发",
          "分期商城"
        ],
        "params": [
          {
            "v": "256G",
            "k": "存储容量"
          },
          {
            "v": "92%",
            "k": "电池健康"
          },
          {
            "v": "国行",
            "k": "版本类型"
          },
          {
            "v": "全网通5G",
            "k": "网络制式"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·电池检测",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101057",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "背板轻微划痕"
            },
            {
              "k": "功能检测",
              "v": "58 项全部通过",
              "note": "面容识别、无线充正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "电池健康",
              "v": "92%",
              "note": "循环 318 次"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            }
          ]
        },
        "desc": "箱说全｜支持以旧换新",
        "hot": ""
      },
      "208": {
        "id": 208,
        "imgs": [
          "images/cats/gpu.png",
          "images/cats/gpu.png",
          "images/cats/gpu.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 3980,
        "finalLabel": "到手价",
        "oldPrice": 4418,
        "enjoyed": [
          "满3000减150"
        ],
        "extra": [
          "京东白条立减¥40",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "A",
        "title": "技嘉 RTX 4070 Ti 超级雕 12G",
        "chips": [
          "在仓直发"
        ],
        "params": [
          {
            "v": "1725MHz",
            "k": "核心频率"
          },
          {
            "v": "GDDR6",
            "k": "显存类型"
          },
          {
            "v": "8GB",
            "k": "显存"
          },
          {
            "v": "256bit",
            "k": "显存位宽"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·顺丰包邮·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101058",
          "rows": [
            {
              "k": "成色等级",
              "v": "9成新",
              "note": "散热鳍片轻微氧化"
            },
            {
              "k": "烤机测试",
              "v": "30 分钟无花屏",
              "note": "核心温度峰值 71℃"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "SN 码可官网查询"
            },
            {
              "k": "显存检测",
              "v": "无坏块",
              "note": "MemTest 全绿"
            },
            {
              "k": "附件",
              "v": "裸卡",
              "note": "不含原盒"
            }
          ]
        },
        "desc": "核心频率2610MHz｜显存12GB",
        "hot": ""
      },
      "209": {
        "id": 209,
        "imgs": [
          "images/cats/laptop.png",
          "images/cats/laptop.png",
          "images/cats/laptop.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 6180,
        "finalLabel": "到手价",
        "oldPrice": 6860,
        "enjoyed": [
          "满5000减200"
        ],
        "extra": [
          "京东白条立减¥62",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "B",
        "title": "联想拯救者 Y7000P 2025 16G+1T",
        "chips": [
          "在仓直发",
          "适合游戏电竞"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101059",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "屏幕刷新率240Hz｜RTX5060",
        "hot": ""
      },
      "210": {
        "id": 210,
        "imgs": [
          "images/cats/sneaker.png",
          "images/cats/sneaker.png",
          "images/cats/sneaker.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 1280,
        "finalLabel": "到手价",
        "oldPrice": 1421,
        "enjoyed": [
          "满999减60"
        ],
        "extra": [
          "京东白条立减¥13",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "A",
        "title": "Air Jordan 1 高帮 黑红配色 42.5码",
        "chips": [
          "潮奢大牌",
          "一物一验"
        ],
        "params": [
          {
            "v": "42.5码",
            "k": "尺码"
          },
          {
            "v": "正品",
            "k": "鉴定结果"
          },
          {
            "v": "高帮",
            "k": "鞋型"
          },
          {
            "v": "橡胶",
            "k": "鞋底材质"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101050",
          "rows": [
            {
              "k": "成色等级",
              "v": "9成新",
              "note": "鞋头轻微褶皱"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "支持线上复核"
            },
            {
              "k": "鞋底磨损",
              "v": "前掌约 10%",
              "note": "后跟几乎无磨损"
            },
            {
              "k": "尺码",
              "v": "42.5 码",
              "note": "实测内长 27.0cm"
            },
            {
              "k": "附件",
              "v": "含鞋盒",
              "note": "附购买凭证"
            }
          ]
        },
        "desc": "正品保障｜附购买凭证",
        "hot": ""
      },
      "211": {
        "id": 211,
        "imgs": [
          "images/cats/lv_bag.png",
          "images/cats/lv_bag.png",
          "images/cats/lv_bag.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 6980,
        "finalLabel": "到手价",
        "oldPrice": 7748,
        "enjoyed": [
          "满5000减200"
        ],
        "extra": [
          "京东白条立减¥70",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "S",
        "title": "LV 老花 枕头包 PM 全配",
        "chips": [
          "一物一验",
          "7天无理由"
        ],
        "params": [
          {
            "v": "95新",
            "k": "成色等级"
          },
          {
            "v": "附证书",
            "k": "鉴定报告"
          },
          {
            "v": "无磨损",
            "k": "五金状态"
          },
          {
            "v": "箱说全",
            "k": "附件"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101051",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "四角无磨损"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "中检合作机构出具报告"
            },
            {
              "k": "五金状态",
              "v": "无明显氧化",
              "note": "拉链顺滑"
            },
            {
              "k": "内里清洁",
              "v": "已专业清洁",
              "note": "无异味"
            },
            {
              "k": "附件",
              "v": "箱说全",
              "note": "含防尘袋与鉴定证书"
            }
          ]
        },
        "desc": "附鉴定证书｜五金无明显磨损",
        "hot": ""
      },
      "212": {
        "id": 212,
        "imgs": [
          "images/cats/gold_watch.png",
          "images/cats/gold_watch.png",
          "images/cats/gold_watch.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 96800,
        "finalLabel": "到手价",
        "oldPrice": 107448,
        "enjoyed": [
          "官方验补贴500"
        ],
        "extra": [
          "京东白条立减¥968",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "A",
        "title": "劳力士 间金绿圈 自动机械 41mm",
        "chips": [
          "一物一验",
          "在仓直发"
        ],
        "params": [
          {
            "v": "95新",
            "k": "成色等级"
          },
          {
            "v": "附证书",
            "k": "鉴定报告"
          },
          {
            "v": "无磨损",
            "k": "五金状态"
          },
          {
            "v": "箱说全",
            "k": "附件"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101052",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "四角无磨损"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "中检合作机构出具报告"
            },
            {
              "k": "五金状态",
              "v": "无明显氧化",
              "note": "拉链顺滑"
            },
            {
              "k": "内里清洁",
              "v": "已专业清洁",
              "note": "无异味"
            },
            {
              "k": "附件",
              "v": "箱说全",
              "note": "含防尘袋与鉴定证书"
            }
          ]
        },
        "desc": "表扣年份2019｜走时精准",
        "hot": "人气商品，超2千人浏览"
      },
      "213": {
        "id": 213,
        "imgs": [
          "images/cats/blue_bag.png",
          "images/cats/blue_bag.png",
          "images/cats/blue_bag.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 5280,
        "finalLabel": "到手价",
        "oldPrice": 5861,
        "enjoyed": [
          "满3000减150"
        ],
        "extra": [
          "京东白条立减¥53",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "A",
        "title": "Prada 奶蓝色 手提单肩包 中号",
        "chips": [
          "一物一验"
        ],
        "params": [
          {
            "v": "95新",
            "k": "成色等级"
          },
          {
            "v": "附证书",
            "k": "鉴定报告"
          },
          {
            "v": "无磨损",
            "k": "五金状态"
          },
          {
            "v": "箱说全",
            "k": "附件"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101053",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "四角无磨损"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "中检合作机构出具报告"
            },
            {
              "k": "五金状态",
              "v": "无明显氧化",
              "note": "拉链顺滑"
            },
            {
              "k": "内里清洁",
              "v": "已专业清洁",
              "note": "无异味"
            },
            {
              "k": "附件",
              "v": "箱说全",
              "note": "含防尘袋与鉴定证书"
            }
          ]
        },
        "desc": "内里干净｜附防尘袋",
        "hot": ""
      },
      "214": {
        "id": 214,
        "imgs": [
          "images/cats/pearl_necklace.png",
          "images/cats/pearl_necklace.png",
          "images/cats/pearl_necklace.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 3680,
        "finalLabel": "到手价",
        "oldPrice": 4085,
        "enjoyed": [
          "满1998减280"
        ],
        "extra": [
          "京东白条立减¥37",
          "国家贴息"
        ],
        "cond": "99",
        "grade": "S",
        "title": "Akoya 海水珍珠项链 7.5-8mm",
        "chips": [
          "首饰"
        ],
        "params": [
          {
            "v": "95新",
            "k": "成色等级"
          },
          {
            "v": "附证书",
            "k": "鉴定报告"
          },
          {
            "v": "无磨损",
            "k": "五金状态"
          },
          {
            "v": "箱说全",
            "k": "附件"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101054",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "四角无磨损"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "中检合作机构出具报告"
            },
            {
              "k": "五金状态",
              "v": "无明显氧化",
              "note": "拉链顺滑"
            },
            {
              "k": "内里清洁",
              "v": "已专业清洁",
              "note": "无异味"
            },
            {
              "k": "附件",
              "v": "箱说全",
              "note": "含防尘袋与鉴定证书"
            }
          ]
        },
        "desc": "正圆强光｜附鉴定证书",
        "hot": ""
      },
      "215": {
        "id": 215,
        "imgs": [
          "images/cats/pop_toy.png",
          "images/cats/pop_toy.png",
          "images/cats/pop_toy.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 1580,
        "finalLabel": "到手价",
        "oldPrice": 1754,
        "enjoyed": [
          "满999减60"
        ],
        "extra": [
          "京东白条立减¥16",
          "国家贴息"
        ],
        "cond": "99",
        "grade": "S",
        "title": "泡泡玛特 MEGA 珍藏系列 1000%",
        "chips": [
          "兴趣玩具"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101055",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "盒说全｜未拆封",
        "hot": ""
      },
      "216": {
        "id": 216,
        "imgs": [
          "images/cats/bike.png",
          "images/cats/bike.png",
          "images/cats/bike.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 1880,
        "finalLabel": "到手价",
        "oldPrice": 2087,
        "enjoyed": [
          "满999减60"
        ],
        "extra": [
          "京东白条立减¥19",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "B",
        "title": "捷安特 公路车 22速 碳叉",
        "chips": [
          "运动户外",
          "同城自提"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101056",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "骑行里程约800km｜已保养",
        "hot": ""
      },
      "217": {
        "id": 217,
        "imgs": [
          "images/cats/pool_cue.png",
          "images/cats/pool_cue.png",
          "images/cats/pool_cue.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 1180,
        "finalLabel": "到手价",
        "oldPrice": 1310,
        "enjoyed": [
          "满999减60"
        ],
        "extra": [
          "京东白条立减¥12",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "A",
        "title": "奥秘 台球杆 小头 1/2 分体",
        "chips": [
          "运动户外"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101057",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "杆头已修整｜附杆桶",
        "hot": ""
      },
      "218": {
        "id": 218,
        "imgs": [
          "images/cats/guitar.png",
          "images/cats/guitar.png",
          "images/cats/guitar.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 520,
        "finalLabel": "到手价",
        "oldPrice": 577,
        "enjoyed": [
          "满398减50"
        ],
        "extra": [
          "京东白条立减¥5",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "B",
        "title": "雅马哈 F310 民谣吉他 41寸",
        "chips": [
          "乐器"
        ],
        "params": [
          {
            "v": "1920*1080",
            "k": "分辨率"
          },
          {
            "v": "144Hz",
            "k": "屏幕刷新率"
          },
          {
            "v": "IPS",
            "k": "面板类型"
          },
          {
            "v": "23.8英寸",
            "k": "屏幕尺寸"
          }
        ],
        "service": "一年质保·7天无理由·极速退款·清洁消毒",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101058",
          "rows": [
            {
              "k": "成色等级",
              "v": "95新",
              "note": "边框细微使用痕迹"
            },
            {
              "k": "功能检测",
              "v": "42 项全部通过",
              "note": "亮点、坏点、接口均正常"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "序列号与官方备案一致"
            },
            {
              "k": "维修史",
              "v": "无拆无修",
              "note": "防拆标签完好"
            },
            {
              "k": "清洁消毒",
              "v": "已出厂清洁",
              "note": "紫外线消毒 30 分钟"
            }
          ]
        },
        "desc": "面板无磕碰｜附琴包背带",
        "hot": ""
      },
      "219": {
        "id": 219,
        "imgs": [
          "images/cats/puffer_jacket.png",
          "images/cats/puffer_jacket.png",
          "images/cats/puffer_jacket.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 4980,
        "finalLabel": "到手价",
        "oldPrice": 5528,
        "enjoyed": [
          "满3000减150"
        ],
        "extra": [
          "京东白条立减¥50",
          "国家贴息"
        ],
        "cond": "95",
        "grade": "A",
        "title": "Moncler 亮面羽绒服 2码",
        "chips": [
          "服饰",
          "1折大牌"
        ],
        "params": [
          {
            "v": "42.5码",
            "k": "尺码"
          },
          {
            "v": "正品",
            "k": "鉴定结果"
          },
          {
            "v": "高帮",
            "k": "鞋型"
          },
          {
            "v": "橡胶",
            "k": "鞋底材质"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101059",
          "rows": [
            {
              "k": "成色等级",
              "v": "9成新",
              "note": "鞋头轻微褶皱"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "支持线上复核"
            },
            {
              "k": "鞋底磨损",
              "v": "前掌约 10%",
              "note": "后跟几乎无磨损"
            },
            {
              "k": "尺码",
              "v": "42.5 码",
              "note": "实测内长 27.0cm"
            },
            {
              "k": "附件",
              "v": "含鞋盒",
              "note": "附购买凭证"
            }
          ]
        },
        "desc": "充绒量足｜无破损",
        "hot": ""
      },
      "220": {
        "id": 220,
        "imgs": [
          "images/cats/hoodie.png",
          "images/cats/hoodie.png",
          "images/cats/hoodie.png"
        ],
        "stockTip": "库存仅此一件，先到先得",
        "price": 480,
        "finalLabel": "到手价",
        "oldPrice": 533,
        "enjoyed": [
          "满398减50"
        ],
        "extra": [
          "京东白条立减¥5",
          "国家贴息"
        ],
        "cond": "9",
        "grade": "B",
        "title": "Essentials 经典卫衣 灰色 L码",
        "chips": [
          "服饰"
        ],
        "params": [
          {
            "v": "42.5码",
            "k": "尺码"
          },
          {
            "v": "正品",
            "k": "鉴定结果"
          },
          {
            "v": "高帮",
            "k": "鞋型"
          },
          {
            "v": "橡胶",
            "k": "鞋底材质"
          }
        ],
        "service": "一物一验·7天无理由·极速退款·假一赔三",
        "delivery": {
          "way": "快递上门",
          "time": "预计4天后(10月20日)送达",
          "from": "深圳市发至大连市",
          "note": "送货上门｜17:30前付款，预计4天后(10月20日)12:00前送达"
        },
        "report": {
          "code": "ZZ-YJ-2400101050",
          "rows": [
            {
              "k": "成色等级",
              "v": "9成新",
              "note": "鞋头轻微褶皱"
            },
            {
              "k": "真伪鉴定",
              "v": "正品",
              "note": "支持线上复核"
            },
            {
              "k": "鞋底磨损",
              "v": "前掌约 10%",
              "note": "后跟几乎无磨损"
            },
            {
              "k": "尺码",
              "v": "42.5 码",
              "note": "实测内长 27.0cm"
            },
            {
              "k": "附件",
              "v": "含鞋盒",
              "note": "附购买凭证"
            }
          ]
        },
        "desc": "无起球｜正品保障",
        "hot": ""
      }
    },
    "verify": {
      "title": "官方验",
      "text": "验成色 · 验功能 · 验真假",
      "stamp": "已验"
    },
    "recommend": [
      {
        "id": 201,
        "cat": "digital",
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术",
          "适合游戏电竞"
        ],
        "hot": "浏览量 1千+"
      },
      {
        "id": 202,
        "cat": "digital",
        "img": "images/products/gpu_zotac.png",
        "cond": "95",
        "grade": "C",
        "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
        "desc": "TDP功耗220W｜流处理器数5888",
        "price": 1948,
        "promo": "满1998减280",
        "tags": [
          "在仓直发"
        ],
        "hot": "浏览量 8百+"
      },
      {
        "id": 203,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "95",
        "grade": "B",
        "title": "AOC 27G2SP 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率165Hz",
        "price": 588,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "适合游戏电竞"
        ]
      },
      {
        "id": 204,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 27B1H 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率60Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      }
    ]
  },
  "data/favorite.json": {
    "tabs": [
      "订阅",
      "收藏",
      "足迹"
    ],
    "favTip": "二手商品均为1件，先付先得哦",
    "favorites": [
      {
        "id": 201,
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "coupon": "领",
        "tags": [
          "在仓直发",
          "IPS技术"
        ],
        "hot": "人气商品，超500人浏览"
      }
    ],
    "fpFilters": [
      "全部",
      "电脑设备"
    ],
    "footprints": [
      {
        "date": "今天",
        "list": [
          {
            "id": 202,
            "img": "images/products/gpu_zotac.png",
            "cond": "95",
            "grade": "C",
            "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
            "desc": "TDP功耗220W｜流处理器数5888",
            "price": 1948,
            "tags": [
              "在仓直发"
            ]
          },
          {
            "id": 201,
            "img": "images/products/monitor_aoc.png",
            "cond": "9",
            "grade": "B",
            "title": "AOC 24G2 黑红色 23.8英寸",
            "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
            "price": 598,
            "tags": [
              "在仓直发",
              "适合游戏电竞",
              "可调节支架"
            ]
          }
        ]
      }
    ],
    "subscribe": [
      {
        "name": "显示器 上新提醒",
        "desc": "今日新增 12 件，最低 ¥388 起",
        "img": "images/cats/monitor.png"
      },
      {
        "name": "索泰 显卡 降价提醒",
        "desc": "关注价格 2000 以下",
        "img": "images/cats/gpu.png"
      },
      {
        "name": "iPhone 14 Pro Max",
        "desc": "今日新增 5 件官方验商品",
        "img": "images/cats/phone_purple.png"
      }
    ],
    "recommend": [
      {
        "id": 203,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "95",
        "grade": "B",
        "title": "AOC 27G2SP 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率165Hz",
        "price": 588,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "适合游戏电竞"
        ]
      },
      {
        "id": 204,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 27B1H 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率60Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      },
      {
        "id": 207,
        "cat": "digital",
        "img": "images/products/iphone17pm.png",
        "cond": "99",
        "grade": "S",
        "title": "iPhone 17 Pro Max 512G 星宇橙色",
        "desc": "箱说全｜支持以旧换新",
        "price": 8280,
        "promo": "国家贴息",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 206,
        "cat": "fun",
        "img": "images/products/telephoto_lens.png",
        "cond": "9",
        "grade": "B",
        "title": "索尼 70-200mm F2.8 GM 二代 长焦镜头",
        "desc": "对焦次数少｜镜身轻微使用痕迹",
        "price": 8680,
        "promo": "满5000减200",
        "tags": [
          "镜头推荐"
        ]
      }
    ]
  },
  "data/home.json": {
    "hotWords": [
      "格力 电风扇",
      "iphone 14 pro max",
      "索泰 显卡",
      "大疆 osmoaction6",
      "苹果 智能手表"
    ],
    "channels": [
      {
        "id": "reco",
        "name": "推荐",
        "icon": "images/icons/tab_reco.png"
      },
      {
        "id": "lux",
        "name": "奢品馆",
        "icon": "images/icons/tab_luxury.png"
      },
      {
        "id": "digital",
        "name": "电子城",
        "icon": "images/icons/tab_digital.png"
      },
      {
        "id": "fun",
        "name": "玩乐好物",
        "icon": "images/icons/tab_fun.png"
      }
    ],
    "catRows": [
      [
        {
          "name": "手机",
          "img": "images/cats/phone_apple.png",
          "link": "category.html?cat=phone"
        },
        {
          "name": "平板",
          "img": "images/cats/tablet.png",
          "link": "category.html?cat=pad"
        },
        {
          "name": "笔记本",
          "img": "images/cats/laptop.png",
          "link": "category.html?cat=notebook"
        },
        {
          "name": "腕表",
          "img": "images/cats/gold_watch.png",
          "link": "category.html?cat=goldwatch"
        },
        {
          "name": "骑行",
          "img": "images/cats/bike.png",
          "link": "search.html?kw=公路车"
        },
        {
          "name": "潮玩",
          "img": "images/cats/pop_toy.png",
          "link": "search.html?kw=泡泡玛特"
        },
        {
          "name": "包袋",
          "img": "images/cats/lv_bag.png",
          "link": "category.html?cat=bag"
        },
        {
          "name": "台球杆",
          "img": "images/cats/pool_cue.png",
          "link": "search.html?kw=台球杆"
        },
        {
          "name": "摄影航拍",
          "img": "images/cats/camera.png",
          "link": "category.html?cat=camera"
        },
        {
          "name": "新能源车",
          "img": "images/cats/ev_car.png",
          "link": "search.html?kw=特斯拉"
        },
        {
          "name": "智能手表",
          "img": "images/cats/smart_watch.png",
          "link": "category.html?cat=watch"
        }
      ],
      [
        {
          "name": "首饰",
          "img": "images/cats/pearl_necklace.png",
          "link": "category.html?cat=jewel"
        },
        {
          "name": "潮鞋潮服",
          "img": "images/cats/sneaker_bw.png",
          "link": "detail.html?id=210"
        },
        {
          "name": "装机广场",
          "img": "images/cats/pc_case_rgb.png",
          "link": "category.html?cat=office"
        },
        {
          "name": "乐器",
          "img": "images/cats/guitar.png",
          "link": "search.html?kw=吉他"
        },
        {
          "name": "羽毛球拍",
          "img": "images/cats/racket.png",
          "link": "search.html?kw=羽毛球拍"
        },
        {
          "name": "黄金",
          "img": "images/cats/gold_bar.png",
          "link": "category.html?cat=jewel"
        },
        {
          "name": "相机好礼",
          "img": "images/cats/camera_compact.png",
          "link": "category.html?cat=camera"
        },
        {
          "name": "限时秒杀",
          "img": "images/cats/buds_square_case.png",
          "link": "category.html?cat=pick"
        },
        {
          "name": "图书小说",
          "img": "images/cats/keyboard.png",
          "link": "category.html?cat=book"
        },
        {
          "name": "品牌馆",
          "img": "images/cats/consignment.png",
          "link": "category.html?cat=brand"
        },
        {
          "name": "全部分类",
          "img": "images/icons/cat_all.svg",
          "link": "category.html"
        }
      ]
    ],
    "recycle": {
      "title": "转转回收",
      "phone": {
        "name": "iPhone 14 Pro Max",
        "tag": "更换",
        "price": 3185,
        "img": "images/products/iphone14pm.png",
        "corner": "热门",
        "desc": "手机数码上门回收"
      },
      "tiles": [
        {
          "name": "奢侈品",
          "img": "images/cats/gold_watch.png",
          "link": "category.html?cat=watch"
        },
        {
          "name": "100+品类",
          "img": "images/cats/earbuds.png",
          "badge": "闲置换钱",
          "link": "publish.html"
        }
      ]
    },
    "ad": {
      "title": "冬季潮流风向标",
      "year": "2026 WINTER",
      "brand": "MaxMara",
      "line": "羊毛大衣仅4k+",
      "btn": "立即抢购",
      "img": "images/banner/ad_winter_fashion.png",
      "link": "search.html?kw=羽绒服"
    },
    "goods": [
      {
        "id": 201,
        "cat": "digital",
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术",
          "适合游戏电竞"
        ],
        "hot": "浏览量 1千+"
      },
      {
        "id": 202,
        "cat": "digital",
        "img": "images/products/gpu_zotac.png",
        "cond": "95",
        "grade": "C",
        "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
        "desc": "TDP功耗220W｜流处理器数5888",
        "price": 1948,
        "promo": "满1998减280",
        "tags": [
          "在仓直发"
        ],
        "hot": "浏览量 8百+"
      },
      {
        "id": 203,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "95",
        "grade": "B",
        "title": "AOC 27G2SP 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率165Hz",
        "price": 588,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "适合游戏电竞"
        ]
      },
      {
        "id": 204,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 27B1H 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率60Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      },
      {
        "id": 205,
        "cat": "digital",
        "img": "images/products/iphone14pm.png",
        "cond": "95",
        "grade": "S",
        "title": "iPhone 14 Pro Max 256G 暗紫色 国行",
        "desc": "电池健康92%｜支持面容ID",
        "price": 4280,
        "promo": "官方验机补贴200",
        "tags": [
          "在仓直发",
          "一年质保"
        ],
        "hot": "人气商品，超900人浏览"
      },
      {
        "id": 206,
        "cat": "fun",
        "img": "images/products/telephoto_lens.png",
        "cond": "9",
        "grade": "B",
        "title": "索尼 70-200mm F2.8 GM 二代 长焦镜头",
        "desc": "对焦次数少｜镜身轻微使用痕迹",
        "price": 8680,
        "promo": "满5000减200",
        "tags": [
          "在仓直发",
          "镜头推荐"
        ]
      },
      {
        "id": 207,
        "cat": "digital",
        "img": "images/products/iphone17pm.png",
        "cond": "99",
        "grade": "S",
        "title": "iPhone 17 Pro Max 512G 星宇橙色",
        "desc": "箱说全｜支持以旧换新",
        "price": 8280,
        "promo": "国家贴息",
        "tags": [
          "在仓直发",
          "分期商城"
        ]
      },
      {
        "id": 208,
        "cat": "digital",
        "img": "images/cats/gpu.png",
        "cond": "9",
        "grade": "A",
        "title": "技嘉 RTX 4070 Ti 超级雕 12G",
        "desc": "核心频率2610MHz｜显存12GB",
        "price": 3980,
        "promo": "满3000减150",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 209,
        "cat": "digital",
        "img": "images/cats/laptop.png",
        "cond": "95",
        "grade": "B",
        "title": "联想拯救者 Y7000P 2025 16G+1T",
        "desc": "屏幕刷新率240Hz｜RTX5060",
        "price": 6180,
        "promo": "满5000减200",
        "tags": [
          "在仓直发",
          "适合游戏电竞"
        ]
      },
      {
        "id": 210,
        "cat": "lux",
        "img": "images/cats/sneaker.png",
        "cond": "9",
        "grade": "A",
        "title": "Air Jordan 1 高帮 黑红配色 42.5码",
        "desc": "正品保障｜附购买凭证",
        "price": 1280,
        "promo": "满999减60",
        "tags": [
          "潮奢大牌",
          "一物一验"
        ]
      },
      {
        "id": 211,
        "cat": "lux",
        "img": "images/cats/lv_bag.png",
        "cond": "95",
        "grade": "S",
        "title": "LV 老花 枕头包 PM 全配",
        "desc": "附鉴定证书｜五金无明显磨损",
        "price": 6980,
        "promo": "满5000减200",
        "tags": [
          "一物一验",
          "7天无理由"
        ]
      },
      {
        "id": 212,
        "cat": "lux",
        "img": "images/cats/gold_watch.png",
        "cond": "9",
        "grade": "A",
        "title": "劳力士 间金绿圈 自动机械 41mm",
        "desc": "表扣年份2019｜走时精准",
        "price": 96800,
        "promo": "官方验补贴500",
        "tags": [
          "一物一验",
          "在仓直发"
        ],
        "hot": "人气商品，超2千人浏览"
      },
      {
        "id": 213,
        "cat": "lux",
        "img": "images/cats/blue_bag.png",
        "cond": "95",
        "grade": "A",
        "title": "Prada 奶蓝色 手提单肩包 中号",
        "desc": "内里干净｜附防尘袋",
        "price": 5280,
        "promo": "满3000减150",
        "tags": [
          "一物一验"
        ]
      },
      {
        "id": 214,
        "cat": "lux",
        "img": "images/cats/pearl_necklace.png",
        "cond": "99",
        "grade": "S",
        "title": "Akoya 海水珍珠项链 7.5-8mm",
        "desc": "正圆强光｜附鉴定证书",
        "price": 3680,
        "promo": "满1998减280",
        "tags": [
          "首饰"
        ]
      },
      {
        "id": 215,
        "cat": "fun",
        "img": "images/cats/pop_toy.png",
        "cond": "99",
        "grade": "S",
        "title": "泡泡玛特 MEGA 珍藏系列 1000%",
        "desc": "盒说全｜未拆封",
        "price": 1580,
        "promo": "满999减60",
        "tags": [
          "兴趣玩具"
        ]
      },
      {
        "id": 216,
        "cat": "fun",
        "img": "images/cats/bike.png",
        "cond": "9",
        "grade": "B",
        "title": "捷安特 公路车 22速 碳叉",
        "desc": "骑行里程约800km｜已保养",
        "price": 1880,
        "promo": "满999减60",
        "tags": [
          "运动户外",
          "同城自提"
        ]
      },
      {
        "id": 217,
        "cat": "fun",
        "img": "images/cats/pool_cue.png",
        "cond": "95",
        "grade": "A",
        "title": "奥秘 台球杆 小头 1/2 分体",
        "desc": "杆头已修整｜附杆桶",
        "price": 1180,
        "promo": "满999减60",
        "tags": [
          "运动户外"
        ]
      },
      {
        "id": 218,
        "cat": "fun",
        "img": "images/cats/guitar.png",
        "cond": "9",
        "grade": "B",
        "title": "雅马哈 F310 民谣吉他 41寸",
        "desc": "面板无磕碰｜附琴包背带",
        "price": 520,
        "promo": "满398减50",
        "tags": [
          "乐器"
        ]
      },
      {
        "id": 219,
        "cat": "lux",
        "img": "images/cats/puffer_jacket.png",
        "cond": "95",
        "grade": "A",
        "title": "Moncler 亮面羽绒服 2码",
        "desc": "充绒量足｜无破损",
        "price": 4980,
        "promo": "满3000减150",
        "tags": [
          "服饰",
          "1折大牌"
        ]
      },
      {
        "id": 220,
        "cat": "lux",
        "img": "images/cats/hoodie.png",
        "cond": "9",
        "grade": "B",
        "title": "Essentials 经典卫衣 灰色 L码",
        "desc": "无起球｜正品保障",
        "price": 480,
        "promo": "满398减50",
        "tags": [
          "服饰"
        ]
      }
    ]
  },
  "data/mine.json": {
    "user": {
      "name": "slh 24001010513",
      "avatar": "images/avatars/avatar1.png",
      "id": "ZZ24001010513"
    },
    "stats": [
      {
        "k": "红包",
        "v": 14,
        "link": "#"
      },
      {
        "k": "收藏",
        "v": 1,
        "link": "favorite.html?tab=fav"
      },
      {
        "k": "足迹",
        "v": 1,
        "link": "favorite.html?tab=foot"
      },
      {
        "k": "购物车",
        "v": 0,
        "link": "cart.html"
      },
      {
        "k": "订阅",
        "v": 0,
        "link": "favorite.html?tab=sub"
      }
    ],
    "orders": [
      {
        "title": "购买",
        "items": [
          {
            "icon": "i-truck",
            "name": "待发货",
            "badge": 0
          },
          {
            "icon": "i-box",
            "name": "待收货",
            "badge": 0
          },
          {
            "icon": "i-return",
            "name": "退款/售后",
            "badge": 0
          }
        ]
      },
      {
        "title": "出售",
        "items": [
          {
            "icon": "i-order",
            "name": "我卖的",
            "badge": 0
          },
          {
            "icon": "i-list",
            "name": "我发布",
            "badge": 0
          }
        ]
      }
    ],
    "earn": {
      "icon": "i-edit",
      "title": "闲置赚钱",
      "desc": "快速发布，立即赚钱～",
      "link": "publish.html"
    },
    "asset": {
      "title": "我的资产",
      "ask": "测一测，手机能卖多少钱？",
      "goods": {
        "name": "iPhone 14 Pro Max",
        "img": "images/products/iphone14pm.png",
        "corner": "热门",
        "price": 3185,
        "label": "最高可卖",
        "sub": "新人专属补贴 ¥508"
      },
      "btn": "测一测"
    },
    "quote": {
      "title": "测一测，你的手机能卖多少钱",
      "models": [
        {
          "name": "iPhone 14 Pro Max",
          "base": 3185
        },
        {
          "name": "iPhone 13 128G",
          "base": 2280
        },
        {
          "name": "华为 Mate 60",
          "base": 3680
        },
        {
          "name": "小米 14",
          "base": 2080
        }
      ],
      "conds": [
        {
          "name": "99新",
          "rate": 1
        },
        {
          "name": "95新",
          "rate": 0.92
        },
        {
          "name": "9新",
          "rate": 0.84
        },
        {
          "name": "8新",
          "rate": 0.72
        }
      ],
      "extras": [
        {
          "name": "箱说全",
          "add": 120
        },
        {
          "name": "官方在保",
          "add": 180
        },
        {
          "name": "无拆无修",
          "add": 90
        }
      ],
      "subsidy": 508
    },
    "finance": [
      {
        "v": "299",
        "unit": "元起",
        "k": "分期商城",
        "icon": ""
      },
      {
        "v": "5",
        "unit": "万",
        "k": "借款",
        "icon": ""
      },
      {
        "v": "1",
        "unit": "元起",
        "k": "乐租",
        "icon": "",
        "tag": "出游租"
      },
      {
        "v": "0",
        "unit": "",
        "k": "余额",
        "icon": ""
      },
      {
        "v": "",
        "unit": "",
        "k": "我的钱包",
        "icon": "i-card"
      }
    ],
    "bindTip": {
      "text": "请尽快绑定收款账户，避免影响结算",
      "btn": "去绑定"
    },
    "services": [
      [
        {
          "icon": "i-scan",
          "name": "上门回收",
          "dot": true
        },
        {
          "icon": "i-coin",
          "name": "手机3C招商"
        },
        {
          "icon": "i-card",
          "name": "租享生活"
        },
        {
          "icon": "i-headset",
          "name": "客服中心"
        },
        {
          "icon": "i-shield",
          "name": "安全中心"
        }
      ],
      [
        {
          "icon": "i-redpacket",
          "name": "领券中心"
        },
        {
          "icon": "i-bell",
          "name": "消息通知"
        },
        {
          "icon": "i-setting",
          "name": "账号设置"
        },
        {
          "icon": "i-help",
          "name": "帮助与反馈"
        },
        {
          "icon": "i-grid",
          "name": "更多服务"
        }
      ]
    ],
    "recommendTitle": "精选推荐",
    "recommend": [
      {
        "id": 201,
        "cat": "digital",
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      },
      {
        "id": 206,
        "cat": "fun",
        "img": "images/products/telephoto_lens.png",
        "cond": "9",
        "grade": "B",
        "title": "索尼 70-200mm F2.8 GM 二代 长焦镜头",
        "desc": "对焦次数少｜镜身轻微使用痕迹",
        "price": 8680,
        "promo": "满5000减200",
        "tags": [
          "在仓直发",
          "镜头推荐"
        ]
      },
      {
        "id": 212,
        "cat": "lux",
        "img": "images/cats/gold_watch.png",
        "cond": "9",
        "grade": "A",
        "title": "劳力士 间金绿圈 自动机械 41mm",
        "desc": "表扣年份2019｜走时精准",
        "price": 96800,
        "promo": "官方验补贴500",
        "tags": [
          "一物一验"
        ]
      },
      {
        "id": 209,
        "cat": "digital",
        "img": "images/cats/laptop.png",
        "cond": "95",
        "grade": "B",
        "title": "联想拯救者 Y7000P 2025 16G+1T",
        "desc": "屏幕刷新率240Hz｜RTX5060",
        "price": 6180,
        "promo": "满5000减200",
        "tags": [
          "在仓直发"
        ]
      }
    ]
  },
  "data/publish.json": {
    "head": {
      "title": "多种卖法任你选",
      "sub": "转转累计帮助卖出宝贝",
      "total": 150374452
    },
    "recycle": {
      "title": "转转回收",
      "sub": "转转回收，当面打款",
      "banners": [
        {
          "img": "images/store/staff_manager.png",
          "tag": "1000+门店",
          "text": "在您身边"
        },
        {
          "img": "images/store/store_ganjingzi.png",
          "tag": "上门回收",
          "text": "30分钟响应"
        }
      ],
      "cats": [
        {
          "name": "手机数码",
          "img": "images/cats/recycle_digital.png"
        },
        {
          "name": "奢品黄金",
          "img": "images/cats/gold_watch.png"
        },
        {
          "name": "生活家电",
          "img": "images/cats/home_appliance.png"
        },
        {
          "name": "运动出行",
          "img": "images/cats/bike.png"
        },
        {
          "name": "更多品类",
          "img": "",
          "text": "100+"
        }
      ],
      "btn": "去估价"
    },
    "consign": {
      "title": "平台寄卖",
      "lines": [
        "寄放平台·自己定价卖更多",
        "支持潮玩、奢品、数码等品类"
      ],
      "img": "images/cats/consignment.png",
      "btn": "去寄卖"
    },
    "selfSell": {
      "title": "自己卖",
      "lines": [
        "拍图定价，自由和买家沟通",
        "适合急出、同城自提的闲置"
      ],
      "img": "images/cats/pop_toy.png",
      "btn": "去发布"
    },
    "steps": [
      {
        "no": "1",
        "name": "估价",
        "desc": "选择品类成色，秒出回收价"
      },
      {
        "no": "2",
        "name": "上门",
        "desc": "工程师或快递上门取件"
      },
      {
        "no": "3",
        "name": "质检",
        "desc": "官方质检，价格透明可查"
      },
      {
        "no": "4",
        "name": "打款",
        "desc": "确认成交后当面打款"
      }
    ],
    "quote": {
      "model": "iPhone 14 Pro Max",
      "base": 4380,
      "options": [
        {
          "k": "存储容量",
          "v": [
            "128G",
            "256G",
            "512G",
            "1T"
          ],
          "rates": [
            0.82,
            0.9,
            1,
            1.12
          ],
          "def": 1
        },
        {
          "k": "机身成色",
          "v": [
            "全新未拆",
            "99新",
            "95新",
            "9成新",
            "磕碰划痕"
          ],
          "rates": [
            1.15,
            1.05,
            1,
            0.9,
            0.72
          ],
          "def": 2
        },
        {
          "k": "电池健康",
          "v": [
            "100%",
            "95%以上",
            "90%以上",
            "80%-90%",
            "80%以下"
          ],
          "rates": [
            1.06,
            1.02,
            1,
            0.92,
            0.8
          ],
          "def": 2
        }
      ]
    },
    "post": {
      "cats": [
        {
          "name": "手机数码",
          "ref": 3200
        },
        {
          "name": "电脑办公",
          "ref": 2600
        },
        {
          "name": "摄影摄像",
          "ref": 4200
        },
        {
          "name": "潮鞋服饰",
          "ref": 680
        },
        {
          "name": "奢品包袋",
          "ref": 5200
        },
        {
          "name": "生活玩物",
          "ref": 320
        }
      ]
    }
  },
  "data/search.json": {
    "scopes": [
      "买二手",
      "买全新",
      "同城"
    ],
    "placeholder": "索泰 显卡",
    "history": [
      "显示器",
      "iphone 12 pro max",
      "iphone 14 pro max",
      "苹果 智能手表",
      "小米空调",
      "空调",
      "苹果 耳机",
      "格力 电风扇",
      "机械键盘"
    ],
    "recommend": [
      "iphone 14 pro max",
      "apple watch series 11",
      "iphone 13",
      "iphone 14",
      "aoc c32g2e",
      "aoc c32g1",
      "大疆 osmoaction6",
      "联想拯救者y7000p2025"
    ],
    "boards": [
      {
        "title": "手机数码",
        "items": [
          {
            "name": "手机热销榜",
            "img": "images/cats/phone_apple.png",
            "link": "search.html?kw=手机热销榜"
          },
          {
            "name": "笔记本总榜",
            "img": "images/cats/laptop.png",
            "link": "search.html?kw=笔记本"
          },
          {
            "name": "平板榜",
            "img": "images/cats/tablet.png",
            "link": "search.html?kw=平板"
          },
          {
            "name": "智能手表榜",
            "img": "images/cats/smart_watch.png",
            "link": "search.html?kw=智能手表"
          },
          {
            "name": "耳机榜",
            "img": "images/cats/earbuds.png",
            "link": "search.html?kw=耳机"
          }
        ]
      },
      {
        "title": "摄影摄像",
        "items": [
          {
            "name": "相机热销榜",
            "img": "images/cats/camera.png",
            "link": "search.html?kw=相机"
          },
          {
            "name": "天天低价",
            "img": "images/cats/camera.png",
            "link": "search.html?kw=相机 低价"
          },
          {
            "name": "限时秒杀",
            "img": "images/cats/camera.png",
            "link": "search.html?kw=秒杀"
          },
          {
            "name": "镜头推荐",
            "img": "images/products/telephoto_lens.png",
            "link": "detail.html?id=206"
          },
          {
            "name": "教育优惠",
            "img": "images/cats/camera.png",
            "link": "search.html?kw=大疆"
          }
        ]
      },
      {
        "title": "奢品包袋配饰",
        "items": [
          {
            "name": "女士包袋",
            "img": "images/cats/lv_bag.png",
            "link": "detail.html?id=211"
          },
          {
            "name": "1折大牌包",
            "img": "images/cats/blue_bag.png",
            "link": "detail.html?id=213"
          },
          {
            "name": "包袋百元捡漏",
            "img": "images/cats/lv_bag.png",
            "link": "search.html?kw=包袋"
          },
          {
            "name": "墨镜",
            "img": "images/cats/pop_toy.png",
            "link": "search.html?kw=墨镜"
          },
          {
            "name": "腰带",
            "img": "images/cats/lv_bag.png",
            "link": "search.html?kw=腰带"
          }
        ]
      },
      {
        "title": "腕表首饰",
        "items": [
          {
            "name": "机械腕表",
            "img": "images/cats/gold_watch.png",
            "link": "detail.html?id=212"
          },
          {
            "name": "珍珠项链",
            "img": "images/cats/pearl_necklace.png",
            "link": "detail.html?id=214"
          },
          {
            "name": "智能手表",
            "img": "images/cats/smart_watch.png",
            "link": "search.html?kw=apple watch"
          },
          {
            "name": "黄金饰品",
            "img": "images/cats/gold_watch.png",
            "link": "search.html?kw=黄金"
          }
        ]
      }
    ],
    "results": [
      {
        "id": 201,
        "cat": "digital",
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ],
        "hot": "人气商品，超500人浏览"
      },
      {
        "id": 202,
        "cat": "digital",
        "img": "images/products/gpu_zotac.png",
        "cond": "95",
        "grade": "C",
        "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
        "desc": "TDP功耗220W｜流处理器数5888",
        "price": 1948,
        "promo": "满1998减280",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 203,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "95",
        "grade": "B",
        "title": "AOC 27G2SP 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率165Hz",
        "price": 588,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "适合游戏电竞"
        ]
      },
      {
        "id": 204,
        "cat": "digital",
        "img": "images/cats/monitor.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 27B1H 黑色 27.0英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率60Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      },
      {
        "id": 207,
        "cat": "digital",
        "img": "images/products/iphone17pm.png",
        "cond": "99",
        "grade": "S",
        "title": "iPhone 17 Pro Max 512G 星宇橙色",
        "desc": "箱说全｜支持以旧换新",
        "price": 8280,
        "promo": "国家贴息",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 210,
        "cat": "lux",
        "img": "images/cats/sneaker.png",
        "cond": "9",
        "grade": "A",
        "title": "Air Jordan 1 高帮 黑红配色 42.5码",
        "desc": "正品保障｜附购买凭证",
        "price": 1280,
        "promo": "满999减60",
        "tags": [
          "潮奢大牌"
        ]
      }
    ]
  },
  "data/service.json": {
    "title": "服务",
    "slogan": [
      "努力打造二手行业里最好的服务",
      "做二手行业里最靠谱的平台"
    ],
    "entries": [
      {
        "icon": "i-shop",
        "name": "门店",
        "anchor": "sec-store"
      },
      {
        "icon": "i-return",
        "name": "售后",
        "anchor": "sec-after"
      },
      {
        "icon": "i-door",
        "name": "上门",
        "anchor": "sec-home"
      }
    ],
    "sections": [
      {
        "no": "01",
        "title": "转转品牌店",
        "sub": "离你最近的门店",
        "id": "sec-store"
      },
      {
        "no": "02",
        "title": "售后保障",
        "sub": "一年质保 · 7天无理由 · 极速退款",
        "id": "sec-after"
      },
      {
        "no": "03",
        "title": "上门服务",
        "sub": "工程师上门，当面打款",
        "id": "sec-home"
      }
    ],
    "tip": {
      "avatar": "images/store/staff_manager.png",
      "text": "专业服务，店长帮选"
    },
    "stores": [
      {
        "name": "转转甘井子高新万达店",
        "hours": "10:00-21:30",
        "dist": "距您3.4km",
        "addr": "大连市甘井子区黄浦路500号高新万达广场购物中心二层（名创优品斜对面）",
        "img": "images/store/store_ganjingzi.png"
      },
      {
        "name": "转转中山凯德广场店",
        "hours": "10:00-22:00",
        "dist": "距您7.8km",
        "addr": "大连市中山区天津街100号凯德广场一层中庭",
        "img": "images/store/store_ganjingzi.png"
      }
    ],
    "storeActs": [
      {
        "title": "免费估价",
        "sub": "当面打款隐私清除",
        "img": "images/cats/phone_apple.png"
      },
      {
        "title": "热销商品",
        "sub": "正品保障 现货体验",
        "img": "images/cats/tablet.png"
      },
      {
        "title": "以旧换“新”",
        "sub": "一站体验",
        "img": "images/cats/phone_purple.png"
      }
    ],
    "brandStores": [
      {
        "tag": "Super",
        "name": "大牌集合店",
        "img": "images/cats/lv_bag.png"
      },
      {
        "tag": "Pro",
        "name": "数码天堂",
        "img": "images/cats/consignment.png"
      },
      {
        "tag": "宝藏",
        "name": "奢品仓库",
        "img": "images/cats/gold_watch.png"
      }
    ],
    "afterRules": [
      {
        "title": "一年质保",
        "desc": "非人为损坏，凭订单免费维修"
      },
      {
        "title": "7天无理由",
        "desc": "商品未拆封使用可申请退货"
      },
      {
        "title": "极速退款",
        "desc": "审核通过后最快 2 小时到账"
      },
      {
        "title": "假一赔三",
        "desc": "官方鉴定为假货按成交价三倍赔付"
      }
    ],
    "homeServices": [
      {
        "title": "上门回收",
        "desc": "手机数码工程师上门，当面打款",
        "icon": "i-coin"
      },
      {
        "title": "上门质检",
        "desc": "官方验商品可预约当面验机",
        "icon": "i-verify"
      },
      {
        "title": "上门安装",
        "desc": "家电类商品免费上门安装调试",
        "icon": "i-truck"
      }
    ]
  },
  "data/verify.json": {
    "hero": {
      "title": "官方验",
      "slogan": "一物一验 · 验成色 · 验功能 · 验真假",
      "desc": "每件商品入库后由质检工程师逐项检测，出具专属验机报告，成色与功能以报告为准。",
      "img": "images/store/store_ganjingzi.png"
    },
    "flow": [
      {
        "no": "01",
        "name": "入库登记",
        "desc": "一物一码，绑定唯一质检编号"
      },
      {
        "no": "02",
        "name": "专业质检",
        "desc": "外观、功能、真伪三大维度逐项检测"
      },
      {
        "no": "03",
        "name": "实拍上架",
        "desc": "仓库真实拍摄，所见即所得"
      },
      {
        "no": "04",
        "name": "在仓直发",
        "desc": "成交后由转转仓直接发出"
      }
    ],
    "checks": [
      {
        "cat": "手机数码",
        "count": 58,
        "items": [
          "屏幕显示",
          "触摸采样",
          "面容/指纹",
          "电池健康",
          "主板维修史",
          "外壳成色"
        ]
      },
      {
        "cat": "电脑办公",
        "count": 42,
        "items": [
          "烤机测试",
          "屏幕坏点",
          "键盘按键",
          "接口通断",
          "电池循环",
          "硬盘通电"
        ]
      },
      {
        "cat": "奢品包袋",
        "count": 36,
        "items": [
          "五金氧化",
          "内里清洁",
          "走线工艺",
          "皮质气味",
          "编码核对",
          "附件齐全"
        ]
      }
    ],
    "report": {
      "code": "ZZ-YJ-2400101051",
      "goods": {
        "id": 205,
        "img": "images/products/iphone14pm.png",
        "cond": "95",
        "grade": "S",
        "title": "iPhone 14 Pro Max 256G 暗紫色 国行",
        "desc": "电池健康92%｜支持面容ID",
        "price": 4280,
        "promo": "官方验机补贴200",
        "tags": [
          "在仓直发",
          "一年质保"
        ]
      },
      "rows": [
        {
          "k": "成色等级",
          "v": "95新",
          "note": "边框细微使用痕迹"
        },
        {
          "k": "功能检测",
          "v": "58 项全部通过",
          "note": "面容识别、无线充正常"
        },
        {
          "k": "真伪鉴定",
          "v": "正品",
          "note": "序列号与官方备案一致"
        },
        {
          "k": "电池健康",
          "v": "92%",
          "note": "循环 318 次"
        },
        {
          "k": "维修史",
          "v": "无拆无修",
          "note": "防拆标签完好"
        },
        {
          "k": "附件",
          "v": "箱说全",
          "note": "含原装数据线"
        }
      ]
    },
    "goods": [
      {
        "id": 201,
        "cat": "digital",
        "img": "images/products/monitor_aoc.png",
        "cond": "9",
        "grade": "B",
        "title": "AOC 24G2 黑红色 23.8英寸",
        "desc": "分辨率1920*1080｜屏幕刷新率144Hz",
        "price": 598,
        "promo": "满398减50",
        "tags": [
          "在仓直发",
          "IPS技术"
        ]
      },
      {
        "id": 202,
        "cat": "digital",
        "img": "images/products/gpu_zotac.png",
        "cond": "95",
        "grade": "C",
        "title": "索泰 RTX 3070 8GD6 霹雳版 HA 显卡",
        "desc": "TDP功耗220W｜流处理器数5888",
        "price": 1948,
        "promo": "满1998减280",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 211,
        "cat": "lux",
        "img": "images/cats/lv_bag.png",
        "cond": "95",
        "grade": "S",
        "title": "LV 老花 枕头包 PM 全配",
        "desc": "附鉴定证书｜五金无明显磨损",
        "price": 6980,
        "promo": "满5000减200",
        "tags": [
          "一物一验",
          "7天无理由"
        ]
      },
      {
        "id": 212,
        "cat": "lux",
        "img": "images/cats/gold_watch.png",
        "cond": "9",
        "grade": "A",
        "title": "劳力士 间金绿圈 自动机械 41mm",
        "desc": "表扣年份2019｜走时精准",
        "price": 96800,
        "promo": "官方验补贴500",
        "tags": [
          "一物一验"
        ]
      },
      {
        "id": 207,
        "cat": "digital",
        "img": "images/products/iphone17pm.png",
        "cond": "99",
        "grade": "S",
        "title": "iPhone 17 Pro Max 512G 星宇橙色",
        "desc": "箱说全｜支持以旧换新",
        "price": 8280,
        "promo": "国家贴息",
        "tags": [
          "在仓直发"
        ]
      },
      {
        "id": 210,
        "cat": "lux",
        "img": "images/cats/sneaker.png",
        "cond": "9",
        "grade": "A",
        "title": "Air Jordan 1 高帮 黑红配色 42.5码",
        "desc": "正品保障｜附购买凭证",
        "price": 1280,
        "promo": "满999减60",
        "tags": [
          "一物一验"
        ]
      }
    ]
  }
};
