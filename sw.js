/* Service worker do Diário da EJA 3ª e 4ª etapa: guarda o app no aparelho para funcionar sem internet.
   Ao publicar uma versão nova, mude o número abaixo. */
const VERSAO = 'diario-eja34-v1.7.2';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png',
  // páginas fixas do diário impresso (hino, apresentação, orientações, objetivos)
  ...['capa','p02','p43','p44'].map(p => './paginas/' + p + '.svg')];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('diario-eja34-') && k !== VERSAO)   /* só os caches DESTE app: o mesmo endereço também hospeda o outro diário */.map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'ativar') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // central (Apps Script) vai direto à rede
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(resp => {
      if (resp.ok) { const cp = resp.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); }
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
