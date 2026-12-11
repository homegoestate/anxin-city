// 臺南市政府民政局 115年11月底戶籍人口。
// 資料表中的「臺南市」為官方總計，其餘 37 筆為各行政區。
export const populationMeta = Object.freeze({
  period: '2026-11',
  periodLabel: '115年11月底',
  total: 1843588,
  checkedAt: '2026-12-12',
  sourceUrl: 'https://data.tainan.gov.tw/Resource/bbdc4f7c-bb10-45a1-98f7-2b8563395462',
  jsonUrl: 'https://soa.tainan.gov.tw/Api/Service/Get/bbdc4f7c-bb10-45a1-98f7-2b8563395462',
  districtSourceUrl: 'https://www.tainan.gov.tw/cp.aspx?n=13293',
});

const rows = [
  ['xinying', '新營區', 73944],
  ['yanshui', '鹽水區', 23227],
  ['baihe', '白河區', 24595],
  ['liuying', '柳營區', 19586],
  ['houbi', '後壁區', 20536],
  ['dongshan', '東山區', 18150],
  ['madou', '麻豆區', 42487],
  ['xiaying', '下營區', 21441],
  ['liujia', '六甲區', 20599],
  ['guantian', '官田區', 20434],
  ['danei', '大內區', 8311],
  ['jiali', '佳里區', 57994],
  ['xuejia', '學甲區', 24222],
  ['xigang', '西港區', 24702],
  ['qigu', '七股區', 20125],
  ['jiangjun', '將軍區', 17301],
  ['beimen', '北門區', 9281],
  ['xinhua', '新化區', 41742],
  ['shanhua', '善化區', 54034],
  ['xinshi', '新市區', 38166],
  ['anding', '安定區', 29576],
  ['shanshang', '山上區', 6689],
  ['yujing', '玉井區', 12487],
  ['nanxi', '楠西區', 8220],
  ['nanhua', '南化區', 7441],
  ['zuozhen', '左鎮區', 4025],
  ['rende', '仁德區', 77784],
  ['guiren', '歸仁區', 71254],
  ['guanmiao', '關廟區', 32855],
  ['longqi', '龍崎區', 3140],
  ['yongkang', '永康區', 235956],
  ['east', '東區', 179317],
  ['south', '南區', 118076],
  ['north', '北區', 124987],
  ['annan', '安南區', 204590],
  ['anping', '安平區', 71980],
  ['west-central', '中西區', 74334],
];

export const populationDistricts = Object.freeze(rows.sort((a, b) => b[2] - a[2])
  .map(([id, name, population], i) => Object.freeze({ id, name, population, rank: i + 1 })));
const byId = new Map(populationDistricts.map(district => [district.id, district]));
export function districtPopulation(id) {
  return byId.get(id) ?? null;
}
