document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
  document.querySelectorAll('.filters button').forEach(function(b){
    b.addEventListener('click',function(){
      var g=b.getAttribute('data-g');
      document.querySelectorAll('.filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      document.querySelectorAll('[data-cat]').forEach(function(c){
        var show=(g==='all'||c.getAttribute('data-cat')===g);
        c.style.display=show?'':'none';
      });
    });
  });
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var m=f.querySelector('[data-done]');
      if(m){m.textContent='تم — هنبعتلك تأكيد على الواتساب قبل الموعد بساعة.';m.style.color='#3B5320';}
    });
  });
  document.querySelectorAll('.slot').forEach(function(s){
    if(s.classList.contains('off'))return;
    s.addEventListener('click',function(){
      document.querySelectorAll('.slot').forEach(function(x){x.classList.remove('on')});
      s.classList.add('on');
    });
  });
});
