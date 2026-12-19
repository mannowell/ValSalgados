// Service worker: cache do esqueleto para uso offline. O carrinho é só local.
const CACHE = "valsalgados-v1";
const SHELL = [".", "index.html", "styles.css", "manifest.webmanifest", "icon.svg",
  "js/app.js", "js/utils.js", "images/coxinha.png", "images/risole.png", "images/bolinha.png",
  "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (ev) => {
  ev.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET") return;
  ev.respondWith(caches.match(ev.request).then((hit) => hit || fetch(ev.request)));
});
