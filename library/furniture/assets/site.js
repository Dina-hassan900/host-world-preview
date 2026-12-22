document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{
 const u=document.querySelector('.nav ul');
 u.style.cssText = u.style.display==='flex' ? '' : 'display:flex;position:absolute;top:84px;right:0;left:0;background:#f7f4ed;flex-direction:column;gap:1rem;padding:1.4rem 5vw;border-bottom:1px solid #e0d6c6';
}));
