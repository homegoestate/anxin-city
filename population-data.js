// 臺南市政府民政局 115 年 10 月現住人口統計表，「人口數總計」欄。
// 資料表中的「臺南市」為官方總計，其餘 37 筆為各行政區。
export const populationMeta = Object.freeze({
  period: '2026-10',
  periodLabel: '115 年 10 月底',
  total: 1844309,
  checkedAt: '2026-11-22',
  sourceUrl: 'https://data.tainan.gov.tw/Resource/444f4813-cff5-452b-8306-d40a5a8af0a1',
  jsonUrl: 'https://soa.tainan.gov.tw/Api/Service/Get/444f4813-cff5-452b-8306-d40a5a8af0a1',
  districtSourceUrl: 'https://www.tainan.gov.tw/cp.aspx?n=13293',
});

const rows = [
  ['xinying', '新營區', 73991],
  ['yanshui', '鹽水區', 23247],
  ['baihe', '白河區', 24627],
  ['liuying', '柳營區', 19617],
  ['houbi', '後壁區', 20552],
  ['dongshan', '東山區', 18160],
  ['madou', '麻豆區', 42529],
  ['xiaying', '下營區', 21460],
  ['liujia', '六甲區', 20610],
  ['guantian', '官田區', 20470],
  ['danei', '大內區', 8322],
  ['jiali', '佳里區', 58014],
  ['xuejia', '學甲區', 24227],
  ['xigang', '西港區', 24707],
  ['qigu', '七股區', 20181],
  ['jiangjun', '將軍區', 17345],
  ['beimen', '北門區', 9297],
  ['xinhua', '新化區', 41731],
  ['shanhua', '善化區', 53992],
  ['xinshi', '新市區', 38171],
  ['anding', '安定區', 29630],
  ['shanshang', '山上區', 6692],
  ['yujing', '玉井區', 12509],
  ['nanxi', '楠西區', 8222],
  ['nanhua', '南化區', 7464],
  ['zuozhen', '左鎮區', 4034],
  ['rende', '仁德區', 77807],
  ['guiren', '歸仁區', 71219],
  ['guanmiao', '關廟區', 32912],
  ['longqi', '龍崎區', 3148],
  ['yongkang', '永康區', 235949],
  ['east', '東區', 179347],
  ['south', '南區', 118186],
  ['north', '北區', 125005],
  ['annan', '安南區', 204591],
  ['anping', '安平區', 71957],
  ['west-central', '中西區', 74387],
];

export const populationDistricts = Object.freeze(rows.sort((a, b) => b[2] - a[2])
  .map(([id, name, population], i) => Object.freeze({ id, name, population, rank: i + 1 })));
const byId = new Map(populationDistricts.map(district => [district.id, district]));
export function districtPopulation(id) {
  return byId.get(id) ?? null;
}
