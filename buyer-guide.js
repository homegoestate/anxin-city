import { tainanDistricts } from './tainan-data.js';
import { lifeStops, tourRegions } from './district-tour-data.js?v=27.0.0';
import { openMarketBudget } from './market-budget.js?v=31.0.0';
import { companionTools } from './tool-routes.js';
import { officialWebsite, lineProfile } from './service-hub.js?v=11.0.0';

const neighborhoods = new Map(tainanDistricts.map(district => [district.id, district]));
const streets = new Map(lifeStops.map(stop => [stop.districtId, stop]));
const steps = [['area', '生活圈'], ['budget', '算月付'], ['mission', '選任務']];
const needs = [
  ['commute', '通勤接送', '在平常出門的時段，從物件走到車站、公司或學校，記下單程花了幾分鐘。'],
  ['errands', '採買就醫', '從物件出發，實走一次常買菜的地方或家人固定回診的院所。'],
  ['quiet', '夜間環境', '晚餐後再到屋內聽聲音，走一次回家的路，留意照明和停車。']
];
const storageKey = 'anxin-buyer-visit-v1';
let draft = {district: '', checks: []};
try {
  const saved = JSON.parse(sessionStorage.getItem(storageKey));
  if (saved) draft = {
    district: neighborhoods.has(saved.district) ? saved.district : '',
    checks: needs.map(([id]) => id).filter(id => Array.isArray(saved.checks) && saved.checks.includes(id))
  };
} catch { /* The current visit still works when session storage is unavailable. */ }

function remember() {
  try { sessionStorage.setItem(storageKey, JSON.stringify(draft)); } catch {}
}

function destination(start, stop) {
  const params = new URLSearchParams({start});
  if (stop) {
    params.set('scene', stop.id);
    params.set('arrive', 'street');
  }
  return './?' + params.toString();
}

function addStyles() {
  if (document.getElementById('buyer-guide-style')) return;
  const css = document.createElement('link');
  css.id = 'buyer-guide-style';
  css.rel = 'stylesheet';
  css.href = new URL('./buyer-guide.css?v=32.0.0', import.meta.url).href;
  document.head.append(css);
}

export function openBuyerGuide({districtId, trigger = document.activeElement, onWalk, onMission, onClose} = {}) {
  const existing = document.getElementById('buyer-guide');
  if (existing?.open || document.querySelector('#market-budget[open]')) return;
  existing?.remove();
  if (neighborhoods.has(districtId)) {
    draft.district = districtId;
    remember();
  }
  addStyles();
  const dialog = document.createElement('dialog');
  dialog.id = 'buyer-guide';
  dialog.setAttribute('aria-labelledby', 'buyer-title');
  dialog.innerHTML = `<header class="buyer-header"><h2 id="buyer-title" tabindex="-1">買房怎麼評估</h2>
    <button type="button" data-buyer-close aria-label="關閉買房評估">關閉 <span aria-hidden="true">×</span></button></header>
    <nav class="buyer-progress" aria-label="選擇買房評估步驟">${steps.map(([id, label], i) =>
      `<button type="button" data-buyer-step="${id}"><span aria-hidden="true">${i + 1}</span>${label}</button>`).join('')}</nav>
    <div class="buyer-paper"></div>`;
  const paper = dialog.querySelector('.buyer-paper');
  let handoff;

  function showAreaDetails() {
    const district = neighborhoods.get(draft.district);
    const street = streets.get(draft.district);
    const detail = paper.querySelector('.buyer-area-detail');
    detail.hidden = !district;
    detail.innerHTML = district ? `<strong>${district.name}看房時，可以這樣走</strong>
      <p>${district.livingTip}</p>
      <a data-buyer-walk="${street.id}" href="${destination('life', street)}">先逛${district.name}街景 <span aria-hidden="true">→</span></a>` : '';
    paper.querySelector('.buyer-map').hidden = !!district;
  }
  function showCheckDetails() {
    const chosen = needs.filter(([id]) => draft.checks.includes(id));
    const detail = paper.querySelector('.buyer-check-detail');
    detail.innerHTML = chosen.length ? `<strong>下次看房，帶著這 ${chosen.length} 件事</strong><ul>${chosen.map(([, , tip]) => `<li>${tip}</li>`).join('')}</ul>` : '';
  }
  function areaPage() {
    return `<h3 tabindex="-1">你想住在哪一區？</h3>
      <label class="buyer-select"><span>台南生活圈</span><select data-buyer-district>
      <option value="">還在比較，先選一區看看</option>${tourRegions.map(region => `<optgroup label="${region.name}">${region.stops.map(stop =>
        `<option value="${stop.districtId}">${stop.name}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div class="buyer-area-detail" aria-live="polite" hidden></div>
      <a class="buyer-map" data-buyer-walk="" href="./?start=life">看台南 37 區地圖 <span aria-hidden="true">→</span></a>
      <fieldset class="buyer-needs"><legend>看房時，你最在意什麼？</legend>
        ${needs.map(([id, label]) => `<label><input type="checkbox" value="${id}" ${draft.checks.includes(id) ? 'checked' : ''}>${label}</label>`).join('')}
      </fieldset>
      <div class="buyer-check-detail" aria-live="polite"></div>
      <button type="button" class="buyer-primary" data-buyer-next="budget">接著看家庭收支 <span aria-hidden="true">→</span></button>`;
  }
  function budgetPage() {
    return `<h3 tabindex="-1">付完房貸，每月還剩多少？</h3>
      <p>陪首購的小安或換屋的阿成，算一個月的帳。換屋時，還能比較兩筆房貸同時扣款的月份。</p>
      <div class="buyer-receipt"><strong>一個月的家庭收支</strong>
        <dl><div><dt>收入</dt><dd>每月固定入帳</dd></div><div><dt>扣掉</dt><dd>新房貸、其他貸款、生活費</dd></div></dl>
        <p>剩下的錢，夠應付臨時支出嗎？</p></div>
      <button class="buyer-primary" type="button" data-buyer-budget>用角色月帳算一次 <span aria-hidden="true">→</span></button>
      <a class="buyer-inline" href="${companionTools.loan.url}" target="_blank" rel="noopener noreferrer">用自己的條件試算房貸 ↗</a>
      <small class="buyer-tool-note">原版房貸工具沿用 LINE 好友驗證。</small>
      <button class="buyer-next" type="button" data-buyer-next="mission">選首購或換屋任務 <span aria-hidden="true">→</span></button>`;
  }
  function missionPage() {
    const stop = streets.get(draft.district);
    return `<h3 tabindex="-1">挑一個像你的買房情境</h3>
      <p>陪角色做四個選擇，看看資金和交屋安排會怎麼變。</p>
      <div class="buyer-missions">${[
        ['first-home', '首購小安', '第一次買，先抓自備款和每月負擔。'],
        ['move-home', '換屋阿成', '先買還是先賣？排出新舊屋交接順序。']
      ].map(([id, label, note]) => `<a data-buyer-mission="${id}" href="${destination(id, stop)}">
         <img src="./first-day/lantern/assets/resident-${id}.webp" alt="" width="58" height="58">
         <span><strong>${label}</strong><small>${note}</small></span><b aria-hidden="true">→</b></a>`).join('')}</div>
      <div class="buyer-team"><h4>已經有想看的房子？</h4>
        <p>帶著物件資料和付款時間，向宏國・易丞地政士確認簽約前的準備。</p>
        <div><a href="${officialWebsite}about.html#practice-disclosure" target="_blank" rel="noopener noreferrer">認識地政士團隊 ↗</a>
        <a href="${lineProfile}" target="_blank" rel="noopener noreferrer">官方 LINE ↗</a></div></div>`;
  }
  function showStep(step, focus = true) {
    dialog.dataset.step = step;
    dialog.querySelectorAll('[data-buyer-step]').forEach(button => {
      if (button.dataset.buyerStep === step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    paper.innerHTML = step === 'area' ? areaPage() : step === 'budget' ? budgetPage() : missionPage();
    if (step === 'area') {
      paper.querySelector('select').value = draft.district;
      showAreaDetails();
      showCheckDetails();
    }
    paper.scrollTop = 0;
    if (focus) paper.querySelector('h3').focus({preventScroll: true});
  }
  function returnFromBudget() {
    if (!dialog.isConnected) return;
    dialog.showModal();
    dialog.returnValue = '';
    paper.querySelector('[data-buyer-budget]').focus({preventScroll: true});
  }
  dialog.addEventListener('change', event => {
    if (event.target.matches('[data-buyer-district]')) {
      draft.district = event.target.value;
      showAreaDetails();
    } else if (event.target.matches('.buyer-needs input')) {
      draft.checks = [...paper.querySelectorAll('.buyer-needs :checked')].map(input => input.value);
      showCheckDetails();
    }
    remember();
  });
  dialog.addEventListener('click', event => {
    const control = event.target.closest('button, a');
    if (!control) return;
    if (control.matches('[data-buyer-close]')) dialog.close();
    else if (control.dataset.buyerStep || control.dataset.buyerNext) showStep(control.dataset.buyerStep || control.dataset.buyerNext);
    else if (control.matches('[data-buyer-budget]')) dialog.close('ledger');
    else if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
      if (control.hasAttribute('data-buyer-walk') && onWalk) handoff = () => onWalk(control.dataset.buyerWalk || undefined, trigger);
      else if (control.dataset.buyerMission && onMission) handoff = () => onMission(control.dataset.buyerMission, trigger, streets.get(draft.district)?.id);
      if (handoff) {
        event.preventDefault();
        dialog.close('handoff');
      }
    }
  });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'ledger') {
      openMarketBudget({trigger: null});
      const budget = document.querySelector('#market-budget[open]');
      if (budget) budget.addEventListener('close', returnFromBudget, {once: true});
      else returnFromBudget();
      return;
    }
    dialog.remove();
    if (handoff) handoff();
    else {
      if (trigger?.isConnected) trigger.focus({preventScroll:true});
      onClose?.();
    }
  });
  showStep('area', false);
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector('#buyer-title').focus({preventScroll: true});
  return dialog;
}
