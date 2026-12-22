document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{
 const u=document.querySelector('.nav ul');
 u.style.cssText = u.style.display==='flex' ? '' : 'display:flex;position:absolute;top:100%;right:0;left:0;background:#f8f2ec;flex-direction:column;gap:1rem;padding:1.4rem 5vw;border-bottom:1px solid #e2d9cf';
}));
