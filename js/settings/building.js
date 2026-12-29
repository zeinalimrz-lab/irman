(function (I) {
    "use strict";

    I.Settings = I.Settings || {};

    I.Settings.Building = {
        render: function () {
            const info = db.buildingInfo || {};

            $('#view').innerHTML = `<div class="settings-detail">
            <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
            <div class="settings-detail-card">
            <h2>مشخصات ساختمان</h2>
            <p>اطلاعات پایه ساختمان ایرمان را ثبت و مدیریت کنید.</p>
            <form id="buildingSettingsForm">
                <div class="formgrid">
                    <div class="field full"><label>نام ساختمان</label><input name="buildingName" required value="${esc(db.buildingName||'')}" placeholder="نام ساختمان"></div>
                    <div class="field full"><label>نشانی کامل</label><textarea name="address" rows="2" placeholder="استان، شهر، خیابان و پلاک">${esc(info.address||'')}</textarea></div>
                    <div class="field"><label>تعداد طبقات</label><input name="floors" type="number" min="0" value="${esc(info.floors??'')}"></div>
                    <div class="field"><label>تعداد واحدها</label><input name="unitCount" type="number" min="0" value="${esc(info.unitCount??'')}"></div>
                    <div class="field full"><label>توضیحات</label><textarea name="description" rows="3" placeholder="توضیحات تکمیلی ساختمان">${esc(info.description||'')}</textarea></div>
                </div>
                <div class="actions">
                    <button type="submit" class="btn gold">ذخیره مشخصات</button>
                    <button type="button" class="btn light" onclick="render()">بازگشت</button>
                </div>
            </form>
            </div></div>`;

            $('#buildingSettingsForm').onsubmit = saveBuildingSettings;
        }
    };
})(window.Irman = window.Irman || {});
