import { southCulture, southBulletins } from './south-culture.js';
import { otherCulture } from './other-culture.js';
import { nextCounties, calendars, nationalCalendar, decemberEvents } from './walk-routes.js';

const traditions = { ...southCulture, ...otherCulture };
const events = { ...decemberEvents, ...southBulletins };
const southernConnections = {
  臺南市: {
    高雄市:'從西港的庄頭陣，接著看內門宋江陣如何排陣。',
    嘉義縣:'在台南抬頭看廟頂，再到新港板頭村，在路邊找剪黏師傅的作品。',
    嘉義市:'從府城的廟埕走到嘉義舊城，看不同街坊如何輪流張羅普度。'
  },
  嘉義市:{嘉義縣:'嘉義製材所裡的原木從哪裡來？沿著林鐵的故事往奮起湖讀。'},
  嘉義縣:{嘉義市:'山裡運出的木材接下來去哪裡？到嘉義市看製材所的工場圖文。'},
  高雄市:{臺南市:'看過內門的隊形，再找西港遶境隊伍上的庄名。'}
};
const el = id => document.getElementById(id);
const make = (tag,text) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  return n;
};
function link(label, href) {
  const n = make('a',label);
  n.href = href;
  n.target = '_blank';
  n.rel = 'noopener noreferrer';
  return n;
}
function localDay(date = new Date()) {
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
}
export function eventState(event, today = localDay()) {
  if (today < event.from) return '已公告';
  if (today > event.until) return '已結束';
  return '活動期間';
}
export function loadTrail(value, current) {
  const items = (value || '').split('.');
  if (items.length > 22 || items.at(-1) !== current || new Set(items).size !== items.length ||
      !items.every(name => Object.hasOwn(traditions,name))) return [current];
  return items;
}
export function nextTrail(trail, name) {
  const index = trail.indexOf(name);
  return index < 0 ? [...trail,name] : trail.slice(0,index+1);
}
function traditionCard(card) {
  const item = make('article');
  item.dataset.tradition = card.title;
  item.tabIndex = -1;
  const time = make('p',card.when);
  time.className = 'when';
  item.append(time, make('h3',card.title), make('p',card.story), link(card.source+' ↗',card.url));
  if (card.scene) {
    const street = make('a','走進'+card.area+'街區 →');
    street.href = '../?start=life&arrive=street&scene='+card.scene;
    item.append(street);
  }
  return item;
}
function bulletin(name) {
  const event = events[name];
  const box = el('bulletin');
  box.replaceChildren();
  if (!event) return;
  const state = eventState(event);
  const container = make(state === '已結束' ? 'details' : 'article');
  container.className = 'bulletin-note';
  container.append(make(state === '已結束' ? 'summary' : 'h3',state+' · '+event.title));
  container.append(make('p',event.when || (event.from===event.until ? event.from : event.from+' ～ '+event.until)));
  if (event.story) container.append(make('p',event.story));
  container.append(link(event.source+'公告 ↗',event.url), make('small','查核 '+event.checkedAt));
  box.append(container);
}
function tourButton(county, text, visit, seasonButton = false) {
  const btn = make('button');
  btn.type = 'button';
  if (seasonButton) btn.dataset.seasonCounty = county;
  else btn.dataset.next = county;
  btn.append(make('strong',county+' →'),make('span',text));
  btn.addEventListener('click',() => {
    visit(county);
    const target = seasonButton ? [...el('traditions').children].find(n=>n.dataset.tradition===text) : el('culture-heading');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  });
  return btn;
}

export function createWalk(visit) {
  let active, itinerary, compare, places;
  function seasonList() {
    const season = el('walk-season').value;
    const buttons = [];
    for (const [name, cards] of Object.entries(traditions)) {
      for (const card of cards) {
        if (!(card.seasons || [card.season]).includes(season)) continue;
        buttons.push(tourButton(name,card.title,visit,true));
      }
    }
    el('season-stops').replaceChildren(...buttons);
    if (!buttons.length) el('season-stops').append(make('p','本季尚無專屬條目，可選「全年」查看常設走訪。'));
  }
  const month = Number(localDay().slice(5,7));
  const currentSeason = ['冬','春','夏','秋'][Math.floor(month % 12 / 3)];
  el('walk-season').value = currentSeason;
  el('walk-season').addEventListener('change', seasonList);
  seasonList();

  function shareText() {
    const lines = ['宏國地政 × 易丞地政｜從台南，走讀台灣',itinerary.join(' → ')];
    for (const name of itinerary) {
      lines.push('',name+' · '+places[name].place,places[name].story);
      for (const card of traditions[name]) lines.push(card.title+'（'+card.when+'）',card.url);
      if (events[name] && eventState(events[name]) !== '已結束') {
        const event = events[name];
        lines.push(event.title+'｜'+(event.when || [event.from,event.until].join(' ～ ')),event.url);
      }
    }
    return lines.join('\n');
  }
  function shareUrl() {
    const url = new URL('./',location.href);
    url.searchParams.set('county',active);
    url.searchParams.set('compare',compare);
    url.searchParams.set('trail',itinerary.join('.'));
    url.hash = 'culture-guide';
    return url.href;
  }
  el('share-county').addEventListener('click',() => {
    const opening = el('share-panel').hidden;
    el('share-panel').hidden = !opening;
    el('share-county').setAttribute('aria-expanded', String(opening));
    if (!opening) return;
    el('share-text').value = shareText();
    el('share-url').value = shareUrl();
    el('copy-status').textContent = '';
  });
  el('copy-walk').addEventListener('click',async () => {
    const text = shareText() + '\n\n' + shareUrl();
    try {
      await navigator.clipboard.writeText(text);
      el('copy-status').textContent = '已複製手記與路線網址。';
    } catch {
      el('share-text').value = text;
      el('share-text').focus();
      el('share-text').select();
      el('copy-status').textContent = '已選取手記與網址，請使用裝置的複製功能。';
    }
  });
  return function renderWalk(name, trail, compared, countyPlaces) {
    active = name; itinerary = trail; compare = compared; places = countyPlaces;
    const sample = traditions[name].find(card => (card.seasons || [card.season]).includes(currentSeason)) || traditions[name][0];
    el('season-teaser').textContent = '讀地方風俗 · '+sample.title+' ↓';
    el('culture-heading').textContent = name+'的風俗與時節';
    el('traditions').replaceChildren(...traditions[name].map(traditionCard));
    bulletin(name);
    const cal = el('calendar-link');
    cal.href = calendars[name] || nationalCalendar;
    cal.textContent = calendars[name] ? '查'+name+'觀光與活動 ↗' : '查觀光署全台活動行事曆 ↗';
    const feedback = new URL('../',location.href);
    feedback.searchParams.set('start','county-feedback');
    feedback.searchParams.set('county',name);
    el('county-feedback').href = feedback.href;
    el('next-heading').textContent = '離開'+name+'，下一站去哪裡？';
    el('next-stops').replaceChildren(...nextCounties[name].map(next =>
      tourButton(next,southernConnections[name]?.[next] || traditions[next][0].title,visit)));
    el('route-line').textContent = '這趟走讀　'+trail.join(' → ');
    el('share-county').setAttribute('aria-expanded','false');
    el('share-panel').hidden = true;
  };
}
