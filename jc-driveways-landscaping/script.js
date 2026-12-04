const floating=document.getElementById('floating'),hero=document.querySelector('.hero');
function updateContact(){if(!floating||!hero)return;const visible=hero.getBoundingClientRect().bottom<=0;floating.hidden=!visible;floating.classList.toggle('show',visible);}
window.addEventListener('scroll',updateContact,{passive:true});window.addEventListener('resize',updateContact);updateContact();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
const dialog=document.getElementById('lightbox');document.querySelectorAll('.open-photo').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('large-photo').src=btn.dataset.photo;document.getElementById('large-photo').alt=btn.dataset.caption;document.getElementById('photo-caption').textContent=btn.dataset.caption;dialog.showModal();}));document.getElementById('close-photo')?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.getElementById('wa-form')?.addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const v=id=>document.getElementById(id).value.trim();
const message=`Hello J&C Driveways and Landscaping, I'd like a quote.

Name: ${v('q-name')}
Phone: ${v('q-phone')}
Email: ${v('q-email')||'Not supplied'}
Service: ${v('q-service')}
Area/Postcode: ${v('q-area')}
Project details: ${v('q-details')}

I can send photographs in this chat.`;
const go=()=>window.location.assign('https://www.instagram.com/j.c_drivewaysandlandscapingltd/');if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(message).then(go,go);}else{go();}});
const choice=new URLSearchParams(location.search).get('service');
const picker=document.getElementById('q-service');
if(picker && choice && [...picker.options].some(o=>o.value===choice))picker.value=choice;
