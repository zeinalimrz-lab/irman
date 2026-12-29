(function (I) {
    "use strict";
    I.Settings = I.Settings || {};

    I.Settings.Manager = {
        render: function () {
            const info = db.managerInfo || {};
            const comm = db.communication || {};

            $('#view').innerHTML = `<div class="settings-detail">
            <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
            <div class="settings-detail-card">
            <h2>مدیر ساختمان</h2>
            <p>اطلاعات و راه‌های تماس مدیر ساختمان را ثبت کنید.</p>
            <form id="managerSettingsForm">
                <div class="formgrid">
                    <div class="field full"><label>نام و نام خانوادگی مدیر</label><input name="name" required value="${esc(info.name??comm.managerName??'')}" placeholder="نام مدیر"></div>
                    <div class="field"><label>شماره تماس</label><input name="phone" type="tel" value="${esc(info.phone??comm.managerPhone??'')}" placeholder="شماره موبایل"></div>
                    <div class="field"><label>شناسه مدیر</label><input name="managerId" value="${esc(info.managerId??comm.managerId??'')}" placeholder="شناسه یا کد مدیر"></div>
                    <div class="field full"><label>ایمیل</label><input name="email" type="email" value="${esc(info.email||'')}" placeholder="ایمیل مدیر"></div>
                    <div class="field full"><label>توضیحات</label><textarea name="notes" rows="3" placeholder="توضیحات تکمیلی">${esc(info.notes||'')}</textarea></div>
                </div>
                <div class="actions">
                    <button type="submit" class="btn gold">ذخیره اطلاعات مدیر</button>
                    <button type="button" class="btn light" onclick="render()">بازگشت</button>
                </div>
            </form>
            </div></div>`;

            $('#managerSettingsForm').onsubmit = saveManagerSettings;
        }
    };
})(window.Irman = window.Irman || {});
