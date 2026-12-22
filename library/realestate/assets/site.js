document.documentElement.classList.add('js');
(function(){
  var nav=document.querySelector('.nav');
  var hero=document.querySelector('.hero');
  function onScroll(){ if(!nav) return; var t=hero?hero.offsetHeight-90:40; nav.classList.toggle('nav--solid', window.scrollY>t); }
  onScroll(); window.addEventListener('scroll',onScroll,{passive:true});
  document.querySelectorAll('[data-filter]').forEach(function(f){
    f.addEventListener('change',apply); f.addEventListener('input',apply);
  });
  function apply(){
    var cards=[].slice.call(document.querySelectorAll('[data-card]'));
    var vals={};
    document.querySelectorAll('[data-filter]').forEach(function(f){vals[f.dataset.filter]=(f.value||'').trim();});
    var n=0;
    cards.forEach(function(c){
      var ok=true;
      Object.keys(vals).forEach(function(k){
        var v=vals[k]; if(!v) return;
        var have=(c.dataset[k]||'');
        if(k==='q'){ if(c.dataset.text.toLowerCase().indexOf(v.toLowerCase())<0) ok=false; }
        else if(have!==v) ok=false;
      });
      c.style.display=ok?'':'none'; if(ok)n++;
    });
    var cnt=document.querySelector('.filters .count'); if(cnt) cnt.textContent=n+' نتيجة';
  }
  var g=document.querySelector('.gmain img');
  document.querySelectorAll('.gthumbs button').forEach(function(b){
    b.addEventListener('click',function(){ if(g){g.src=b.dataset.src;} });
  });

  var y=document.querySelector('[data-year]'); if(y) y.textContent=new Date().getFullYear();
})();
