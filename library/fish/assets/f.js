
document.querySelectorAll('form[data-demo]').forEach(function(f){
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var o=f.querySelector('.out');
    o.textContent='ده فورم تجريبي جوه القالب. مفيش طلب اتسجل ولا رسالة اتبعتت، ومفيش حد هيرد عليك من هنا. الطلب الحقيقي بيتعمل في المحل أو على رقم المحل.';
    o.classList.add('on'); o.setAttribute('role','alert');
  });
});
