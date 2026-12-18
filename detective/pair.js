// Fixed prompts and index-only selections. Answers live only in this round's closure.
const questions = [
  {
    topic: '回家的路', title: '同樣的總價，你想住哪一間？',
    scene: '下班打卡，從公司出發。這三間房子都在預算內。',
    options: ['走路 10 分鐘，兩房剛好', '騎車 20 分鐘，多一間書房', '開車 40 分鐘，有自己的院子'],
    ask: '如果每天都下雨，單程多久還能接受？挑一個平日，各自走一次回家的路。',
    icon: '<path d="M3 19h14a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h3M14 5l3-3 4 3v4h-7z"/><circle cx="4" cy="19" r="2"/>'
  },
  {
    topic: '每月開銷', title: '每月還有五千元，想留給什麼？',
    scene: '假設日常開銷和原本的房貸都付完了，還能多安排一筆錢。',
    options: ['多存一筆，留給臨時支出', '留給週末出遊和聚餐', '提高購屋預算，換有車位的家'],
    ask: '把房貸、管理費和停車費加在一起，每月最多能花多少？各自寫下金額，再看看差在哪裡。',
    icon: '<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M4 7l13-4v3m4 5h-5a2 2 0 0 0 0 4h5"/>'
  },
  {
    topic: '家人出資', title: '家人想幫忙出頭期款，你先問什麼？',
    scene: '晚餐時，家人說「差的那一筆，我們可以幫忙。」',
    options: ['這筆錢以後要還嗎？', '對房子登記在誰名下有期待嗎？', '會希望一起住，或搬到附近嗎？'],
    ask: '找出資的家人一起談。這筆錢怎麼算、要不要還、對登記和同住有什麼期待？把尚未談妥的部分圈起來。',
    icon: '<path d="M3 11h18v10H3zM2 7h20v4H2zM12 7v14M12 7C2 7 6-2 12 7c6-9 10 0 0 0Z"/>'
  },
  {
    topic: '登記持分', title: '兩人出錢不同，想怎麼討論登記？',
    scene: '一人先付較多頭期款，另一人打算多分擔每月房貸。',
    options: ['先談各一半，差額另外算', '先估兩人總共會各出多少', '先列出幾種方式，再一起問代書'],
    ask: '各自出了哪些錢、預計登記在誰名下、各占多少？把三件事分開列，再請代書核對你們的安排。',
    icon: '<path d="M2 11 12 3l10 8M5 9v12h14V9M12 8v2m0 3v2m0 3v3"/>'
  },
  {
    topic: '看屋取捨', title: '夢想中的家，哪一點會讓你踩煞車？',
    scene: '採光很好，價格也合意。離開前，你又發現三件事。',
    options: ['窗戶一開就聽到車聲', '天花板有一圈淡淡的水漬', '車位得倒兩次才停得進去'],
    ask: '哪些狀況查清楚就能接受，哪些會讓你放棄？下次看屋，一人負責拍照，一人記下要向屋主確認的問題。',
    icon: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 6v5m0 3h.01"/>'
  },
  {
    topic: '收入變動', title: '一人暫停工作半年，第一步怎麼走？',
    scene: '搬進新家一年後，家裡暫時只剩一份收入。',
    options: ['先動用共同預備金', '先調整兩人的分攤金額', '先砍掉可以延後的開支'],
    ask: '如果少一份收入，每月會差多少？誰能先補、可以補幾個月，又要在哪一天重新討論？',
    icon: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h8"/>'
  },
  {
    topic: '未來搬家', title: '五年後要外派兩年，房子怎麼辦？',
    scene: '你們有機會一起搬去別的城市。兩年後會不會回來，還說不準。',
    options: ['先留著，保留隨時回來的選擇', '考慮出租，找人協助管理', '評估出售，換下一個家'],
    ask: '如果有人想留、有人想賣，還要知道哪些金額才好決定？先列每月支出、貸款餘額和預計搬家時間。',
    icon: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V4h6v3M7 7v13M17 7v13M8 20v1m8-1v1"/>'
  }
];

const list = [
  '每月能負擔多少？把房貸、管理費、車位一起算。',
  '誰出頭期款、誰付房貸？家人出的錢要不要還？',
  '希望登記在誰名下、各占多少？哪些事想請代書核對？',
  '收入減少或有人想搬走時，怎麼分攤、何時再談？'
];
const count = questions.length;
const art = `<svg class="dp-art" viewBox="0 0 340 204" aria-hidden="true" fill="none" stroke="#153e39" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="173" cy="89" r="75" fill="#f9c666" stroke="none"/>
  <path d="M35 77q-2-14 15-12 7-24 26-8 14-1 14 12h11m134-28h12q3-14 14-10 16-25 31 1 14-2 14 9h6" stroke="#679185"/>
  <path d="M15 157h310M42 167h39m175 0h46"/>
  <path d="M26 148q-9-22 7-35 6-18 17-33 15 18 21 48 7 23-18 21z" fill="#82b59b"/>
  <path d="M47 157v-46m-9 11 9 8"/>
  <path d="M284 146q-14-21 8-47 8-20 13-20 24 37 15 61-10 11-36 6Z" fill="#15574c"/>
  <path d="M302 157v-40m9 5-9 9" stroke="#f9c666"/>
  <path d="M65 101h84v56H65z" fill="#fff9ed"/><path d="M74 77V56h16v13" fill="#f5bc70"/>
  <path d="M54 103 107 55l53 48Z" fill="#da6d43"/><path d="M89 157v-24a12 12 0 0 1 24 0v24Z" fill="#f9c666"/>
  <path d="M124 115h14v18h-14zm7 0v18m-7-9h14"/>
  <path d="M192 96h83v61h-83z" fill="#ffd9a8"/><path d="m181 97 52-46 53 46Z" fill="#15574c"/>
  <path d="M221 157v-25a12 12 0 0 1 24 0v25Z" fill="#fff9ed"/><circle cx="233" cy="77" r="7" fill="#f9c666"/>
  <path d="M253 111h13v19h-13zm-51 0h11v19h-11z" fill="#fff9ed"/>
  <path d="M101 162c0 33 50 23 64 14 25-17 63 21 68-14" stroke-dasharray="3 7"/>
  <path d="M170 61c-25-15-10-32 0-19 11-13 25 4 0 19Z" fill="#d8623d"/>
  <circle cx="163" cy="137" r="11" fill="#86b698"/><path d="M152 157q8-19 20-12 9-21 23 0 14-3 16 12Z" fill="#659e7e"/>
</svg>`;

const button = (id, label, kind = 'primary') =>
  `<button type="button" class="dp-btn dp-${kind}" data-dp="${id}">${label}</button>`;
const number = n => String(n).padStart(2, '0');
const icon = q => `<svg class="dp-icon" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">${q.icon}</svg>`;

export function mountPair(root, { go, finish }) {
  const answers = [[], []];
  let player = 0;
  let step = 0;
  const action = (id, fn) => root.querySelector(`[data-dp="${id}"]`).addEventListener('click', fn);
  function paint(content) {
    root.innerHTML = `<section class="dp-wrap" aria-label="兩人買房默契挑戰">${content}</section>`;
    const heading = root.querySelector('.dp-wrap h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().top < 65) window.scrollTo(0, 0);
  }
  function cover(tag, title, desc, controls, note) {
    paint(`<div class="dp-cover">${art}<div><p class="dp-tag">${tag}</p><h1>${title}</h1>
      <p class="dp-lead">${desc}</p><div class="dp-actions">${controls}</div><p class="dp-note">${note}</p></div></div>`);
  }
  function intro() {
    answers.forEach(a => { a.length = 0; });
    player = step = 0;
    cover('雙人任務　／　每人 7 題', '兩人買房默契挑戰',
      '你想要一個院子，對方可能只想早點到家。用同一支手機輪流選，最後一起看看，哪些事值得先聊聊。',
      button('start', '我是 A，開始作答 →') + button('home', '回偵探社', 'plain'),
      '不用填姓名。答案只用於這一局，重新整理就會清除。');
    action('start', question);
    action('home', () => go('home'));
  }
  function question() {
    const q = questions[step];
    const who = player ? 'B' : 'A';
    const last = step === count - 1;
    paint(`<div class="dp-sheet">
      <div class="dp-meta"><strong>換 ${who} 作答</strong><span>第 ${step + 1} / ${count} 題</span></div>
      <div class="dp-track" aria-hidden="true">${questions.map((_, i) => `<i class="${i < step ? 'dp-done' : i === step ? 'dp-now' : ''}"></i>`).join('')}</div>
      <p class="dp-tag">${icon(q)}${q.topic}</p>
      <h1 id="dp-prompt">${q.title}</h1><p class="dp-scenario">${q.scene}</p>
      <div class="dp-options" role="group" aria-labelledby="dp-prompt">
      ${q.options.map((item,i) => `<button type="button" class="dp-choice" aria-pressed="${answers[player][step] === i}"><span aria-hidden="true">${number(i+1)}</span>${item}<i aria-hidden="true"></i></button>`).join('')}</div>
      <div class="dp-actions">${button('back', step ? '← 上一題' : player ? '← 交接頁' : '← 說明', 'plain')}
      ${button('next', last ? (player ? '確認，準備揭曉' : '封存並交給 B') : '下一題 →')}</div>
      <p class="dp-note">${last ? '確認後就不能修改這一輪的答案囉。' : '選最接近自己想法的一項，沒有標準答案。'}</p>
    </div>`);
    const choices = root.querySelectorAll('.dp-choice');
    const next = root.querySelector('[data-dp="next"]');
    next.disabled = answers[player][step] === undefined;
    choices.forEach((el, i) => el.addEventListener('click', () => {
      answers[player][step] = i;
      choices.forEach((btn, j) => btn.setAttribute('aria-pressed', String(i === j)));
      next.disabled = false;
    }));
    action('back', () => {
      if (!step) return player ? handoff() : intro();
      step--;
      question();
    });
    action('next', () => {
      if (last) return player ? sealed() : handoff();
      step++;
      question();
    });
  }
  function handoff() {
    player = 1;
    step = 0;
    cover('A 已完成　／　手機交接', '換 B 拿手機囉！',
      'A 的答案已藏好。請 A 先別提示，讓 B 憑自己的直覺選同樣的 7 題。',
      button('handoff', '我是 B，開始作答 →'), '兩人都答完才會一起揭曉。');
    action('handoff', question);
  }
  function sealed() {
    cover('兩人都答完了', '請兩位一起看螢幕',
      '先猜猜，哪一題你們一定選得一樣？', button('reveal', '一起揭曉 →'),
      '下一頁會顯示兩人的選擇。');
    action('reveal', results);
  }
  function results() {
    const same = i => answers[0][i] === answers[1][i];
    const matches = questions.filter((_, i) => same(i)).length;
    const priority = [3, 2, 1, 5, 6, 4, 0];
    const discuss = matches === count ? [3, 5] : priority.filter(i => !same(i)).slice(0, 3);
    const picks = i => [0,1].map(p => `<p class="dp-pick"><b>${p ? 'B' : 'A'}</b>${questions[i].options[answers[p][i]]}</p>`).join('');
    paint(`<div class="dp-results">
      <div class="dp-summary"><div><p class="dp-tag">你們的買房筆記</p>
      <h1>有 <span class="dp-score">${matches} / ${count}</span> 題選得一樣</h1>
      <p>${matches === count ? '每題都選得一樣！挑兩題，看看彼此的理由也一樣嗎？' : '不同的答案，剛好可以拿來開話題。先輪流說說自己為什麼這樣選。'}</p></div>${art}</div>
      <h2>${matches === count ? '再聊深一點' : '從不同的選擇聊起'}</h2>
      <div class="dp-topics">${discuss.map(i => `<article class="dp-topic">
        <h3>${icon(questions[i])}${questions[i].topic}</h3><p class="dp-question">${questions[i].title}</p>${picks(i)}
        <p class="dp-ask">${questions[i].ask}</p></article>`).join('')}</div>
      <details class="dp-details"><summary>看全部 ${count} 題的選擇</summary>
      ${questions.map((q,i) => `<section><h3>${number(i+1)}　${q.title}</h3>${picks(i)}</section>`).join('')}</details>
      <div class="dp-plan"><p class="dp-tag">宏國地政 × 易丞地政</p><h2>找代書前，先把這四題帶回家</h2>
      <p>各自寫一份，把還沒談妥的地方圈起來。碰面時，先說明誰出錢、誰要住，再一起核對登記和付款安排。</p>
      <ol>${list.map(s => `<li>${s}</li>`).join('')}</ol>
      ${button('copy', '複製四題清單', 'outline')}<p class="dp-note" role="status">只複製通用問題，不含你們的答案。</p>
      <textarea class="dp-fallback" aria-label="手動複製四題清單" readonly hidden></textarea></div>
      <div class="dp-actions">${button('finish', '完成，回偵探社')}${button('life', '一起試住看看 →', 'outline')}${button('replay', '清除答案，重新玩', 'plain')}</div>
    </div>`);
    action('replay', intro);
    action('finish', () => finish());
    action('life', () => go('life'));
    action('copy', async () => {
      const msg = root.querySelector('.dp-plan [role="status"]');
      const box = root.querySelector('.dp-fallback');
      const text = ['一起買房前，先聊這四題', ...list.map((s,i) => `${i+1}. ${s}`)].join('\n');
      try {
        await navigator.clipboard.writeText(text);
        box.hidden = true;
        msg.textContent = '已複製四題清單，不含答案。';
      } catch {
        msg.textContent = '請長按下方文字，選擇「全選」後複製。';
        box.hidden = false;
        box.value = text;
        box.focus();
        box.select();
      }
    });
  }
  intro();
}
