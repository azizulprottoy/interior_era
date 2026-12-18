{
/* nav */
const nav=document.getElementById('nav');
const onS=()=>nav.classList.toggle('on',scrollY>30);addEventListener('scroll',onS,{passive:true});onS();
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* marquee */
const words=['Architecture','Interior design','Renovation','Turnkey interiors','Homes','Offices','Hospitality'];
const run=words.map(w=>`<span>${w}</span>`).join('');
document.getElementById('mq').innerHTML=run+run;

/* portfolio */
const P=[
['p33','Living room','Residential','living'],['p52','Master bedroom','Residential','bed'],['p35','Kitchen','Residential','kitchen'],
['p16','Entrance & foyer','Residential','living'],['p114','NRB Bank branch','Commercial','com'],['p59','Drawing room','Residential','living'],
['p36','Bedroom feature wall','Residential','bed'],['p38','Dining area','Residential','living'],['p125','Bank reception','Commercial','com'],
['p18','Walnut wardrobe wall','Residential','bed'],['p53','Living room ceiling','Residential','living'],['p121','Lounge & waiting area','Commercial','com'],
['p39','TV wall','Residential','living'],['p58','Living room','Residential','living'],['p136','Showroom','Commercial','com'],
['p22','Open shelving partition','Residential','living'],['p13','Ceiling & TV unit','Residential','living'],['p51','Wardrobe','Residential','bed'],
['p109','Renovated kitchen','Residential','kitchen'],['p11','Concept render','Concept','concept']];
const F=[['all','All work'],['living','Living & dining'],['bed','Bedrooms'],['kitchen','Kitchens'],['com','Commercial'],['concept','Concepts']];
const flt=document.getElementById('flt'),gal=document.getElementById('gal');
flt.innerHTML=F.map(([k,l],i)=>`<button type="button" data-f="${k}" aria-pressed="${i?'false':'true'}">${l}</button>`).join('');
const SZ={p33:'w',p114:'w',p52:'t',p51:'t',p58:'t',p59:'t',p13:'t',p16:'t',p22:'t'};
gal.innerHTML=P.map(([f,t,c,k],i)=>`<figure data-k="${k}" class="${SZ[f]||''}"><button type="button" data-i="${i}" aria-label="Open ${t}"><img src="img/${f}.jpg" alt="${t}" loading="lazy"><figcaption><b>${t}</b><small>${c}</small></figcaption></button></figure>`).join('');
flt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;flt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  gal.querySelectorAll('figure').forEach(f=>f.classList.toggle('hide',b.dataset.f!=='all'&&f.dataset.k!==b.dataset.f))});

/* lightbox */
const lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc');let cur=0;
const vis=()=>[...gal.querySelectorAll('figure:not(.hide) button')].map(b=>+b.dataset.i);
const show=i=>{cur=i;const [f,t,c]=P[i];lbi.src=`img/${f}.jpg`;lbi.alt=t;lbc.textContent=`${t} · ${c}`};
const step=d=>{const v=vis();show(v[(v.indexOf(cur)+d+v.length)%v.length])};
gal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;show(+b.dataset.i);lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbx').focus()});
const close=()=>{lb.hidden=true;document.body.style.overflow=''};
document.getElementById('lbx').onclick=close;document.getElementById('lbp').onclick=()=>step(-1);document.getElementById('lbn').onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb)close()});
lb.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});

/* services */
const svc=[['p13','Architectural design','Building plans, façades and layouts for new homes and commercial projects.'],
['p53','Interior design','Space planning, 3D visualisation, furniture, ceilings, lighting and materials.'],
['p109','Renovation','Reworking existing flats and offices: layouts, kitchens, flooring and finishes.'],
['p114','Turnkey interiors','We design, fabricate and install everything, then hand over a finished space.']];
document.getElementById('svc').innerHTML=svc.map(([f,h,p],n)=>`<article class="sc"><img src="img/${f}.jpg" alt="" loading="lazy"><div><span class="n">${['i','ii','iii','iv'][n]}</span><h3>${h}</h3><p>${p}</p></div></article>`).join('');

/* before / after */
const cmp=document.getElementById('cmp'),cr=document.getElementById('cmpr');
cr.addEventListener('input',()=>cmp.style.setProperty('--x',cr.value+'%'));

/* image reveal + parallax */
const ro2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro2.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.reveal').forEach(el=>RM?el.classList.add('in'):ro2.observe(el));
const fimg=document.getElementById('fimg');
if(!RM)addEventListener('scroll',()=>{const r=fimg.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)fimg.style.transform=`translateY(${(r.top/innerHeight)*-9}%)`},{passive:true});

/* signature details */
const dl=[['p53','Layered ceilings','Gypsum false ceilings with hidden cove LEDs that light the room softly.','50% 30%'],
['p18','Wood-tone joinery','Wardrobes, TV walls and panelling in warm walnut finishes.','50% 50%'],
['p35','Fitted kitchens','Cabinets planned around how you cook, with glass uppers and easy-clean counters.','35% 50%'],
['p51','Built-in storage','Floor-to-ceiling wardrobes that keep every room calm and uncluttered.','50% 50%']];
document.getElementById('dl').innerHTML=dl.map(([f,h,p,o])=>`<article><div class="frame reveal"><img src="img/${f}.jpg" alt="${h}" loading="lazy" style="object-position:${o}"></div><h3>${h}</h3><p>${p}</p></article>`).join('');

document.querySelectorAll('#dl .reveal').forEach(el=>RM?el.classList.add('in'):ro2.observe(el));
/* scroll reveal: every section below the hero slides up into view */
{
const sel=['.marq',
'.studio .kick','.studio h2','.studio p','.studio .stats>div','.studio small','.studio .frame',
'.feat h2','.feat p',
'.port .ph>div','.gal figure',
'.ba .wrap>div:first-child>*','.ba .wrap>div:last-child',
'.svc .kick','.svc h2','.sc',
'.det2 .top>*','#dl article',
'.contact .kick','.contact h2','.contact .wrap>div>p','.det>div','#f>*',
'footer .wrap>*'].join(',');
const ro3=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro3.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll(sel).forEach(el=>{
  const sib=[...el.parentElement.children].filter(c=>c.matches(sel));
  el.style.setProperty('--d',Math.min(sib.indexOf(el),6)*0.09+'s');
  el.classList.add('up');
  RM?el.classList.add('in'):ro3.observe(el);
});
}
/* form → WhatsApp */
document.getElementById('f').addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  if(!v('nm')){document.getElementById('nm').focus();document.getElementById('note').textContent='Please add your name first.';return}
  const msg=`Hello Interior Era,\nName: ${v('nm')}\nPhone: ${v('ph')||'-'}\nSpace: ${v('ty')}\nService: ${v('sv')}\nSize: ${v('sz')||'-'} sq ft\n\n${v('ms')}`;
  const url='https://wa.me/8801972590551?text='+encodeURIComponent(msg);
  const note=document.getElementById('note');
  note.innerHTML='';const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Open WhatsApp with your message';a.style.color='var(--gold2)';
  note.append('Your message is ready. ',a,'.');
  const w=window.open(url,'_blank');
});

/* hero slideshow */
const sl=[...document.querySelectorAll('#slides img')],dots=document.getElementById('dots');let si=0,timer;
dots.innerHTML=sl.map((_,i)=>`<button type="button" aria-label="Photo ${i+1}" aria-current="${!i}"></button>`).join('');
const go=i=>{sl[si].classList.remove('on');dots.children[si].setAttribute('aria-current','false');si=(i+sl.length)%sl.length;sl[si].classList.add('on');dots.children[si].setAttribute('aria-current','true')};
const auto=()=>{clearInterval(timer);if(!RM)timer=setInterval(()=>go(si+1),6000)};
dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b){go([...dots.children].indexOf(b));auto()}});
auto();
}
