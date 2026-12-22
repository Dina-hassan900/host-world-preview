document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
var map='٠١٢٣٤٥٦٧٨٩';
function toAr(s){return String(s).replace(/[0-9]/g,function(d){return map[+d]});}
var f=document.getElementById('bmi');
if(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var w=parseFloat(document.getElementById('bw').value);
    var h=parseFloat(document.getElementById('bh').value);
    var out=document.getElementById('bmiout');
    if(!w||!h||h<100||h>220||w<30||w>250){out.innerHTML='اكتبي الوزن بالكيلو والطول بالسنتيمتر عشان نحسب.';return;}
    var b=w/Math.pow(h/100,2);
    var b1=Math.round(b*10)/10;
    var cat,plan;
    if(b<18.5){cat='وزن أقل من الطبيعي';plan='خطة زيادة وزن صحية، ٣ شهور.';}
    else if(b<25){cat='وزن صحي';plan='خطة تثبيت وتغذية رياضية، شهر واحد.';}
    else if(b<30){cat='زيادة بسيطة في الوزن';plan='خطة ٣ شهور بخطوات أسبوعية.';}
    else {cat='سمنة';plan='خطة ٦ شهور مع متابعة كل أسبوعين.';}
    out.innerHTML='<b>'+toAr(b1)+'</b> مؤشر كتلة الجسم · '+cat+'<br><span style="color:#C8D3A6">الخطة المقترحة: '+plan+'</span>';
  });
}
document.querySelectorAll('form.f').forEach(function(fm){fm.addEventListener('submit',function(e){e.preventDefault();var m=fm.querySelector('[data-done]');if(m){m.textContent='وصلنا الطلب — هنكلمك لتحديد ميعاد الاستشارة.';m.style.color='#5C6B33';}})});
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
