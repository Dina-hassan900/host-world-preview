
document.querySelectorAll('.burger').forEach(function(b){
  b.addEventListener('click',function(){
    var n=document.getElementById('nav');var open=n.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
});
}
