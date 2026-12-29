const TRANSFER_ITERATIONS=310000;

function toBase64(bytes){
 return btoa(String.fromCharCode(...new Uint8Array(bytes)));
}
function fromBase64(value){
 return Uint8Array.from(atob(value),c=>c.charCodeAt(0));
}
async function deriveTransferKey(password,salt,iterations){
 const material=await crypto.subtle.importKey(
  'raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveKey']
 );
 return crypto.subtle.deriveKey(
  {name:'PBKDF2',salt,iterations,hash:'SHA-256'},
  material,
  {name:'AES-GCM',length:256},
  false,
  ['encrypt','decrypt']
 );
}

async function exportData(){
 try{
  if(!crypto?.subtle)throw new Error('secure-context');
  const password=prompt('برای رمزگذاری بسته، یک رمز حداقل ۱۲ کاراکتری انتخاب کنید:');
  if(password===null)return;
  if(password.length<12){
   alert('رمز باید حداقل ۱۲ کاراکتر باشد.');
   return;
  }
  const confirmPassword=prompt('رمز را دوباره وارد کنید:');
  if(confirmPassword===null)return;
  if(password!==confirmPassword){
   alert('دو رمز واردشده یکسان نیستند.');
   return;
  }

  const pack={
   app:'building-manager',
   format:'irman-transfer',
   schema:4,
   exportedAt:new Date().toISOString(),
   building:db.buildingName||'',
   data:db
  };

  const salt=crypto.getRandomValues(new Uint8Array(16));
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await deriveTransferKey(password,salt,TRANSFER_ITERATIONS);
  const plain=new TextEncoder().encode(JSON.stringify(pack));
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,plain);

  const envelope={
   app:'building-manager',
   format:'irman-encrypted',
   version:1,
   cipher:'AES-256-GCM',
   kdf:'PBKDF2-SHA-256',
   iterations:TRANSFER_ITERATIONS,
   salt:toBase64(salt),
   iv:toBase64(iv),
   ciphertext:toBase64(encrypted)
  };

  const blob=new Blob([JSON.stringify(envelope)],{type:'application/vnd.irman+json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  const name=(db.buildingName||'ساختمان').replace(/[\\/:*?"<>|]/g,'-');
  a.href=url;
  a.download='Irman-'+name+'-'+iso(new Date())+'.irman';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
  toast('بسته رمزگذاری‌شده ایرمان آماده شد.');
 }catch(err){
  console.error(err);
  alert('ساخت بسته رمزگذاری‌شده ناموفق بود. برنامه را از نشانی امن محلی باز کنید.');
 }
}

function importData(e){
 const file=e.target.files?.[0];
 if(!file)return;

 const reader=new FileReader();
 reader.onload=async()=>{
  try{
   let pack=JSON.parse(reader.result);

   if(pack?.format==='irman-encrypted'){
    if(!crypto?.subtle)throw new Error('secure-context');
    if(pack.app!=='building-manager'||pack.cipher!=='AES-256-GCM'||pack.kdf!=='PBKDF2-SHA-256')throw new Error('format');

    const password=prompt('رمز بسته انتقال ایرمان را وارد کنید:');
    if(password===null)return;

    const key=await deriveTransferKey(
     password,
     fromBase64(pack.salt),
     Number(pack.iterations)
    );
    const decrypted=await crypto.subtle.decrypt(
     {name:'AES-GCM',iv:fromBase64(pack.iv)},
     key,
     fromBase64(pack.ciphertext)
    );
    pack=JSON.parse(new TextDecoder().decode(decrypted));
   }else if(pack?.format==='irman-transfer'||!pack?.format){
    // پشتیبانی از بسته‌های قدیمی و رمزگذاری‌نشده
   }else{
    throw new Error('format');
   }

   if(pack.app&&pack.app!=='building-manager')throw new Error('app');
   const data=pack.data||pack;
   if(!data||typeof data!=='object'||Array.isArray(data))throw new Error('data');
   if(!Array.isArray(data.units)||!Array.isArray(data.transactions)||!Array.isArray(data.maintenance))throw new Error('arrays');

   if(!confirm('اطلاعات فعلی این دستگاه با اطلاعات داخل بسته جایگزین می‌شود. قبل از ادامه، از اطلاعات فعلی نسخه پشتیبان داشته باشید. ادامه می‌دهید؟'))return;

   db={
    ...data,
    buildingName:data.buildingName||pack.building||'',
    units:data.units,
    transactions:data.transactions,
    maintenance:data.maintenance
   };
   save();
   $('#brandBuildingName').textContent=db.buildingName||'مدیریت ساختمان';
   $('#mastBuildingName').textContent=db.buildingName||'ایرمان';
   render();
   toast('اطلاعات بسته ایرمان بازیابی شد.');
  }catch(err){
   console.error(err);
   if(err.name==='OperationError'){
    alert('رمز بسته اشتباه است یا فایل آسیب دیده است. اطلاعات فعلی تغییر نکرد.');
   }else if(err.message==='secure-context'){
    alert('برای رمزگذاری و بازیابی، برنامه را از نشانی امن محلی باز کنید.');
   }else{
    alert('فایل معتبر نیست یا ساختار آن پشتیبانی نمی‌شود. اطلاعات فعلی تغییر نکرد.');
   }
  }finally{
   e.target.value='';
  }
 };
 reader.onerror=()=>alert('خواندن فایل با خطا مواجه شد.');
 reader.readAsText(file);
}