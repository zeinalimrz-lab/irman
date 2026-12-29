(function (I) {
    "use strict";

function saveBuildingSettings(e){
 e.preventDefault();
 const data=Object.fromEntries(new FormData(e.target));
 db.buildingName=data.buildingName.trim();
 db.buildingInfo={
  address:(data.address||'').trim(),
  floors:Number(data.floors)||0,
  unitCount:Number(data.unitCount)||0,
  description:(data.description||'').trim()
 };
 save();
 $('#brandBuildingName').textContent=db.buildingName||'مدیریت ساختمان';
 $('#mastBuildingName').textContent=db.buildingName||'ایرمان';
 render();
 toast('مشخصات ساختمان ذخیره شد.');
}
function saveDocumentEntry(e){
 e.preventDefault();
 const f=e.target;
 const file=f.elements.attachment.files[0];
 if(file && file.size>1024*1024){
  toast('حجم فایل باید حداکثر یک مگابایت باشد.');
  return;
 }
 const addRecord=fileData=>{
  db.documents=db.documents||[];
  db.documents.unshift({
   title:f.elements.title.value.trim(),
   category:f.elements.category.value,
   description:f.elements.description.value.trim(),
   fileName:file?file.name:'',
   fileData:fileData||'',
   date:iso(new Date())
  });
  try{
   save();
   openSettingsSection('documents');
   toast('اطلاعات با موفقیت ثبت شد.');
  }catch(err){
   db.documents.shift();
   toast('فضای ذخیره‌سازی کافی نیست.');
  }
 };
 if(file){
  const reader=new FileReader();
  reader.onload=()=>addRecord(reader.result);
  reader.onerror=()=>toast('خواندن فایل با خطا مواجه شد.');
  reader.readAsDataURL(file);
 }else{
  addRecord('');
 }
}

function deleteDocumentEntry(index){
 if(!confirm('این اطلاعات و پیوست آن حذف شود؟'))return;
 db.documents=db.documents||[];
 db.documents.splice(index,1);
 save();
 openSettingsSection('documents');
 toast('اطلاعات حذف شد.');
}
function saveAppUser(e){
 e.preventDefault();
 const f=e.target;
 const permissions=[...f.querySelectorAll('input[name="permissions"]:checked')].map(x=>x.value);
 db.appUsers=db.appUsers||[];
 db.appUsers.push({
  name:f.elements.name.value.trim(),
  phone:f.elements.phone.value.trim(),
  role:f.elements.role.value,
  permissions:permissions
 });
 save();
 openSettingsSection('users');
 toast('کاربر ثبت شد.');
}

function deleteAppUser(index){
 if(!confirm('این کاربر حذف شود؟'))return;
 db.appUsers=db.appUsers||[];
 db.appUsers.splice(index,1);
 save();
 openSettingsSection('users');
 toast('کاربر حذف شد.');
}
function saveNotificationSettings(e){
 e.preventDefault();
 const f=e.target;
 db.notifications={
  payments:f.elements.payments.checked,
  debts:f.elements.debts.checked,
  maintenance:f.elements.maintenance.checked,
  announcements:f.elements.announcements.checked,
  reminders:f.elements.reminders.checked
 };
 save();
 render();
 toast('تنظیمات اعلان‌ها ذخیره شد.');
}
function saveManagerSettings(e){
 e.preventDefault();
 const data=Object.fromEntries(new FormData(e.target));
 db.managerInfo={
  name:(data.name||'').trim(),
  phone:(data.phone||'').trim(),
  managerId:(data.managerId||'').trim(),
  email:(data.email||'').trim(),
  notes:(data.notes||'').trim()
 };
 db.communication={
  ...(db.communication||{}),
  managerName:db.managerInfo.name,
  managerPhone:db.managerInfo.phone,
  managerId:db.managerInfo.managerId
 };
 save();
 render();
 toast('اطلاعات مدیر ساختمان ذخیره شد.');
}

function saveCommunicationSettings(e){
 e.preventDefault();
 const form=e.target;
 const data=Object.fromEntries(new FormData(form));
 const info=db.managerInfo||{};
 db.managerInfo={
  ...info,
  phone:(data.managerPhone||'').trim()
 };
 db.communication={
  ...(db.communication||{}),
  managerName:info.name||db.communication?.managerName||'',
  managerPhone:db.managerInfo.phone,
  managerId:info.managerId||db.communication?.managerId||'',
  messenger:data.platform||'bale',
  username:(data.username||'').trim().replace(/^@/,''),
  groupAddress:(data.groupAddress||'').trim(),
  groupId:(data.groupId||'').trim(),
  notifyManager:form.elements.notifyManager.checked,
  sendAttachments:form.elements.sendAttachments.checked
 };
 save();
 render();
 toast('تنظیمات پیام‌رسان ذخیره شد.');
}

    Object.assign(window, {
        saveBuildingSettings,
        saveDocumentEntry,
        deleteDocumentEntry,
        saveAppUser,
        deleteAppUser,
        saveNotificationSettings,
        saveManagerSettings,
        saveCommunicationSettings
    });
})(window.Irman = window.Irman || {});
