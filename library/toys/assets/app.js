document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
document.querySelectorAll('form[data-form]').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=f.querySelector('[id$="out"]');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم المحل أو إيميله، وهنكلمك نأكد.<br><br>'+[...f.querySelectorAll('input,select,textarea')].filter(x=>x.name&&g(x.name)).map(x=>x.previousElementSibling.textContent.replace(/\s+/g,' ').trim()+': '+g(x.name)).join('<br>');f.reset();});});
