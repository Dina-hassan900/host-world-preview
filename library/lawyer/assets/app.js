document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const u=document.querySelector('.nav ul');if(u)u.classList.toggle('open')}));
const bf=document.getElementById('bf');
if(bf){bf.addEventListener('submit',e=>{e.preventDefault();
const g=n=>{const el=bf.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>تم استلام طلب الاستشارة.</b> هنأكد الميعاد بتليفون، والأتعاب معلنة قبل الحضور.<br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>نوع الموضوع: '+g('k')+'<br>اليوم: '+g('d')+'<br>الميعاد: '+g('t')+(g('s')?'<br>وصف مختصر: '+g('s'):'');bf.reset();});}
const cf=document.getElementById('cf');
if(cf){cf.addEventListener('submit',e=>{e.preventDefault();
const g=n=>{const el=cf.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
const o=document.getElementById('out');o.style.display='block';
o.innerHTML='<b>وصلتنا رسالتك، وهنرد في خلال يوم عمل.</b><br><br>الاسم: '+g('n')+'<br>الموبايل: '+g('p')+'<br>رسالتك: '+g('m');cf.reset();});}
