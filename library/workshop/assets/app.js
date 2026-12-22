document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('wsf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم الورشة أو إيميلها، وهنكلمك لتحديد ميعاد الفحص.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>العربية: '+g('c')+'<br>نوع الطلب: '+g('k')+(g('m')?'<br>المشكلة: '+g('m'):'');f.reset();});}
