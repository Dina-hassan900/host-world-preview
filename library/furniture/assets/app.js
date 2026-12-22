document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const f=document.getElementById('vf');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const g=n=>{const el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>طلب الزيارة جاهز.</b> ابعته على '+document.querySelector('.top b').innerHTML+' أو '+'info@warsha-eldar.example'+'، وهنكلمك لتحديد الميعاد.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>الخدمة: '+g('s')+'<br>المنطقة: '+g('a')+'<br>المقاس: '+g('d')+(g('m')?'<br>ملاحظات: '+g('m'):'');f.reset();});}
