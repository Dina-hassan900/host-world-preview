document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('juf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم الفرع أو إيميله، وهنكلمك نأكد الوقت.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>المشروب: '+g('k')+'<br>الحجم: '+g('s')+'<br>السكر: '+g('su')+'<br>الاستلام: '+g('d')+(g('a')?'<br>العنوان: '+g('a'):'')+(g('m')?'<br>ملاحظات: '+g('m'):'');f.reset();});}
