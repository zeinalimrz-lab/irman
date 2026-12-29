(function () {
    "use strict";
function sortUnitsByNo(arr){return [...arr].sort((a,b)=>{const x=String(a.no??'').match(/\d+/),y=String(b.no??'').match(/\d+/);const nx=x?Number(x[0]):Infinity,ny=y?Number(y[0]):Infinity;return nx-ny||String(a.no??'').localeCompare(String(b.no??''),'fa');});}
function unitTable(arr){
 arr=sortUnitsByNo(arr);
 if(!arr.length)return '<div class="empty">هنوز واحدی ثبت نشده است.</div>';
 return `<div class="tablewrap"><table><thead><tr><th>واحد</th><th>طبقه</th><th>متراژ</th><th>مالک</th><th>ساکن</th><th>نفرات</th><th>وضعیت سکونت</th><th>پارکینگ</th><th>انباری</th><th>عملیات</th></tr></thead><tbody>${arr.map(u=>{
 const status=u.status||'مالک';
 const statusLabel=status==='مستأجر'?'مستأجرنشین':status==='خالی'?'خالی':status==='ساکن'?'ساکن':'مالک‌نشین';
 const statusClass=status==='خالی'?'gray':status==='مستأجر'?'':'';
 return `<tr><td><strong>${esc(u.no||'—')}</strong></td><td>${esc(u.floor||'—')}</td><td>${esc(u.area||'—')}</td><td>${esc(u.owner||'—')}</td><td>${esc(u.resident||'—')}</td><td>${esc(u.people??'۰')}</td><td><span class="tag ${statusClass}">${statusLabel}</span></td><td>${esc(u.parking||'ندارد')}</td><td>${esc(u.storage||'ندارد')}</td><td><div class="unit-actions"><div class="unit-actions-desktop"><button class="btn light" onclick="viewUnit('${u.id}')">پرونده</button><button class="btn light" onclick="editUnit('${u.id}')">ویرایش</button><button class="btn danger" onclick="deleteUnit('${u.id}')">حذف</button></div><details class="unit-actions-mobile"><summary aria-label="عملیات واحد" onclick="event.stopPropagation()"><span>⋮</span></summary><div class="unit-actions-menu"><button onclick="viewUnit('${u.id}')">پرونده</button><button onclick="editUnit('${u.id}')">ویرایش</button><button class="delete" onclick="deleteUnit('${u.id}')">حذف</button></div></details></div></td></tr>`;
 }).join('')}</tbody></table></div><div class="irman-unit-mobile-list">${arr.map(u=>`<div class="irman-unit-mobile-row" onclick="viewUnit('${u.id}')"><strong class="irman-unit-mobile-no">واحد ${esc(u.no||'—')}</strong><span class="irman-unit-mobile-name">${esc(u.resident||u.owner||'—')}</span><span class="irman-unit-mobile-count">${esc(u.people??'۰')} نفر</span><span class="irman-unit-mobile-status">${u.status==='مستأجر'?'مستأجرنشین':u.status==='خالی'?'خالی':'مالک‌نشین'}</span><details class="unit-actions-mobile" onclick="event.stopPropagation()"><summary aria-label="عملیات واحد" onclick="event.stopPropagation()"><span>⋮</span></summary><div class="unit-actions-menu"><button onclick="event.stopPropagation();this.closest('details').open=false;editUnit('${u.id}')">ویرایش</button><button class="delete" onclick="event.stopPropagation();this.closest('details').open=false;deleteUnit('${u.id}')">حذف</button></div></details></div>`).join('')}</div>`;
}
function openUnit(id){
 let u=db.units.find(x=>x.id===id)||{};
 const oldStatus=u.status||'';
 const status=['مالک','مستأجر','خالی'].includes(oldStatus)?oldStatus:(oldStatus==='ساکن'?'ساکن':'مالک');
 openModal(id?'ویرایش پرونده واحد':'ثبت واحد جدید',`
 <form id="unitForm">
  <div class="formgrid">
   <div class="field"><label>شماره واحد *</label><input name="no" required value="${esc(u.no||'')}"></div>
   <div class="field"><label>طبقه</label><input name="floor" value="${esc(u.floor||'')}"></div>
   <div class="field"><label>نام مالک</label><input name="owner" value="${esc(u.owner||'')}"></div>
   <div class="field"><label>شماره تماس مالک</label><input name="ownerPhone" type="text" inputmode="tel" value="${esc(u.ownerPhone||u.phone||'')}" placeholder="امکان ثبت چند شماره با ویرگول"></div>
   <div class="field"><label>نام ساکن / مستأجر</label><input name="resident" value="${esc(u.resident||'')}"></div>
   <div class="field"><label>شماره تماس مستأجر</label><input name="tenantPhone" type="text" inputmode="tel" value="${esc(u.tenantPhone||'')}"></div>
   <div class="field"><label>تاریخ ورود ساکن</label><input class="date-input" name="moveInDate" type="text" readonly value="${esc(displayDate(u.moveInDate))}" placeholder="مثلاً ۱۴۰۵/۰۹/۰۱"></div>
   <div class="field"><label>تاریخ خروج ساکن</label><input class="date-input" name="moveOutDate" type="text" readonly value="${esc(displayDate(u.moveOutDate))}" placeholder="مثلاً ۱۴۰۶/۰۹/۰۱"></div>
   <div class="field"><label>وضعیت واحد</label><select name="status">
    <option value="مالک" ${status==='مالک'?'selected':''}>مالک‌نشین</option>
    <option value="مستأجر" ${status==='مستأجر'?'selected':''}>مستأجرنشین</option>
    <option value="خالی" ${status==='خالی'?'selected':''}>خالی</option>
    <option value="ساکن" ${status==='ساکن'?'selected':''}>ساکن (اطلاعات قبلی)</option>
   </select></div>
   <div class="field"><label>متراژ (مترمربع)</label><input name="area" type="number" min="0" step="0.01" value="${esc(u.area||'')}"></div>
   <div class="field"><label>تعداد نفرات</label><input name="people" type="number" min="0" step="1" value="${esc(u.people??'')}"></div>
   <div class="field"><label>شماره پارکینگ</label><input name="parking" value="${esc(u.parking||'')}" placeholder="مثلاً ۱۲ یا ۱۲-۱۳"></div>
   <div class="field"><label>تعداد پارکینگ</label><input name="parkingCount" type="number" min="0" step="1" value="${esc(u.parkingCount??'')}"></div>
   <div class="field"><label>شماره انباری</label><input name="storage" value="${esc(u.storage||'')}"></div>
   <div class="field"><label>کد پستی</label><input name="postalCode" type="text" inputmode="numeric" value="${esc(u.postalCode||'')}"></div>
   <div class="field full"><label>توضیحات</label><textarea name="notes" rows="2">${esc(u.notes||'')}</textarea></div>
  </div>
  <div class="actions">
   <button class="btn gold">ذخیره پرونده</button>
   <button type="button" class="btn light" onclick="closeModal()">انصراف</button>
  </div>
 </form>`);
 $('#unitForm').onsubmit=e=>{
  e.preventDefault();
  let obj=Object.fromEntries(new FormData(e.target).entries());obj.moveInDate=storeDate(obj.moveInDate);obj.moveOutDate=storeDate(obj.moveOutDate);
  obj.phone=obj.ownerPhone||u.phone||'';
  obj.area=obj.area||'';
  obj.people=obj.people===''?'0':obj.people;
  obj.parkingCount=obj.parkingCount||'0';
  if(id){
   const before={...u};
   const changes=unitHistoryFields().filter(([key])=>String(before[key]??'')!==String(obj[key]??'')).map(([key,label])=>({label,before:before[key]||'—',after:obj[key]||'—'}));
   Object.assign(u,obj);
   if(!Array.isArray(u.history))u.history=[];
   if(changes.length)u.history.push({at:new Date().toISOString(),action:'ویرایش پرونده',data:{...obj},changes});
  }else{
   const fresh={id:crypto.randomUUID(),...obj};
   fresh.history=[{at:new Date().toISOString(),action:'ثبت اولیه',data:{...obj}}];
   db.units.push(fresh);
  }
  save();closeModal();render();toast('پرونده واحد ذخیره شد.');
 };
}function unitHistoryFields(){
 return [
 ['no','شماره واحد'],['floor','طبقه'],['owner','نام مالک'],
 ['ownerPhone','تلفن مالک'],['resident','نام ساکن'],
 ['tenantPhone','تلفن مستأجر'],['moveInDate','تاریخ ورود'],
 ['moveOutDate','تاریخ خروج'],['status','وضعیت سکونت'],
 ['area','متراژ'],['people','تعداد نفرات'],
 ['parking','شماره پارکینگ'],['parkingCount','تعداد پارکینگ'],
 ['storage','شماره انباری'],['postalCode','کد پستی'],['notes','توضیحات']
 ];
}
function unitHistoryValue(key,value){
 if(value===undefined||value===null||String(value)==='')return '—';
 if(key==='status')return value==='مستأجر'?'مستأجرنشین':value==='مالک'?'مالک‌نشین':String(value);
 if(key==='moveInDate'||key==='moveOutDate')return displayDate(value)||String(value);
 if(key==='area')return String(value)+' مترمربع';
 return String(value);
}
function unitHistoryDetails(history){
 let previous=null;
 return (Array.isArray(history)?history:[]).map(item=>{
  const data=item&&item.data&&typeof item.data==='object'?item.data:{};
  const changes=[];
  if(previous){
   unitHistoryFields().forEach(([key,label])=>{
    if(!Object.prototype.hasOwnProperty.call(data,key))return;
    if(!Object.prototype.hasOwnProperty.call(previous,key))return;
    const before=previous[key]??'';
    const after=data[key]??'';
    if(String(before)!==String(after)){
     changes.push({
      label,
      before:unitHistoryValue(key,before),
      after:unitHistoryValue(key,after)
     });
    }
   });
  }
  previous={...data};
  return {...item,displayChanges:changes};
 });
}
function viewUnit(id){
 const u=db.units.find(x=>x.id===id);
 if(!u)return toast('واحد پیدا نشد.');

 const rows=[
 ['شماره واحد',u.no],['نام مالک',u.owner],
 ['نام ساکن / مستأجر',u.resident],
 ['وضعیت سکونت',u.status==='مستأجر'?'مستأجرنشین':u.status==='خالی'?'خالی':u.status==='ساکن'?'ساکن':'مالک‌نشین'],
 ['تعداد نفرات',u.people],['طبقه',u.floor],
 ['متراژ',u.area?u.area+' مترمربع':'—'],
 ['تلفن مالک',u.ownerPhone||u.phone],['تلفن مستأجر',u.tenantPhone],
 ['تاریخ ورود ساکن',displayDate(u.moveInDate)],
 ['تاریخ خروج ساکن',displayDate(u.moveOutDate)],
 ['شماره پارکینگ',u.parking],['تعداد پارکینگ',u.parkingCount],
 ['شماره انباری',u.storage],['کد پستی',u.postalCode],['توضیحات',u.notes]
 ];

 const rowsHtml=rows.map(([k,v])=>
  `<div class="irman-profile-row"><span>${k}</span><strong>${esc(v??'—')}</strong></div>`
 ).join('');

 const history=unitHistoryDetails(u.history||[]).reverse();
 const historyHtml=history.map(item=>{
  const changes=item.displayChanges||[];
  const changesHtml=changes.length?changes.map(c=>
   `<div class="irman-history-change"><span>${esc(c.label)}</span><div><del>${esc(c.before)}</del><b>←</b><strong>${esc(c.after)}</strong></div></div>`
  ).join(''):'<div class="irman-history-empty">ثبت اولیه پرونده یا سابقه بدون تغییر قابل مقایسه</div>';

  return `<article class="irman-history-item irman-history-one-line">
   <strong class="irman-history-action">${esc(item.action||'ویرایش پرونده')}</strong>
   <div class="irman-history-changes">${changesHtml}</div>
   <small class="irman-history-date">${esc(item.at?new Date(item.at).toLocaleString('fa-IR'):'—')}</small>
  </article>`;
 }).join('');

 const body=`<div class="irman-unit-profile">
  <div class="irman-profile-heading">
   <span>پرونده اختصاصی واحد</span>
   <strong>واحد ${esc(u.no||'—')}</strong>
  </div>
  <div class="irman-profile-rows">${rowsHtml}</div>
  <section class="irman-profile-history">
   <div class="irman-profile-history-title">
    <span>تاریخچه تغییرات</span>
    <small>${history.length} سابقه</small>
   </div>
   ${historyHtml||'<div class="empty">هنوز سابقه‌ای ثبت نشده است.</div>'}
  </section>
  <div class="irman-profile-actions">
   <button class="btn light" onclick="closeModal()">بستن</button>
   <button class="btn gold" onclick="openUnit('${u.id}')">ویرایش پرونده</button>
  </div>
 </div>`;

 openModal('پرونده واحد '+esc(u.no),body);
}function editUnit(id){openUnit(id)}function deleteUnit(id){if(confirm('این واحد حذف شود؟')){db.units=db.units.filter(x=>x.id!==id);save();render();toast('واحد حذف شد.')}}
    Object.assign(window, {
        sortUnitsByNo, unitTable, openUnit,
        unitHistoryFields, unitHistoryValue,
        unitHistoryDetails, viewUnit, editUnit, deleteUnit
    });
})();
