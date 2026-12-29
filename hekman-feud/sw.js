const version = 'a990f089518ecc73';
const files = ["assets/DisplayPage-Bsdw7nov.js","assets/HostPage-DE0SyV8t.js","assets/HostPage-mp7CdiV1.css","assets/LibraryPage-BO1A84V3.js","assets/LibraryPage-CroXyW11.css","assets/PrintPage-DXKFnDLF.js","assets/Stage-BeLR7okE.css","assets/Stage-CoDWvMvA.js","assets/anton-latin-400-normal-AUNGEG_V.woff","assets/anton-latin-400-normal-Byf51wtH.woff2","assets/anton-latin-ext-400-normal-BMODBQc6.woff","assets/anton-latin-ext-400-normal-SyiqE2Jt.woff2","assets/anton-vietnamese-400-normal-2FfR1wHA.woff","assets/anton-vietnamese-400-normal-CkBxLiRJ.woff2","assets/controls-_Utfvl21.js","assets/drag-measure-DjTQ631B.js","assets/index-KHK3k6D9.css","assets/index-Y3qxv35d.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/layout-fetched-N105U3-2.js","assets/measure-R8gxc_aH.js","assets/oswald-cyrillic-ext-wght-normal-DLWmRmaW.woff2","assets/oswald-cyrillic-wght-normal-C8sJyxwB.woff2","assets/oswald-latin-ext-wght-normal-Dj_1K-Kw.woff2","assets/oswald-latin-wght-normal-CzS3kehr.woff2","assets/oswald-vietnamese-wght-normal-Tdf5mmdl.woff2","assets/sql-wasm-Bu87Kycj.wasm","confetti.svg","data/license.txt","data/manifest.json","data/questions.sqlite","favicon.svg","hekman-feud.svg","index.html","mic.svg","star.svg"];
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
