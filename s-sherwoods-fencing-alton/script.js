const floating=document.getElementById('floating'),hero=document.querySelector('.hero');
function updateContact(){if(!floating||!hero)return;const visible=hero.getBoundingClientRect().bottom<=0;floating.hidden=!visible;floating.classList.toggle('show',visible);}
window.addEventListener('scroll',updateContact,{passive:true});window.addEventListener('resize',updateContact);updateContact();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
const dialog=document.getElementById('lightbox');
document.querySelectorAll('.open-photo').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('large-photo').src=btn.dataset.photo;document.getElementById('large-photo').alt=btn.dataset.caption;document.getElementById('photo-caption').textContent=btn.dataset.caption;dialog.showModal();}));
document.getElementById('close-photo')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
document.getElementById('wa-form')?.addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const v=id=>(document.getElementById(id)?.value||'').trim();const message='Hello '+"S Sherwood's Fencing & Hedge Cutting Services"+', I would like a quote.\n\n'+'Name: '+v('q-name')+'\n'+'Phone: '+v('q-phone')+'\n'+'Email: '+(v('q-email')||'Not supplied')+'\n'+'Service: '+v('q-service')+'\n'+'Area/Postcode: '+v('q-area')+'\n'+'Project details: '+v('q-details');window.location.assign('https://wa.me/447748166588?text='+encodeURIComponent(message));});
