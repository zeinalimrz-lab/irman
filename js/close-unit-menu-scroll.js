
(function(){
 let closeMenus=function(){
  document.querySelectorAll('.unit-actions-mobile[open]').forEach(function(menu){menu.open=false;});
 };
 window.addEventListener('scroll',closeMenus,{passive:true,capture:true});
 document.addEventListener('touchmove',closeMenus,{passive:true});
})();
