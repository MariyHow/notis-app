'use strict';
const steps = ['welcome','understand','actions','connect','reflect'];
const actionLibrary = {
  connection: [
    {title:'Reach out to one person',detail:'Send a short message to someone you would like to reconnect with.',why:'An existing relationship may feel easier to build on than a new social commitment.'},
    {title:'Explore a community',detail:'Find one campus club or local group related to your interests.',why:'Exploring is a first step; joining does not need to happen today.'},
    {title:'Make room for a conversation',detail:'Choose a realistic moment to catch up with a friend or classmate.',why:'Planning a low-pressure opportunity can make connection more achievable.'}
  ],
  inner: [
    {title:'Take five quiet minutes',detail:'Take a short pause without notifications or obligations.',why:'A manageable pause may help you notice what you need.'},
    {title:'Notice what affects your energy',detail:'Write down one experience that gave or took energy today.',why:'Recognizing patterns can help you make more informed choices.'},
    {title:'Protect a small rest window',detail:'Choose one realistic change that could support your rest tonight.',why:'A modest adjustment may fit a demanding schedule better than a total reset.'}
  ],
  alignment: [
    {title:'Name one priority',detail:'Write down one thing that genuinely matters to you this week.',why:'Clarity can make the next action easier to choose.'},
    {title:'Do one ten-minute step',detail:'Take a small step toward a goal you care about.',why:'Progress can start before you have the perfect plan.'},
    {title:'Make room for what matters',detail:'Look for one small space in your schedule for a personal priority.',why:'A feasible time commitment is more useful than an unrealistic promise.'}
  ]
};
let dimension = 'connection';
let selectedAction = null;
function showStep(step){
  if(!steps.includes(step)) return;
  document.querySelectorAll('.screen').forEach(el => { el.hidden = el.id !== step; });
  document.querySelectorAll('[data-step]').forEach(el => {
    const active = el.dataset.step === step;
    el.classList.toggle('active',active);
    if(el.tagName === 'BUTTON') { if(active) el.setAttribute('aria-current','step'); else el.removeAttribute('aria-current'); }
  });
  const n = steps.indexOf(step)+1;
  document.getElementById('step-label').textContent = String(n).padStart(2,'0')+' / 05 · '+({welcome:'WELCOME',understand:'UNDERSTAND YOURSELF',actions:'TAKE ACTION',connect:'CONNECT WITH PEOPLE',reflect:'REFLECT & MOVE FORWARD'})[step];
  document.getElementById('progress-label').textContent = n===5?'You reached the final step':'Explore at your own pace';
  document.getElementById('progress-bar').style.width = (n/5*100)+'%';
  if(step==='reflect') renderReflection();
  window.scrollTo({top:0,behavior:'instant'});
}
function renderOptions(){
  selectedAction = null;
  const container = document.getElementById('action-options');
  container.replaceChildren();
  actionLibrary[dimension].forEach((a,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.className='option';
    const head=document.createElement('strong');head.textContent=a.title;
    const detail=document.createElement('span');detail.textContent=a.detail;
    const reason=document.createElement('small');reason.textContent='Why this might fit: '+a.why;
    btn.append(head,detail,reason);
    btn.addEventListener('click',()=>{
      selectedAction={...a,dimension};
      container.querySelectorAll('.option').forEach(b=>{b.classList.remove('chosen');b.setAttribute('aria-pressed','false');});
      btn.classList.add('chosen');btn.setAttribute('aria-pressed','true');
      document.getElementById('action-status').textContent='Selected: '+a.title+'. You can change your mind anytime.';
      document.getElementById('action-continue').disabled=false;
    });
    btn.setAttribute('aria-pressed','false');container.appendChild(btn);
  });
  document.getElementById('action-continue').disabled=true;
  document.getElementById('action-status').textContent='Choose a step to continue.';
}
function renderReflection(){
  document.getElementById('selected-summary').textContent=selectedAction?.title || 'No action selected';
  document.getElementById('selected-desc').textContent=selectedAction?.detail || 'You can explore without selecting a step.';
  document.querySelectorAll('input[name="outcome"]').forEach(el=>el.checked=false);
  document.getElementById('reflection-response').textContent='Choose an answer to see how Notis could respond.';
}
function reset(){dimension='connection';selectedAction=null;document.querySelector('input[name="dimension"][value="connection"]').checked=true;renderOptions();showStep('welcome');}
document.querySelectorAll('[data-step]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();showStep(el.dataset.step);}));
document.querySelectorAll('[data-next]').forEach(el=>el.addEventListener('click',()=>showStep(el.dataset.next)));
document.querySelectorAll('input[name="dimension"]').forEach(el=>el.addEventListener('change',()=>{dimension=el.value;renderOptions();}));
document.getElementById('skip-action').addEventListener('click',()=>{selectedAction=null;showStep('connect');});
document.querySelectorAll('input[name="outcome"]').forEach(el=>el.addEventListener('change',()=>{
  document.getElementById('reflection-response').textContent={helped:'That is useful to know. Which part of this experience would you want to keep in your routine?',hard:'Thanks for noticing. Would a smaller step or a different approach feel more realistic next time?',notyet:'No pressure. Would you prefer to keep the step, adjust it, or let it go for now?'}[el.value];
}));
document.getElementById('restart').addEventListener('click',reset);
// Enable the feedback button only for a configured HTTPS Google Forms respondent link.
(function initializeFeedbackLink(){
  const button = document.getElementById('feedback-link');
  const status = document.getElementById('feedback-not-configured');
  const configured = window.NOTIS_FEEDBACK_FORM_URL;
  if (typeof configured !== 'string' || !configured.trim()) return;
  try {
    const url = new URL(configured.trim());
    const validHost = url.hostname === 'docs.google.com' || url.hostname === 'forms.gle';
    const validPath = url.hostname === 'forms.gle' || (url.pathname.startsWith('/forms/') && url.pathname.endsWith('/viewform'));
    if(url.protocol !== 'https:' || !validHost || !validPath) throw new Error('Expected Google Forms respondent URL');
    button.href = url.href;
    button.hidden = false;
    status.hidden = true;
  } catch(e) { status.textContent = 'Feedback is not available yet. Check that the respondent link is an HTTPS Google Forms viewform or forms.gle URL.'; }
})();
document.getElementById('copy-feedback').addEventListener('click',async()=>{
  const message='Notis demo feedback\n1. What felt most useful?\n2. What was confusing or missing?\n3. Would you take the suggested action? Why or why not?\n4. Would you want a human connection option?\n5. What would make you return?';
  try{await navigator.clipboard.writeText(message);document.getElementById('copy-status').textContent='Questions copied. Nothing has been submitted.';}
  catch{document.getElementById('copy-status').textContent='Copy unavailable in this browser. You can share the questions directly with Notis.';}
});
renderOptions();showStep('welcome');
