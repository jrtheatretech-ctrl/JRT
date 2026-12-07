self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('jrt7-v2').then((cache) => {
      return cache.addAll([
        'index.html',
        'home.html',
        'calendar.html',
        'finances.html',
        'settings.html'
      ]);
    })
  );
});

self.addEventListener('activate', (e) => {
  // Cleans up old caches when a new service worker takes over
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== 'jrt7-v1') {
          return caches.delete(key);
        }
      }));
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
