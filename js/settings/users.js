(function(){
  window.Irman = window.Irman || {};
  window.Irman.Settings = window.Irman.Settings || {};
  window.Irman.Settings.Users = {
    render: function(){
      const users=db.appUsers||[];
      const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      $('#view').innerHTML=`<div class="settings-detail">
       <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
       <h2>کاربران و سطح دسترسی‌ها</h2>
       <p>تعریف کاربران و تعیین نقش و دسترسی‌های آن‌ها</p>
       <form id="appUserForm" style="margin-top:20px">
        <div class="field full">
         <label>نام و نام خانوادگی</label>
         <input name="name" required placeholder="نام کاربر">
        </div>
        <div class="field full">
         <label>شماره تماس</label>
         <input name="phone" type="tel" placeholder="شماره تماس">
        </div>
        <div class="field full">
         <label>نقش کاربر</label>
         <select name="role">
          <option value="manager">مدیر ساختمان</option>
          <option value="finance">مسئول مالی</option>
          <option value="resident">ساکن</option>
          <option value="maintenance">مسئول تعمیرات</option>
         </select>
        </div>
        <div class="field full">
         <label>دسترسی‌ها</label>
         <div style="display:flex;flex-direction:column;align-items:stretch;gap:12px;margin-top:10px">
          <label style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:9px;width:100%;cursor:pointer"><input style="width:18px;height:18px;min-width:18px;margin:0;flex:0 0 18px" type="checkbox" name="permissions" value="dashboard" checked><span>مشاهده داشبورد</span></label>
          <label style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:9px;width:100%;cursor:pointer"><input style="width:18px;height:18px;min-width:18px;margin:0;flex:0 0 18px" type="checkbox" name="permissions" value="units"><span>مدیریت واحدها</span></label>
          <label style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:9px;width:100%;cursor:pointer"><input style="width:18px;height:18px;min-width:18px;margin:0;flex:0 0 18px" type="checkbox" name="permissions" value="finance"><span>امور مالی</span></label>
          <label style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:9px;width:100%;cursor:pointer"><input style="width:18px;height:18px;min-width:18px;margin:0;flex:0 0 18px" type="checkbox" name="permissions" value="maintenance"><span>تعمیرات و نگهداری</span></label>
          <label style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:9px;width:100%;cursor:pointer"><input style="width:18px;height:18px;min-width:18px;margin:0;flex:0 0 18px" type="checkbox" name="permissions" value="reports"><span>مشاهده گزارش‌ها</span></label>
          <label style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:9px;width:100%;cursor:pointer"><input style="width:18px;height:18px;min-width:18px;margin:0;flex:0 0 18px" type="checkbox" name="permissions" value="settings"><span>تنظیمات برنامه</span></label>
         </div>
        </div>
        <button type="submit" class="btn-primary">ثبت کاربر</button>
       </form>
       <h3 style="margin-top:28px">فهرست کاربران (${users.length})</h3>
       <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px">
        ${users.length?users.map((u,i)=>`<div style="padding:14px;border:1px solid var(--border);border-radius:12px">
         <strong>${esc(u.name)}</strong>
         <div style="font-size:12px;color:var(--muted);margin:6px 0">${esc(u.phone||'بدون شماره تماس')} · ${esc(({manager:'مدیر ساختمان',finance:'مسئول مالی',resident:'ساکن',maintenance:'مسئول تعمیرات'})[u.role]||u.role)}</div>
         <div style="font-size:12px;color:var(--muted)">تعداد دسترسی‌ها: ${(u.permissions||[]).length}</div>
         <button type="button" onclick="deleteAppUser(${i})" style="margin-top:8px;color:#dc2626">حذف کاربر</button>
        </div>`).join(''):'<p style="color:var(--muted)">هنوز کاربری ثبت نشده است.</p>'}
       </div>
       <p style="font-size:12px;color:var(--muted);margin-top:18px">این فهرست فعلاً برای تعریف و نگهداری اطلاعات کاربران است؛ محدودسازی واقعی دسترسی‌ها پس از راه‌اندازی ورود کاربران و سرور فعال می‌شود.</p>
      </div>`;
      $('#appUserForm').onsubmit=saveAppUser;
    }
  };
})();