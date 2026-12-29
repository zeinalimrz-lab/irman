(function () {
    "use strict";

function maintenanceTable(arr){if(!arr.length)return '<div class="empty">موردی ثبت نشده است.</div>';return `<div class="tablewrap"><table><thead><tr><th>تاریخ</th><th>موضوع</th><th>توضیحات</th><th>وضعیت</th></tr></thead><tbody>${arr.map(x=>`<tr><td>${jalaliDate(parseISO(x.date))}</td><td>${esc(x.title)}</td><td>${esc(x.desc||'—')}</td><td><span class="tag ${x.status==='انجام شد'?'':'gray'}">${x.status}</span></td></tr>`).join('')}</tbody></table></div>`}

function openMaintenance(){openModal('ثبت مورد نگهداری',`<form id="mtForm"><div class="formgrid"><div class="field"><label>تاریخ ثبت</label><input class="date-input" name="date" value="${jalaliInput(new Date())}" readonly></div><div class="field"><label>وضعیت</label><select name="status"><option>در انتظار</option><option>در حال پیگیری</option><option>انجام شد</option></select></div><div class="field full"><label>موضوع</label><input name="title" required placeholder="مثلاً سرویس آسانسور"></div><div class="field full"><label>توضیحات</label><textarea name="desc" rows="3"></textarea></div></div><div class="actions"><button class="btn gold">ذخیره</button></div></form>`);$('#mtForm').onsubmit=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));o.date=storeDate(o.date);db.maintenance.push({id:crypto.randomUUID(),...o});save();closeModal();render();toast('مورد ثبت شد.')};bindDates()}


    Object.assign(window, {
        maintenanceTable,
        openMaintenance
    });
})();
