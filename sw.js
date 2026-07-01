const CACHE = "bc-fotografias-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/photos/KND05235.jpg",
  "/photos/KND05236.jpg",
  "/photos/KND05244.jpg",
  "/photos/KND05317.jpg",
  "/photos/KND05338.jpg",
  "/photos/KND05344.jpg",
  "/photos/KND05350.jpg",
  "/photos/KND05361.jpg",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
