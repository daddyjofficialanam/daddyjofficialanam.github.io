'use strict';
const lang=document.documentElement.lang;
const pick=(ko,en)=>lang==='en'?en:ko;
const $=s=>document.querySelector(s);
const live=$('.live');
function barStatus(m) {
  if(m>=1140||m<220) return 'open';
  return m<240?'last':'closed';
}
function checkTime(){
  const local=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
  const [hh,mm]=local.split(':').map(Number);
  const state=barStatus(hh*60+mm);
  live.textContent={open:pick('영업 중','Open now'),last:pick('주문 마감','Orders closed'),closed:pick('영업 전','Closed')}[state];
  live.dataset.state=state;
  live.hidden=false;
}
checkTime();
setInterval(checkTime,15000);
document.addEventListener('visibilitychange',checkTime);
const burger=$('.burger'),header=$('header');
function toggleMenu(open){burger.setAttribute('aria-expanded',String(open));header.classList.toggle('active',open)}
burger.addEventListener('click',()=>toggleMenu(!header.classList.contains('active')));
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('active')){toggleMenu(false);burger.focus()}});
function matchLanguage(){document.querySelectorAll('.language a').forEach(link=>link.hash=location.hash)}
window.addEventListener('hashchange',matchLanguage);matchLanguage();
for (const [trigger,modal] of [['[data-contact]','#phone-dialog'],['[data-map]','#map-dialog']]) {
 const dlg=$(modal);
 $(trigger).addEventListener('click',e=>{if(typeof dlg.showModal==='function'&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();dlg.showModal()}});
 dlg.querySelector('[data-dismiss]').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target!==dlg)return;
  const box=dlg.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dlg.close()});
}
document.querySelectorAll('[data-copy]').forEach(el=>{
 const label=el.querySelector('span'),start=label.textContent;let timer;
 el.addEventListener('click',async()=>{
  const value=el.dataset.copy;
  try{await navigator.clipboard.writeText(value);
    label.textContent=pick('복사됨','Copied');$('#notice').textContent=label.textContent;
    clearTimeout(timer);timer=setTimeout(()=>{label.textContent=start;$('#notice').textContent=''},2300);
  }catch{
    const field=document.createElement('input');field.readOnly=true;field.value=value;
    field.setAttribute('aria-label',pick('길게 눌러 복사하세요','Select and copy'));field.className='fallback';el.parentElement.after(field);field.focus();field.select();
    field.addEventListener('blur',()=>field.remove(),{once:true})
  }
 })
});
