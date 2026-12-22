(function(){
  var b=document.querySelector('.burger'), n=document.querySelector('nav');
  if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));});}
  var chips=document.querySelectorAll('.chips button'), cards=document.querySelectorAll('[data-cat]');
  if(chips.length){
    chips.forEach(function(c){
      c.addEventListener('click',function(){
        chips.forEach(function(x){x.setAttribute('aria-pressed','false')});
        c.setAttribute('aria-pressed','true');
        var k=c.dataset.cat;
        cards.forEach(function(el){el.style.display=(k==='all'||el.dataset.cat===k)?'':'none'});
      });
    });
  }
  var f=document.querySelector('form.demo');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var o=document.querySelector('.out');
      if(o){o.textContent='النموذج ده للعرض بس: مفيش بيانات اتبعتت ولا اتسجلت، ومش هيوصلك رد من الموقع.';o.classList.add('on');}
    });
  }
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }
})();
