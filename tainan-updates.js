// Most recent manual review. Each record retains its own review date and sources.
export const tainanUpdatesReviewedAt = "2026-12-14";
const crossingNotice = {
  "title": "中西區公所轉知鐵道局｜青年路、大同路一段 141 巷平交道封閉時段與改道圖",
  "url": "https://web.tainan.gov.tw/tnwcdo/News_Content.aspx?n=19944&s=8851337",
  "date": "2026-12-11"
};
export const tainanUpdates = [
  {
    "id": "dongning-underpass-repair-202612",
    "title": "東寧地下道搶修與改道",
    "kind": "development",
    "districtNames": ["東區"],
    "status": "公告封閉期間為 12/7–12/21",
    "statusDetail": "東寧地下道預定 2026/12/7 至 12/21 全段封閉搶修。原建議改道路線之一的青年路平交道，另因鐵路工程預定 12/18 22:00 至 12/19 17:00 封閉，這段時間請避開該平交道。",
    "summary": "平常走東寧地下道的人，若原本打算改走青年路，兩處同時封閉時可先評估小東路，並依現場指引通行。",
    "lifeQuestion": "週五深夜回家或週六接送，改走小東路需要多留多少時間？",
    "publishedAt": "2026-12-04",
    "effectiveAt": "2026-12-07",
    "reviewedAt": "2026-12-14",
    "sources": [
      {
        "title": "臺南市政府工務局｜東寧地下道封閉期間及替代道路",
        "url": "https://info.tainan.gov.tw/News_Content.aspx?n=25742&s=8850244",
        "date": "2026-12-04"
      },
      crossingNotice,
      {
        "title": "臺南市政府交通局｜東寧地下道施工與原改道路線圖",
        "url": "https://traffic.tainan.gov.tw/Announcement/trafficcontrol?PageType=1&id=498f9003-6d49-46e3-b308-e34389bbb82f",
        "date": "2026-12-07"
      },
      {
        "title": "臺南市政府工務局｜地下道清冊列東寧地下道位於東區東寧路",
        "url": "https://data.tainan.gov.tw/Resource/d75e34b6-5d37-4884-a206-d6df47564470?handler=GoJson",
        "date": null
      }
    ],
    "caution": "12/21 是原公告的封閉末日。之後如需通行，請先確認工務局的復通消息，並依現場指示行駛。"
  },
  {
    "id": "tainan-rail-underground",
    "title": "臺南鐵路地下化・第一階段",
    "kind": "development",
    "districtNames": [
      "北區",
      "東區",
      "仁德區"
    ],
    "status": "已通車",
    "statusDetail": "2026/10/17 第一階段通車，新臺南車站啟用。林森站路段另有兩處平交道預定封閉。青年路為 12/18 22:00 至 12/19 17:00，大同路一段 141 巷為 12/19 08:00–17:00，後者如提早完工可提早開放。",
    "summary": "依改道圖，青年路以北可走四維地下道，以南可走東門陸橋。大同路一段 141 巷可改走光華街鐵路橋或府連地下道。實際通行依現場指引。",
    "lifeQuestion": "從房屋走到目前可用的車站入口要多久？上下班及接送動線會不會遇到施工繞道？",
    "publishedAt": "2026-10-19",
    "effectiveAt": "2026-10-17",
    "reviewedAt": "2026-12-14",
    "sources": [
      crossingNotice,
      {
        "title": "臺南市交通局｜10月19日公告確認第一階段於17日起正式通車",
        "url": "https://origin-www.tainan.gov.tw/News_Content.aspx?n=13370&s=8842529",
        "date": "2026-10-19"
      },
      {
        "title": "交通部鐵道局｜第一階段通車及後續地面工程說明",
        "url": "https://www.rb.gov.tw/zh-TW/main/main_188/news/main_347/20261019_105610/",
        "date": "2026-10-16"
      },
      {
        "title": "臺南市政府｜計畫範圍涵蓋北區、東區及仁德區",
        "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=8830973&sms=9748",
        "date": "2026-08-17"
      }
    ],
    "caution": "第一階段通車不等於地面工程全部完成；新增車站、綠園道與道路開放須逐項查公告，不能直接推論房價。"
  },
  {
    "id": "xinshi-sewer-phase1",
    "title": "新市污水下水道・第一期",
    "kind": "development",
    "districtNames": ["新市區", "善化區", "安定區"],
    "status": "第一期辦理測量與基本設計",
    "statusDetail": "全案涵蓋新市、善化、安定都市計畫區及臺南園區特定區，排除科學園區範圍。第一期以新市分區為主，2026 年 10 月完成地質鑽探，規劃接管 2,750 戶，預計 2030 年底完成。",
    "summary": "同一行政區的街道可能分在不同期。看房時可以先確認這條巷子的管線進度，再向屋主或管委會查詢這棟房子的接管狀況。",
    "lifeQuestion": "房子在哪一期的服務範圍？有沒有這棟建物的接管紀錄？",
    "publishedAt": "2026-12-07",
    "effectiveAt": null,
    "reviewedAt": "2026-12-14",
    "sources": [{
      "title": "臺南市政府水利局｜新市區污水下水道分期及設計進度（12/9 更新）",
      "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13371&s=8850864",
      "date": "2026-12-07"
    }],
    "caution": "2030 年底是第一期預估時程。個別門牌能否接管、何時施工，仍須向水利局查證。"
  },
  {
    "id": "tainan-mrt-blue-phase1",
    "title": "臺南捷運第一期藍線",
    "kind": "development",
    "districtNames": [
      "永康區",
      "東區",
      "仁德區"
    ],
    "status": "統包工程重新招標",
    "statusDetail": "前次流標後，市府於 2026/11/24 重新公告招標，投標期限為 2027/1/4。新標案規劃先施作 5.1 公里、6 座車站及 1 座機廠。另有 3.4 公里、4 座車站列為後續擴充，待經費到位才啟動。",
    "summary": "規劃串聯大橋、平實、文化中心及仁德等節點；目前通勤仍須以現有公車、臺鐵與道路條件評估。",
    "lifeQuestion": "看屋點與規劃站址間的步行路線、現有接駁及未來高架視線，是否已實地確認？",
    "publishedAt": "2026-11-24",
    "effectiveAt": null,
    "reviewedAt": "2026-11-30",
    "sources": [
      {
        "title": "臺南市交通局｜重新招標的範圍、後續擴充及投標期限",
        "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=8848378",
        "date": "2026-11-24"
      },
      {
        "title": "臺南市捷運工程處｜第一期藍線統包工程正式公告招標",
        "url": "https://traffic.tainan.gov.tw/RTO/Announcement/bulletin?PageType=1&id=efd11295-ef6a-4570-bc0a-5ff88da42909",
        "date": "2026-08-18"
      },
      {
        "title": "臺南市捷運工程處｜進度公開：設計進行中、施工與通車未完成",
        "url": "https://traffic.tainan.gov.tw/RTO/StaticPage/ScheduleLine",
        "date": null
      }
    ],
    "caution": "招標不等於動工或通車；出入口、交通維持及工期仍可能調整，規劃轉乘站也不能當成現有服務。"
  },
  {
    "id": "stsp-tainan-phase3",
    "title": "南科臺南園區三期",
    "kind": "development",
    "districtNames": [
      "新市區"
    ],
    "status": "開發建廠中",
    "statusDetail": "南科管理局確認已提供用地建廠；2026/6/23市府資料仍載廠商陸續建廠中，未據此認定全區完工。",
    "summary": "三期基地位於新市看西農場。居住選擇需同時看實際上班地點、尖峰通勤與周邊生活機能。",
    "lifeQuestion": "到實際工作廠區的尖峰車程、周邊排水與日常採買條件，是否已在平日實地確認？",
    "publishedAt": "2026-06-23",
    "effectiveAt": null,
    "reviewedAt": "2026-10-25",
    "sources": [
      {
        "title": "南科管理局｜臺南園區簡介：三期已提供廠商建廠",
        "url": "https://www.stsp.gov.tw/web/WEB/Jsp/Page/cindex.jsp?frontTarget=DEFAULT&thisRootID=376",
        "date": null
      },
      {
        "title": "臺南市工務局｜2026年6月資料載明南科三期廠商陸續建廠",
        "url": "https://publicworks.tainan.gov.tw/News_Content.aspx?n=15875&s=8820421",
        "date": "2026-06-23"
      },
      {
        "title": "臺南市政府｜三期選址為新市區看西農場",
        "url": "https://info.tainan.gov.tw/News_Content.aspx?n=25742&s=7806725",
        "date": null
      }
    ],
    "caution": "土地開發、廠房完工與量產是不同階段；未查得全區完成公告，不把招商或預估就業數當成已實現。"
  },
  {
    "id": "shalun-hospital",
    "title": "歸仁沙崙醫院",
    "kind": "development",
    "districtNames": [
      "歸仁區"
    ],
    "status": "已取得建造執照",
    "statusDetail": "沙崙醫院於2025/12/18舉行動土典禮，2026/10/15取得建造執照。",
    "summary": "沙崙醫院仍在籌建。現在到歸仁看屋，可先確認住家到現有急診、兒科及常用門診的交通時間。",
    "lifeQuestion": "現在入住時，夜間急診、常用專科與長輩回診實際要去哪裡，平日與夜間各需多久？",
    "publishedAt": "2026-11-10",
    "effectiveAt": null,
    "reviewedAt": "2026-11-23",
    "sources": [
      {
        "title": "臺南市衛生局｜沙崙醫院動土",
        "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13371&s=8787847",
        "date": "2025-12-18"
      },
      {
        "title": "國立成功大學｜沙崙醫院工程記事",
        "url": "https://sh.hosp.ncku.edu.tw/p/412-1018-30662.php?Lang=zh-tw",
        "date": "2026-10-15"
      },
      {
        "title": "臺南市政府｜沙崙醫院籌設進度與預估啟用時間",
        "url": "https://people.tainan.gov.tw/cp.aspx?n=34729",
        "date": "2026-11-10"
      }
    ],
    "caution": "市府2026/11/10公布的計畫預估2032年4月啟用。實際開院日期與門診服務請以院方公告為準。"
  },
  {
    "id": "rent-subsidy-2026",
    "title": "2026中央擴大租金補貼",
    "kind": "policy",
    "districtNames": [
      "新營區",
      "鹽水區",
      "白河區",
      "柳營區",
      "後壁區",
      "東山區",
      "麻豆區",
      "下營區",
      "六甲區",
      "官田區",
      "大內區",
      "佳里區",
      "學甲區",
      "西港區",
      "七股區",
      "將軍區",
      "北門區",
      "新化區",
      "善化區",
      "新市區",
      "安定區",
      "山上區",
      "玉井區",
      "楠西區",
      "南化區",
      "左鎮區",
      "仁德區",
      "歸仁區",
      "關廟區",
      "龍崎區",
      "永康區",
      "東區",
      "南區",
      "北區",
      "安南區",
      "安平區",
      "中西區"
    ],
    "status": "2026 年度受理至 12/31 下午 5 時",
    "statusDetail": "2026 年度自 2026/1/1 上午 9 時至 12/31 下午 5 時受理。2027 年度另訂於 2027/1/1 上午 9 時至 12/31 下午 5 時受理。",
    "summary": "租屋前可檢查補貼資格，金額依家庭條件與地區分級；完成申請及審查後，再確認實際可領補貼。",
    "lifeQuestion": "今年領過補貼，手上的租約到明年還有效嗎？依申請或核撥時間，明年能由系統帶入，還是要自行提出申請？",
    "publishedAt": "2025-09-17",
    "effectiveAt": "2026-01-01",
    "reviewedAt": "2026-12-07",
    "sources": [
      {
        "title": "臺南市都市發展局｜2026年度租金補貼受理公告",
        "url": "https://udweb.tainan.gov.tw/News_Content.aspx?n=17115&s=8768656",
        "date": "2025-09-17"
      },
      {
        "title": "花蓮縣政府轉知國土管理署公告｜2026全國受理期間與方式",
        "url": "https://www.hl.gov.tw/News_Content.aspx?n=32724&s=194305&sms=25831",
        "date": null
      },
      {
        "title": "臺南市都市發展局｜2026年10月租金補貼持續辦理說明",
        "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=8841991",
        "date": "2026-10-15"
      },
      {
        "title": "內政部國土管理署｜2027 年度受理公告、舊戶資格及有效租約條件",
        "url": "https://w3fs.tainan.gov.tw/Download.ashx?icon=.pdf&n=5YWs5ZGKMTE25bm0MzAw5YSE5YWD5Lit5aSu5pO05aSn56ef6YeR6KOc6LK85bCI5qGI6KiI55Wr56ef6YeR6KOc6LK85Y%2BX55CG55Sz6KuLLnBkZg%3D%3D&u=LzAwMi9GUzAxLzE2OS9yZWxmaWxlLzE5MTMwLzg4NDIxMDAvZjRhMTU3NWUtNGZmYy00ZGNjLTg1YzItOWI0M2VkZmMxMTFkLnBkZg%3D%3D",
        "date": "2026-10-13"
      },
      {
        "title": "臺南市新營區公所｜2027 年度租金補貼申請方式",
        "url": "https://xinying.tainan.gov.tw/News_Content.aspx?n=8224&s=8842060&sms=11390",
        "date": "2026-10-15"
      }
    ],
    "caution": "2026 年 8 月有核撥紀錄，或在 2026/9/1 至 12/31 申請並經審查合格的家庭，若已檢附 2027 年有效租約，可由國土署帶入明年度申請。其他申請人依新戶方式辦理，補貼金額與續領資格仍須審查。"
  },
  {
    "id": "tpass-tainan-2026",
    "title": "TPASS臺南境內定期票",
    "kind": "policy",
    "districtNames": [
      "新營區",
      "鹽水區",
      "白河區",
      "柳營區",
      "後壁區",
      "東山區",
      "麻豆區",
      "下營區",
      "六甲區",
      "官田區",
      "大內區",
      "佳里區",
      "學甲區",
      "西港區",
      "七股區",
      "將軍區",
      "北門區",
      "新化區",
      "善化區",
      "新市區",
      "安定區",
      "山上區",
      "玉井區",
      "楠西區",
      "南化區",
      "左鎮區",
      "仁德區",
      "歸仁區",
      "關廟區",
      "龍崎區",
      "永康區",
      "東區",
      "南區",
      "北區",
      "安南區",
      "安平區",
      "中西區"
    ],
    "status": "實施中",
    "statusDetail": "2026年官方宣導仍提供299元／30天公車方案、399元／30天公車加臺南境內臺鐵方案。",
    "summary": "按實際路線比較通勤成本；299與399方案的臺鐵範圍不同，YouBike優惠也有每趟時間條件。",
    "lifeQuestion": "常用路線、上下車站與車種適用哪個方案？步行接駁、候車及票卡過卡啟用能否配合？",
    "publishedAt": "2026-08-28",
    "effectiveAt": null,
    "reviewedAt": "2026-10-25",
    "sources": [
      {
        "title": "臺南市七股區公所｜2026年TPASS票種、票卡及啟用方式",
        "url": "https://cigu.tainan.gov.tw/news_content.aspx?n=6352&s=8831360",
        "date": "2026-08-19"
      },
      {
        "title": "國立臺南一中轉知市府方案｜299與399元皆為30天定期票",
        "url": "https://www.tnfsh.tn.edu.tw/latestevent/Details.aspx?Parser=9,3,19,,,,20392",
        "date": "2026-08-28"
      },
      {
        "title": "臺南市交通局｜2026年YouBike優惠延續至年底",
        "url": "https://traffic.tainan.gov.tw/Announcement/news?PageType=1&id=3d5e9757-b8e4-43a1-bb02-8e269703ecdd&pageIndex=5",
        "date": "2025-12-19"
      }
    ],
    "caution": "299方案不含臺鐵；跨縣市、車種、票卡與啟用規則須另查。適用TPASS的YouBike優惠為每趟前30分鐘，並非全時段免費。"
  }
];
