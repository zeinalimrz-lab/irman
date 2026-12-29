function jalaliDate(d){return fmt.format(d)}
function jalaliInput(d){
 const p=pparts(d);
 const digits=s=>String(s).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[+c]);
 return digits(p.year)+'/'+digits(String(p.month).padStart(2,'0'))+'/'+digits(String(p.day).padStart(2,'0'));
}
function storeDate(s){
 if(!s)return '';
 const d=parseISO(s);
 return isNaN(d.getTime())?'':iso(d);
}
function displayDate(s){
 return s?jalaliInput(parseISO(s)):'';
}
function iso(d){return d.toISOString().slice(0,10)}
function parseISO(s){
 s=toEn(String(s||'').trim());
 let m=s.split('/'); if(m.length!==3)m=s.split('-'); if(m.length!==3)return new Date(NaN); m.unshift('');
 if(!m)return new Date(NaN);
 let [y,mo,d]=m.slice(1).map(Number);
 if(mo<1||mo>12||d<1)return new Date(NaN);
 if(y>=1300&&y<=1500){
  if(d>monthLength(y,mo))return new Date(NaN);
  return findGregorian(y,mo,d);
 }
 if(y>=1900&&y<=2200){
  let dt=new Date(y,mo-1,d,12);
  if(dt.getFullYear()!==y||dt.getMonth()!==mo-1||dt.getDate()!==d)return new Date(NaN);
  return dt;
 }
 return new Date(NaN);
}
