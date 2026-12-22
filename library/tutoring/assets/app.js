document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('tuf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم المركز أو إيميله، وهنكلمك لتحديد ميعاد حصة التقييم.<br><br>ولي الأمر: '+g('n')+'<br>الموبايل: '+g('p')+'<br>الطالب: '+g('s')+'<br>السنة: '+g('y')+'<br>المادة: '+g('m2')+'<br>نوع الحجز: '+g('k')+(g('x')?'<br>ملاحظات: '+g('x'):'');f.reset();});}
