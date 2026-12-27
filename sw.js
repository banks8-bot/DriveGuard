// ไฟล์เสริม (ไม่บังคับ): วางข้าง DriveGuard.html เพื่อให้เปิดแอปได้ตอนไม่มีเน็ต
// ตอบจากเครื่องก่อนแล้วอัปเดตเบื้องหลัง: เน็ตอ่อนระหว่างทางต้องไม่ทำให้แอปค้างหน้าโหลด
// ชื่อไฟล์แอปส่งมาทาง ?page= จึงเปลี่ยนชื่อไฟล์ HTML ได้โดยไม่ต้องแก้ที่นี่
const C='driveguard-v6',PAGE=new URL(self.location).searchParams.get('page')||'./',F=[PAGE];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('driveguard-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const net=fetch(r).then(async x=>{if(x.ok){const y=x.clone();await(await caches.open(C)).put(r,y)}return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||net))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l[0]?l[0].focus():self.clients.openWindow(PAGE)))});
