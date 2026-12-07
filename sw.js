self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('baledi-store').then((cache) => cache.addAll([
      './BALEDI_GESTION_COMMERCIALE.HTML',
      './SUPER_ADMIN_COMMERCIAL.HTML',
      './INDEX.HTML'
    ]))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});
