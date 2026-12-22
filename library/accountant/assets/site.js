
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
if(b){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'))})}
