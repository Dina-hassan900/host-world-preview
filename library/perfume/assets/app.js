document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('pef');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على رقم المحل أو إيميله، وهنكلمك نأكد المعاد.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>بتحب: '+g('k')+'<br>الطلب: '+g('t')+'<br>اليوم: '+g('d')+(g('r')?'<br>عطر بتحبه: '+g('r'):'')+(g('m')?'<br>ملاحظات: '+g('m'):'');f.reset();});}
