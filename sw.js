/* OWNLAND service worker: лише push-сповіщення (без кешування сторінок) */
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{ let d={}; try{ d=e.data?e.data.json():{}; }catch(_){ d={body:e.data&&e.data.text()}; }
  e.waitUntil(self.registration.showNotification(d.title||"OWNLAND · Володіння",{body:d.body||"",icon:"/icon-192.png",badge:"/icon-192.png",data:{url:d.url||"/world.html"},tag:d.tag||undefined})); });
self.addEventListener("notificationclick",e=>{ e.notification.close(); const url=(e.notification.data&&e.notification.data.url)||"/world.html";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{ for(const w of ws){ if(w.url.includes("/world")&&"focus" in w) return w.focus(); } return clients.openWindow(url); })); });
