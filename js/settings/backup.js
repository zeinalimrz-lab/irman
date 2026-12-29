(function(){
  window.Irman = window.Irman || {};
  window.Irman.Settings = window.Irman.Settings || {};
  window.Irman.Settings.Backup = {
    render: function(){
      const size=new Blob([JSON.stringify(db)]).size;
      const kb=(size/1024).toFixed(1);
      $('#view').innerHTML=`<div class="settings-detail">
       <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
       <h2>پشتیبان‌گیری و بازیابی</h2>
       <p>مدیریت نسخه‌های پشتیبان اطلاعات ساختمان</p>
       <div style="padding:18px;border:1px solid var(--border);border-radius:14px;margin:20px 0">
        <strong>وضعیت اطلاعات فعلی</strong>
        <p style="margin-top:10px">حجم تقریبی اطلاعات: ${kb} کیلوبایت</p>
        <p>تعداد واحدها: ${(db.units||[]).length}</p>
        <p>تعداد تراکنش‌ها: ${(db.transactions||[]).length}</p>
        <p>تعداد اسناد: ${(db.documents||[]).length}</p>
        <p>تعداد کاربران: ${(db.appUsers||[]).length}</p>
       </div>
       <div style="display:flex;flex-direction:column;gap:14px">
        <button class="btn-primary" onclick="exportData()">دانلود نسخه پشتیبان کامل</button>
        <div style="padding:16px;border:1px solid var(--border);border-radius:14px">
         <strong>بازیابی اطلاعات از فایل</strong>
         <p style="font-size:12px;color:var(--muted);margin:8px 0">فایل پشتیبان JSON را انتخاب کنید. اطلاعات فعلی پس از تأیید جایگزین می‌شوند.</p>
         <input type="file" id="backupFileInput" accept=".irman,.json,application/json,application/vnd.irman+json">
         <button class="btn-primary" style="margin-top:12px" onclick="document.getElementById('backupFileInput').click()">انتخاب فایل پشتیبان</button>
        </div>
       </div>
      </div>`;
      $('#backupFileInput').onchange=e=>importData(e);
    }
  };
})();