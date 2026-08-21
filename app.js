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
  if (id === 'privacy') setEFA(true);
  if (id === 'wearables') initWearables();
}

// ---------- Phone enroll (landing) ----------
function formatPhone(input) {
  let v = input.value.replace(/\D/g, '').slice(0, 10);
  let out = '';
  if (v.length === 0) out = '';
  else if (v.length < 4) out = '(' + v;
  else if (v.length < 7) out = '(' + v.slice(0,3) + ') ' + v.slice(3);
  else out = '(' + v.slice(0,3) + ') ' + v.slice(3,6) + '-' + v.slice(6);
  input.value = out;
}
function sendCheckIn() {
  const input = document.getElementById('enroll-phone');
  const confirm = document.getElementById('enroll-confirm');
  const digits = (input.value || '').replace(/\D/g, '');
  if (digits.length < 10) {
    confirm.textContent = '× Enter a 10-digit phone number.';
    confirm.style.color = 'var(--accent)';
    confirm.classList.add('show');
    return;
  }
  confirm.textContent = '✓ Check-in sent to ' + input.value + ' — opening the thread…';
  confirm.style.color = 'var(--green)';
  confirm.classList.add('show');
  setTimeout(() => {
    confirm.classList.remove('show');
    goTo('checkin');
  }, 1400);
}

// ---------- Check-in flow ----------
const questions = [
  { text: "1 of 3 — How emotionally drained do you feel right now? (1 = rested, 10 = empty)", stage: "Question 1 · emotional exhaustion", desc: "Reply with a number 1–10. Try <strong>8</strong>." },
  { text: "2 of 3 — How meaningful did your last shift feel? (1 = pointless, 10 = deeply meaningful)", stage: "Question 2 · meaning in work", desc: "Reply with a number 1–10. Try <strong>6</strong>." },
  { text: "3 of 3 — How much control did you feel over your time this shift? (1 = none, 10 = full)", stage: "Question 3 · perceived control", desc: "Reply with a number 1–10. Try <strong>4</strong>. Then watch the thread." }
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
      <div style="font-family:'IBM Plex Mono';font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--muted);margin-bottom:6px">Your Professional Fulfillment Score</div>
      <div class="score-num">6.2<span class="denom">/10</span><span class="emoji" id="tier-emoji" style="opacity:0">🟣</span></div>
      <div class="score-tier">Moderate fulfillment · early depletion signature</div>
      <div class="score-context">Cohort median: 5.8 &nbsp; · &nbsp; you're +0.4 above peers</div>
      <div style="margin-top:14px;font-size:12px;color:var(--imsg-blue);cursor:pointer">How is this calculated? →</div>
    </div>`;
  t.appendChild(row);
  setTimeout(() => { const e = document.getElementById('tier-emoji'); if (e) e.style.opacity = 1; }, 200);
  t.scrollTop = t.scrollHeight;

  setTimeout(() => {
    addBubble('them', `Your answers suggest early depletion. Your manager sees team-level trends only. <strong>This number is yours.</strong> &nbsp;<span style="color:var(--imsg-blue);font-size:13px">View privacy →</span>`);
    document.getElementById('ci-stage').textContent = "Aha moment delivered";
    document.getElementById('ci-desc').innerHTML = "Within 5 minutes: a single evidence-based micro-intervention will arrive.";
  }, 4000);

  setTimeout(() => {
    addBubble('them', `One evidence-based step before your next shift: a 4-minute walk outside — not the break room. <span style="color:var(--imsg-blue);font-size:13px">Why it works → notis.co/walk</span>`);
  }, 8500);

  setTimeout(() => {
    addBubble('them', `<span style="font-size:11px;font-family:'IBM Plex Mono';letter-spacing:.1em">🔥 DAY 1 · STREAK STARTED</span> &nbsp;<span style="color:var(--imsg-blue);font-size:13px">Add a wearable for +14% precision →</span>`);
  }, 11000);
}

function resetCheckin() {
  qIdx = 0; answers = [];
  document.getElementById('reply').disabled = false;
  document.getElementById('thread').innerHTML = `
    <div class="bubble-meta">Today · 8:47 AM</div>
    <div class="bubble-row them"><div class="bubble them">Morning. 3 quick questions — takes 90 seconds. You'll get your score back here.</div></div>
    <div class="bubble-row them"><div class="bubble them">${questions[0].text.replace('1 of 3', '<strong>1 of 3</strong>')}</div></div>`;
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

// ---------- Weekly Brief insight ----------
const insights = [
  "Your score was highest the day after a 14-hour shift — counterintuitive. Pattern matches post-exertion meaning-recovery: your sense of purpose rebounded sharply 18 hours after the hardest day. The risk is Thursday-into-Friday, not Saturday.",
  "Your HRV dropped 9ms on Thursday — three days before your self-reported exhaustion peak. The wearable saw the slide before you did. Worth treating Thursday as the recovery anchor, not Sunday.",
  "Friday's +0.9 jump correlates with two factors: you replied at 8:43am (post-handoff, in sunlight) and your sleep efficiency hit 81% the night before. Sundays you reply at 1:14pm — that's where the dip lives.",
  "Your perceived-control score moved more than emotional-exhaustion this week. Translation: it's the staffing ratio, not the patient load. Worth a conversation with your manager about the team's mix."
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
    el.textContent = '✓ 1:1 scheduled. The employee will not be told you saw an alert.';
  } else {
    el.style.color = 'var(--accent)';
    el.textContent = '⚠ This action will be flagged to clinical review.';
  }
}

// ---------- Init ----------
goTo('landing');