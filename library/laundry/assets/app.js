document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('lf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>الطلب جاهز.</b> ابعته على '+document.querySelector('.top b').innerHTML+' أو '+'hello@maghsalet-elbeit.example'+'، وهنكلمك لتأكيد فترة الاستلام.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>المنطقة: '+g('a')+'<br>نوع الطلب: '+g('k')+'<br>فترة الاستلام: '+g('t')+(g('q')?'<br>عدد القطع: '+g('q'):'')+(g('m')?'<br>ملاحظات: '+g('m'):'');f.reset();});}
