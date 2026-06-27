const CACHE_NAME = 'gag2-predictor-v1';
const ASSETS = [
    './',
    './index (20).html',
    './style.css',
    './script.js',
    './sort.js',
    './restock.js',
    './sky-sync.js',
    './logo.png',
    './logo_raccoon.png'
];

// Install Service Worker and cache all project files locally
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
    self.skipWaiting();
});

// Activate Worker and clear out older layout caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) return caches.delete(key);
                })
            );
        })
    );
    self.clients.claim();
});

// Intercept requests to read directly from the offline machine storage
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((cachedResponse) => {
            return cachedResponse || fetch(e.request);
        })
    );
});