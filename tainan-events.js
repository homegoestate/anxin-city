// 官方活動日期快照。每筆資料保留各自的發布和查核日期。
// 新增時須有當年度確定日期；已結束紀錄保留，由臺灣日期篩選狀態。
// 日期範圍不保證每天有節目或開館；請一起呈現 dateLabel 與 caution。
// 研究證據：work/seasons-v12/research/events.md；work/weekly-20261102；work/weekly-20261109；work/weekly-20261116。
export const tainanEventsReviewedAt = '2026-12-14';

const christmasProgram = {
  title: '臺南市政府觀光旅遊局｜兩區燈飾與報佳音場次（12/7 更新）',
  url: 'https://www.twtainan.net/zh-tw/event/activitydetail/7632/',
  publishedAt: '2026-11-20',
  reviewedAt: '2026-12-14'
};
const heleTraffic = {
  title: '臺南市政府交通局｜河樂燈區兩次交通管制時段與路段',
  url: 'https://traffic.tainan.gov.tw/Announcement/trafficcontrol?PageType=1&id=92cde099-e31c-4c64-a498-1e87ac22cd67',
  publishedAt: '2026-12-01',
  reviewedAt: '2026-12-14'
};

const guanzilingLightsNotice = {
  title: '臺南市政府觀光旅遊局｜溫泉美食節落幕與部分燈飾續展公告',
  url: 'https://info.tainan.gov.tw/News_Content.aspx?n=25742&s=8848419',
  publishedAt: '2026-11-24',
  reviewedAt: '2026-11-30'
};

export const tainanEvents = [
  {
    id: 'xinying-lawn-concert-2026',
    title: '新營・南瀛草地音樂會',
    startDate: '2026-12-19',
    endDate: '2026-12-19',
    dateLabel: '2026/12/19（六）17:30–21:30',
    venue: '新營區南瀛綠都心公園',
    districtIds: ['xinying'],
    category: 'art',
    description: '趁天還亮，先到綠都心散步，再留在草地上聽歌。八三夭、許富凱、KEIKO、黃瑋昕等人輪番登台。這場屬於 2027 耶誕跨年系列，演出在 2026 年 12 月。',
    caution: '12/18 20:00 至 12/19 24:00，新營中正路（民治路至綠川北街）靠公園側半幅管制，交叉路口 10 公尺內除外。',
    source: {
      title: '臺南市政府｜南瀛草地音樂會時間、場地與演出陣容',
      url: 'https://www.tainan.gov.tw/news_content.aspx?n=13372&s=8850550',
      publishedAt: '2026-12-08'
    },
    additionalSources: [{
      title: '臺南市政府交通局｜新營中正路管制範圍',
      url: 'https://traffic.tainan.gov.tw/Announcement/trafficcontrol?PageType=1&id=a1d17c55-93e7-45c3-abd4-6bbf8efb78ac&pageIndex=2',
      publishedAt: '2026-12-04',
      reviewedAt: '2026-12-14'
    }],
    reviewedAt: '2026-12-14'
  },
  {
    id: 'east-goodbye-hello-2026',
    title: '藝文不散場・《再排一次 Goodbye & Hello》',
    startDate: '2026-12-19',
    endDate: '2026-12-20',
    dateLabel: '2026/12/19（六）20:40–21:40、12/20（日）09:00–10:00',
    venue: '東區臺南文化中心假日廣場',
    districtIds: ['east'],
    category: 'art',
    description: '如果觀眾席是一節車廂，下一站會是哪裡？跟著演員搭上一班想像中的列車，從一張椅子出發，聽文化中心四十二歲的故事。',
    caution: '週六晚間、週日上午各一場。劇中的「文化中心站」是故事場景，觀眾請到假日廣場。',
    source: {
      title: '臺南市政府文化局｜《再排一次》兩場演出時間與地點',
      url: 'https://culture.tainan.gov.tw/act_month/Details?Parser=99,5,44,,,,25600',
      publishedAt: null
    },
    reviewedAt: '2026-12-14'
  },
  {
    id: 'hele-christmas-eve-2026',
    title: '河樂廣場・平安夜報佳音',
    startDate: '2026-12-24',
    endDate: '2026-12-24',
    dateLabel: '2026/12/24（四）19:00–21:00',
    venue: '中西區運河河樂燈區聖誕樹旁',
    districtIds: ['west-central'],
    category: 'festival',
    description: '傍晚先沿運河看倒映在水面的燈光，晚上七點回到河樂廣場的聖誕樹旁聽報佳音。',
    caution: '12/24 00:00–24:00 管制環河街（民生路二段至金華新路）及中正路南北側（環河街至金華路三段）。白天經過也請留意改道。',
    source: christmasProgram,
    additionalSources: [heleTraffic],
    reviewedAt: '2026-12-14'
  },
  {
    id: 'xinying-christmas-day-2026',
    title: '新營・聖誕闖關、甜蜜市集與報佳音晚會',
    startDate: '2026-12-25',
    endDate: '2026-12-25',
    dateLabel: '2026/12/25（五）14:00–20:00',
    venue: '新營區新營文化中心廣場',
    districtIds: ['xinying'],
    category: 'festival',
    description: '想帶孩子闖關，趁 14:00–17:00 來逛園遊會。甜蜜市集從 14:00 開到 20:00，報佳音晚會在 17:30–20:00 接棒。',
    caution: '這場在新營文化中心廣場。12/19 草地音樂會在南瀛綠都心公園，兩場地點不同。',
    source: christmasProgram,
    additionalSources: [{
      title: '臺南市政府觀光旅遊局｜新營點燈紀錄及兩地報佳音安排',
      url: 'https://www.twtainan.net/zh-tw/event/newsdetail/8188/',
      publishedAt: '2026-12-12',
      reviewedAt: '2026-12-14'
    }],
    reviewedAt: '2026-12-14'
  },
  {
    id: 'madou-mascots-2026-12-12',
    title: '2026 台南萌市力・萌力爭霸戰',
    startDate: '2026-12-12',
    endDate: '2026-12-12',
    dateLabel: '2026/12/12（六）10:00–16:00',
    venue: '麻豆區曾文市政願景園區',
    districtIds: ['madou'],
    category: 'festival',
    description: '園區裡有親子闖關、氣墊遊戲與小農市集。想和魚頭君、麻豆柚兒等八位吉祥物互動，可以安排下午到場。',
    caution: '12/12 橘10、橘10-1、黃20公車不停靠「曾文市政願景園區」站，請改在鄰近站點上下車。闖關卡在服務台領取，限量500張。',
    source: {
      title: '臺南市政府觀光旅遊局｜台南萌市力活動時間與節目',
      url: 'https://www.twtainan.net/zh-tw/event/newsdetail/8179/',
      publishedAt: '2026-12-03',
      reviewedAt: '2026-12-07'
    },
    additionalSources: [{
      title: '臺南市公共運輸處｜12/12 曾文市政願景園區站暫停服務',
      url: 'https://traffic.tainan.gov.tw/PTO/Announcement/trafficcontrolannouncement?PageType=1&id=a0035a14-bc23-46a0-9834-5b57c06b932d',
      publishedAt: '2026-12-02',
      reviewedAt: '2026-12-07'
    }],
    reviewedAt: '2026-12-07'
  },
  {
    id: 'xinying-minzhi-christmas-2026',
    title: '幸福臺南耶誕點燈・新營民治市民廣場',
    startDate: '2026-12-05',
    endDate: '2026-12-05',
    dateLabel: '2026/12/5（六）14:00 開始',
    venue: '新營區民治市民廣場',
    districtIds: ['xinying'],
    category: 'festival',
    description: '沿著拐杖糖拱門走到「糖果嘉年華」耶誕樹，廣場上有在地團體演出、耶誕市集和親子手作。',
    caution: '14:00 是整場活動的開始時間。若想參加摸彩，現場 16:30 起發券，發完為止。',
    source: {
      title: '臺南市政府秘書處｜12/5 民治市民廣場耶誕點燈活動',
      url: 'https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=8849103&sms=9748',
      publishedAt: '2026-11-29'
    },
    reviewedAt: '2026-11-30'
  },
  {
    id: 'longqi-light-festival-2027',
    title: '2027 龍崎光節・空山祭《山息共鳴》',
    startDate: '2026-12-19',
    endDate: '2027-02-14',
    dateLabel: '2026/12/19–2027/2/14，通常週四至週日開放',
    venue: '龍崎區虎形山公園（崎頂里新市子49號）',
    districtIds: ['longqi'],
    category: 'art',
    description: '跟著展覽裡的小角色「山息」走進夜裡的虎形山，在竹林與泥岩山徑間看光影作品。開車可停文衡殿，再轉乘接駁車。',
    caution: '須依票券指定日期入場。週一至週三及除夕休展，春節 2/8–2/10 照常開放。最晚 21:00 驗票，22:00 熄燈。沿途多階梯及坡道，推車、輪椅通行不便。',
    source: {
      title: '臺南市政府文化局／OPENTIX｜山息共鳴場次、休展與接駁',
      url: 'https://www.opentix.life/event/2119633545334366208',
      publishedAt: null
    },
    additionalSources: [{
      title: '交通部觀光署｜2027 龍崎光節空山祭展期與地點',
      url: 'https://www.taiwan.net.tw/m1.aspx?lid=081787&sNo=0001019',
      publishedAt: null,
      reviewedAt: '2026-11-30'
    }],
    reviewedAt: '2026-11-30'
  },
  {
    id: 'guanziling-winter-lights-2026',
    title: '關子嶺山城夜間燈飾續展',
    // 市府未另列續展起日；日期篩選自首次可確認續展的公告日起算。
    startDate: '2026-11-24',
    endDate: '2027-03-01',
    dateLabel: '2026/11/24 市府確認部分燈飾續展至 2027/3/1',
    venue: '白河區關子嶺嶺頂公園、大成殿、寶泉橋及周邊步道',
    districtIds: ['baihe'],
    category: 'art',
    description: '傍晚到大成殿或嶺頂公園散步，還能看到溫泉美食節留下的部分燈飾。寶泉橋和附近步道也在市府公布的範圍內。',
    caution: '美食節已於 11/22 結束。市府續展公告未列每日開關燈時間，出發前請查當日資訊。',
    source: guanzilingLightsNotice,
    reviewedAt: '2026-11-30'
  },
  {
    id: 'tainan-christmas-lights-2026',
    title: '2026 台南聖誕燈節',
    startDate: '2026-11-27',
    endDate: '2027-01-03',
    dateLabel: '2026/11/27–2027/1/3，每晚 17:30–22:30 亮燈',
    venue: '中西區運河河樂展區、新營文化中心與綠川廊道',
    districtIds: ['west-central', 'xinying'],
    category: 'festival',
    description: '兩區每晚都有燈飾。從新營車站出發，可以先看站前圓環，再到文化中心沿綠川散步。12/5 民治、12/6 河樂與 12/12 新營文化中心的點燈活動均已結束。',
    caution: '亮燈期間只有特定日子有節目。河樂燈區 12/24 00:00–24:00 管制環河街（民生路二段至金華新路）及中正路南北側（環河街至金華路三段）。',
    source: christmasProgram,
    additionalSources: [heleTraffic],
    reviewedAt: '2026-12-14'
  },
  {
    id:'xigang-sesame-2026',title:'2026 臺南胡麻季・西港場',
    startDate:'2026-12-05',endDate:'2026-12-06',dateLabel:'2026/12/5、12/6',
    venue:'西港區農會後營倉庫',districtIds:['xigang'],category:'festival',
    description:'想在西港認識胡麻，可以把十二月第一個週末留給後營。這是臺南胡麻季的西港場次。',
    caution:'12/4 09:00 起至 12/6 23:00，後營1號至1之22號及後營421之6號至2之9號（區道南44線）實施交通管制，請依現場指揮通行。活動在 12/5、12/6 兩天舉行。',
    source:{title:'臺南市政府｜臺南胡麻季各產區場次',url:'https://info.tainan.gov.tw/News_Content.aspx?n=25742&s=8845672',publishedAt:'2026-11-07'},
    additionalSources: [{
      title: '臺南市政府交通局｜胡麻季後營路段與管制時間',
      url: 'https://traffic.tainan.gov.tw/Announcement/trafficcontrol?PageType=1&id=32da45df-ec8c-4cd4-a4f0-226520c6ef5c&pageIndex=1',
      publishedAt: '2026-11-23',
      reviewedAt: '2026-11-30'
    }],
    reviewedAt:'2026-11-30'
  },
  {
    "id": "guanziling-hot-spring-festival-2026",
    "title": "2026關子嶺溫泉美食節",
    "startDate": "2026-10-24",
    "endDate": "2026-11-22",
    "dateLabel": "2026/10/24–11/22；11/7–11/8 主題周已結束",
    "venue": "白河關子嶺溫泉區",
    "districtIds": [
      "baihe"
    ],
    "category": "festival",
    "description": "今年的溫泉美食節於 11/22 落幕。11/7、11/8 主題周在嶺頂公園與大成殿廣場舉行，結合美食市集、音樂與火舞演出。",
    "source": {
      "title": "臺南市政府觀光旅遊局｜關子嶺主題周、夜間燈飾與加開小旅行",
      "url": "https://info.tainan.gov.tw/News_Content.aspx?n=25742&s=8845359",
      "publishedAt": "2026-11-05"
    },
    additionalSources: [guanzilingLightsNotice],
    "reviewedAt": "2026-11-30",
    "caution": "11/17、11/18 兩梯小旅行也已結束。另有部分夜間燈飾續展至 2027/3/1，詳見市府 11/24 續展公告。"
  },
  {
    "id": "kunshen-salt-festival-2026",
    "title": "2026鯤鯓王平安鹽祭",
    "startDate": "2026-11-07",
    "endDate": "2026-11-08",
    "dateLabel": "2026/11/7–11/8",
    "venue": "北門井仔腳瓦盤鹽田、南鯤鯓代天府",
    "districtIds": [
      "beimen"
    ],
    "category": "festival",
    "description": "從井仔腳鹽田走到南鯤鯓代天府，以地方信仰與鹽業文化認識北門。活動結合傳統科儀、舞台展演及親子童玩，可依興趣挑選時段，再安排鹽田周邊散步，感受海線聚落的文化節奏。",
    "source": {
      "title": "雲嘉南濱海國家風景區管理處｜2026鯤鯓王平安鹽祭",
      "url": "https://admin.taiwan.net.tw/swcoast-nsa/NewsSwcoast/News?a=720&id=36477",
      "publishedAt": "2026-09-30"
    },
    "reviewedAt": "2026-10-26",
    "caution": "兩處場地的科儀與節目時間不同；請先核對官方節目表，戶外行程留意天候及現場交通安排。"
  },
  {
    "id": "chimei-pharaoh-2026",
    "title": "奇美博物館《埃及之王：法老》",
    "startDate": "2026-01-29",
    "endDate": "2027-01-10",
    "dateLabel": "2026/1/29–2027/1/10",
    "venue": "奇美博物館特展廳",
    "districtIds": [
      "rende"
    ],
    "category": "culture",
    "description": "由奇美博物館與大英博物館合作，透過雕像、珠寶及書信等文物，從不同角度認識法老與古埃及文明。展覽以多個主題串起故事，適合安排一段室內觀展時間，細看器物背後的生活與信仰。",
    "source": {
      "title": "奇美博物館｜《埃及之王：法老》展覽資訊",
      "url": "https://www.chimeimuseum.org/special-exhibition/68a68f0a422a6/68a68fa1d1a3b",
      "publishedAt": null
    },
    additionalSources: [{
      title: '奇美博物館｜聖誕週末活動入園與特展票券',
      url: 'https://www.chimeimuseum.org/event/6ad5dd0ae827d',
      publishedAt: null,
      reviewedAt: '2026-11-30'
    }],
    "reviewedAt": "2026-11-30",
    "caution": "12/12、12/13、12/19、12/20 為聖誕週末。一般觀眾持特展票仍須另購當日活動票入園。符合活動免票資格者請攜證件到戶外售票口換票。其他日期的開館及特展預約請查館方公告。"
  },
  {
    "id": "taijiang-oral-culture-2026",
    "title": "鯤聲餘響－台江口傳文化特展",
    "startDate": "2026-10-15",
    "endDate": "2027-03-28",
    "dateLabel": "2026/10/15–2027/3/28",
    "venue": "台江國家公園六孔遊客中心特展室",
    "districtIds": [
      "qigu"
    ],
    "category": "culture",
    "description": "走進七股六孔遊客中心，從地名、庄頭傳說與在地俚諺認識台江。展覽運用聲音、互動遊戲及拍照裝置，呈現居民面對海潮與水患的生活經驗，讓大人與孩子一起聽見濕地聚落的記憶。",
    "source": {
      "title": "台江國家公園管理處｜鯤聲餘響口傳文化特展",
      "url": "https://www.tjnp.gov.tw/ch/titlelist/latest-news/4614",
      "publishedAt": null
    },
    "reviewedAt": "2026-10-26",
    "caution": "展場在七股六孔遊客中心，並非安南區四草行政中心；每日開放與臨時休館仍依台江處公告。"
  },
  {
    "id": "dongshan-coffee-walk-2026",
    "title": "2026東山咖啡節・175咖啡公路健行",
    "startDate": "2026-11-01",
    "endDate": "2026-11-01",
    "dateLabel": "2026/11/1（第二場活動）",
    "venue": "東山李子園日月明宮及175咖啡公路周邊",
    "districtIds": [
      "dongshan"
    ],
    "category": "harvest",
    "description": "東山咖啡節第二場把活動帶進咖啡產區，以山林健行連結地方風味與農業文化。官方另規劃風味餐及咖啡香薰蠟燭手作，可從步行與體驗認識山城環境，感受咖啡產地與在地生活的關係。",
    "source": {
      "title": "臺南市政府農業局｜東山咖啡節第二場活動資訊",
      "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=8843441",
      "publishedAt": "2026-10-25"
    },
    "reviewedAt": "2026-10-26",
    "caution": "只列11/1第二場，10/25開幕場已結束。各項體驗的報名、費用、集合時間與天候調整，請依主辦單位公告確認。"
  },
  {
    "id": "siraya-5cool-188k-2026",
    "title": "2026仙境西拉雅・環騎5COOL 188K挑戰",
    "startDate": "2026-11-07",
    "endDate": "2026-11-07",
    "dateLabel": "2026/11/7；原公告報名已截止",
    "venue": "西拉雅官田遊客中心出發，依所選路線騎乘",
    "districtIds": [
      "guantian"
    ],
    "category": "nature",
    "description": "從官田出發，以自行車串起水庫、淺山與水圳風景。活動包含長距離挑戰及不同距離的接力選擇，適合已有規劃與準備的參加者按路線體驗西拉雅地景；行前仍需確認補給、裝備與體能安排。",
    "source": {
      "title": "西拉雅國家風景區管理處｜2026環騎5COOL活動日程",
      "url": "https://www.siraya-nsa.gov.tw/zh-tw/event/calendardetail/14372",
      "publishedAt": null
    },
    "reviewedAt": "2026-10-26",
    "caution": "官方10/7新聞公告報名於10/15截止，勿視為仍可現場參賽；補報、成行及路線調整需向主辦確認。區域標記僅指官田出發點。"
  },
  {
    "id": "longqi-golden-hairs-2026",
    "title": "藝術進區・《妖怪的三根金頭髮》龍崎場",
    "startDate": "2026-11-14",
    "endDate": "2026-11-14",
    "dateLabel": "2026/11/14 19:00",
    "venue": "龍崎區民活動中心前廣場（崎頂里新市子41號）",
    "districtIds": [
      "longqi"
    ],
    "category": "art",
    "description": "如果兒童劇團將冒險故事帶到龍崎戶外廣場，以尋找妖怪金頭髮的旅程，陪孩子認識勇氣與智慧。這是藝術進區巡演的一站，免費自由入座，適合親子相約，在熟悉的社區空間一起欣賞劇場。",
    "source": {
      "title": "龍崎區公所｜2026藝術進區11/14演出公告",
      "url": "https://longci.tainan.gov.tw/News_Content.aspx?n=7378&s=8843255&sms=11036",
      "publishedAt": "2026-10-22"
    },
    "reviewedAt": "2026-10-26",
    "caution": "免費自由入座；戶外夜間請留意保暖、防蚊與天候。周邊停車有限，出發前確認最新交通及演出公告。"
  },
  {
    "id": "tmcc-undercurrent-echo-2026",
    "title": "潛流．回聲－陳昱榮個展",
    "startDate": "2026-10-04",
    "endDate": "2026-11-08",
    "dateLabel": "2026/10/4–11/8；週三至週日 9:00–17:00",
    "venue": "臺南文化中心第三藝廊（東區崇明路386號1樓）",
    "districtIds": [
      "east"
    ],
    "category": "art",
    "description": "以臺南文化中心周邊的地景與城市記憶為起點，結合聲音、影像、環境感測及互動展示，把日常不易察覺的地方線索轉成觀展體驗。觀眾可在熟悉的城市裡，重新留意土地、時間與生活的連結。",
    "source": {
      "title": "臺南文化中心｜潛流．回聲展覽日期與場地",
      "url": "https://www.tmcc.gov.tw/Event/C000014/495903eb-0a4c-4849-b649-e7bcc6745b9c",
      "publishedAt": null
    },
    "reviewedAt": "2026-10-26",
    "caution": "免費參觀；公告開放為週三至週日9:00–17:00，週一、週二不在一般開放日內，特殊開館另依館方公告。"
  },
  {
    "id": "tnaf-bridging-2026",
    "title": "2026臺南藝術節・《搭橋》",
    "startDate": "2026-11-07",
    "endDate": "2026-11-08",
    "dateLabel": "2026/11/7、11/8，兩日16:00",
    "venue": "臺南文化中心演藝廳",
    "districtIds": [
      "east"
    ],
    "category": "art",
    "description": "香港鐵仕製作與大阪剛左小組合作，將舞蹈、特技與身體互動帶進劇場，從不同語言與文化的相遇出發，呈現合作與衝突之間的張力。適合想接觸跨域表演的觀眾，安排一場秋日藝術節體驗。",
    "source": {
      "title": "臺南文化中心｜2026臺南藝術節《搭橋》場次資訊",
      "url": "https://xinhua.tmcc.gov.tw/Event/C000014/889375b0-807b-4f8d-99e1-2cc332b35ee0",
      "publishedAt": null
    },
    "reviewedAt": "2026-10-26",
    "caution": "售票演出，需先確認餘票；全長約80分鐘、無中場休息，開演30分鐘後不再開放入場。實際場地在東區臺南文化中心。"
  },
  {
    "id": "taijiang-spoonbill-stars-2026-11",
    "title": "11月的黑琵與星空",
    "startDate": "2026-11-14",
    "endDate": "2026-11-14",
    "dateLabel": "2026/11/14 16:30–20:00；原公告網路報名已截止",
    "venue": "七股曾文溪口重要濕地（集合位置依主辦通知）",
    "districtIds": [
      "qigu"
    ],
    "category": "nature",
    "description": "傍晚觀察度冬候鳥，入夜再認識秋季星空。台江國家公園與南瀛天文館合作，從黑面琵鷺的濕地生活一路看到星空；跟著解說留意自然，也練習保持距離、不干擾鳥群。",
    "source": {
      "title": "內政部國家公園署｜11月的黑琵與星空活動公告",
      "url": "https://www.moi.gov.tw/News_Content.aspx?n=2&s=342766",
      "publishedAt": "2026-10-22"
    },
    "reviewedAt": "2026-11-09",
    "caution": "原公告報名至11/5 17:00，每人200元、限30名。已報名者請查主辦通知的集合位置與天候安排；候補或現場參加方式須向主辦確認。"
  },
  {
    "id": "anding-sesame-festival-2026",
    "title": "安定胡麻季・安定好胡，傳香幸福",
    "startDate": "2026-11-14",
    "endDate": "2026-11-14",
    "dateLabel": "2026/11/14 08:30–13:00（市府公告）",
    "venue": "安定區公所西側停車場",
    "districtIds": [
      "anding"
    ],
    "category": "harvest",
    "description": "從麻油香認識台南的胡麻產地。安定場安排地方料理、食農體驗及親子彩繪，逛完可以問問孩子：一顆小小的胡麻籽，在餐桌上變成了什麼？",
    "source": {
      "title": "臺南市政府勞工局｜轉知安定區公所胡麻季活動",
      "url": "https://web.tainan.gov.tw/labor/News_Content.aspx?n=471&s=8845514",
      "publishedAt": "2026-11-06"
    },
    "reviewedAt": "2026-11-09",
    "caution": "市府公告08:30開始，農業易遊網另列08:45；請依安定區公所當日安排。入場免費，限量料理須憑券兌換，DIY費用、報名與名額請另查。"
  },
  {
    "id": "east-winter-starlight-2026-11",
    "title": "星光輕音樂團《冬日星光音樂季》",
    "startDate": "2026-11-15",
    "endDate": "2026-11-15",
    "dateLabel": "2026/11/15（日）19:00 開始",
    "venue": "臺南文化中心假日廣場",
    "districtIds": [
      "east"
    ],
    "category": "art",
    "description": "週日晚間到東區的假日廣場，聽樂團將國台語老歌、日本演歌與其他曲風放進一場演出。適合親友一起辨認熟悉的旋律，也聽聽彼此記得的版本。",
    "source": {
      "title": "臺南文化中心｜冬日星光音樂季場次",
      "url": "https://www.tmcc.gov.tw/Event/C000014/4ee64335-6379-4fed-8773-156e3db85556",
      "publishedAt": null
    },
    "reviewedAt": "2026-11-09",
    "caution": "本場免費；演出在戶外假日廣場，請於出發前查看館方場次及天候異動公告。"
  },
  {
    "id": "hutoupi-water-green-2026",
    "title": "2026虎頭埤水與綠・玩埤派對",
    "startDate": "2026-11-21",
    "endDate": "2026-11-22",
    "dateLabel": "2026/11/21–11/22；節目依各日場次",
    "venue": "新化虎頭埤風景區（水上舞台、新化神社休憩所旁）",
    "districtIds": [
      "xinhua"
    ],
    "category": "festival",
    "description": "沿湖散步，也把埤塘的故事帶回家。兩天規劃馬戲、音樂與親子互動；11/22上午的《虎頭埤故事劇場》，用演出帶大家認識地方歷史。可以選一個想看的節目，留點時間慢慢看水面與樹影。",
    "source": {
      "title": "臺南市政府觀光旅遊局｜虎頭埤玩埤派對活動與接駁公告",
      "url": "https://www.twtainan.net/zh-tw/event/newsdetail/8142/",
      "publishedAt": "2026-11-02"
    },
    "reviewedAt": "2026-11-16",
    "caution": "公告兩日09:00–19:00有臺南轉運站往返免費接駁，約每30分鐘一班；接駁時段不等於各節目時間。入園票價、體驗報名及天候異動請查園區與活動官網，不保證所有項目免費或仍有名額。"
  },
  {
    "id": "tmcc-guitar-wu-2026-11-22",
    "title": "星光音樂廣場・撥動心弦的吉他彈奏（五）",
    "startDate": "2026-11-22",
    "endDate": "2026-11-22",
    "dateLabel": "2026/11/22（日）16:00–17:30",
    "venue": "臺南文化中心星光音樂廣場（東區）",
    "districtIds": [
      "east"
    ],
    "category": "art",
    "description": "星期天下午，聽吳勝楊以木吉他交織旋律與節奏。散步時也能留一段時間坐下來，跟同行的人聊聊最喜歡哪一段琴聲，讓熟悉的城市多一點音樂記憶。",
    "source": {
      "title": "臺南市政府文化局｜11/22吳勝楊吉他演出",
      "url": "https://culture.tainan.gov.tw/act_month/Details?Parser=99,5,44,,,,25482",
      "publishedAt": null
    },
    "reviewedAt": "2026-11-16",
    "caution": "本卡只列11/22吳勝楊場，不代表11月每天演出。入場方式與戶外天候調整請依文化中心最新公告；本次來源未明列費用，不逕標免費。"
  }
];
