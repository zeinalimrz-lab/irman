(function (I) {
    "use strict";
    I.Settings = I.Settings || {};

    I.Settings.Notifications = {
        render: function () {
            const n = db.notifications || {};

            $('#view').innerHTML = `<div class="settings-detail">
            <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
            <h2>اعلان‌ها و اطلاع‌رسانی</h2>
            <p>انتخاب کنید کدام رویدادها در تنظیمات اطلاع‌رسانی فعال باشند.</p>
            <form id="notificationsSettingsForm">
                <div style="display:flex;flex-direction:column;gap:15px;margin:20px 0">
                    <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" name="payments" ${n.payments!==false?'checked':''}> اطلاع‌رسانی ثبت پرداخت واحدها</label>
                    <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" name="debts" ${n.debts!==false?'checked':''}> اطلاع‌رسانی بدهی و شارژ معوق</label>
                    <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" name="maintenance" ${n.maintenance!==false?'checked':''}> اطلاع‌رسانی تعمیرات و خرابی‌ها</label>
                    <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" name="announcements" ${n.announcements!==false?'checked':''}> اطلاع‌رسانی ثبت اطلاعیه‌های جدید</label>
                    <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" name="reminders" ${n.reminders!==false?'checked':''}> یادآوری موعد پرداخت شارژ</label>
                </div>
                <button type="submit" class="btn-primary">ذخیره تنظیمات اعلان‌ها</button>
            </form>
            <p style="font-size:12px;color:var(--muted);margin-top:15px">این گزینه‌ها ترجیحات اطلاع‌رسانی را ذخیره می‌کنند. ارسال پیام خودکار یا اعلان به گوشی، به اتصال فنی نیاز دارد.</p>
            </div>`;

            $('#notificationsSettingsForm').onsubmit = saveNotificationSettings;
        }
    };
})(window.Irman = window.Irman || {});
