const $=s=>document.querySelector(s), fa=n=>new Intl.NumberFormat('fa-IR').format(n), money=n=>fa(n||0)+' ریال';
const fmt=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{year:'numeric',month:'long',day:'numeric'});
const parts=d=>{let o={};fmt.formatToParts(d).forEach(p=>o[p.type]=p.value);return {y:+o.year.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)),m:o.month,day:+o.day.replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))}};
const toEn=s=>String(s).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));
const months=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
let db=JSON.parse(localStorage.getItem('buildingDB')||'{"buildingName":"","units":[],"transactions":[],"maintenance":[]}');
function save(){localStorage.setItem('buildingDB',JSON.stringify(db));}
