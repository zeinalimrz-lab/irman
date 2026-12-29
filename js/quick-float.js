
(function(){
 const b=document.getElementById('quickToggle');
 const q=document.getElementById('quickGlass');
 if(!b||!q)return;
 document.body.appendChild(q);
 b.onclick=function(){
   const opening=!q.classList.contains('open');
   if(opening){
     const r=b.getBoundingClientRect();
     const w=Math.min(360,window.innerWidth-24);
     q.style.left=Math.max(12,Math.min(r.left,window.innerWidth-w-12))+'px';
     q.style.top=Math.min(r.bottom+10,window.innerHeight-100)+'px';
   }
   q.classList.toggle('open',opening);
   b.setAttribute('aria-expanded',String(opening));
 };
})();
