document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{
 const u=document.querySelector('.nav ul');
 u.style.cssText = u.style.display==='flex' ? '' : 'display:flex;position:absolute;top:78px;right:0;left:0;background:#fbfdfc;flex-direction:column;gap:1rem;padding:1.3rem 5vw;border-bottom:1px solid #dbe7e3';
}));
