const PIN_ITERATIONS=210000;
function bytesToHex(bytes){return Array.from(bytes).map(b=>b.toString(16).padStart(2,'0')).join('')}
function hexToBytes(hex){return new Uint8Array((hex.match(/.{2}/g)||[]).map(x=>parseInt(x,16)))}
async function derivePinHash(pin,saltHex,iterations=PIN_ITERATIONS){
 if(!crypto.subtle)throw new Error('مرورگر از رمزنگاری امن پشتیبانی نمی‌کند.');
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:hexToBytes(saltHex),iterations,hash:'SHA-256'},key,256);
 return bytesToHex(new Uint8Array(bits));
}
async function verifySecurityPin(pin){
 const s=db.security||{};
 if(!s.enabled||!s.hash||!s.salt)return false;
 const hash=await derivePinHash(pin,s.salt,s.iterations||PIN_ITERATIONS);
 return hash===s.hash;
}
function normalizedPin(value){return toEn(value).replace(/[^\d]/g,'')}
async function saveSecurityPin(e){
 e.preventDefault();
 const form=e.target;
 const currentPin=normalizedPin(form.elements.currentPin?.value||'');
 const pin=normalizedPin(form.elements.newPin.value);
 const confirmPin=normalizedPin(form.elements.confirmPin.value);
 try{
  if(db.security?.enabled && !(await verifySecurityPin(currentPin))){
   toast('رمز فعلی صحیح نیست.');return;
  }
  if(!/^\d{4,8}$/.test(pin)){toast('رمز باید ۴ تا ۸ رقم باشد.');return}
  if(pin!==confirmPin){toast('تکرار رمز با رمز جدید مطابقت ندارد.');return}
  const salt=new Uint8Array(16);
  crypto.getRandomValues(salt);
  const saltHex=bytesToHex(salt);
  const hash=await derivePinHash(pin,saltHex);
  db.security={enabled:true,salt:saltHex,hash,iterations:PIN_ITERATIONS,updatedAt:new Date().toISOString()};
  save();
  openSettingsSection('security');
  toast('قفل عددی با موفقیت فعال شد.');
 }catch(err){toast(err.message||'ذخیره رمز انجام نشد.')}
}
async function disableSecurityPin(e){
 e.preventDefault();
 const pin=normalizedPin(e.target.elements.disablePin.value);
 try{
  if(!(await verifySecurityPin(pin))){toast('رمز فعلی صحیح نیست.');return}
  db.security={enabled:false};
  save();
  openSettingsSection('security');
  toast('قفل برنامه غیرفعال شد.');
 }catch(err){toast(err.message||'غیرفعال‌سازی انجام نشد.')}
}
async function unlockSecurity(e){
 e.preventDefault();
 const input=e.target.elements.unlockPin;
 const message=document.getElementById('securityLockMessage');
 try{
  const pin=normalizedPin(input.value);
  if(!(await verifySecurityPin(pin))){
   message.textContent='رمز واردشده صحیح نیست.';
   input.value='';input.focus();return;
  }
  document.getElementById('securityLock').classList.remove('show');
  input.value='';
  message.textContent='';
 }catch(err){message.textContent=err.message||'بررسی رمز ممکن نیست.'}
}
function initializeSecurityLock(){
 const overlay=document.getElementById('securityLock');
 if(!overlay)return;
 document.getElementById('securityLockForm').onsubmit=unlockSecurity;
 if(db.security?.enabled){
  overlay.classList.add('show');
  setTimeout(()=>document.getElementById('securityUnlockPin').focus(),100);
 }
}
