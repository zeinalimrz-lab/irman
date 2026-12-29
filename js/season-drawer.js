
(function(){
 const art=document.getElementById('irmanSeasonArt');
 const home=document.getElementById('irmanSeasonHome');
 const sidebar=document.querySelector('.sidebar');
 const bottom=sidebar&&sidebar.querySelector('.side-bottom');
 if(!art||!home||!sidebar||!bottom)return;
 const mq=window.matchMedia('(max-width:950px)');
 function place(){
  if(mq.matches){
   if(art.parentNode!==sidebar)sidebar.insertBefore(art,bottom);
  }else if(home.parentNode&&art.parentNode!==home.parentNode){
   home.parentNode.insertBefore(art,home.nextSibling);
  }
 }
 place();
 if(mq.addEventListener)mq.addEventListener('change',place);
 else mq.addListener(place);
})();
