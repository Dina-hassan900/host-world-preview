
document.querySelectorAll('form[data-demo]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var o=f.querySelector('.out');
    o.textContent='ده فورم تجريبي جوه القالب. مفيش بيانات اتسجلت ولا رسالة اتبعتت، ومفيش حد هيرد عليك من هنا. الشغل الحقيقي بيبدأ بمكالمة على رقم المكتب.';
    o.classList.add('on'); o.setAttribute('role','alert');
  });
});
