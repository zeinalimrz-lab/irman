(function () {
    "use strict";

    window.Irman = window.Irman || {};
    window.Irman.Reports = {
        render: function (db, helpers) {
            const { $, fa, esc } = helpers;
            const v = $('#view');
            v.innerHTML = `<div class="welcome"><div><h2>گزارش‌ها</h2><p>خلاصه اطلاعات ثبت‌شده در نرم‌افزار</p></div><button class="btn light" onclick="exportData()">بسته انتقال اطلاعات</button></div><div class="stats"><div class="stat"><div class="label">واحدها</div><div class="value">${fa(db.units.length)}</div></div><div class="stat"><div class="label">تراکنش‌ها</div><div class="value">${fa(db.transactions.length)}</div></div><div class="stat"><div class="label">موارد نگهداری</div><div class="value">${fa(db.maintenance.length)}</div></div><div class="stat"><div class="label">نام ساختمان</div><div class="value" style="font-size:16px">${esc(db.buildingName||'تنظیم نشده')}</div></div></div><div class="panel"><h3>انتقال اطلاعات به دستگاه دیگر</h3><p class="muted">برای انتقال همه واحدها، پارکینگ‌ها، انباری‌ها، تراکنش‌ها و سوابق، بسته انتقال بگیرید و در دستگاه مقصد بازیابی کنید.</p><button class="btn gold" onclick="exportData()">دریافت بسته انتقال کامل</button> <label class="btn light">بازیابی بسته انتقال<input type="file" accept=".irman,.json,application/json,application/vnd.irman+json" hidden onchange="importData(event)"></label></div>`;
        }
    };
})();
