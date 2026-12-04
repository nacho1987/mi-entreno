// Service worker: guarda la app en caché para que funcione sin conexión.
// Cambia VERSION cada vez que publiques cambios para que los celulares se actualicen.
const VERSION = 'mi-entreno-v22';
const FILES = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const WAIT = 3000; // con mala señal, a los 3 s se abre la copia guardada

self.addEventListener('install', e => {
  // 'reload' evita que se guarde una versión vieja que el navegador tuviera en su caché
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Red primero (para recibir actualizaciones); si falla, tarda demasiado o responde con error, usa la copia guardada.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const cached = () => caches.open(VERSION).then(c =>
    c.match(req, {ignoreSearch: req.mode === 'navigate'})
      .then(r => r || (req.mode === 'navigate' ? c.match('./index.html') : undefined)));
  const network = fetch(req).then(async r => {
    if (r.ok) { const copy = r.clone(); await caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {}); }
    return r;
  });
  e.waitUntil(network.catch(() => {})); // aunque se responda con la copia, la descarga termina y la actualiza
  e.respondWith(new Promise((resolve, reject) => {
    const timer = setTimeout(() => cached().then(r => { if (r) resolve(r); }), WAIT);
    network.then(
      r => { clearTimeout(timer); if (r.ok) resolve(r); else cached().then(c => resolve(c || r)); },
      err => { clearTimeout(timer); cached().then(c => c ? resolve(c) : reject(err)); });
  }));
});
