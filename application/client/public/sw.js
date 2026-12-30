// Keeps the site usable offline. Pages are fetched from the network first, so a new release shows on the next load;
// files under /assets/ are content-hashed and therefore safe to serve from the cache.
const CACHE = 'woofi-v1';
const PRIVATE = /^\/(api|auth|(de\/)?(admin|secret))(\/|$)/i;
const KEEP = 80;

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(caches.open(CACHE).then((cache) => cache.add('/')));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((names) =>
                Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n))),
            )
            .then(() => self.clients.claim()),
    );
});

async function store(request, response) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response);
    // Every release adds new hashed files; the oldest entries go first.
    const keys = await cache.keys();
    await Promise.all(
        keys.slice(0, Math.max(0, keys.length - KEEP)).map((key) => cache.delete(key)),
    );
}

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== location.origin || PRIVATE.test(url.pathname))
        return;

    const save = (response) => {
        if (response.ok) event.waitUntil(store(request, response.clone()));
        return response;
    };

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then(save)
                .catch(async () => (await caches.match(request)) || caches.match('/')),
        );
    } else if (url.pathname.startsWith('/assets/')) {
        event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then(save)));
    }
});
