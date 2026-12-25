const root = document.documentElement;
const theme = document.querySelector('#theme');
function updateThemeLabel() {
  const dark = root.dataset.theme !== 'light';
  if(theme) { theme.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode'); theme.title = dark ? 'Light mode' : 'Dark mode'; }
}
updateThemeLabel();
theme?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('ya-theme', root.dataset.theme); } catch(e) {}
  updateThemeLabel();
});
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
menu?.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  menu.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !expanded);
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu?.setAttribute('aria-expanded','false'); menu?.setAttribute('aria-label','Open navigation'); nav.classList.remove('open'); }));
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(x => { const active = x === btn; x.classList.toggle('active',active); x.setAttribute('aria-pressed', String(active)); });
  const filter=btn.dataset.filter;
  document.querySelectorAll('.project').forEach(card => card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter));
}));
const projectData = {
 erate: {kicker:'SOFTWARE DEVELOPMENT · QUESTIVITY',title:'erate.fyi',summary:'Making public E-Rate funding information easier to explore through software, data engineering, and applied AI.',sections:[{heading:'What I’m building',items:['A Gemini-powered AI agent for natural-language analysis of 166K+ USAC records, using typed function calling, validated PostgreSQL queries, and streaming responses.','A full-stack deadline calendar with token-authenticated ICS feeds and persistent event identifiers compatible with Google Calendar, Outlook, and Apple Calendar.','Server-side APIs to overcome SoQL join limitations and support cross-dataset filtering, line-item matching, and paginated retrieval.','Expanded Form 470/471 and disbursement searches with manufacturer typeahead, structured brand matching, service classification, and multi-year filtering.']},{heading:'Technology',text:'Next.js, React, TypeScript, PostgreSQL, Gemini API, Socrata/SoQL, REST APIs.'}],url:'https://erate.fyi',label:'Visit erate.fyi'},
 innowi:{kicker:'AI PRODUCT · INNOWI × MTC BERKELEY',title:'Attention Feed',summary:'A restaurant operations assistant designed around the most important actions a restaurant owner needs to take each day.',sections:[{heading:'My role',text:'Leading development of an agent-powered Attention Feed designed to surface three daily operational priorities and enable conversational follow-up actions.'},{heading:'Product goal',text:'Reduce the effort of interpreting operational information and give restaurant owners a focused way to follow up on priorities.'},{heading:'Status',text:'Current team project. The visual on the portfolio is a conceptual illustration, not a production screenshot.'}]},
 chatbot:{kicker:'INDEPENDENT PROJECT · IN PROGRESS',title:'Mosque Community Info Chatbot',summary:'Helping community members find information using natural-language questions rather than searching for exact keywords.',sections:[{heading:'Implementation',items:['Built a Flask chatbot powered by Gemini.','Integrated the Google Sheets API to retrieve live community information.','Extended keyword-based retrieval with LLM capabilities for open-ended questions.']},{heading:'Technology',text:'Python, Flask, Gemini API, Google Sheets API.'},{heading:'Status',text:'In progress. The mock conversation illustrates the intended experience.'}]},
 churn:{kicker:'MACHINE LEARNING · MARCH 2026',title:'Customer Churn Prediction',summary:'An end-to-end classification pipeline built with 10,000 customer records.',sections:[{heading:'Implementation',items:['Prepared customer data and engineered features.','Developed and trained a PyTorch classification model.','Performed hyperparameter tuning as part of model development.']},{heading:'Technology',text:'Python, PyTorch, Pandas, NumPy.'},{heading:'Scope',text:'The pipeline visualization illustrates the workflow; no performance metric is claimed.'}]},
 animator:{kicker:'UC BERKELEY · CS 61A',title:'Animator',summary:'A functional programming course project exploring animation and programming language interpretation.',sections:[{heading:'Concepts',items:['Representing program data and evaluating expressions.','Functional programming in Gleam.','Understanding how interpreted program instructions can produce animated behavior.']},{heading:'Academic integrity',text:'This portfolio does not publish assignment solutions or course source code. The animated visual is an original illustration, not a capture of the assignment.'}]}
};
const dialog=document.querySelector('#project-dialog');
let previousFocus;
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{
  const p=projectData[btn.dataset.project];if(!p||!dialog)return;
  previousFocus=btn;
  document.querySelector('#dialog-kicker').textContent=p.kicker;
  document.querySelector('#dialog-title').textContent=p.title;
  document.querySelector('#dialog-summary').textContent=p.summary;
  const body=document.querySelector('#dialog-body');body.replaceChildren();
  for(const s of p.sections){const h=document.createElement('h3');h.textContent=s.heading;body.append(h);
    if(s.items){const ul=document.createElement('ul');s.items.forEach(x=>{const li=document.createElement('li');li.textContent=x;ul.append(li)});body.append(ul)}else{const para=document.createElement('p');para.textContent=s.text;body.append(para)}
  }
  const link=document.querySelector('#dialog-link');link.hidden=!p.url;if(p.url){link.href=p.url;link.textContent=p.label}
  dialog.showModal();
}));
document.querySelectorAll('.close-dialog').forEach(btn=>btn.addEventListener('click',()=>dialog?.close()));
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog?.addEventListener('close',()=>previousFocus?.focus());
const toggle=document.querySelector('#animation-toggle');
const stage=document.querySelector('.animation-stage');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce&&toggle){toggle.textContent='Reduced motion';toggle.disabled=true}
toggle?.addEventListener('click',()=>{const paused=stage.classList.toggle('paused');toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Play':'Pause'});
document.querySelector('#copy-email')?.addEventListener('click',async()=>{const status=document.querySelector('#copy-status');
  try{await navigator.clipboard.writeText('yusufaldimassi@berkeley.edu');status.textContent='Copied!'}catch(e){status.textContent='Select the email address above to copy it.'}
});
