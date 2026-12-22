document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var m=f.querySelector('[data-done]');if(m){m.textContent='تم الحجز — هيوصلك تأكيد وميعاد الزيارة على الواتساب.';m.style.color='#0E7490';}});});
});
