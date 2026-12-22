document.documentElement.classList.add('js');
// nav solid on scroll
const nav=document.querySelector('.nav');
const onScroll=()=>{ if(!nav) return; nav.classList.toggle('nav--solid', window.scrollY>24); };
onScroll(); addEventListener('scroll',onScroll,{passive:true});

// reveal
const io='IntersectionObserver' in window ? new IntersectionObserver((es)=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{threshold:.12,rootMargin:'0px 0px -40px 0px'}) : null;
document.querySelectorAll('.reveal').forEach(el=> io ? io.observe(el) : el.classList.add('in'));

// inventory filters
const grid=document.querySelector('[data-grid]');
if(grid){
  const sel=[...document.querySelectorAll('[data-filter]')];
  const q=document.querySelector('[data-search]');
  const count=document.querySelector('[data-count]');
  const cards=[...grid.children];
  const apply=()=>{
    let n=0;
    const term=(q?.value||'').trim();
    cards.forEach(c=>{
      let ok=true;
      sel.forEach(s=>{ const k=s.dataset.filter, v=s.value; if(v && c.dataset[k]!==v) ok=false; });
      if(ok && term && !(c.dataset.name||'').includes(term)) ok=false;
      c.style.display=ok?'':'none'; if(ok) n++;
    });
    if(count) count.textContent=n+' عربية';
  };
  sel.forEach(s=>s.addEventListener('change',apply));
  q?.addEventListener('input',apply);
  apply();
}

// gallery
const main=document.querySelector('[data-main]');
document.querySelectorAll('[data-thumb]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-thumb]').forEach(x=>x.setAttribute('aria-pressed','false'));
  b.setAttribute('aria-pressed','true');
  main.src=b.querySelector('img').dataset.full||b.querySelector('img').src;
}));

// demo forms


// safety: never leave content hidden
try{setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')})},2500)}catch(e){}
