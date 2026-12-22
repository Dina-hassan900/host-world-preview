document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('tf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم الورشة أو إيميلها، وهنكلمك لتحديد ميعاد القياس.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>نوع الشغل: '+g('k')+'<br>اليوم: '+g('d')+(g('m')?'<br>ملاحظات: '+g('m'):'');f.reset();});}
