(function (I) {
    I.Dashboard = I.Dashboard || {};

    I.Dashboard.render = function (db, helpers) {
        const { $, fa, money, esc, sortUnitsByNo } = helpers;
        const v = $('#view');

        if (!v) return;

        let inc = db.transactions
            .filter(x => x.type === 'income')
            .reduce((a, x) => a + x.amount, 0);

        let out = db.transactions
            .filter(x => x.type === 'expense')
            .reduce((a, x) => a + x.amount, 0);

        let cash = inc - out;

        v.innerHTML =
            '<div class="irman-overview">' +
            '<div class="irman-card irman-income"><div class="irman-label">مجموع درآمد</div><div class="irman-value">' + money(inc) + '</div><div class="irman-note">مجموع دریافتی‌های ثبت‌شده</div></div>' +
            '<div class="irman-card irman-expense"><div class="irman-label">مجموع هزینه</div><div class="irman-value">' + money(out) + '</div><div class="irman-note">مجموع هزینه‌های ثبت‌شده</div></div>' +
            '<div class="irman-card irman-cash"><div class="irman-label">مجموع صندوق جاری</div><div class="irman-value">' + money(cash) + '</div><div class="irman-note">درآمد منهای هزینه</div></div>' +
            '<div class="irman-card irman-reserve"><div class="irman-label">مجموع صندوق ذخیره</div><div class="irman-value">—</div><div class="irman-note">در انتظار تعیین در امور مالی</div></div>' +
            '</div>' +
            '<div class="irman-divider"><span></span></div>' +
            `<section class="irman-debt-dashboard">
                <div class="irman-debt-head">
                    <div>
                        <h3>وضعیت بدهی واحدهای ساختمان</h3>
                        <p>نمای کلی بدهی و میزان وصول مطالبات ساکنین</p>
                    </div>
                    <span class="irman-debt-count">${fa(db.units.length)} واحد</span>
                </div>
                <div class="irman-collection-card">
                    <div class="irman-collection-metrics">
                        <div><small>جمع کل بدهی ساکنین</small><strong>—</strong></div>
                        <div class="irman-collection-percent"><small>درصد وصول</small><strong>—</strong></div>
                        <div><small>مانده بدهی</small><strong>—</strong></div>
                    </div>
                    <div class="irman-collection-track"><span></span></div>
                    <div class="irman-collection-foot">اطلاعات وصول پس از اتصال به بخش مالی نمایش داده می‌شود.</div>
                </div>
                <div class="irman-debt-list">
                    ${db.units.length ? sortUnitsByNo(db.units).map(u =>
                        '<div class="irman-debt-row">' +
                        '<span class="irman-debt-unit">واحد ' + esc(u.no) + '</span>' +
                        '<b class="irman-debt-name">' + esc(u.resident || u.owner || 'نامشخص') + '</b>' +
                        '<strong class="irman-debt-amount">—</strong>' +
                        '<span class="irman-debt-status">در انتظار اتصال</span>' +
                        '</div>'
                    ).join('') : '<div class="irman-debt-empty">هنوز واحدی ثبت نشده است.</div>'}
                </div>
            </section>`;
    };
})(window.Irman = window.Irman || {});
