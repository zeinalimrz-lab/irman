(function(){
  window.Irman = window.Irman || {};
  window.Irman.Settings = window.Irman.Settings || {};
  window.Irman.Settings.Documents = {
    render: function(){
      const docs=db.documents||[];
      const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      $('#view').innerHTML=`<div class="settings-detail">
       <button class="settings-back" onclick="render()">› بازگشت به تنظیمات</button>
       <h2>ثبت اطلاعات و پیوست‌ها</h2>
       <p>ثبت و نگهداری اسناد، رسیدها و اطلاعات ساختمان</p>
       <form id="documentEntryForm" style="margin-top:20px">
        <div class="field full">
         <label>عنوان اطلاعات</label>
         <input name="title" required placeholder="مثلاً رسید تعمیر آسانسور">
        </div>
        <div class="field full">
         <label>دسته‌بندی</label>
         <select name="category">
          <option value="اطلاعیه">اطلاعیه</option>
          <option value="رسید و پرداخت">رسید و پرداخت</option>
          <option value="تعمیرات">تعمیرات</option>
          <option value="مدارک ساختمان">مدارک ساختمان</option>
          <option value="سایر">سایر</option>
         </select>
        </div>
        <div class="field full">
         <label>توضیحات</label>
         <textarea name="description" rows="3" placeholder="توضیحات تکمیلی..."></textarea>
        </div>
        <div class="field full">
         <label>پیوست فایل (حداکثر ۱ مگابایت)</label>
         <input type="file" name="attachment">
        </div>
        <button type="submit" class="btn-primary">ذخیره اطلاعات</button>
       </form>
       <h3 style="margin-top:28px">اطلاعات ثبت‌شده (${docs.length})</h3>
       <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px">
        ${docs.length?docs.map((d,i)=>`<div style="padding:14px;border:1px solid var(--border);border-radius:12px">
         <strong>${esc(d.title)}</strong>
         <div style="font-size:12px;color:var(--muted);margin:6px 0">${esc(d.category)} · ${esc(displayDate(d.date))}</div>
         <div style="white-space:pre-wrap">${esc(d.description)}</div>
         ${d.fileData?`<p><a href="${d.fileData}" download="${esc(d.fileName)}">دانلود پیوست: ${esc(d.fileName)}</a></p>`:''}
         <button type="button" onclick="deleteDocumentEntry(${i})" style="margin-top:8px;color:#dc2626">حذف اطلاعات</button>
        </div>`).join(''):'<p style="color:var(--muted)">هنوز اطلاعاتی ثبت نشده است.</p>'}
       </div>
       <p style="font-size:12px;color:var(--muted);margin-top:18px">اطلاعات و فایل‌ها فعلاً فقط روی همین دستگاه ذخیره می‌شوند. ارسال به پیام‌رسان نیازمند اتصال فنی جداگانه است.</p>
      </div>`;
      $('#documentEntryForm').onsubmit=saveDocumentEntry;
    }
  };
})();