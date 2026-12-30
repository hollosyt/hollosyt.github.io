const version = '7011c412575f1bf8';
const files = ["assets/DisplayPage-DvJ0cQz_.js","assets/HostPage-Wp97V150.js","assets/HostPage-z0HzBt1K.css","assets/LibraryPage-CroXyW11.css","assets/LibraryPage-Fw4sv3fv.js","assets/PrintPage-CMeHW3xP.js","assets/Stage-BeLR7okE.css","assets/Stage-DE7MzcNK.js","assets/anton-latin-400-normal-AUNGEG_V.woff","assets/anton-latin-400-normal-Byf51wtH.woff2","assets/anton-latin-ext-400-normal-BMODBQc6.woff","assets/anton-latin-ext-400-normal-SyiqE2Jt.woff2","assets/anton-vietnamese-400-normal-2FfR1wHA.woff","assets/anton-vietnamese-400-normal-CkBxLiRJ.woff2","assets/controls-C145i7Jv.js","assets/drag-measure-DjUu7Pfq.js","assets/index-KHK3k6D9.css","assets/index-Tymoz3HR.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/layout-fetched-DSZAmOKx.js","assets/measure-DaEPe34I.js","assets/oswald-cyrillic-ext-wght-normal-DLWmRmaW.woff2","assets/oswald-cyrillic-wght-normal-C8sJyxwB.woff2","assets/oswald-latin-ext-wght-normal-Dj_1K-Kw.woff2","assets/oswald-latin-wght-normal-CzS3kehr.woff2","assets/oswald-vietnamese-wght-normal-Tdf5mmdl.woff2","assets/sql-wasm-Bu87Kycj.wasm","confetti.svg","data/license.txt","data/manifest.json","data/questions.sqlite","favicon.svg","hekman-feud.svg","index.html","mic.svg","star.svg"];
// The build supplies files and version. Keep the old release until all its windows close.
const scope = self.registration.scope;
const prefix = 'hekman-feud:' + scope + ':';
const name = prefix + version;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll(
    files.map(path => new Request(new URL(path, scope), { cache: 'reload' }))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== name) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  if (url.pathname === new URL(scope).pathname) url.pathname += 'index.html';
  event.respondWith((async () => {
    const cache = await caches.open(name);
    return await cache.match(url, { ignoreSearch: true }) || fetch(request);
  })());
});
