function closeQuick(){let q=$('#quickGlass'),b=$('#quickToggle');q.classList.remove('open');b.setAttribute('aria-expanded','false')}
$('#quickToggle').onclick=()=>{let q=$('#quickGlass'),b=$('#quickToggle'),open=!q.classList.contains('open');q.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open))};
document.addEventListener('click',e=>{if(!e.target.closest('#masthead'))closeQuick()});
applyAppearance();


function setMastLogo(){
 const image=$('#mastLogoImage'), fallback=$('#mastLogoFallback');
 const src=db.buildingInfo?.logo||'';
 image.style.display=src?'block':'none';
 fallback.style.display=src?'none':'block';
 if(src) image.src=src; else image.removeAttribute('src');
}
$('#mastLogoButton').onclick=()=>$('#mastLogoFile').click();
$('#mastLogoFile').onchange=e=>{
 const file=e.target.files?.[0];
 if(!file)return;
 if(!file.type.startsWith('image/')){toast('فایل تصویری انتخاب کنید');return;}
 const reader=new FileReader();
 reader.onload=()=>{
  const img=new Image();
  img.onload=()=>{
   const scale=Math.min(1,360/Math.max(img.width,img.height));
   const c=document.createElement('canvas');
   c.width=Math.max(1,Math.round(img.width*scale));
   c.height=Math.max(1,Math.round(img.height*scale));
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);
   db.buildingInfo=db.buildingInfo||{};
   const old=db.buildingInfo.logo;
   db.buildingInfo.logo=c.toDataURL('image/jpeg',.8);
   try{save();setMastLogo();toast('تصویر سربرگ ذخیره شد');}
   catch(err){if(old===undefined)delete db.buildingInfo.logo;else db.buildingInfo.logo=old;toast('فضای ذخیره‌سازی کافی نیست');}
  };
  img.onerror=()=>toast('خواندن تصویر ناموفق بود');
  img.src=reader.result;
 };
 reader.readAsDataURL(file);
 e.target.value='';
};
setMastLogo();
