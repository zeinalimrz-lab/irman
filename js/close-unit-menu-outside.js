
document.addEventListener('click',function(e){
 document.querySelectorAll('.unit-actions-mobile[open]').forEach(function(menu){
  if(!menu.contains(e.target)) menu.open=false;
 });
});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){
  document.querySelectorAll('.unit-actions-mobile[open]').forEach(function(menu){menu.open=false;});
 }
});
