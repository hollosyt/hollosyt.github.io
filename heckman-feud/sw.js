// Replace the old cache-first worker without reloading a game in progress.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    // The redirect page preserves the host/display hash. Let future visits go directly to it.
    event.respondWith((async () => {
      try {
        const response = await fetch(request, {cache: 'reload'});
        if (response.ok) await self.registration.unregister();
        return response;
      } catch {
        return caches.match(new URL('index.html', self.registration.scope));
      }
    })());
  } else {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
