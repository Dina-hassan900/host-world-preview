document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('drf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم المدرسة أو إيميلها، وهنكلمك نأكد الحصة.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>البرنامج: '+g('k')+'<br>مستواك: '+g('l')+'<br>اليوم: '+g('d')+'<br>المنطقة: '+g('a')+(g('m')?'<br>ملاحظات: '+g('m'):'');f.reset();});}
