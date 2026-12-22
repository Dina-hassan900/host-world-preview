document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var m=f.querySelector('[data-done]');if(m){m.textContent='وصلنا الطلب — هنكلمك لتأكيد الميعاد. لو الحالة طارئة اتصل على الرقم فوق.';m.style.color='#204A38';}})});
});

/* before / after divider */
(function(){function init(){
document.querySelectorAll('[data-ba]').forEach(function(b){
var f=b.querySelector('.ba__frame');if(!f)return;
function setP(x){var r=f.getBoundingClientRect();if(!r.width)return;var p=(x-r.left)/r.width*100;p=Math.max(0,Math.min(100,p));b.style.setProperty('--p',p+'%')}
var drag=false;
f.addEventListener('pointerdown',function(e){drag=true;try{f.setPointerCapture(e.pointerId)}catch(_){}setP(e.clientX)});
f.addEventListener('pointermove',function(e){if(drag)setP(e.clientX)});
f.addEventListener('pointerup',function(){drag=false});
f.addEventListener('pointercancel',function(){drag=false});
f.addEventListener('pointerleave',function(){drag=false});
});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
