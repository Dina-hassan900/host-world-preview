
document.querySelectorAll('[data-burger]').forEach(function(b){
  b.addEventListener('click',function(){
    var n=document.querySelector('nav.nav');
    var open=n.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
});
document.querySelectorAll('form[data-demo]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var o=f.querySelector('.out');
    o.textContent='الفورم ده نموذج تجريبي في القالب. مفيش حاجة اتبعتت ولا اتسجلت، ومفيش حد هيرد عليك من هنا. لو عايز تحجز أو تسأل، كلم المكتب على بيانات التواصل الحقيقية.';
    o.classList.add('on');
    o.setAttribute('role','alert');
  });
});
