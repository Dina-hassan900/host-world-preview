(function(){
 var b=document.querySelector('.burger'),n=document.querySelector('nav');
 if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));});}
 var f=document.querySelector('form.demo');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();var o=f.querySelector('.out');if(o){o.textContent='النموذج ده للعرض بس: البيانات اللي كتبتها مش بتتسجل ومش بتتبعت، ومش هيوصلك رد من الموقع.';o.classList.add('on');}});}
})();
