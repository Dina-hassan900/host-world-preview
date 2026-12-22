document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('trf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم المكتب أو إيميله، وهنرد بعرض فيه السعر النهائي.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>الوجهة: '+g('g')+'<br>عدد الأفراد: '+g('c')+'<br>عدد الأيام: '+g('d')+'<br>الشهر: '+g('m')+(g('x')?'<br>ملاحظات: '+g('x'):'');f.reset();});}
