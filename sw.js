const CACHE='irman-v7';
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon.svg","./css/irman.css","./fonts/Shabnam.ttf","./js/core/state.js","./js/core/helpers.js","./js/core/escape.js","./js/calendar/calendar.js","./js/core/dates.js","./js/navigation/navigation.js","./js/dashboard/dashboard.js","./js/core/modal.js","./js/units/units.js","./js/finance/finance.js","./js/maintenance/maintenance.js","./js/transfer/transfer.js","./js/reports/reports.js","./js/settings/appearance.js","./js/settings/settings-actions.js","./js/settings/building.js","./js/settings/manager.js","./js/settings/messenger.js","./js/settings/notifications.js","./js/settings/documents.js","./js/settings/users.js","./js/settings/backup.js","./js/security/security-lock.js","./js/settings/security.js","./js/navigation/masthead.js","./js/core.js","./js/core/app-init.js","./js/quick-float.js","./js/close-unit-menu-outside.js","./js/close-unit-menu-scroll.js","./js/season-drawer.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(r=>{
  if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}
  return r;
 }).catch(()=>caches.match('./index.html'))));
});
