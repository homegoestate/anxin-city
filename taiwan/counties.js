import { taiwanPopulation as data } from './taiwan-population.js?v=34.0.2';
import { countyMap } from './county-shapes.js';
import { countyPlaces } from './county-places.js';
import { createWalk, loadTrail, nextTrail } from './culture-walk.js?v=34';

const byId = id => document.getElementById(id);
const fmt = new Intl.NumberFormat('zh-TW');
const ranked = [...data.counties].sort((a, b) => b.population - a.population);
const rows = new Map(ranked.map((county, i) => [county.name, { ...county, rank:i + 1 }]));
const svgNS = 'http://www.w3.org/2000/svg';
const svg = byId('county-map');
const url = new URL(location.href);
const canonical = value => (value || '').trim().replaceAll('台','臺');
const defaultCounty = '臺南市';
let current = canonical(url.searchParams.get('county'));
let other = canonical(url.searchParams.get('compare'));
if (!rows.has(current)) current = defaultCounty;
if (!rows.has(other) || current === other) other = current === defaultCounty ? '高雄市' : defaultCounty;
let trail = loadTrail(url.searchParams.get('trail'), current);

function chooseCounty(name) {
  if (!rows.has(name)) return;
  if (name === other) other = current;
  current = name;
  trail = nextTrail(trail,name);
  render();
}

function svgElement(tag, attributes) {
  const node = document.createElementNS(svgNS,tag);
  for (const [key,value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

function drawMap() {
  svg.setAttribute('viewBox', countyMap.viewBox);
  for (const inset of countyMap.insetLabels) {
    const frame = svgElement('rect', { ...inset.bounds, rx:6, class:'inset-box', 'data-name':inset.name });
    svg.append(frame);
  }
  for (const {name,path} of countyMap.shapes) {
    const outline = svgElement('path', {d:path, 'fill-rule':'evenodd', class:'land', 'data-name':name});
    const label = svgElement('title',{});
    label.textContent = name;
    outline.append(label);
    svg.append(outline);
  }
  for (const inset of countyMap.insetLabels) {
    const label = svgElement('text',{x:inset.x,y:inset.y,'text-anchor':'middle',class:'inset-label','data-name':inset.name});
    label.textContent = inset.text;
    svg.append(label);
  }
  svg.addEventListener('click', event => {
    const item = event.target.closest('[data-name]');
    if (item) chooseCounty(item.dataset.name);
  });
}

function fillPicker(id, excluded) {
  const picker = byId(id);
  picker.replaceChildren(...data.counties.filter(row => row.name !== excluded).map(row => new Option(row.name, row.name)));
}

function createBar(row, maximum) {
  const box = document.createElement('div');
  const label = document.createElement('div');
  label.className = 'bar-label';
  const name = document.createElement('b');
  const amount = document.createElement('span');
  name.textContent = row.name;
  amount.textContent = fmt.format(row.population) + ' 人';
  label.append(name,amount);
  const bar = document.createElement('progress');
  bar.max = maximum;
  bar.value = row.population;
  bar.setAttribute('aria-hidden','true');
  box.append(label,bar);
  return box;
}

function render(writeUrl = true) {
  const row = rows.get(current);
  const compared = rows.get(other);
  const place = countyPlaces[current];
  byId('county').value = byId('left').value = current;
  fillPicker('right', current);
  byId('right').value = other;
  for (const path of svg.querySelectorAll('.land')) path.classList.toggle('chosen', path.dataset.name === current);
  for (const path of svg.querySelectorAll('.land')) path.classList.toggle('visited', path.dataset.name !== current && trail.includes(path.dataset.name));
  byId('selected-name').textContent = current;
  byId('selected-count').textContent = fmt.format(row.population);
  byId('map-selection').textContent = current + ' · ' + fmt.format(row.population) + ' 人';
  byId('metrics').textContent = byId('period').textContent + ' · 占全台 ' + (row.population / data.total * 100).toFixed(2) + '%';
  byId('number').textContent = '人口第 ' + row.rank + ' 名／22 縣市';
  byId('district').textContent = place.district;
  byId('place').textContent = place.place;
  byId('story').textContent = place.story;
  byId('place-source').href = place.url;
  byId('tainan-walk').hidden = current !== defaultCounty;
  renderWalk(current,trail,other,countyPlaces);
  const maximum = Math.max(row.population, compared.population);
  byId('bars').replaceChildren(createBar(row,maximum),createBar(compared,maximum));
  const [larger,smaller] = row.population >= compared.population ? [row,compared] : [compared,row];
  const diff = fmt.format(larger.population - smaller.population);
  byId('difference').textContent = larger.name + '比' + smaller.name + '多 ' + diff + ' 人。';
  if (writeUrl) {
    url.searchParams.set('county',current);
    url.searchParams.set('compare',other);
    url.searchParams.set('trail',trail.join('.'));
    history.replaceState(history.state,'',url);
    if (window.frameElement) window.frameElement.dispatchEvent(new CustomEvent('county-walk-location'));
    byId('announcement').textContent = current + '，' + fmt.format(row.population) + ' 人。' + byId('difference').textContent;
  }
}

function addRanking() {
  for (const row of ranked) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const rank = document.createElement('span');
    rank.className = 'rank';
    rank.textContent = String(rows.get(row.name).rank).padStart(2,'0');
    const name = document.createElement('b');
    name.textContent = row.name;
    const amount = document.createElement('span');
    amount.className = 'amount';
    amount.textContent = fmt.format(row.population) + ' 人';
    button.append(rank,name,amount);
    button.addEventListener('click',() => {
      chooseCounty(row.name);
      byId('county').focus();
      byId('county').scrollIntoView({block:'center'});
    });
    item.append(button);
    byId('ranking').append(item);
  }
}

function creditLink(label, href) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

const [year,month] = data.month.split('-');
byId('total').textContent = fmt.format(data.total) + ' 人';
byId('period').textContent = year + ' 年 ' + Number(month) + ' 月底';
byId('data-source').href = data.sourceUrl;
byId('data-credit').textContent = data.sourceName + '，' + byId('period').textContent + '。查核日期 ' + data.checkedAt + '。';
byId('map-credit').append(countyMap.attribution + '　',creditLink('行政界圖資',countyMap.sourceUrl),' · ',creditLink('圖資授權',countyMap.licenseUrl));
drawMap();
const renderWalk = createWalk(chooseCounty);
fillPicker('county');
fillPicker('left');
byId('county').addEventListener('change',e => chooseCounty(e.target.value));
byId('left').addEventListener('change',e => chooseCounty(e.target.value));
byId('right').addEventListener('change',e => { other = e.target.value; render(); });
addRanking();
render(false);
