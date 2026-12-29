$('#todayText').textContent=jalaliDate(new Date());
if('serviceWorker' in navigator && location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
render();
$('#brandBuildingName').textContent=db.buildingName||'مدیریت ساختمان';$('#mastBuildingName').textContent=db.buildingName||'ایرمان';
if(!db.buildingName)$('#onboard').classList.add('show');
$('#onboardForm').onsubmit=e=>{e.preventDefault();let n=$('#firstBuildingName').value.trim();if(!n)return;db.buildingName=n;save();$('#brandBuildingName').textContent=n;$('#mastBuildingName').textContent=n;$('#onboard').classList.remove('show');render();toast('ساختمان ثبت شد؛ خوش آمدید.')};
initializeSecurityLock();
