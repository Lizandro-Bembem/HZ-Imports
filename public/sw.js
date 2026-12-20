// Rede primeiro (o site sempre mostra a versão nova); sem internet, usa a cópia guardada.
const CACHE = 'hz-v1';
const BASE = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/loja.js', 'js/sacola.js', 'js/validacao.js',
  'fonts/figtree.woff2', 'fonts/montserrat-italic.woff2', 'img/logo.svg', 'img/logo-marca.svg', 'img/parede.webp', 'img/camiseta-hero.webp'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
