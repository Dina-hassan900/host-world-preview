document.documentElement.classList.add('js');
const nav=document.querySelector('.nav');
const s=()=>nav&&nav.classList.toggle('nav--solid',scrollY>24); s(); addEventListener('scroll',s,{passive:true});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));


// safety: never leave content hidden
try{setTimeout(function(){document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in')})},2500)}catch(e){}

(function(){function init(){document.querySelectorAll('[data-ba]').forEach(function(b){
var f=b.querySelector('.ba__frame');if(!f)return;
function setP(x){var r=f.getBoundingClientRect();if(!r.width)return;var p=(x-r.left)/r.width*100;p=Math.max(0,Math.min(100,p));b.style.setProperty('--p',p+'%')}
var drag=false;
f.addEventListener('pointerdown',function(e){drag=true;try{f.setPointerCapture(e.pointerId)}catch(_){}setP(e.clientX)});
f.addEventListener('pointermove',function(e){if(drag)setP(e.clientX)});
f.addEventListener('pointerup',function(){drag=false});
f.addEventListener('pointercancel',function(){drag=false});
f.addEventListener('pointerleave',function(){drag=false});
});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
