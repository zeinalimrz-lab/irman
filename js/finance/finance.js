(function () {
    "use strict";

function transactionTable(arr,variant=''){
if(!arr.length)return '<div class="empty">تراکنشی ثبت نشده است.</div>';
if(variant==='finance-ledger'){
return '<div class="finance-ledger-list">'+arr.map(x=>{
const income=x.type==='income';
return '<article class="finance-entry '+(income?'income':'expense')+'">'+
'<div class="finance-entry-icon">'+(income?'↙':'↗')+'</div>'+
'<div class="finance-entry-main">'+
'<div class="finance-entry-title">'+esc(x.title||'بدون شرح')+'</div>'+
'<div class="finance-entry-meta"><span>'+jalaliDate(parseISO(x.date))+'</span><span class="finance-entry-unit">واحد '+esc(x.unit||'—')+'</span></div>'+
'</div>'+
'<div class="finance-entry-side">'+
'<span class="finance-entry-type">'+(income?'دریافت':'پرداخت')+'</span>'+
'<strong>'+money(x.amount)+'</strong>'+
'</div></article>';
}).join('')+'</div>';
}
return '<div class="tablewrap"><table><thead><tr><th>تاریخ</th><th>نوع</th><th>شرح</th><th>مبلغ</th><th>واحد</th></tr></thead><tbody>'+
arr.map(x=>'<tr><td>'+jalaliDate(parseISO(x.date))+'</td><td><span class="tag '+(x.type==='income'?'':'gray')+'">'+(x.type==='income'?'دریافت':'پرداخت')+'</span></td><td>'+esc(x.title)+'</td><td>'+money(x.amount)+'</td><td>'+esc(x.unit||'—')+'</td></tr>').join('')+
'</tbody></table></div>';
}

function openTransaction(){let today=jalaliInput(new Date());openModal('ثبت تراکنش مالی',`<form id="txForm"><div class="formgrid"><div class="field"><label>نوع تراکنش</label><select name="type"><option value="income">دریافت</option><option value="expense">پرداخت</option></select></div><div class="field"><label>تاریخ شمسی</label><input class="date-input" name="date" value="${today}" readonly required></div><div class="field"><label>مبلغ (ریال)</label><input name="amount" type="number" min="0" required></div><div class="field"><label>واحد مرتبط</label><select name="unit"><option value="">بدون واحد مشخص</option>${sortUnitsByNo(db.units).map(u=>`<option>${esc(u.no)}</option>`).join('')}</select></div><div class="field full"><label>شرح</label><input name="title" required placeholder="شرح دریافت یا پرداخت"></div></div><div class="actions"><button class="btn gold">ذخیره تراکنش</button></div></form>`);
$('#txForm').onsubmit=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));o.amount=+o.amount;o.date=storeDate(o.date);db.transactions.push({id:crypto.randomUUID(),...o});save();closeModal();render();toast('تراکنش ثبت شد.')};bindDates()}


    Object.assign(window, {
        transactionTable,
        openTransaction
    });
})();
