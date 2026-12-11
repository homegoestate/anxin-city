import { districtShapes, geometrySource } from './atlas/geometry.js';
import { tainanDistricts } from './tainan-data.js';
import { districtPopulation, populationDistricts, populationMeta } from './population-data.js?v=34.0.1';

const fmt = n => n.toLocaleString('zh-TW');
const byName = new Map(populationDistricts.map(row => [row.name, row]));
const tips = new Map(tainanDistricts.map(row => [row.id, row.livingTip]));
const shapes = new Map(districtShapes.map(shape => [shape.name, shape]));
const areaOrder = tainanDistricts.map(area => districtPopulation(area.id));
const bands = [
  { min: 0, label: '未滿 1 萬', color: '#e5edcb' },
  { min: 10000, label: '1 萬至未滿 3 萬', color: '#bdd8a7' },
  { min: 30000, label: '3 萬至未滿 5 萬', color: '#80b6a0' },
  { min: 50000, label: '5 萬至未滿 10 萬', color: '#478b83' },
  { min: 100000, label: '10 萬以上', color: '#235e66' },
];
const labelIds = new Set(['baihe', 'xinying', 'jiangjun', 'shanhua', 'annan', 'yujing', 'guiren', 'nanhua']);
const bandFor = count => bands.filter(band => count >= band.min).at(-1);
const share = row => (100 * row.population / populationMeta.total).toFixed(1);

function options(selected, exclude) {
  return areaOrder.filter(row => row.id !== exclude).map(row =>
    `<option value="${row.id}"${row.id === selected ? ' selected' : ''}>${row.name}</option>`).join('');
}

function mapPaths() {
  return districtShapes.map(shape => {
    const row = byName.get(shape.name);
    return `<path data-pop-shape="${row.id}" fill="${bandFor(row.population).color}" d="${shape.path}"><title>${row.name}　${fmt(row.population)} 人</title></path>`;
  }).join('');
}

function annotations(selected) {
  const current = selected && shapes.get(selected.name);
  const fixed = districtShapes.filter(shape => labelIds.has(byName.get(shape.name).id)
    && (!current || Math.abs(shape.x - current.x) > 66 || Math.abs(shape.y - current.y) > 25));
  const labels = fixed.map(shape => `<text class="pop-place" x="${shape.x}" y="${shape.y}">${shape.name.slice(0, -1)}</text>`).join('');
  if (!current) return labels;
  const width = Math.max(123, selected.name.length * 20 + 12);
  return `${labels}<path class="pop-outline" d="${current.path}"/>
    <g transform="translate(${current.x} ${current.y})">
      <rect class="pop-pin" x="${-width/2}" y="-26" rx="6" width="${width}" height="51"/>
      <text class="pop-pin-text" y="-9">${selected.name}</text>
      <text class="pop-pin-count" y="11">${fmt(selected.population)} 人</text>
    </g>`;
}

function actionButtons(row, callbacks) {
  return `<div class="pop-actions">
    ${callbacks.onVisit ? `<button type="button" data-pop-visit="${row.id}">逛${row.name}街區 <span aria-hidden="true">→</span></button>` : ''}
    ${callbacks.onAssess ? `<button type="button" data-pop-assess="${row.id}">做購屋評估</button>` : ''}
  </div>`;
}

function profile(row, callbacks) {
  return `<article class="pop-profile" aria-label="${row.name}人口與看屋觀察">
    <h3>${row.name}</h3>
    <p class="pop-count">${fmt(row.population)} <small>人</small></p>
    <p class="pop-metrics">占全市 ${share(row)}%<span>人口第 ${row.rank} 名</span></p>
    <h4>看屋時走一趟</h4><p class="pop-tip">${tips.get(row.id)}</p>
    ${actionButtons(row, callbacks)}</article>`;
}

function sourceBlock() {
  return `<details class="pop-source"><summary>人口來源與圖資</summary>
    <p>統計採戶籍登記人口。行政區的日間人潮、人口密度與個別街廓的生活條件，需另外觀察。</p>
    <p>臺南市政府民政局提供，依政府資料開放授權條款第 1 版使用。查核日 ${populationMeta.checkedAt}。</p>
    <p><a href="${populationMeta.sourceUrl}" target="_blank" rel="noopener">${populationMeta.periodLabel}現住人口統計 ↗</a>
    <a href="${populationMeta.districtSourceUrl}" target="_blank" rel="noopener">市府行政區域介紹 ↗</a></p>
    <p>${geometrySource.attribution} <a href="${geometrySource.licenseUrl}" target="_blank" rel="noopener">圖資授權 ↗</a></p>
  </details>`;
}

export function openPopulation({ districtId, trigger, onVisit, onAssess } = {}) {
  const prior = document.querySelector('#population-guide');
  if (prior?.open) prior.close();
  prior?.remove();
  const callbacks = { onVisit, onAssess };
  let selected = districtPopulation(districtId);
  let compareId = null;
  let query = '';
  let navigation = false;
  const dialog = document.createElement('dialog');
  dialog.id = 'population-guide';
  dialog.setAttribute('aria-labelledby', 'pop-title');
  dialog.innerHTML = `<header class="pop-top"><h2 id="pop-title" tabindex="-1">臺南人口地圖</h2>
    <button type="button" data-pop-close aria-label="關閉人口地圖">關閉 <b aria-hidden="true">×</b></button></header>
    <nav class="pop-nav" aria-label="人口查詢方式"><button data-pop-tab="map" type="button">分布地圖</button>
    <button data-pop-tab="compare" type="button">兩區比較</button><button data-pop-tab="list" type="button">全區排名</button></nav>
    <div class="pop-scroll"><a class="pop-national" data-city-chapter="taiwan" href="./taiwan/" aria-haspopup="dialog">看全台 22 縣市人口與景點 →</a><div data-pop-pane></div>${sourceBlock()}</div>`;
  document.body.append(dialog);
  const el = selector => dialog.querySelector(selector);
  const pane = el('[data-pop-pane]');
  const scroll = el('.pop-scroll');
  const announce = row => `${row.name}，${fmt(row.population)} 人，人口第 ${row.rank} 名。`;

  function drawSelection() {
    el('[data-pop-annotations]').innerHTML = annotations(selected);
    el('[data-pop-detail]').innerHTML = selected ? `${profile(selected, callbacks)}
       <button type="button" class="pop-compare-link" data-pop-tab="compare">和另一區比較 <span aria-hidden="true">→</span></button>`
      : '<p class="pop-prompt">點選地圖上的行政區，查看人口和看屋時可以觀察的地方。</p>';
    el('[data-pop-select]').value = selected?.id || '';
    el('[data-pop-status]').textContent = selected ? announce(selected) : '';
  }

  function mapView() {
    pane.innerHTML = `<div class="pop-city"><div><span>臺南市戶籍人口</span>
      <strong>${fmt(populationMeta.total)}<small> 人</small></strong></div><p>${populationMeta.periodLabel}<br>全市 37 區</p></div>
      <div class="pop-map-grid"><figure class="pop-map">
        <svg viewBox="0 24 600 562" role="img" aria-label="臺南市 37 區戶籍人口分布圖，亦可使用下方選單查詢">
          <g class="pop-districts">${mapPaths()}</g><g data-pop-annotations aria-hidden="true"></g>
        </svg>
        <figcaption><strong>各區戶籍人口</strong><ul>${bands.map(band =>
          `<li><i style="background:${band.color}"></i>${band.label}</li>`).join('')}</ul></figcaption>
      </figure><div class="pop-map-side">
        <label class="pop-field">查詢行政區<select data-pop-select><option value="">請選行政區</option>${options(selected?.id)}</select></label>
        <span class="pop-sr" aria-live="polite" data-pop-status></span><div data-pop-detail></div>
      </div></div>`;
    drawSelection();
  }

  function comparison() {
    selected ||= districtPopulation('west-central');
    if (!compareId || compareId === selected.id) compareId = selected.id === 'yongkang' ? 'annan' : 'yongkang';
    const other = districtPopulation(compareId);
    const diff = Math.abs(selected.population - other.population);
    const two = [selected, other];
    pane.innerHTML = `<section class="pop-compare"><h3>兩個區，並排看</h3>
      <p class="pop-intro">${populationMeta.periodLabel}戶籍人口</p>
      <div class="pop-pair">${two.map((row, k) => `<label class="pop-field">${k ? '比較區' : '所選區'}
        <select data-pop-slot="${k}">${options(row.id, two[1-k].id)}</select></label>`).join('')}</div>
      <div class="pop-bars">${two.map(row => `<div><div class="pop-bar-label"><b>${row.name}</b>
        <span>${fmt(row.population)} 人</span></div><div class="pop-track"><i style="width:${row.population / Math.max(...two.map(d => d.population)) * 100}%"></i></div></div>`).join('')}
        <p>兩區戶籍人口相差 <b>${fmt(diff)}</b> 人。</p></div>
      <div class="pop-tips">${two.map(row => `<article><h4>${row.name}看屋觀察</h4><p>${tips.get(row.id)}</p>${actionButtons(row, callbacks)}</article>`).join('')}</div>
    </section>`;
  }

  function searchList() {
    const rows = populationDistricts.filter(row => row.name.includes(query.trim()));
    el('[data-pop-matches]').textContent = query.trim() ? `找到 ${rows.length} 區` : '37 區，依戶籍人口由多至少';
    el('[data-pop-rows]').innerHTML = rows.map(row => `<li><button type="button" data-pop-row="${row.id}">
       <span class="pop-rank">${String(row.rank).padStart(2, '0')}</span><b>${row.name}</b>
       <span>${fmt(row.population)} 人</span><span aria-hidden="true">›</span></button></li>`).join('');
    el('[data-pop-empty]').hidden = rows.length > 0;
  }

  function listView() {
    pane.innerHTML = `<section class="pop-list"><h3>全市人口排名</h3><p class="pop-intro">${populationMeta.periodLabel}戶籍人口</p>
      <label class="pop-field">搜尋行政區<input type="search" data-pop-search placeholder="輸入區名，例如安平" autocomplete="off"></label>
      <p class="pop-matches" data-pop-matches aria-live="polite"></p>
      <ol data-pop-rows></ol><p data-pop-empty>試試區名的第一個字，或清空搜尋查看全部行政區。</p></section>`;
    el('[data-pop-search]').value = query;
    searchList();
  }

  function switchTab(tab) {
    for (const btn of dialog.querySelectorAll('.pop-nav button')) btn.setAttribute('aria-pressed', String(btn.dataset.popTab === tab));
    if (tab === 'compare') comparison();
    else if (tab === 'list') listView();
    else mapView();
    scroll.scrollTop = 0;
  }

  dialog.addEventListener('click', event => {
    const target = event.target.closest('button, [data-pop-shape]');
    if (!target) return;
    const d = target.dataset;
    if ('popClose' in d) dialog.close();
    else if (d.popTab) switchTab(d.popTab);
    else if (d.popShape || d.popRow) {
      selected = districtPopulation(d.popShape || d.popRow);
      if (d.popRow) {
        switchTab('map');
        el('[data-pop-select]').focus({ preventScroll: true });
        el('[data-pop-select]').scrollIntoView({ block: 'nearest' });
      } else drawSelection();
    } else if (d.popVisit || d.popAssess) {
      navigation = true;
      dialog.close();
      if (d.popVisit) onVisit(d.popVisit);
      else onAssess(d.popAssess);
    }
  });
  dialog.addEventListener('change', event => {
    const field = event.target;
    if (field.matches('[data-pop-select]')) {
      selected = districtPopulation(field.value);
      drawSelection();
    } else if (field.matches('[data-pop-slot]')) {
      const slot = field.dataset.popSlot;
      if (slot === '0') selected = districtPopulation(field.value);
      else compareId = field.value;
      comparison();
      el(`[data-pop-slot="${slot}"]`).focus({ preventScroll: true });
    }
  });
  dialog.addEventListener('input', event => {
    if (event.target.matches('[data-pop-search]')) {
      query = event.target.value;
      searchList();
    }
  });
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (!navigation && trigger?.isConnected && !document.querySelector('#population-guide[open]')) trigger.focus({ preventScroll: true });
  }, { once: true });
  switchTab('map');
  dialog.showModal();
  el('#pop-title').focus({ preventScroll: true });
  return dialog;
}
