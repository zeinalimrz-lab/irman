function closeSidebar(){const s=$('.sidebar'),b=$('#sidebarBackdrop');s.classList.remove('open');b.classList.remove('open');document.body.classList.remove('menu-open');$('#menuBtn').setAttribute('aria-expanded','false')}
function openSidebar(){const s=$('.sidebar'),b=$('#sidebarBackdrop');s.classList.add('open');b.classList.add('open');document.body.classList.add('menu-open');$('#menuBtn').setAttribute('aria-expanded','true')}
function go(p){current=p;document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===p));$('#pageTitle').textContent=pages[p];closeSidebar();render()}

document.addEventListener('DOMContentLoaded',()=>{const menuBtn=document.querySelector('#menuBtn');if(menuBtn)menuBtn.addEventListener('click',openSidebar);});
