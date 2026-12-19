const CACHE_NAME = 'ale-membaca-v24';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './adventure3d.js',
  './astronot.js',
  './three.min.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/apple-touch-icon.png',
  './images/ale.jpg',
  './images/biomes/zoo_gate_sign.jpg',
  './images/biomes/grass_tile.jpg',
  './images/biomes/walkway_tile.jpg',
  './images/biomes/savanna_tile.jpg',
  './images/biomes/ice_tile.jpg'
];
const EXTRA_ASSETS = [
  './icons/icon-512.png',
  './images/events/ev_car.jpg',
  './images/events/ev_moto.jpg',
  './images/events/ev_croc.jpg',
  './images/events/ev_rain.jpg',
  './images/events/ev_soaked.jpg',
  './images/events/ev_home.jpg',
  './images/events/ev_home_milk.jpg',
  './images/events/ev_home_hug.jpg',
  './images/events/ev_swim.jpg',
  './images/events/ev_zebra.jpg',
  './images/events/ev_rainbow.jpg',
  './images/events/ev_trampoline.jpg',
  './images/events/ev_cicak.jpg',
  './images/events/ev_rocket_1.jpg',
  './images/events/ev_rocket_2.jpg',
  './images/events/ev_rocket_3.jpg',
  './images/events/ev_treasure.jpg',
  './images/events/ev_zoo.jpg',
  './images/events/ev_zoo_elephant.jpg',
  './images/events/ev_zoo_giraffe.jpg',
  './images/events/ev_zoo_lion.jpg',
  './images/events/ev_zoo_panda.jpg',
  './images/events/ev_zoo_zebra.jpg',
  './images/events/ev_zoo_monkey.jpg',
  './images/events/ev_zoo_penguin.jpg',
  './images/events/ev_zoo_flamingo.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) =>
      c.addAll(CORE_ASSETS)
        .catch(() => Promise.allSettled(CORE_ASSETS.map((u) => c.add(u))))
        .then(() => Promise.allSettled(EXTRA_ASSETS.map((u) => c.add(u))))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  const isHeavyStatic = /\.(jpg|jpeg|png|webp|svg)$/i.test(url.pathname) || url.pathname.endsWith('three.min.js');

  if (isHeavyStatic) {
    // Cache-first for images & three.min.js (fast + offline)
    e.respondWith(
      caches.match(e.request).then((cached) =>
        cached || fetch(e.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
      )
    );
  } else {
    // Network-first for HTML/CSS/JS so updates arrive immediately when online!
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(e.request).then((cached) =>
            cached || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)
          )
        )
    );
  }
});
