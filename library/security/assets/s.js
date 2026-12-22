
document.querySelectorAll('.burger').forEach(function(b){b.addEventListener('click',function(){
  var n=document.getElementById('nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
