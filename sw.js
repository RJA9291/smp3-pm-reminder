const CACHE = "smp3pm-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// network first so updates arrive, cache fallback for offline
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(cs => {
    for (const c of cs) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});

function readSummary() {
  return new Promise(res => {
    const req = indexedDB.open("smp3pm", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("kv");
    req.onerror = () => res(null);
    req.onsuccess = () => {
      const db = req.result, g = db.transaction("kv").objectStore("kv").get("summary");
      g.onsuccess = () => { res(g.result || null); db.close(); };
      g.onerror = () => { res(null); db.close(); };
    };
  });
}
const pad = n => String(n).padStart(2, "0");
self.addEventListener("periodicsync", e => {
  if (e.tag !== "pm-check") return;
  e.waitUntil(readSummary().then(s => {
    if (!s) return;
    const d = new Date(), t0 = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    const over = s.tasks.filter(x => x < t0).length, tod = s.tasks.filter(x => x === t0).length;
    if (!(over + tod)) return;
    return self.registration.showNotification("SMP3 – Peringatan Maintenance", {
      body: `${over} lewat · ${tod} hari ini`, icon: "icon-192.png", badge: "icon-192.png", tag: "smp3-daily"
    });
  }));
});
