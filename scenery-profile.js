// The painted horizon follows the setting of each walk, including inland
// waterside stops such as Yanshui. The 3D street and text guide share the art.
const coast = new Set(['beimen', 'jiangjun', 'qigu', 'annan', 'south']);
const hills = new Set(['yujing', 'dongshan', 'danei', 'shanshang', 'nanxi', 'nanhua', 'zuozhen', 'longqi']);
const plain = new Set(['guiren', 'houbi', 'liuying', 'madou', 'xiaying', 'liujia', 'guantian', 'anding', 'baihe', 'guanmiao']);

export function sceneryRegion(stop) {
  const district = stop.districtId || stop.id.split('-')[0];
  if (coast.has(district)) return 'coast';
  if (hills.has(district)) return 'hills';
  if (plain.has(district)) return 'plain';
  return 'town';
}

export function sceneryArt(stop) {
  return './assets/scenery-' + sceneryRegion(stop) + '.webp';
}
