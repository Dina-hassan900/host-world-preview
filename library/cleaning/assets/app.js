
(function(){
  var b=document.querySelector('.burger'), m=document.querySelector('.mnav');
  if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open');});}
  var f=document.querySelector('form[data-demo]');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var o=f.querySelector('.ok');if(o){o.classList.add('show');}});}
})();
