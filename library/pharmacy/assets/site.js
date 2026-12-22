document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var m=f.querySelector('[data-done]');if(m){m.textContent='تم الاستلام — الصيدلي هيتواصل معاك لتأكيد التوفر والسعر.';m.style.color='#2F5FE0';}});});
});
