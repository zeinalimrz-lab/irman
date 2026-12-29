

const pages={dashboard:'داشبورد',units:'واحدها و ساکنان',finance:'امور مالی',maintenance:'تعمیرات و نگهداری',reports:'گزارش‌ها',settings:'تنظیمات ساختمان'};
let current='dashboard';
document.querySelectorAll('.nav button').forEach(b=>b.onclick=()=>go(b.dataset.page));
$('#sidebarBackdrop').onclick=closeSidebar;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar()});
function render(){
let v=$('#view');
if(current==='dashboard'){
 window.Irman.Dashboard.render(db,{
  '$': $,
  fa: fa,
  money: money,
  esc: esc,
  sortUnitsByNo: sortUnitsByNo
 });
}
if(current==='units'){v.innerHTML=`<div class="welcome"><div><h2>واحدها و ساکنان</h2><p>پارکینگ و انباری در پرونده هر واحد ثبت می‌شود.</p></div><button class="btn gold" onclick="openUnit()">＋ ثبت واحد</button></div><div class="panel"><div class="panelhead"><h3>فهرست واحدها</h3><span class="muted">${fa(db.units.length)} واحد</span></div>${unitTable(db.units)}</div>`}
if(current==='finance'){let inc=db.transactions.filter(x=>x.type==='income').reduce((a,x)=>a+x.amount,0),out=db.transactions.filter(x=>x.type==='expense').reduce((a,x)=>a+x.amount,0);v.innerHTML=`<div class="welcome finance-welcome"><div><h2>امور مالی</h2><p>ثبت اولیه دریافت‌ها و پرداخت‌ها</p></div><button class="btn gold" onclick="openTransaction()">＋ ثبت تراکنش</button></div><div class="stats finance-stats"><div class="stat"><div class="label">درآمد</div><div class="value">${money(inc)}</div></div><div class="stat"><div class="label">هزینه</div><div class="value">${money(out)}</div></div><div class="stat"><div class="label">مانده</div><div class="value">${money(inc-out)}</div></div><div class="stat"><div class="label">تعداد تراکنش</div><div class="value">${fa(db.transactions.length)}</div></div></div><div class="panel finance-panel"><div class="panelhead"><h3>دفتر تراکنش‌ها</h3><span class="finance-ledger-count">سوابق دریافت و پرداخت</span></div>${transactionTable([...db.transactions].reverse(),'finance-ledger')}</div>`}
if(current==='maintenance'){v.innerHTML=`<div class="welcome"><div><h2>تعمیرات و نگهداری</h2><p>ثبت درخواست‌ها و سوابق رسیدگی</p></div><button class="btn gold" onclick="openMaintenance()">＋ ثبت مورد</button></div><div class="panel"><div class="panelhead"><h3>فهرست موارد</h3></div>${maintenanceTable([...db.maintenance].reverse())}</div>`}
if(current==='reports'){window.Irman.Reports.render(db,{'$':$,fa:fa,esc:esc})}
if(current==='settings'){
 const cards=[
 ['building','⌂','مشخصات ساختمان','نام، نشانی و اطلاعات ساختمان'],
 ['manager','♙','مدیر ساختمان','نام، شماره تماس و مشخصات مدیر'],
 ['messenger','✉','ارتباط با پیام‌رسان','انتخاب پیام‌رسان و مقصد گروه'],
 ['notifications','♧','اعلان‌ها و اطلاع‌رسانی','تنظیم اعلان‌ها و دریافت پیام‌ها'],
 ['documents','▤','ثبت اطلاعات و پیوست‌ها','مدیریت مدارک، تصاویر و فایل‌ها'],
 ['users','♧','کاربران و دسترسی‌ها','مدیریت اعضا و سطح دسترسی'],
 ['backup','▣','پشتیبان‌گیری و بازیابی','ذخیره و انتقال اطلاعات'],
 ['appearance','◐','ظاهر و نمایش','پوسته، رنگ و تنظیمات صفحه'],
 ['security','◇','امنیت و حریم خصوصی','رمز عبور و حفاظت اطلاعات']
 ];
 v.innerHTML=`<div class="settings-home">
 <div class="settings-heading"><div><h2>تنظیمات</h2><p>مدیریت و شخصی‌سازی ایرمان</p></div><div class="settings-heading-icon">⚙</div></div>
 <div class="settings-group"><div class="settings-group-title">ساختمان من</div>
 <div class="settings-list">${cards.map(c=>`<button class="settings-item" onclick="openSettingsSection('${c[0]}')"><span class="settings-icon">${c[1]}</span><span class="settings-item-text"><b>${c[2]}</b><small>${c[3]}</small></span><span class="settings-arrow">‹</span></button>`).join('')}</div>
 </div></div>`;
}
}

function openSettingsSection(key){
 const sections={
  building:['مشخصات ساختمان','مدیریت نام و مشخصات ساختمان'],
  manager:['مدیر ساختمان','اطلاعات تماس و مشخصات مدیر'],
  messenger:['ارتباط با پیام‌رسان','تنظیم مقصد و روش ارتباط با گروه'],
  notifications:['اعلان‌ها و اطلاع‌رسانی','مدیریت نحوه اطلاع‌رسانی'],
  documents:['ثبت اطلاعات و پیوست‌ها','مدیریت مدارک و فایل‌های ساختمان'],
  users:['کاربران و دسترسی‌ها','مدیریت کاربران نرم‌افزار'],
  backup:['پشتیبان‌گیری و بازیابی','مدیریت نسخه‌های پشتیبان اطلاعات'],
  appearance:['ظاهر و نمایش','شخصی‌سازی ظاهر نرم‌افزار'],
  security:['امنیت و حریم خصوصی','تنظیمات حفاظت از اطلاعات']
 };
 const item=sections[key];
 if(!item)return;
  if(key==='security'){
  window.Irman.Settings.Security.render();
  return;
}if(key==='documents'){
  window.Irman.Settings.Documents.render();
  return;
 }if(key==='backup'){
  window.Irman.Settings.Backup.render();
  return;
}if(key==='users'){
  window.Irman.Settings.Users.render();
  return;
 }if(key==='notifications'){
  window.Irman.Settings.Notifications.render();
  return;
}if(key==='appearance'){
 const a=db.appearance||{};
 $('#view').innerHTML=`<div class="settings-detail">
 <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
 <div class="settings-detail-card appearance-card">
 <h2>ظاهر و نمایش</h2>
 <p>پوسته و شیوه نمایش نرم‌افزار را شخصی‌سازی کنید.</p>
 <form id="appearanceForm">
 <div class="formgrid">
 <div class="field full"><label>پوسته نرم‌افزار</label><select name="theme">
<option value="auto" ${(!a.season||a.season==='auto')&&(!a.theme||a.theme==='auto')?'selected':''}>فصلی خودکار</option>
<option value="classic" ${a.theme==='classic'?'selected':''}>کلاسیک</option>
<option value="luxury" ${a.theme==='luxury'?'selected':''}>لوکس</option>
<option value="nature" ${a.theme==='nature'?'selected':''}>طبیعت</option>
<option value="ocean" ${a.theme==='ocean'?'selected':''}>اقیانوسی</option>
<option value="spring" ${a.season==='spring'?'selected':''}>بهار</option>
<option value="summer" ${a.season==='summer'?'selected':''}>تابستان</option>
<option value="autumn" ${a.season==='autumn'?'selected':''}>پاییز</option>
<option value="winter" ${a.season==='winter'?'selected':''}>زمستان</option>
</select></div>
<div class="field"><label>حالت نمایش</label><select name="mode">
 <option value="light" ${!a.mode||a.mode==='light'?'selected':''}>روشن</option>
 <option value="dark" ${a.mode==='dark'?'selected':''}>تیره</option>
 </select></div>
 <div class="field"><label>فونت</label><select name="font">
 <option value="default" ${!a.font||a.font==='default'?'selected':''}>پیش‌فرض سیستم</option>
 <option value="shabnam" ${a.font==='shabnam'?'selected':''}>شبنم</option>
 </select></div>
 <div class="field">
<label>اندازه نوشته <output id="fontSizeValue">${Number(a.fontSize)||14} px</output></label>
<input type="range" name="fontSize" min="12" max="20" step="1" value="${Number(a.fontSize)||14}" oninput="previewAppearanceControl(this)">
</div>
 <div class="field">
<label>گردی کارت‌ها <output id="radiusValue">${Number(a.radius)||18} px</output></label>
<input type="range" name="radius" min="8" max="30" step="1" value="${Number(a.radius)||18}" oninput="previewAppearanceControl(this)">
</div>
 <div class="field"><label>تراکم نمایش</label><select name="density">
 <option value="comfortable" ${!a.density||a.density==='comfortable'?'selected':''}>استاندارد</option>
 <option value="compact" ${a.density==='compact'?'selected':''}>فشرده</option>
 </select></div>
 </div>
 <div class="appearance-preview"><span class="appearance-preview-dot"></span><div><b>پیش‌نمایش ایرمان</b><small>تغییرات پس از ذخیره اعمال می‌شوند.</small></div></div>
 <div class="actions">
 <button type="submit" class="btn gold">ذخیره تنظیمات ظاهری</button>
 <button type="button" class="btn light" onclick="resetAppearance()">بازگشت به پیش‌فرض</button>
 </div>
 </form>
 <div class="settings-coming">تغییر فصل بر اساس تقویم شمسی انجام می‌شود. برای استفاده واقعی از شبنم، فایل فونت باید در پوشه fonts موجود باشد.</div>
 </div></div>`;
 $('#appearanceForm').onsubmit=saveAppearance;
 return;
}
if(key==='messenger'){
  window.Irman.Settings.Messenger.render();
  return;
}if(key==='manager'){
  window.Irman.Settings.Manager.render();
  return;
 } if(key==='building'){
   window.Irman.Settings.Building.render();
   return;
  }
 $('#view').innerHTML=`<div class="settings-detail">
 <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
 <div class="settings-detail-card"><h2>${item[0]}</h2><p>${item[1]}</p>
 <div class="settings-coming">ساختار این بخش آماده شده است. امکانات داخلی آن در مرحله بعد تکمیل می‌شود.</div>
 </div></div>`;
}




