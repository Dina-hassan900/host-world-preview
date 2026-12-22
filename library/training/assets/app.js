(function(){
 var b=document.querySelector('.burger'),n=document.querySelector('nav');
 if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));});}
 var chips=document.querySelectorAll('.chips button'),cards=document.querySelectorAll('[data-cat]');
 chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');var k=c.dataset.cat;cards.forEach(function(el){el.style.display=(k==='all'||el.dataset.cat===k)?'':'none';});});});
 var f=document.querySelector('form.demo');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();var o=f.querySelector('.out');if(o){o.textContent='النموذج ده للعرض بس: البيانات اللي كتبتها مش بتتسجل ومش بتتبعت، ومش هيوصلك رد من الموقع.';o.classList.add('on');}});}
})();
