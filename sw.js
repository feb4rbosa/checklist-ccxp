/* Checklist CCXP — Service Worker (PWA)
   © 2026 Felipe Barbosa Franceliano (@feb4rbosa). Todos os direitos reservados.
   No GitHub Pages este arquivo deve ficar na RAIZ do repositório como "sw.js"
   (mesma pasta do index.html) para controlar a página inteira.
   Estratégia: navegação network-first (sempre tenta a versão nova) com
   fallback para o cache offline; arquivos do próprio site cache-first. */
var CACHE = 'checklist-ccxp-v5';
var SCOPE = self.registration.scope; // ex.: https://feb4rbosa.github.io/checklist-ccxp/
var ESSENTIAL = [
  SCOPE + 'index.html',
  SCOPE + 'assets/manifest.json',
  SCOPE + 'assets/icon-192.png',
  SCOPE + 'assets/icon-512.png',
  SCOPE + 'assets/icon-maskable-512.png',
  SCOPE + 'assets/favicon-96x96.png',
  SCOPE + 'assets/apple-touch-icon.png',
  SCOPE + 'assets/mapa-oficial-ccxp26.jpg',
  SCOPE + 'assets/qr-compartilhar.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ESSENTIAL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // links externos: rede normal

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(SCOPE + 'index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match(SCOPE + 'index.html');
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
