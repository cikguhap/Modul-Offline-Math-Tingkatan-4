/* Service worker Modul Matematik T4 (murid + guru).
   Strategi "cache dahulu, kemas kini di belakang": aplikasi dibuka serta-merta dan berfungsi tanpa
   internet; versi baharu di GitHub dimuat turun secara senyap dan digunakan pada pembukaan seterusnya.
   Permintaan ke origin lain (Google Apps Script) TIDAK disentuh.
   PENTING: naikkan VERSI setiap kali fail dalam senarai WAJIB/PILIHAN ditambah atau dibuang. */
var VERSI = 't4-pwa-16-permainan';
var WAJIB = ['./pengawal.js', './', './index.html', './permainan.html', './soalan.js', './tetapan.js', './manifest-murid.webmanifest',
  './ikon/ikon-murid-192.png', './ikon/ikon-murid-512.png', './ikon/favicon-murid.png'];
var PILIHAN = ['./dashboard.html', './manifest-guru.webmanifest', './ikon/ikon-guru-192.png', './ikon/ikon-guru-512.png',
  './ikon/favicon-guru.png', './ikon/ikon-murid-maskable-512.png', './ikon/ikon-guru-maskable-512.png',
  './ikon/apple-touch-icon-murid.png', './ikon/apple-touch-icon-guru.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) {
    return c.addAll(WAJIB).then(function () {
      return Promise.all(PILIHAN.map(function (u) { return c.add(u).catch(function () {}); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          /* Apps Script, fon dll. */
  e.respondWith(caches.open(VERSI).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (lama) {
      var baru = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') c.put(req, res.clone());
        return res;
      }).catch(function () { return null; });
      if (lama) { e.waitUntil(baru); return lama; }
      return baru.then(function (res) {
        if (res) return res;
        if (req.mode === 'navigate') return c.match(/dashboard/.test(url.pathname) ? './dashboard.html' : './index.html');
        return Response.error();
      });
    });
  }));
});
