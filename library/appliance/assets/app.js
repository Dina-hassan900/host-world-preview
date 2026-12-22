document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('apf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم المركز أو إيميله، وهنكلمك نأكد الميعاد.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>الجهاز: '+g('k')+(g('b')?'<br>الماركة: '+g('b'):'')+(g('f')?'<br>العطل: '+g('f'):'')+'<br>الحي: '+g('a')+'<br>الميعاد: '+g('w');f.reset();});}
