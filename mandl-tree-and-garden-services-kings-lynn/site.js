const q=s=>document.querySelector(s),menu=q('#menu'),nav=q('nav'),bar=q('.float'),hero=q('.hero')
function check(){bar.hidden=hero.getBoundingClientRect().bottom>0||nav.classList.contains('open')}
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';check()}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
for(const type of ['scroll','resize','pageshow'])window.addEventListener(type,check,{passive:true})
check()
q('form').onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.target)
 const msg=["Hi M&L Tree and Garden Services, I'd like a quote.",...Array.from(f,([k,v])=>k+': '+v.trim()),'I understand this is a quote request, not a confirmed booking.'].join('\n')
 window.open('https://wa.me/447588738014?text='+encodeURIComponent(msg),'_blank','noopener')
}
