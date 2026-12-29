(function (I) {
    "use strict";

    function updateSeasonDecor(season) {
        const art = document.getElementById('irmanSeasonArt');
        if (art) art.dataset.season = season;
    }

    function applyAppearance() {
        const a = db.appearance || {};
        const month = months.indexOf(parts(new Date()).m) + 1;
        const autoSeason = month <= 3 ? 'spring' : month <= 6 ? 'summer' : month <= 9 ? 'autumn' : 'winter';
        const season = ['spring','summer','autumn','winter'].includes(a.season) ? a.season : autoSeason;

        document.body.dataset.season = season;
        updateSeasonDecor(season);
        document.body.dataset.theme = a.theme || 'auto';
        document.body.dataset.mode = a.mode || 'light';
        document.body.dataset.density = a.density || 'comfortable';
        document.body.dataset.font = a.font || 'default';
        document.documentElement.style.setProperty('--irman-font-size', (Number(a.fontSize) || 14) + 'px');
        document.documentElement.style.setProperty('--irman-radius', (Number(a.radius) || 18) + 'px');
    }

    function previewAppearanceControl(el) {
        const value = Number(el.value);
        if (el.name === 'fontSize') {
            document.documentElement.style.setProperty('--irman-font-size', value + 'px');
            document.getElementById('fontSizeValue').textContent = value + ' px';
        }
        if (el.name === 'radius') {
            document.documentElement.style.setProperty('--irman-radius', value + 'px');
            document.getElementById('radiusValue').textContent = value + ' px';
        }
    }

    function saveAppearance(e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        db.appearance = {
            theme: ['classic','luxury','nature','ocean'].includes(data.theme) ? data.theme : 'auto',
            season: ['spring','summer','autumn','winter'].includes(data.theme) ? data.theme : 'auto',
            mode: data.mode || 'light',
            font: data.font || 'default',
            fontSize: Number(data.fontSize) || 14,
            radius: Number(data.radius) || 18,
            density: data.density || 'comfortable'
        };
        save();
        applyAppearance();
        toast('تنظیمات ظاهری ذخیره شد.');
    }

    function resetAppearance() {
        if (!confirm('تنظیمات ظاهری به حالت پیش‌فرض برگردد؟')) return;
        db.appearance = { theme: 'auto', season: 'auto', mode: 'light', font: 'default', fontSize: 14, radius: 18, density: 'comfortable' };
        save();
        applyAppearance();
        openSettingsSection('appearance');
        toast('ظاهر برنامه به حالت پیش‌فرض برگشت.');
    }

    Object.assign(window, {
        updateSeasonDecor,
        applyAppearance,
        previewAppearanceControl,
        saveAppearance,
        resetAppearance
    });
})(window.Irman = window.Irman || {});



