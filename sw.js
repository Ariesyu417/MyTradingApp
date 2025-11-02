// 這是一個基本的 Service Worker，用於讓 PWA 可被安裝
// 它會在你安裝 App 後，快取核心檔案，讓你可以在離線時開啟 App

const CACHE_NAME = 'trading-station-cache-v1';
// 我們只快取最核心的檔案
const urlsToCache = [
  'index.html',
  'manifest.json'
];

// 事件：安裝
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: Caching files');
        return cache.addAll(urlsToCache);
      })
      .catch(err => {
        console.error('Service Worker: Cache open failed', err);
      })
  );
});

// 事件：網路請求
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 如果快取中有，就從快取回傳
        if (response) {
          return response;
        }
        // 否則，正常發出網路請求
        return fetch(event.request);
      })
  );
});

// 事件：啟動 (清除舊快取)
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

