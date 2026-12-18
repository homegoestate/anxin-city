import { calculateLoan } from '../loan.js';
import { companionTools } from '../tool-routes.js';

// All costs and times are invented for the story. Nothing leaves this view.
const areas = {
  anping: {
    name: '安平', art: 'fucheng/assets/anping', place: '老街巷弄',
    start: '老街旁的巷子還沒醒。你家沒附車位，這個月要怎麼停車？',
    commute: [['租下門口的車位', 2800, 40], ['停遠一點，每天走一段', 900, 320]],
    walk: '門楣上的劍獅，哪一隻最像你？朋友來訪，想跟你一起找找看。',
    plans: [['自己查路線，帶朋友尋劍獅', 120, 90], ['請導覽員帶路', 960, 10]],
    check: '週末午後再走一次住家到停車處的路，看看人潮和提著重物時的感受。'
  },
  yongkang: {
    name: '永康', art: 'assets/scenery-town', place: '新總館周邊',
    start: '搬進市立圖書館總館附近的新家。下班想順路借書，你打算怎麼接上回家的最後一段？',
    commute: [['下車後步行回家', 0, 400], ['替這個月預留接駁車資', 2000, 100]],
    walk: '從總館窗花下走過，忽然想起還有幾箱書沒拆。客廳只剩一面空牆。',
    plans: [['整理藏書，多利用圖書館', 0, 110], ['添購一座含組裝的書架', 1800, 20]],
    check: '在平常下班的時段走過預定路口，看看行人等燈、過街和接駁要多久。'
  },
  shanhua: {
    name: '善化', art: 'assets/scenery-plain', place: '牛墟與田野',
    start: '新工作在南科。第一個上班日，同事問你這個月要不要一起共乘。',
    commute: [['共乘分攤油錢，提早等車', 1000, 300], ['自己開車，按時出門', 3300, 60]],
    walk: '趕上善化牛墟開市。竹編攤旁擺滿種苗，新家的陽台正好有塊空位。',
    plans: [['挑幾株菜苗，自己配土', 220, 85], ['搬一盆種好的香草回家', 560, 15]],
    check: '在預計上班的時間試走赴南科的路線，回程再繞到採買地點，分開記下兩段時間。'
  }
};
const homes = {
  solo: { name: '一人生活', income: 58000, principal: 7000000, debt: 0, base: 21000,
    event: '洗衣機停在脫水那一刻。下次能在家等師傅，已經是兩週後了。',
    fixes: [['先用自助洗衣，兩週後再修', 2500, 270], ['加價約週末到府維修', 4200, 60]] },
  couple: { name: '雙薪兩人', income: 92000, principal: 10500000, debt: 6000, base: 33000,
    event: '冰箱突然不冷了，兩人的一週備餐都在裡面。今晚先安頓食材，接著呢？',
    fixes: [['借冰箱寄放，排隊等維修', 3400, 240], ['買新冰箱，約隔日送到', 13500, 60]] },
  family: { name: '育兒家庭', income: 108000, principal: 11000000, debt: 5000, base: 48000,
    event: '平常幫忙接孩子的家人臨時有事，接下來五個上班日都得重新安排。',
    fixes: [['輪流調班，自己接送', 600, 400], ['找熟悉的臨時托育支援', 5500, 50]] }
};
function scenes(area, home) {
  return [
    [1, '搬家第一天', area.start, area.commute, area.art],
    [9, '街坊日常', area.walk, area.plans, 'assets/' + (area === areas.anping ? 'anping-story' : area === areas.shanhua ? 'market-story' : 'scenery-town')],
    [18, '臨時狀況', home.event, home.fixes, 'first-day/daylife-afternoon'],
    [30, '入厝這一晚', '忙了一個月，幫你搬家的朋友終於都到齊了。今晚這頓入厝飯，想怎麼招待？',
      [['上市場買菜，大家一起煮', 1200, 150], ['訂好整桌菜，送到家裡', 3200, 20]], 'first-day/daylife-morning']
  ];
}
const fields = [
  ['income', '全家月收入', 1, 10000000], ['base', '每月基本生活費', 0, 10000000],
  ['principal', '房貸本金', 1, 100000000], ['debt', '其他債務月付', 0, 10000000],
  ['rate', '假設年利率（%）', 0, 20, 0.01], ['years', '貸款年數', 1, 40]
];
const money = n => n.toLocaleString('zh-TW') + ' 元';
const time = m => [m >= 60 && Math.floor(m / 60) + ' 小時', (m % 60 || !m) && m % 60 + ' 分'].filter(Boolean).join(' ');
const balance = n => (n < 0 ? '短缺 ' : '剩下 ') + money(Math.abs(n));
const art = path => `<img alt="" src="../${path}.webp">`;
const button = (key, label, secondary = false) => `<button type="button" class="dl-btn${secondary ? ' dl-alt' : ''}" data-dl-action="${key}">${label}</button>`;
const line = (label, text) => `<div class="dl-row"><span>${label}</span><strong>${text}</strong></div>`;
const note = '金額與時間都是遊戲假設，僅供體驗，非當地行情、核貸結果或理財建議。';
const defaults = ({ income, base, principal, debt }) => ({ income, base, principal, debt, rate: 2.5, years: 30 });

export function mountLife(root, { go, finish }) {
  const view = document.createElement('section');
  view.className = 'dl-life';
  root.replaceChildren(view);
  let district = 'anping', house = 'solo', data = defaults(homes.solo);
  let rounds, picks, monthly, initial, previous, currentRound;
  const find = selector => view.querySelector(selector);
  const heading = (eyebrow, title) => `<p class="dl-mark">${eyebrow}</p><h1 tabindex="-1">${title}</h1>`;
  function show(html, focus = true) {
    view.innerHTML = html;
    if (focus) {
      find('h1').focus({ preventScroll: true });
      view.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  function setup(focus) {
    show(`${heading('人生模擬　／　四次選擇', '在台南試住 30 天')}
      <p class="dl-lead">假如這個月就搬家，付完房貸，你還能留下多少錢和自己的時間？</p>
      <div class="dl-layout"><div class="dl-options">
        <h2>想在哪裡醒來？</h2>
        <div class="dl-trio" role="group" aria-label="選擇行政區">${Object.entries(areas).map(([id, area]) =>
          `<button type="button" data-dl-district="${id}" aria-pressed="${district === id}">${art(area.art)}<b>${area.name}</b><small>${area.place}</small></button>`).join('')}</div>
        <h2>這次跟誰住？</h2>
        <div class="dl-trio" role="group" aria-label="選擇家庭情境">${Object.entries(homes).map(([id, home]) =>
          `<button type="button" data-dl-house="${id}" aria-pressed="${house === id}"><b>${home.name}</b></button>`).join('')}</div>
        <p class="dl-note">切換家庭會換上該情境的預設收支與貸款條件。插畫為情境示意。</p>
      </div>
      <div class="dl-paper">
        <div class="dl-mark">試住預算・新臺幣</div>
        <div data-dl-budget aria-live="polite"></div>
        <details><summary>調整收支和房貸條件</summary><div class="dl-fields">${fields.map(([key, name, min, max, step]) =>
          `<label>${name}<input name="${key}" type="number" inputmode="${step ? 'decimal' : 'numeric'}" autocomplete="off" min="${min}" max="${max}" step="${step || 1}" value="${data[key]}" required></label>`).join('')}</div>
          <p class="dl-note">金額請填元。基本生活費含日常食衣、水電與管理費，請排除房貸、其他借款及劇情額外開銷。房貸採本息平均攤還。</p></details>
        ${button('start', '開始試住 →')}
        <p class="dl-note">${note} 數字只留在這次試玩，離開章節即清除。</p>
      </div></div>${button('home', '回偵探社', true)}`, focus);
    preview();
  }
  function preview() {
    const out = find('[data-dl-budget]');
    const start = find('[data-dl-action="start"]');
    const bad = find('input:invalid');
    start.disabled = Boolean(bad);
    if (bad) {
      out.textContent = `請檢查「${bad.parentElement.textContent}」，範圍 ${bad.min}～${bad.max}，${bad.step === '1' ? '請填整數' : '最多兩位小數'}。`;
      return;
    }
    data = Object.fromEntries([...view.querySelectorAll('input')].map(input => [input.name, input.valueAsNumber]));
    const { income, principal, rate, years, debt, base } = data;
    monthly = Math.round(calculateLoan({ principalWan: principal / 10000, annualRate: rate, years, income, otherDebt: debt }).monthly);
    initial = income - monthly - debt - base;
    out.innerHTML = line('全家月收入', money(income)) + line('每月房貸', money(monthly)) +
      line('生活費與其他債務月付', money(base + debt)) + line('扣完固定支出', balance(initial));
    start.textContent = `搬進${areas[district].name}，開始試住 →`;
  }
  function tally() {
    return picks.reduce((result, pick) => ({
      cash: result.cash - pick[1], minutes: result.minutes + pick[2]
    }), { cash: initial, minutes: 0 });
  }
  function scene(index, selected) {
    currentRound = index;
    const [day, name, story, choices, image] = rounds[index];
    const { cash, minutes } = tally();
    const chosen = choices[selected];
    const other = choices[1 - selected];
    const diff = chosen && chosen[1] - other[1];
    const clock = chosen && chosen[2] - other[2];
    show(`<div class="dl-layout dl-round"><div>
       ${heading(`${areas[district].name}區・${homes[house].name}　／　第 ${index + 1} 關，共 4 關`, `第 ${day} 天・${name}`)}
       <div class="dl-track" aria-hidden="true">${rounds.map((r, i) => `<span class="${i <= index ? 'dl-active' : ''}"></span>`).join('')}</div>
       <div class="dl-scene">${art(image)}</div>
       <p class="dl-story">${story}</p>
       </div><div class="dl-paper"><div class="dl-mark">這個月的帳本</div>
       <div class="dl-live"><strong>${balance(cash)}</strong><span>已花 ${time(minutes)}</span></div>
       <div role="group" aria-label="選擇處理方式">${choices.map(([text, cost, mins], i) =>
         `<button type="button" class="dl-choice" data-dl-choice="${i}" aria-pressed="${i === selected}"><b>${text}</b><small>${money(cost)}　／　${time(mins)}</small></button>`).join('')}</div>
       <div role="status">${chosen ? `<p class="dl-response">比另一種做法${diff > 0 ? '多花' : '省下'} ${money(Math.abs(diff))}，${clock > 0 ? '多用' : '省下'} ${time(Math.abs(clock))}。${cash < 0 ? '這個月已經入不敷出，可以換個選擇再看一次。' : ''}</p>` : ''}</div>
       ${chosen ? button('next', index === 3 ? '翻開試住報告 →' : `前往第 ${rounds[index + 1][0]} 天 →`) : ''}
       <p class="dl-note">費用和用時是這件事整月的合計。可改選，帳本會重新計算。</p>
       </div></div>${button('reset', '重新設定試住條件', true)}`, !chosen);
    if (chosen) find(`[data-dl-choice="${selected}"]`).focus({ preventScroll: true });
  }
  function report() {
    const { cash, minutes } = tally();
    const area = areas[district];
    const biggest = picks.reduce((a, b) => a[1] >= b[1] ? a : b);
    const low = rounds.reduce((sum, r) => sum + Math.min(r[3][0][1], r[3][1][1]), 0);
    const savings = initial - cash - low;
    const alternative = picks.map((pick, i) => {
      const [day, , , choices] = rounds[i];
      const [text, cost, mins] = choices.find(option => option !== pick);
      return { day, text, saving: pick[1] - cost, extraTime: mins - pick[2] };
    }).sort((a, b) => b.saving - a.saving)[0];
    const tip = initial < low
      ? `即使四次都省，這個月仍缺 ${money(low - initial)}。試著調整固定支出或假設貸款本金，再看一次結果。`
      : cash < 0
        ? `第 ${alternative.day} 天改選「${alternative.text}」，能省 ${money(alternative.saving)}，要多花 ${time(alternative.extraTime)}。改完後${balance(cash + alternative.saving)}。`
        : '如果下個月又遇到第 18 天的狀況，這次的結餘' + (cash >= picks[2][1] ? '夠再付一次。' : '還差 ' + money(picks[2][1] - cash) + ' 才夠再付一次。');
    const title = area.name + '區・' + homes[house].name;
    const comparison = previous ? `<div class="dl-compare"><h2>和上次比一比</h2>
      ${line('上次｜' + previous.title, balance(previous.cash))}
      ${line('這次｜' + title, balance(cash))}
      <p>本次結餘${cash === previous.cash ? '相同' : (cash > previous.cash ? '多 ' : '少 ') + money(Math.abs(cash - previous.cash))}，處理事情的時間${minutes === previous.minutes ? '相同' : (minutes > previous.minutes ? '多 ' : '少 ') + time(Math.abs(minutes - previous.minutes))}。差異包含收支設定與選擇。</p></div>` : '';
    previous = { title, cash, minutes };
    show(`${heading('第 30 天　／　' + title, '你的試住報告')}
      <div class="dl-layout"><div class="dl-paper"><div class="dl-mark">月底結帳・新臺幣</div>
        <div class="dl-live"><strong>${balance(cash)}</strong><span>共花 ${time(minutes)}</span></div>
        ${line('全家月收入', money(data.income))}${line('房貸月付', money(monthly))}
        ${line('基本生活費', money(data.base))}${line('其他債務月付', money(data.debt))}
        <hr>${picks.map(([text, cost], i) => line('第 ' + rounds[i][0] + ' 天｜' + text, money(cost))).join('')}
        ${line('四次額外開銷', money(initial - cash))}
        ${comparison}</div>
      <div class="dl-tips"><h2>什麼最影響你的生活？</h2>
        <p>這次花最多的一筆額外開銷是「${biggest[0]}」，用了 ${money(biggest[1])}。${savings ? '四次都挑便宜的做法，還能省 ' + money(savings) + '。' : '你每次都選了較省錢的做法，重玩時可以試著留點時間給自己。'}</p>
        <p>${tip}</p>
        <h2>實地看屋，帶著這一題</h2><p>${area.check}</p>
        <div class="dl-links"><a href="../atlas/?district=${district}" target="_blank" rel="noopener noreferrer">看${area.name}生活地圖 ↗</a>
        <a href="${companionTools.loan.url}" target="_blank" rel="noopener noreferrer">開啟${companionTools.loan.name} ↗</a></div>
        <p class="dl-note">${note} 用時只計四次事件。新分頁不會帶入你的數字。</p>
        ${button('replay', '再住一次，比較兩次結果')}${button('finish', '完成試住，回偵探社', true)}
      </div></div>`);
  }
  view.addEventListener('input', e => { if (e.target.matches('input')) preview(); });
  view.addEventListener('click', e => {
    const target = e.target.closest('button');
    if (!target) return;
    const { dlDistrict, dlHouse, dlChoice, dlAction } = target.dataset;
    if (dlDistrict || dlHouse) {
      target.parentElement.querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', String(el === target)));
      if (dlDistrict) district = dlDistrict;
      if (dlHouse && house !== dlHouse) {
        house = dlHouse;
        const values = defaults(homes[house]);
        view.querySelectorAll('input').forEach(input => { input.value = values[input.name]; });
      }
      preview();
    }
    if (dlChoice !== undefined) {
      picks[currentRound] = rounds[currentRound][3][Number(dlChoice)];
      scene(currentRound, Number(dlChoice));
    }
    switch (dlAction) {
      case 'home': return go('home');
      case 'finish': return finish();
      case 'replay':
      case 'reset': return setup(true);
      case 'start':
        preview();
        if (target.disabled) return;
        rounds = scenes(areas[district], homes[house]);
        picks = [];
        return scene(0);
      case 'next': return picks.length === rounds.length ? report() : scene(picks.length);
    }
  });
  setup(false);
}
