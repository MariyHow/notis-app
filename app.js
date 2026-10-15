// ---------- Navigation ----------
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
  const target = document.getElementById(id);
  if (target) target.style.display = 'block';
  document.querySelectorAll('#nav a').forEach(a => {
    a.classList.toggle('active', a.dataset.screen === id);
  });
  window.scrollTo({top:0, behavior:'smooth'});
  if (id === 'manager') startTicker();
  if (id === 'brief') typeInsight();
  if (id === 'wearables') initWearables();
  if (id === 'aligncheck') acReset();
}

// ---------- Waitlist enroll (landing) ----------
function sendCheckIn() {
  const input = document.getElementById('enroll-email');
  const confirm = document.getElementById('enroll-confirm');
  const email = (input.value || '').trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!valid) {
    confirm.textContent = '× Please enter a valid email address.';
    confirm.style.color = 'var(--accent)';
    confirm.classList.add('show');
    return;
  }
  confirm.textContent = '✓ You\'re on the list. We\'ll be in touch.';
  confirm.style.color = 'var(--green)';
  confirm.classList.add('show');
  setTimeout(() => { confirm.classList.remove('show'); }, 3000);
}

// ---------- Check-in flow (MHC-SF sample) ----------
const questions = [
  { text: "<strong>1 of 3 · Inner State</strong> &nbsp;During the past month, how often did you feel happy?", stage: "Question 1 · Inner State", desc: "Type a number 1–5. (1 = Never, 5 = Every day)" },
  { text: "<strong>2 of 3 · Connection</strong> &nbsp;During the past month, how often did you feel that you belonged to a community?", stage: "Question 2 · Connection", desc: "Type a number 1–5. (1 = Never, 5 = Every day)" },
  { text: "<strong>3 of 3 · Alignment</strong> &nbsp;During the past month, how often did you feel that your life has a sense of direction or meaning?", stage: "Question 3 · Alignment", desc: "Type a number 1–5. Then watch the thread." }
];
let qIdx = 0;
let answers = [];

function addBubble(side, html, isTyping=false) {
  const t = document.getElementById('thread');
  const row = document.createElement('div');
  row.className = 'bubble-row ' + side;
  if (isTyping) {
    row.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;
    row.id = 'typing-row';
  } else {
    row.innerHTML = `<div class="bubble ${side}">${html}</div>`;
  }
  t.appendChild(row);
  t.scrollTop = t.scrollHeight;
  return row;
}
function removeTyping() {
  const r = document.getElementById('typing-row');
  if (r) r.remove();
}

function sendReply() {
  const input = document.getElementById('reply');
  const val = input.value.trim();
  if (!val) return;
  if (qIdx >= 3) { input.value=''; return; }

  addBubble('me', escapeHtml(val));
  answers.push(val);
  input.value = '';
  qIdx++;

  if (qIdx < 3) {
    setTimeout(() => {
      addBubble('them', '', true);
      setTimeout(() => {
        removeTyping();
        addBubble('them', questions[qIdx].text);
        document.getElementById('ci-stage').textContent = questions[qIdx].stage;
        document.getElementById('ci-desc').innerHTML = questions[qIdx].desc;
      }, 900);
    }, 600);
  } else {
    document.getElementById('ci-stage').textContent = "Scoring…";
    document.getElementById('ci-desc').innerHTML = "The deliberate 8-second beat. Score landing in the same thread.";
    document.getElementById('reply').disabled = true;
    setTimeout(() => {
      addBubble('them', '', true);
      setTimeout(() => {
        removeTyping();
        revealScore();
      }, 7800);
    }, 400);
  }
}

function revealScore() {
  const t = document.getElementById('thread');
  const row = document.createElement('div');
  row.className = 'bubble-row them';
  row.innerHTML = `
    <div class="bubble score-reveal">
      <div style="font-family:'IBM Plex Mono';font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:6px">Your Alignment Score</div>
      <div class="score-num">6.2<span class="denom">/10</span><span class="emoji" id="tier-emoji" style="opacity:0">🟣</span></div>
      <div class="score-tier">Realigning · some areas are working, some deserve attention</div>
      <div class="score-context">Community median: 5.8 &nbsp; · &nbsp; you're moving in the right direction</div>
      <div style="margin-top:14px;font-size:12px;color:var(--imsg-blue);cursor:pointer">What does this mean? →</div>
    </div>`;
  t.appendChild(row);
  setTimeout(() => { const e = document.getElementById('tier-emoji'); if (e) e.style.opacity = 1; }, 200);
  t.scrollTop = t.scrollHeight;

  setTimeout(() => {
    addBubble('them', `Your pattern shows strength in some areas and an opportunity to grow in others. <strong>This score is yours.</strong> You give it meaning. &nbsp;<span style="color:var(--imsg-blue);font-size:13px">See your full breakdown →</span>`);
    document.getElementById('ci-stage').textContent = "Your score has landed";
    document.getElementById('ci-desc').innerHTML = "A personalized insight is on its way. This is the beginning of your 90-day journey.";
  }, 4000);

  setTimeout(() => {
    addBubble('them', `One place to start: notice what makes you feel most present and engaged today. That's not a small thing — that's data. <span style="color:var(--imsg-blue);font-size:13px">Learn more →</span>`);
  }, 8500);

  setTimeout(() => {
    addBubble('them', `<span style="font-size:11px;font-family:'IBM Plex Mono';letter-spacing:.1em">✦ DAY 1 · JOURNEY STARTED</span> &nbsp;<span style="color:var(--imsg-blue);font-size:13px">Connect a wearable for deeper insight →</span>`);
  }, 11000);
}

function resetCheckin() {
  qIdx = 0; answers = [];
  document.getElementById('reply').disabled = false;
  document.getElementById('thread').innerHTML = `
    <div class="bubble-meta">Today · 8:47 AM</div>
    <div class="bubble-row them"><div class="bubble them">Time for your daily check-in. 3 questions — about 3 minutes. You'll get your Alignment Score back here.</div></div>
    <div class="bubble-row them"><div class="bubble them">${questions[0].text}</div></div>`;
  document.getElementById('ci-stage').textContent = questions[0].stage;
  document.getElementById('ci-desc').innerHTML = questions[0].desc;
}

function escapeHtml(s){return s.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

// ---------- Privacy toggle ----------
let efaOn = true;
function setEFA(on) {
  efaOn = on;
  const sw = document.getElementById('efa-switch');
  if (sw) sw.classList.toggle('off', !on);
}
function toggleEFA() { setEFA(!efaOn); }

// ---------- Wearables ----------
const wearables = {
  apple:   { connected: true,  label: 'last sync 4 min ago' },
  oura:    { connected: false, label: 'Connect →' },
  whoop:   { connected: false, label: 'Connect →' },
  fitbit:  { connected: false, label: 'Connect →' },
  garmin:  { connected: false, label: 'Connect →' },
  google:  { connected: false, label: 'Connect →' },
  samsung: { connected: false, label: 'Connect →' },
  polar:   { connected: false, label: 'Connect →' }
};
const signalState = { hrv: true, sleep: true, rhr: true };

function initWearables() {
  Object.keys(wearables).forEach(k => paintWearable(k));
  paintSignal('hrv'); paintSignal('sleep'); paintSignal('rhr');
}

function paintWearable(key) {
  const card = document.getElementById('wear-' + key);
  const status = document.getElementById('wear-' + key + '-status');
  if (!card || !status) return;
  if (wearables[key].connected) {
    card.classList.add('connected');
    status.classList.add('status');
    status.textContent = wearables[key].label;
  } else {
    card.classList.remove('connected');
    status.classList.remove('status');
    status.textContent = 'Connect →';
  }
}

function toggleWearable(key) {
  if (!wearables[key]) return;
  const card = document.getElementById('wear-' + key);
  const status = document.getElementById('wear-' + key + '-status');
  if (wearables[key].connected) {
    wearables[key].connected = false;
    wearables[key].label = 'Connect →';
    paintWearable(key);
    return;
  }
  // simulate OAuth handshake
  status.textContent = 'Connecting…';
  card.style.opacity = '0.7';
  setTimeout(() => {
    wearables[key].connected = true;
    wearables[key].label = 'paired · syncing daily';
    card.style.opacity = '1';
    paintWearable(key);
    setTimeout(() => {
      wearables[key].label = 'last sync just now';
      paintWearable(key);
    }, 1400);
  }, 900);
}

function paintSignal(key) {
  const sw = document.getElementById('sig-' + key);
  if (!sw) return;
  sw.classList.toggle('off', !signalState[key]);
}
function toggleSignal(key) {
  signalState[key] = !signalState[key];
  paintSignal(key);
}

// ---------- 90-Day Journey insight ----------
const insights = [
  "Your Connection score was your highest this week — and it moved on days where you had meaningful interactions, not just productive ones. The distinction matters. Busyness and belonging are not the same thing.",
  "Your HRV dropped 9ms on Wednesday — two days before your Alignment Score dipped. Your body noticed first. That's not a coincidence. It's a pattern worth paying attention to.",
  "Your Inner State score was highest on days when you replied to your check-in before 9am. That's not about the time — it's about what that time represents: a moment of intentionality before the day takes over.",
  "Your Alignment dimension moved the most this week. That suggests the question right now isn't how hard you're working — it's whether the direction you're moving still feels like yours."
];
let insightIdx = 0;
function typeInsight() {
  const el = document.getElementById('insight');
  if (!el) return;
  el.innerHTML = '';
  const text = insights[insightIdx % insights.length];
  let i = 0;
  el.innerHTML = '<span class="cursor"></span>';
  const cursor = el.querySelector('.cursor');
  const interval = setInterval(() => {
    if (i >= text.length) { clearInterval(interval); cursor.remove(); return; }
    el.insertBefore(document.createTextNode(text[i]), cursor);
    i++;
  }, 18);
}
function regenerateInsight() {
  insightIdx++;
  typeInsight();
}

// ---------- Manager ticker ----------
let coiValue = 0;
let tickerInt = null;
function startTicker() {
  if (tickerInt) clearInterval(tickerInt);
  coiValue = 1247;
  const el = document.getElementById('coi');
  tickerInt = setInterval(() => {
    coiValue += 14.6;
    if (el) el.textContent = '$' + coiValue.toLocaleString(undefined, {maximumFractionDigits:0});
  }, 1000);
}

function logAction(kind) {
  const el = document.getElementById('action-confirm');
  if (kind === 'supportive') {
    el.style.color = 'var(--green)';
    el.textContent = '✓ Conversation scheduled. This is what early action looks like.';
  }
}


// ---------- Alignment Check (full MHC-SF 14-question flow) ----------
const acQuestions = [
  // Inner State (1–3)
  { text: "<strong>Inner State · 1 of 3</strong> &nbsp;During the past month, how often did you feel happy?", dimension: "Inner State", stage: "Inner State", desc: "How present, engaged, and fulfilled you've felt. Reply 1–5.<br><br><strong>1</strong> = Never &nbsp;·&nbsp; <strong>5</strong> = Every day" },
  { text: "<strong>Inner State · 2 of 3</strong> &nbsp;During the past month, how often did you feel interested in life?", dimension: "Inner State", stage: "Inner State", desc: "Your curiosity, energy, and sense of aliveness. Reply 1–5." },
  { text: "<strong>Inner State · 3 of 3</strong> &nbsp;During the past month, how often did you feel satisfied with life?", dimension: "Inner State", stage: "Inner State", desc: "Your overall sense of contentment. Reply 1–5." },
  // Connection (4–8)
  { text: "<strong>Connection · 1 of 5</strong> &nbsp;During the past month, how often did you feel that you had something important to contribute to society?", dimension: "Connection", stage: "Connection", desc: "Your sense of contribution and social purpose. Reply 1–5." },
  { text: "<strong>Connection · 2 of 5</strong> &nbsp;During the past month, how often did you feel that you belonged to a community?", dimension: "Connection", stage: "Connection", desc: "Your sense of belonging — social groups, neighborhood, work. Reply 1–5." },
  { text: "<strong>Connection · 3 of 5</strong> &nbsp;During the past month, how often did you feel that our society is becoming a better place for all people?", dimension: "Connection", stage: "Connection", desc: "Your social optimism and sense of collective direction. Reply 1–5." },
  { text: "<strong>Connection · 4 of 5</strong> &nbsp;During the past month, how often did you feel that people are basically good?", dimension: "Connection", stage: "Connection", desc: "Your trust in others and faith in people. Reply 1–5." },
  { text: "<strong>Connection · 5 of 5</strong> &nbsp;During the past month, how often did you feel that the way our society works makes sense to you?", dimension: "Connection", stage: "Connection", desc: "Your sense of social coherence. Reply 1–5." },
  // Alignment (9–14)
  { text: "<strong>Alignment · 1 of 6</strong> &nbsp;During the past month, how often did you feel that you liked most parts of your personality?", dimension: "Alignment", stage: "Alignment", desc: "Your relationship with yourself. Reply 1–5." },
  { text: "<strong>Alignment · 2 of 6</strong> &nbsp;During the past month, how often did you feel good at managing the responsibilities of your daily life?", dimension: "Alignment", stage: "Alignment", desc: "Your sense of mastery and control. Reply 1–5." },
  { text: "<strong>Alignment · 3 of 6</strong> &nbsp;During the past month, how often did you feel that you had warm and trusting relationships with others?", dimension: "Alignment", stage: "Alignment", desc: "The quality of your close connections. Reply 1–5." },
  { text: "<strong>Alignment · 4 of 6</strong> &nbsp;During the past month, how often did you feel that you had experiences that challenged you to grow?", dimension: "Alignment", stage: "Alignment", desc: "Your sense of growth and becoming. Reply 1–5." },
  { text: "<strong>Alignment · 5 of 6</strong> &nbsp;During the past month, how often did you feel confident to think or express your own ideas and opinions?", dimension: "Alignment", stage: "Alignment", desc: "Your autonomy and self-expression. Reply 1–5." },
  { text: "<strong>Alignment · 6 of 6</strong> &nbsp;During the past month, how often did you feel that your life has a sense of direction or meaning?", dimension: "Alignment", stage: "Alignment", desc: "Your sense of purpose and direction. Reply 1–5. Then watch the thread." }
];

let acIdx = 0;
let acAnswers = [];

function acAddBubble(side, html, isTyping=false) {
  const t = document.getElementById('ac-thread');
  if (!t) return;
  const row = document.createElement('div');
  row.className = 'bubble-row ' + side;
  if (isTyping) {
    row.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;
    row.id = 'ac-typing-row';
  } else {
    row.innerHTML = `<div class="bubble ${side}">${html}</div>`;
  }
  t.appendChild(row);
  t.scrollTop = t.scrollHeight;
  return row;
}

function acRemoveTyping() {
  const r = document.getElementById('ac-typing-row');
  if (r) r.remove();
}

function acUpdatePanel(idx) {
  const q = acQuestions[idx];
  if (!q) return;
  const stage = document.getElementById('ac-stage');
  const desc = document.getElementById('ac-desc');
  const dim = document.getElementById('ac-dimension');
  const prog = document.getElementById('ac-progress');
  if (stage) stage.textContent = q.stage;
  if (desc) desc.innerHTML = q.desc;
  if (dim) dim.textContent = q.dimension;
  if (prog) prog.textContent = (idx + 1) + ' of 14';
}

function acSendReply() {
  const input = document.getElementById('ac-reply');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  if (acIdx >= acQuestions.length) { input.value = ''; return; }

  acAddBubble('me', escapeHtml(val));
  acAnswers.push(parseInt(val) || 0);
  input.value = '';
  acIdx++;

  if (acIdx < acQuestions.length) {
    // Dimension transition messages
    if (acIdx === 3) {
      setTimeout(() => {
        acAddBubble('them', '', true);
        setTimeout(() => {
          acRemoveTyping();
          acAddBubble('them', "Now let's look outward. The next questions explore how connected you've felt to other people and the world around you.");
          setTimeout(() => {
            acAddBubble('them', acQuestions[acIdx].text);
            acUpdatePanel(acIdx);
          }, 400);
        }, 900);
      }, 600);
    } else if (acIdx === 8) {
      setTimeout(() => {
        acAddBubble('them', '', true);
        setTimeout(() => {
          acRemoveTyping();
          acAddBubble('them', "Now let's look inward. These final questions explore your relationship with yourself, your growth, and the direction of your life.");
          setTimeout(() => {
            acAddBubble('them', acQuestions[acIdx].text);
            acUpdatePanel(acIdx);
          }, 400);
        }, 900);
      }, 600);
    } else {
      setTimeout(() => {
        acAddBubble('them', '', true);
        setTimeout(() => {
          acRemoveTyping();
          acAddBubble('them', acQuestions[acIdx].text);
          acUpdatePanel(acIdx);
        }, 900);
      }, 600);
    }
  } else {
    // All 14 answered — scoring pause
    const stageEl = document.getElementById('ac-stage');
    const descEl = document.getElementById('ac-desc');
    if (stageEl) stageEl.textContent = "Scoring…";
    if (descEl) descEl.innerHTML = "Your Alignment Score is being calculated. This takes about 8 seconds.";
    document.getElementById('ac-reply').disabled = true;
    setTimeout(() => {
      acAddBubble('them', '', true);
      setTimeout(() => {
        acRemoveTyping();
        acRevealScore();
      }, 7800);
    }, 400);
  }
}

function acRevealScore() {
  const total = acAnswers.reduce((s, v) => s + v, 0);
  const max = 70;
  const pct = total / max;
  let tier, tierLabel;
  if (pct >= 0.7) { tier = 'Flourishing'; tierLabel = 'Flourishing · your well-being is consistently strong across all three dimensions'; }
  else if (pct <= 0.35) { tier = 'Rebuilding'; tierLabel = 'Rebuilding · some key areas need more attention and care right now'; }
  else { tier = 'Realigning'; tierLabel = 'Realigning · some areas are working well, others deserve more intention'; }

  const t = document.getElementById('ac-thread');
  const row = document.createElement('div');
  row.className = 'bubble-row them';
  row.innerHTML = `
    <div class="bubble score-reveal">
      <div style="font-family:'IBM Plex Mono';font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:6px">Your Alignment Score</div>
      <div class="score-num">${total}<span class="denom">/70</span><span class="emoji" id="ac-tier-emoji" style="opacity:0">🟣</span></div>
      <div class="score-tier">${tierLabel}</div>
      <div class="score-context">MHC-SF · 14 questions · Dr. Corey Keyes</div>
      <div style="margin-top:14px;font-size:12px;color:var(--imsg-blue);cursor:pointer">What does this mean? →</div>
    </div>`;
  t.appendChild(row);
  setTimeout(() => { const e = document.getElementById('ac-tier-emoji'); if (e) e.style.opacity = 1; }, 200);
  t.scrollTop = t.scrollHeight;

  const stageEl = document.getElementById('ac-stage');
  const descEl = document.getElementById('ac-desc');
  if (stageEl) stageEl.textContent = tier;
  if (descEl) descEl.innerHTML = `Your score is <strong>${total}/70</strong>. This is your starting point — not a ceiling, not a judgment. Where you are isn't where you have to stay.`;

  setTimeout(() => {
    acAddBubble('them', `<strong>This score is yours.</strong> You give it meaning. The next step isn't changing everything at once — it's noticing what deserves your attention. &nbsp;<span style="color:var(--imsg-blue);font-size:13px">Begin your 90-day journey →</span>`);
  }, 4000);
}

function acReset() {
  acIdx = 0; acAnswers = [];
  const input = document.getElementById('ac-reply');
  if (input) { input.disabled = false; input.value = ''; }
  const t = document.getElementById('ac-thread');
  if (t) t.innerHTML = `
    <div class="bubble-meta">Today · 9:41 AM</div>
    <div class="bubble-row them"><div class="bubble them">Let's see where you are. 14 questions across three dimensions — takes about 3 minutes. You'll get your Alignment Score at the end.</div></div>
    <div class="bubble-row them"><div class="bubble them">${acQuestions[0].text}</div></div>`;
  acUpdatePanel(0);
}


// ---------- Init ----------
goTo('landing');