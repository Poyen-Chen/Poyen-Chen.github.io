// 由 scripts/build_site_data.mjs 產生，不要手動修改。
export default {
 "zh": {
  "facts": {
   "countries": 9,
   "cities": 18,
   "items": 61,
   "rules": 93
  },
  "scenes": [
   {
    "id": "tokyo",
    "title": "東京，十二月",
    "note": "5 天・賞雪",
    "total": 24,
    "tuned": 15,
    "items": [
     {
      "id": "waterproof-nonslip-shoes",
      "name": "防水防滑鞋",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有賞雪安排"
     },
     {
      "id": "sunscreen",
      "name": "防曬乳",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有賞雪安排"
     },
     {
      "id": "sun-hat",
      "name": "遮陽帽",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有賞雪安排"
     },
     {
      "id": "sunglasses",
      "name": "太陽眼鏡",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有賞雪安排"
     },
     {
      "id": "sweater-fleece",
      "name": "毛衣／刷毛上衣",
      "qty": 1,
      "kind": "weather",
      "reason": "依目的地月份的季節參考・寒冷天氣保暖"
     },
     {
      "id": "warm-coat",
      "name": "保暖外套",
      "qty": 1,
      "kind": "weather",
      "reason": "依目的地月份的季節參考・寒冷天氣保暖"
     },
     {
      "id": "scarf",
      "name": "圍巾",
      "qty": 1,
      "kind": "weather",
      "reason": "依目的地月份的季節參考・寒冷天氣保暖"
     },
     {
      "id": "warm-hat",
      "name": "保暖帽",
      "qty": 1,
      "kind": "weather",
      "reason": "依目的地月份的季節參考・寒冷天氣保暖"
     }
    ]
   },
   {
    "id": "danang",
    "title": "峴港，八月",
    "note": "5 天・玩水",
    "total": 18,
    "tuned": 9,
    "items": [
     {
      "id": "swimsuit",
      "name": "泳衣",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有玩水／游泳安排"
     },
     {
      "id": "wet-item-bag",
      "name": "濕物收納袋",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有玩水／游泳安排"
     },
     {
      "id": "sunscreen",
      "name": "防曬乳",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有玩水／游泳安排"
     },
     {
      "id": "sun-hat",
      "name": "遮陽帽",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有玩水／游泳安排"
     },
     {
      "id": "sunglasses",
      "name": "太陽眼鏡",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有玩水／游泳安排"
     },
     {
      "id": "plug-adapter",
      "name": "插座轉接頭（當地 Type-A/C/D）",
      "qty": 1,
      "kind": "destination",
      "reason": "目的地不保證支援台灣常見的所有插頭型式"
     },
     {
      "id": "phone",
      "name": "手機",
      "qty": 1,
      "kind": "personal",
      "reason": "我的常用設備：手機"
     },
     {
      "id": "charging-kit",
      "name": "共用充電器與充電線",
      "qty": 1,
      "kind": "personal",
      "reason": "常用設備共用充電用品・請確認接頭、功率與數量"
     }
    ]
   },
   {
    "id": "seoul",
    "title": "首爾，四月",
    "note": "3 天・工作",
    "total": 18,
    "tuned": 9,
    "items": [
     {
      "id": "business-clothes",
      "name": "商務服裝",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有工作／商務安排"
     },
     {
      "id": "business-cards",
      "name": "名片",
      "qty": 1,
      "kind": "trip",
      "reason": "因為有工作／商務安排"
     },
     {
      "id": "light-jacket",
      "name": "薄外套",
      "qty": 1,
      "kind": "weather",
      "reason": "依目的地月份的季節參考・方便增減外層"
     },
     {
      "id": "plug-adapter",
      "name": "插座轉接頭（當地 Type-C/F）",
      "qty": 1,
      "kind": "destination",
      "reason": "目的地不保證支援台灣常見的所有插頭型式"
     },
     {
      "id": "phone",
      "name": "手機",
      "qty": 1,
      "kind": "personal",
      "reason": "我的常用設備：手機"
     },
     {
      "id": "laptop",
      "name": "筆電",
      "qty": 1,
      "kind": "personal",
      "reason": "我的常用設備：筆電"
     },
     {
      "id": "laptop-charger",
      "name": "筆電充電器",
      "qty": 1,
      "kind": "personal",
      "reason": "我的常用設備：筆電"
     },
     {
      "id": "charging-kit",
      "name": "共用充電器與充電線",
      "qty": 1,
      "kind": "personal",
      "reason": "常用設備共用充電用品・請確認接頭、功率與數量"
     }
    ]
   }
  ],
  "checks": [
   {
    "q": "行動電源",
    "legs": [
     {
      "way": "去程",
      "gate": "台灣登機",
      "status": "carryOnOnly",
      "text": "2026 年 4 月 8 日起，每位旅客最多攜帶 2 顆，僅限隨身且須各別防短路；飛行中不得使用或充電。容量與航空公司附加限制仍須在出發前確認。",
      "source": "交通部民用航空局",
      "url": "https://www.caa.gov.tw/NewsPublish-Content.aspx?a=381&lang=1&ngid=1&nid=2547&sed=2026%2F05%2F22&ssd=2025%2F05%2F22",
      "verified": "2026-11-14"
     },
     {
      "way": "去程",
      "gate": "日本入境"
     },
     {
      "way": "回程",
      "gate": "日本登機",
      "status": "carryOnOnly",
      "text": "2026 年 4 月 24 日起，每位旅客最多攜帶 2 顆，僅限隨身、不得使用或充電，也不得放在頭頂行李櫃。100Wh 以下可攜；100–160Wh 須航空公司同意；超過 160Wh 不可攜帶。",
      "source": "日本國土交通省",
      "url": "https://www.mlit.go.jp/koku/content/001998101.pdf",
      "verified": "2026-11-14"
     },
     {
      "way": "回程",
      "gate": "台灣入境"
     }
    ]
   },
   {
    "q": "牛肉乾",
    "legs": [
     {
      "way": "去程",
      "gate": "台灣登機"
     },
     {
      "way": "去程",
      "gate": "日本入境",
      "status": "permit",
      "text": "肉類與肉製品原則上必須附出口國政府核發的檢查證明，並在抵達日本時接受動物檢疫。多數伴手禮無法取得合格證明，因此不要攜帶；即使密封、熟食或自用也不例外。",
      "source": "日本動物檢疫所・肉品輸入",
      "url": "https://www.maff.go.jp/aqs/english/product/import.html",
      "verified": "2026-11-14"
     },
     {
      "way": "回程",
      "gate": "日本登機"
     },
     {
      "way": "回程",
      "gate": "台灣入境",
      "status": "banned",
      "text": "多數未經核准的肉品不得攜入台灣；高風險地區豬肉產品未申報可處重罰。即使密封、熟食或作為伴手禮，也應在入境前查明並主動申報檢疫。",
      "source": "財政部關務署・入境紅綠線通關",
      "url": "https://web.customs.gov.tw/singlehtml/2597?cntId=cus1_114543_2597",
      "verified": "2026-11-14"
     }
    ]
   },
   {
    "q": "水果刀",
    "legs": [
     {
      "way": "去程",
      "gate": "台灣登機",
      "status": "checkedOnly",
      "text": "水果刀、剪刀、美工刀、瑞士刀等有切割功能的器具不能放隨身行李，要放託運行李（塑膠圓頭剪刀與圓頭奶油刀除外）；其他尖銳物品依民航局清單判定。",
      "source": "交通部民用航空局・不得攜帶進入航空器的物品",
      "url": "https://www.caa.gov.tw/Article.aspx?a=1270&lang=1",
      "verified": "2026-11-14"
     },
     {
      "way": "去程",
      "gate": "日本入境"
     },
     {
      "way": "回程",
      "gate": "日本登機"
     },
     {
      "way": "回程",
      "gate": "台灣入境"
     }
    ]
   },
   {
    "q": "化妝水",
    "legs": [
     {
      "way": "去程",
      "gate": "台灣登機",
      "status": "limited",
      "text": "隨身行李裡的液體、膠狀與噴霧，每個容器不可超過 100 毫升，全部裝進不超過 1 公升、可重複密封的透明塑膠袋，每人限 1 袋，過安檢時要拿出來；機場與航空公司可能有附加要求。",
      "source": "交通部民用航空局・隨身行李安檢新措施",
      "url": "https://www.caa.gov.tw/Article.aspx?a=1398&lang=1",
      "verified": "2026-11-14"
     },
     {
      "way": "去程",
      "gate": "日本入境"
     },
     {
      "way": "回程",
      "gate": "日本登機"
     },
     {
      "way": "回程",
      "gate": "台灣入境"
     }
    ]
   },
   {
    "q": "感冒藥",
    "legs": [
     {
      "way": "去程",
      "gate": "台灣登機"
     },
     {
      "way": "去程",
      "gate": "日本入境",
      "status": "review",
      "text": "處方藥、毒劇藥通常可在不超過 1 個月用量下免申請輸入確認；一般非處方藥通常為 2 個月用量。注射藥、管制藥或超量情形另有限制，必須依成分與劑型確認，不能只看商品名稱。",
      "source": "日本厚生勞動省・個人攜帶藥品",
      "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html",
      "verified": "2026-11-14"
     },
     {
      "way": "回程",
      "gate": "日本登機"
     },
     {
      "way": "回程",
      "gate": "台灣入境"
     }
    ]
   },
   {
    "q": "電子煙",
    "legs": [
     {
      "way": "去程",
      "gate": "台灣登機",
      "status": "carryOnOnly",
      "text": "含電池的電子煙或加熱菸裝置不得托運，須防止誤啟動，機上不得使用或充電。航空規則不代表目的地允許入境；台灣、香港、越南、泰國與新加坡另有禁止或限制輸入規定，中國大陸與馬來西亞則有數量或稅務規定。",
      "source": "國際航空運輸協會 IATA・旅客危險物品指南",
      "url": "https://www.iata.org/en/programs/cargo/dgr/dgr-guidance-passengers/",
      "verified": "2026-11-14"
     },
     {
      "way": "去程",
      "gate": "日本入境",
      "status": "permit",
      "text": "含尼古丁的電子煙油與煙彈在日本屬於醫藥品。自用 1 個月份以內（煙油 120 毫升、煙彈 60 個）可在海關確認後攜入，超過要事先取得輸入確認證；霧化裝置限 1 個（備用再 1 個）。",
      "source": "日本厚生勞動省・醫藥品等輸入手續 Q&A（2025-06-30）",
      "url": "https://www.mhlw.go.jp/content/001601120.pdf",
      "verified": "2026-11-14"
     },
     {
      "way": "回程",
      "gate": "日本登機",
      "status": "carryOnOnly",
      "text": "含電池的電子煙或加熱菸裝置不得托運，須防止誤啟動，機上不得使用或充電。航空規則不代表目的地允許入境；台灣、香港、越南、泰國與新加坡另有禁止或限制輸入規定，中國大陸與馬來西亞則有數量或稅務規定。",
      "source": "國際航空運輸協會 IATA・旅客危險物品指南",
      "url": "https://www.iata.org/en/programs/cargo/dgr/dgr-guidance-passengers/",
      "verified": "2026-11-14"
     },
     {
      "way": "回程",
      "gate": "台灣入境",
      "status": "banned",
      "text": "電子煙及其組合元件禁止輸入；未經衛福部核准的加熱菸產品也禁止輸入。外國販售版本不能因外觀相同就視為台灣核准產品。",
      "source": "財政部・電子煙及加熱菸入境規定",
      "url": "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=f572e33427de4a61942f24a5ab17451b",
      "verified": "2026-11-14"
     }
    ]
   }
  ],
  "gates": [
   {
    "name": "台灣出境",
    "kind": "海關・航空安檢",
    "rules": [
     {
      "title": "確認現金、黃金與有價證券是否達申報門檻",
      "text": "外幣現鈔逾等值 1 萬美元、有價證券總面額逾等值 1 萬美元、黃金價值逾 2 萬美元須申報。新臺幣逾 10 萬元、人民幣逾 2 萬元的超額部分不得攜出；申報不代表可攜出超額部分。",
      "source": "財政部關務署・旅客出境通關須知",
      "url": "https://web.customs.gov.tw/keelung/singlehtml/243?cntId=cus3_98481_243"
     },
     {
      "title": "行動電源",
      "text": "2026 年 4 月 8 日起，每位旅客最多攜帶 2 顆，僅限隨身且須各別防短路；飛行中不得使用或充電。容量與航空公司附加限制仍須在出發前確認。",
      "source": "交通部民用航空局",
      "url": "https://www.caa.gov.tw/NewsPublish-Content.aspx?a=381&lang=1&ngid=1&nid=2547&sed=2026%2F05%2F22&ssd=2025%2F05%2F22"
     }
    ]
   },
   {
    "name": "日本入境",
    "kind": "海關・檢疫",
    "rules": [
     {
      "title": "完成 Visit Japan Web 或紙本海關申報",
      "text": "日本海關要求所有入境旅客申報攜帶品與後送物品。可事先使用 Visit Japan Web 填寫；電子申報不代表免除行李檢查。",
      "source": "日本稅關・入境旅客申報",
      "url": "https://www.customs.go.jp/english/passenger/declaration/declaration_app.html"
     },
     {
      "title": "沒有政府檢查證明的肉品不要攜帶",
      "text": "肉類與肉製品原則上必須附出口國政府核發的檢查證明，並在抵達日本時接受動物檢疫。多數伴手禮無法取得合格證明，因此不要攜帶；即使密封、熟食或自用也不例外。",
      "source": "日本動物檢疫所・肉品輸入",
      "url": "https://www.maff.go.jp/aqs/english/product/import.html"
     }
    ]
   },
   {
    "name": "日本出境",
    "kind": "海關・航空安檢",
    "rules": [
     {
      "title": "離境確認商品輸出後，再依商店方式申請退稅",
      "text": "2026 年 11 月 1 日起改採退款制：購物時先支付消費稅，於購買日起 90 日內離境並由海關確認商品輸出後，才能依免稅店程序取得退款。離境時須備妥護照與商品。",
      "source": "日本國稅廳・免稅制度退款方式",
      "url": "https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002.htm"
     },
     {
      "title": "行動電源",
      "text": "2026 年 4 月 24 日起，每位旅客最多攜帶 2 顆，僅限隨身、不得使用或充電，也不得放在頭頂行李櫃。100Wh 以下可攜；100–160Wh 須航空公司同意；超過 160Wh 不可攜帶。",
      "source": "日本國土交通省",
      "url": "https://www.mlit.go.jp/koku/content/001998101.pdf"
     }
    ]
   },
   {
    "name": "台灣入境",
    "kind": "海關・檢疫",
    "rules": [
     {
      "title": "有肉品、動植物或水產品時主動申報檢疫",
      "text": "肉品、動植物、水產品及其加工品可能禁止輸入或須檢疫。不要只依密封、熟食或自用判斷；有疑問時在檢查前主動申報。",
      "source": "財政部關務署・入境紅綠線通關",
      "url": "https://web.customs.gov.tw/singlehtml/2597?cntId=cus1_114543_2597"
     },
     {
      "title": "不要帶電子煙；外國加熱菸先查核是否核准",
      "text": "電子煙及其組合元件禁止輸入；未經衛福部核准的加熱菸產品也禁止輸入。外國販售版本不能因外觀相同就視為台灣核准產品。",
      "source": "財政部・電子煙及加熱菸入境規定",
      "url": "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=f572e33427de4a61942f24a5ab17451b"
     }
    ]
   }
  ]
 },
 "en": {
  "facts": {
   "countries": 9,
   "cities": 18,
   "items": 61,
   "rules": 93
  },
  "scenes": [
   {
    "id": "tokyo",
    "title": "Tokyo, December",
    "note": "5 days, snow",
    "total": 24,
    "tuned": 15,
    "items": [
     {
      "id": "waterproof-nonslip-shoes",
      "name": "Waterproof non-slip shoes",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to see snow"
     },
     {
      "id": "sunscreen",
      "name": "Sunscreen",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to see snow"
     },
     {
      "id": "sun-hat",
      "name": "Sun hat",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to see snow"
     },
     {
      "id": "sunglasses",
      "name": "Sunglasses",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to see snow"
     },
     {
      "id": "sweater-fleece",
      "name": "Sweater/fleece",
      "qty": 1,
      "kind": "weather",
      "reason": "Seasonal patterns for your destination and month · stay warm in cold weather"
     },
     {
      "id": "warm-coat",
      "name": "Warm coat",
      "qty": 1,
      "kind": "weather",
      "reason": "Seasonal patterns for your destination and month · stay warm in cold weather"
     },
     {
      "id": "scarf",
      "name": "Scarf",
      "qty": 1,
      "kind": "weather",
      "reason": "Seasonal patterns for your destination and month · stay warm in cold weather"
     },
     {
      "id": "warm-hat",
      "name": "Warm hat",
      "qty": 1,
      "kind": "weather",
      "reason": "Seasonal patterns for your destination and month · stay warm in cold weather"
     }
    ]
   },
   {
    "id": "danang",
    "title": "Da Nang, August",
    "note": "5 days, swimming",
    "total": 18,
    "tuned": 9,
    "items": [
     {
      "id": "swimsuit",
      "name": "Swimsuit",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to swim or play in the water"
     },
     {
      "id": "wet-item-bag",
      "name": "Wet-item bag",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to swim or play in the water"
     },
     {
      "id": "sunscreen",
      "name": "Sunscreen",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to swim or play in the water"
     },
     {
      "id": "sun-hat",
      "name": "Sun hat",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to swim or play in the water"
     },
     {
      "id": "sunglasses",
      "name": "Sunglasses",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you plan to swim or play in the water"
     },
     {
      "id": "plug-adapter",
      "name": "Plug adapter (local Type A/C/D)",
      "qty": 1,
      "kind": "destination",
      "reason": "Your destination may not support every plug type common in Taiwan"
     },
     {
      "id": "phone",
      "name": "Phone",
      "qty": 1,
      "kind": "personal",
      "reason": "My devices: phone"
     },
     {
      "id": "charging-kit",
      "name": "Shared chargers and cables",
      "qty": 1,
      "kind": "personal",
      "reason": "Shared charging gear for your devices · check connectors, wattage and quantity"
     }
    ]
   },
   {
    "id": "seoul",
    "title": "Seoul, April",
    "note": "3 days, business",
    "total": 18,
    "tuned": 9,
    "items": [
     {
      "id": "business-clothes",
      "name": "Business clothes",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you’re traveling for work"
     },
     {
      "id": "business-cards",
      "name": "Business cards",
      "qty": 1,
      "kind": "trip",
      "reason": "Because you’re traveling for work"
     },
     {
      "id": "light-jacket",
      "name": "Light jacket",
      "qty": 1,
      "kind": "weather",
      "reason": "Seasonal patterns for your destination and month · easy to add or remove a layer"
     },
     {
      "id": "plug-adapter",
      "name": "Plug adapter (local Type C/F)",
      "qty": 1,
      "kind": "destination",
      "reason": "Your destination may not support every plug type common in Taiwan"
     },
     {
      "id": "phone",
      "name": "Phone",
      "qty": 1,
      "kind": "personal",
      "reason": "My devices: phone"
     },
     {
      "id": "laptop",
      "name": "Laptop",
      "qty": 1,
      "kind": "personal",
      "reason": "My devices: laptop"
     },
     {
      "id": "laptop-charger",
      "name": "Laptop charger",
      "qty": 1,
      "kind": "personal",
      "reason": "My devices: laptop"
     },
     {
      "id": "charging-kit",
      "name": "Shared chargers and cables",
      "qty": 1,
      "kind": "personal",
      "reason": "Shared charging gear for your devices · check connectors, wattage and quantity"
     }
    ]
   }
  ],
  "checks": [
   {
    "q": "Power bank",
    "legs": [
     {
      "way": "Outbound",
      "gate": "boarding in Taiwan",
      "status": "carryOnOnly",
      "text": "From April 8, 2026, each passenger may carry up to 2, in carry-on only, each protected against short circuits. They can’t be used or charged during the flight. Check capacity limits and any extra airline rules before you go.",
      "source": "Civil Aeronautics Administration, Ministry of Transportation and Communications (Taiwan)",
      "url": "https://www.caa.gov.tw/NewsPublish-Content.aspx?a=381&lang=1&ngid=1&nid=2547&sed=2026%2F05%2F22&ssd=2025%2F05%2F22",
      "verified": "2026-11-14"
     },
     {
      "way": "Outbound",
      "gate": "arriving in Japan"
     },
     {
      "way": "Return",
      "gate": "boarding in Japan",
      "status": "carryOnOnly",
      "text": "From April 24, 2026, each passenger may carry up to 2, in carry-on only. They can’t be used or charged and can’t go in the overhead bin. Up to 100Wh is allowed; 100–160Wh needs airline approval; over 160Wh isn’t allowed.",
      "source": "Japan Ministry of Land, Infrastructure, Transport and Tourism",
      "url": "https://www.mlit.go.jp/koku/content/001998101.pdf",
      "verified": "2026-11-14"
     },
     {
      "way": "Return",
      "gate": "arriving in Taiwan"
     }
    ]
   },
   {
    "q": "Beef jerky",
    "legs": [
     {
      "way": "Outbound",
      "gate": "boarding in Taiwan"
     },
     {
      "way": "Outbound",
      "gate": "arriving in Japan",
      "status": "permit",
      "text": "Meat and meat products generally need an inspection certificate issued by the exporting country’s government and must pass animal quarantine on arrival in Japan. Most souvenirs can’t get a valid certificate, so don’t bring them—even if sealed, cooked or for personal use.",
      "source": "Animal Quarantine Service of Japan · Meat imports",
      "url": "https://www.maff.go.jp/aqs/english/product/import.html",
      "verified": "2026-11-14"
     },
     {
      "way": "Return",
      "gate": "boarding in Japan"
     },
     {
      "way": "Return",
      "gate": "arriving in Taiwan",
      "status": "banned",
      "text": "Most unapproved meat products can’t be brought into Taiwan, and undeclared pork products from high-risk areas carry heavy fines. Even if sealed, cooked or meant as a gift, check before you arrive and declare them for quarantine.",
      "source": "Customs Administration, Ministry of Finance (Taiwan) · Red and green channel clearance",
      "url": "https://web.customs.gov.tw/singlehtml/2597?cntId=cus1_114543_2597",
      "verified": "2026-11-14"
     }
    ]
   },
   {
    "q": "Fruit knife",
    "legs": [
     {
      "way": "Outbound",
      "gate": "boarding in Taiwan",
      "status": "checkedOnly",
      "text": "Fruit knives, scissors, box cutters, Swiss Army knives and other tools that can cut can’t go in carry-on—pack them in checked bags (plastic round-tip scissors and round-tip butter knives are exceptions). Other sharp objects follow the Civil Aeronautics Administration’s list.",
      "source": "Civil Aeronautics Administration (Taiwan) · Items not allowed on aircraft",
      "url": "https://www.caa.gov.tw/Article.aspx?a=1270&lang=1",
      "verified": "2026-11-14"
     },
     {
      "way": "Outbound",
      "gate": "arriving in Japan"
     },
     {
      "way": "Return",
      "gate": "boarding in Japan"
     },
     {
      "way": "Return",
      "gate": "arriving in Taiwan"
     }
    ]
   },
   {
    "q": "Toner",
    "legs": [
     {
      "way": "Outbound",
      "gate": "boarding in Taiwan",
      "status": "limited",
      "text": "Liquids, gels and aerosols in carry-on bags must be in containers of 100 ml or less, all in one resealable clear plastic bag of up to 1 liter, 1 bag per person, taken out at security. Airports and airlines may have extra requirements.",
      "source": "Civil Aeronautics Administration (Taiwan) · New carry-on screening measures",
      "url": "https://www.caa.gov.tw/Article.aspx?a=1398&lang=1",
      "verified": "2026-11-14"
     },
     {
      "way": "Outbound",
      "gate": "arriving in Japan"
     },
     {
      "way": "Return",
      "gate": "boarding in Japan"
     },
     {
      "way": "Return",
      "gate": "arriving in Taiwan"
     }
    ]
   },
   {
    "q": "Cold medicine",
    "legs": [
     {
      "way": "Outbound",
      "gate": "boarding in Taiwan"
     },
     {
      "way": "Outbound",
      "gate": "arriving in Japan",
      "status": "review",
      "text": "Prescription drugs and poisonous/powerful drugs usually don’t need an import confirmation if you bring no more than a 1-month supply; for ordinary over-the-counter drugs the limit is usually a 2-month supply. Injections, controlled drugs and larger quantities have extra restrictions. Check by ingredient and dosage form—not just the brand name.",
      "source": "Japan Ministry of Health, Labour and Welfare · Bringing personal medicines",
      "url": "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html",
      "verified": "2026-11-14"
     },
     {
      "way": "Return",
      "gate": "boarding in Japan"
     },
     {
      "way": "Return",
      "gate": "arriving in Taiwan"
     }
    ]
   },
   {
    "q": "E-cigarette",
    "legs": [
     {
      "way": "Outbound",
      "gate": "boarding in Taiwan",
      "status": "carryOnOnly",
      "text": "E-cigarettes and heated tobacco devices with batteries can’t be checked, must be protected against accidental activation, and can’t be used or charged on board. Airline rules don’t mean your destination allows them: Taiwan, Hong Kong, Vietnam, Thailand and Singapore ban or restrict imports, and Mainland China and Malaysia have quantity or tax rules.",
      "source": "International Air Transport Association (IATA) · Dangerous goods guidance for passengers",
      "url": "https://www.iata.org/en/programs/cargo/dgr/dgr-guidance-passengers/",
      "verified": "2026-11-14"
     },
     {
      "way": "Outbound",
      "gate": "arriving in Japan",
      "status": "permit",
      "text": "In Japan, nicotine e-liquids and pods are classed as pharmaceuticals. Up to a 1-month personal supply (120 ml of e-liquid or 60 pods) can be brought in after a customs check; more than that needs an import confirmation in advance. Vaping devices are limited to 1 (plus 1 spare).",
      "source": "Japan Ministry of Health, Labour and Welfare · Pharmaceutical import Q&A (2025-06-30)",
      "url": "https://www.mhlw.go.jp/content/001601120.pdf",
      "verified": "2026-11-14"
     },
     {
      "way": "Return",
      "gate": "boarding in Japan",
      "status": "carryOnOnly",
      "text": "E-cigarettes and heated tobacco devices with batteries can’t be checked, must be protected against accidental activation, and can’t be used or charged on board. Airline rules don’t mean your destination allows them: Taiwan, Hong Kong, Vietnam, Thailand and Singapore ban or restrict imports, and Mainland China and Malaysia have quantity or tax rules.",
      "source": "International Air Transport Association (IATA) · Dangerous goods guidance for passengers",
      "url": "https://www.iata.org/en/programs/cargo/dgr/dgr-guidance-passengers/",
      "verified": "2026-11-14"
     },
     {
      "way": "Return",
      "gate": "arriving in Taiwan",
      "status": "banned",
      "text": "E-cigarettes and their parts can’t be imported, and heated tobacco products not approved by Taiwan’s Ministry of Health and Welfare are also banned. A version sold abroad isn’t treated as approved in Taiwan just because it looks the same.",
      "source": "Ministry of Finance (Taiwan) · E-cigarette and heated tobacco entry rules",
      "url": "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=f572e33427de4a61942f24a5ab17451b",
      "verified": "2026-11-14"
     }
    ]
   }
  ],
  "gates": [
   {
    "name": "Leaving Taiwan",
    "kind": "Customs and airport security",
    "rules": [
     {
      "title": "Check whether cash, gold or securities reach the declaration threshold",
      "text": "You must declare foreign currency over the equivalent of US$10,000, securities with a total face value over the equivalent of US$10,000, or gold worth over US$20,000. Any amount over NT$100,000 or over RMB 20,000 can’t be taken out; declaring doesn’t allow you to take out the excess.",
      "source": "Customs Administration, Ministry of Finance (Taiwan) · Departure clearance guide",
      "url": "https://web.customs.gov.tw/keelung/singlehtml/243?cntId=cus3_98481_243"
     },
     {
      "title": "Power banks",
      "text": "From April 8, 2026, each passenger may carry up to 2, in carry-on only, each protected against short circuits. They can’t be used or charged during the flight. Check capacity limits and any extra airline rules before you go.",
      "source": "Civil Aeronautics Administration, Ministry of Transportation and Communications (Taiwan)",
      "url": "https://www.caa.gov.tw/NewsPublish-Content.aspx?a=381&lang=1&ngid=1&nid=2547&sed=2026%2F05%2F22&ssd=2025%2F05%2F22"
     }
    ]
   },
   {
    "name": "Arriving in Japan",
    "kind": "Customs and quarantine",
    "rules": [
     {
      "title": "Complete Visit Japan Web or a paper customs declaration",
      "text": "Japan Customs requires every arriving traveler to declare their belongings and any items being shipped separately. You can fill it in beforehand with Visit Japan Web; an electronic declaration doesn’t exempt you from baggage inspection.",
      "source": "Japan Customs · Declarations for arriving travelers",
      "url": "https://www.customs.go.jp/english/passenger/declaration/declaration_app.html"
     },
     {
      "title": "Don’t bring meat products without a government inspection certificate",
      "text": "Meat and meat products generally need an inspection certificate issued by the exporting country’s government and must pass animal quarantine on arrival in Japan. Most souvenirs can’t get a valid certificate, so don’t bring them—even if sealed, cooked or for personal use.",
      "source": "Animal Quarantine Service of Japan · Meat imports",
      "url": "https://www.maff.go.jp/aqs/english/product/import.html"
     }
    ]
   },
   {
    "name": "Leaving Japan",
    "kind": "Customs and airport security",
    "rules": [
     {
      "title": "After customs confirms export at departure, claim your refund the way the store specifies",
      "text": "From November 1, 2026, Japan uses a refund system: you pay consumption tax when you shop, then leave Japan within 90 days of purchase and have customs confirm the goods are exported before you can get a refund through the tax-free store’s process. Have your passport and the goods ready when you leave.",
      "source": "National Tax Agency (Japan) · Refund method for the tax-free system",
      "url": "https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002.htm"
     },
     {
      "title": "Power banks",
      "text": "From April 24, 2026, each passenger may carry up to 2, in carry-on only. They can’t be used or charged and can’t go in the overhead bin. Up to 100Wh is allowed; 100–160Wh needs airline approval; over 160Wh isn’t allowed.",
      "source": "Japan Ministry of Land, Infrastructure, Transport and Tourism",
      "url": "https://www.mlit.go.jp/koku/content/001998101.pdf"
     }
    ]
   },
   {
    "name": "Arriving in Taiwan",
    "kind": "Customs and quarantine",
    "rules": [
     {
      "title": "Declare meat, animals, plants or seafood for quarantine",
      "text": "Meat, animals, plants, seafood and processed products made from them may be banned or need quarantine. Don’t judge only by whether they’re sealed, cooked or for personal use—if in doubt, declare before inspection.",
      "source": "Customs Administration, Ministry of Finance (Taiwan) · Red and green channel clearance",
      "url": "https://web.customs.gov.tw/singlehtml/2597?cntId=cus1_114543_2597"
     },
     {
      "title": "Don’t bring e-cigarettes; check whether foreign heated tobacco is approved",
      "text": "E-cigarettes and their parts can’t be imported, and heated tobacco products not approved by Taiwan’s Ministry of Health and Welfare are also banned. A version sold abroad isn’t treated as approved in Taiwan just because it looks the same.",
      "source": "Ministry of Finance (Taiwan) · E-cigarette and heated tobacco entry rules",
      "url": "https://www.mof.gov.tw/singlehtml/384fb3077bb349ea973e7fc6f13b6974?cntId=f572e33427de4a61942f24a5ab17451b"
     }
    ]
   }
  ]
 }
};
