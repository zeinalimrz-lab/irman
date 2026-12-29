(function(){
  window.Irman = window.Irman || {};
  window.Irman.Settings = window.Irman.Settings || {};
  window.Irman.Settings.Security = {
    render: function(){
      const enabled=!!(db.security&&db.security.enabled);
      $('#view').innerHTML=`<div class="settings-detail">
       <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
       <h2>امنیت و حریم خصوصی</h2>
       <p>مدیریت قفل ورود به برنامه</p>
       <div style="padding:15px;margin:18px 0;border:1px solid var(--border);border-radius:14px">
        <strong>وضعیت قفل: ${enabled?'فعال':'غیرفعال'}</strong>
        <p style="font-size:12px;color:var(--muted);margin-top:8px">در حالت فعال، هنگام بازشدن برنامه رمز ورود درخواست می‌شود.</p>
       </div>
       <form id="securityPinForm" style="display:grid;gap:13px">
        ${enabled?`<div class="field"><label>رمز فعلی</label><input name="currentPin" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password" required></div>`:''}
        <div class="field"><label>${enabled?'رمز جدید':'رمز ورود جدید'}</label><input name="newPin" type="password" inputmode="numeric" maxlength="8" pattern="[0-9۰-۹٠-٩]{4,8}" autocomplete="new-password" required placeholder="۴ تا ۸ رقم"></div>
        <div class="field"><label>تکرار رمز جدید</label><input name="confirmPin" type="password" inputmode="numeric" maxlength="8" pattern="[0-9۰-۹٠-٩]{4,8}" autocomplete="new-password" required></div>
        <button class="btn-primary" type="submit">${enabled?'تغییر رمز ورود':'فعال‌سازی قفل برنامه'}</button>
       </form>
       ${enabled?`<form id="securityDisableForm" style="display:grid;gap:12px;margin-top:22px;padding-top:18px;border-top:1px solid var(--border)">
        <div class="field"><label>برای غیرفعال‌کردن، رمز فعلی را وارد کنید</label><input name="disablePin" type="password" inputmode="numeric" maxlength="8" required></div>
        <button type="submit" class="btn danger">غیرفعال‌کردن قفل</button>
       </form>`:''}
       <p style="font-size:12px;line-height:2;color:var(--muted);margin-top:20px">رمز به‌صورت هش رمزنگاری‌شده ذخیره می‌شود. در نسخه محلی، این قفل مانع دسترسی معمولی است؛ اطلاعات برنامه هنوز رمزنگاری کامل نشده‌اند. فراموشی رمز بدون روش بازیابی از پیش تعیین‌شده ممکن است باعث از دست رفتن دسترسی شود.</p>
      </div>`;
      $('#securityPinForm').onsubmit=saveSecurityPin;
      if(enabled)$('#securityDisableForm').onsubmit=disableSecurityPin;
    }
  };
})();