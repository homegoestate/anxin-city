// Each suggestion links two reading stops. Distances and travel times are not implied.
export const nextCounties = {
  臺南市:['高雄市','嘉義縣','嘉義市'], 高雄市:['屏東縣','臺南市','澎湖縣'],
  嘉義縣:['嘉義市','雲林縣','臺南市'], 嘉義市:['嘉義縣','臺南市','雲林縣'],
  雲林縣:['彰化縣','嘉義縣'], 彰化縣:['臺中市','南投縣'], 南投縣:['臺中市','花蓮縣'],
  臺中市:['苗栗縣','南投縣'], 苗栗縣:['新竹縣','臺中市'], 新竹縣:['新竹市','桃園市'],
  新竹市:['新竹縣','苗栗縣'], 桃園市:['新北市','新竹縣'], 新北市:['臺北市','基隆市','宜蘭縣'],
  臺北市:['新北市','基隆市'], 基隆市:['新北市','連江縣'], 宜蘭縣:['花蓮縣','新北市'],
  花蓮縣:['臺東縣','宜蘭縣'], 臺東縣:['屏東縣','花蓮縣'], 屏東縣:['高雄市','臺東縣'],
  澎湖縣:['金門縣','臺南市'], 金門縣:['連江縣','澎湖縣'], 連江縣:['金門縣','基隆市']
};

// Where a local calendar has a stable address, take readers directly to it.
// The national calendar remains available for other counties.
export const calendars = {
  臺北市:'https://cultureexpress.taipei/',
  新北市:'https://newtaipei.travel/zh-tw/calendar/list',
  基隆市:'https://www.klcg.gov.tw/tw/klcg1/3169.html',
  桃園市:'https://travel.tycg.gov.tw/zh-tw/event/calendar/',
  新竹市:'https://tourism.hccg.gov.tw/events',
  新竹縣:'https://event.hchcc.gov.tw/?inter=apply',
  苗栗縣:'https://www.miaolitravel.net/Article.aspx?lang=1&sNo=03004294',
  臺中市:'https://travel.taichung.gov.tw/zh-tw/event/touristcalendar',
  彰化縣:'https://tourism.chcg.gov.tw/News.aspx?l=TW',
  南投縣:'https://travel.nantou.gov.tw/category/news-press/news-event/',
  雲林縣:'https://tour.yunlin.gov.tw/mainssl/modules/MySpace/BlogList.php?sn=yunlin&cn=ZC10352656',
  嘉義市:'https://travel.chiayi.gov.tw/ActivityInfo/C000001',
  嘉義縣:'https://tbocc.cyhg.gov.tw/News.aspx?n=100107&sms=110370',
  臺南市:'https://www.twtainan.net/zh-tw/event/touristcalendar/',
  高雄市:'https://khcc.kcg.gov.tw/rwd_home02.aspx?ID=$M501&IDK=2&DATA=-1&EXEC=L&AP=$M501_PLACE-%e8%87%b3%e5%be%b7%e5%a0%82',
  屏東縣:'https://www.i-pingtung.com/ptfestival',
  宜蘭縣:'https://travel.yilan.gov.tw/zh-tw/events/',
  花蓮縣:'https://hualien.travel/zh-tw/events/',
  臺東縣:'https://culture.taitung.gov.tw/activity',
  澎湖縣:'https://www.penghu.gov.tw/tourism/home.jsp?id=62',
  金門縣:'https://kinmen.travel/zh-tw/news',
  連江縣:'https://matsucc.gov.tw/category/news/'
};

export const nationalCalendar = 'https://www.taiwan.net.tw/m1.aspx?sNo=0001019';

const december = {
  臺北市:['臺北馬拉松','2026-12-20','2026-12-20','081706'],
  新北市:['新北歡樂耶誕城','2026-11-13','2026-12-27','081713'],
  臺中市:['山谷燈光節','2026-09-04','2027-01-03','081665'],
  屏東縣:['屏東落山風藝術季','2026-12-20','2027-03-01','081870'],
  花蓮縣:['花蓮鯉魚潭水岸光影節','2026-11-28','2027-01-31','081934'],
  連江縣:['微光馬祖','2026-04-01','2026-12-31','081943']
};
export const decemberEvents = Object.fromEntries(Object.entries(december).map(([name,[title,from,until,id]]) => [name,{
  title,from,until,checkedAt:'2026-12-07',source:'交通部觀光署',url:nationalCalendar+'&lid='+id
}]));
