// ไฟล์เสริม (ไม่บังคับ): วางข้าง DriveGuard.html เพื่อให้เปิดแอปได้ตอนไม่มีเน็ต
// ตอบจากเครื่องก่อนแล้วอัปเดตเบื้องหลัง: เน็ตอ่อนระหว่างทางต้องไม่ทำให้แอปค้างหน้าโหลด
// ชื่อไฟล์แอปส่งมาทาง ?page= จึงเปลี่ยนชื่อไฟล์ HTML ได้โดยไม่ต้องแก้ที่นี่
const C='driveguard-v14',PAGE=new URL(new URL(self.location).searchParams.get('page')||'./',self.location).href;
// ดูแลเฉพาะหน้าแอปนี้ ไม่แตะแอปอื่นที่วางโฟลเดอร์เดียวกัน · cache:'reload' กันได้ไฟล์เก่าจากแคชของ GitHub Pages
const mine=u=>{const x=new URL(u);return x.origin+x.pathname===PAGE};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add(new Request(PAGE,{cache:'reload'}))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('driveguard-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!mine(r.url))return;
  const net=fetch(PAGE,{cache:'no-cache'}).then(async x=>{if(x.ok&&!x.redirected&&(await x.clone().text()).includes('DriveGuard'))await(await caches.open(C)).put(PAGE,x.clone());return x});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(PAGE)).then(h=>h||net))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(x=>mine(x.url));return w?w.focus():self.clients.openWindow(PAGE)}))});
