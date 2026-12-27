// Retire the old offline app so bookmarks reach the corrected URL on the next visit.
// Keep cached assets available until any open game windows have closed.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const prefix = 'heckman-feud:' + self.registration.scope + ':';
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix)) await caches.delete(key);
    }
    await self.registration.unregister();
  })());
});
