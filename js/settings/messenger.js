(function (I) {
    "use strict";
    I.Settings = I.Settings || {};

    I.Settings.Messenger = {
        render: function () {
            const comm = db.communication || {};
            const info = db.managerInfo || {};
            const platform = comm.messenger || 'bale';

            $('#view').innerHTML = `<div class="settings-detail">
            <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
            <div class="settings-detail-card">
            <h2>ارتباط با پیام‌رسان</h2>
            <p>روش ارتباط و مقصد اطلاع‌رسانی ساختمان را مشخص کنید.</p>
            <form id="messengerSettingsForm">
                <div class="formgrid">
                    <div class="field full"><label>انتخاب پیام‌رسان</label>
                        <select name="platform">
                            <option value="bale" ${platform==='bale'?'selected':''}>بله</option>
                            <option value="telegram" ${platform==='telegram'?'selected':''}>تلگرام</option>
                            <option value="whatsapp" ${platform==='whatsapp'?'selected':''}>واتساپ</option>
                            <option value="other" ${platform==='other'?'selected':''}>سایر پیام‌رسان‌ها</option>
                        </select>
                    </div>
                    <div class="field full"><label>شماره تماس مدیر</label>
                        <input name="managerPhone" type="tel" value="${esc(info.phone??comm.managerPhone??'')}" placeholder="شماره موبایل مدیر">
                    </div>
                    <div class="field full"><label>شناسه کاربری پیام‌رسان</label>
                        <input name="username" value="${esc(comm.username||(platform==='bale'?'zeinali_official':''))}" placeholder="مثلاً zeinali_official">
                    </div>
                    <div class="field full"><label>لینک یا نشانی گروه ساختمان</label>
                        <input name="groupAddress" type="url" value="${esc(comm.groupAddress||'')}" placeholder="لینک دعوت یا نشانی گروه">
                    </div>
                    <div class="field full"><label>شناسه گروه</label>
                        <input name="groupId" value="${esc(comm.groupId||'')}" placeholder="شناسه گروه، در صورت وجود">
                    </div>
                    <div class="field full" style="display:flex;flex-direction:column;gap:12px">
                        <label style="display:flex;align-items:center;gap:9px;justify-content:flex-start">
                            <input style="width:18px;height:18px;margin:0;flex:0 0 18px" type="checkbox" name="notifyManager" ${comm.notifyManager!==false?'checked':''}>
                            <span>اطلاع‌رسانی به مدیر</span>
                        </label>
                        <label style="display:flex;align-items:center;gap:9px;justify-content:flex-start">
                            <input style="width:18px;height:18px;margin:0;flex:0 0 18px" type="checkbox" name="sendAttachments" ${comm.sendAttachments?'checked':''}>
                            <span>ارسال پیوست‌ها همراه پیام</span>
                        </label>
                    </div>
                </div>
                <div class="actions">
                    <button type="submit" class="btn gold">ذخیره تنظیمات ارتباط</button>
                    <button type="button" class="btn light" onclick="render()">بازگشت</button>
                </div>
            </form>
            <div class="settings-coming">برای ارسال و دریافت خودکار پیام‌ها، اتصال فنی به سرویس پیام‌رسان و سرور لازم است.</div>
            </div></div>`;

            $('#messengerSettingsForm').onsubmit = saveCommunicationSettings;
        }
    };
})(window.Irman = window.Irman || {});
