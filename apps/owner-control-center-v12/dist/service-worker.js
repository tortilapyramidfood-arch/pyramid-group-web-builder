const CACHE_NAME = "pyrai-owner-shell-v11-pwa1";
const STATIC_FILES = [
  "/manifest.webmanifest",
  "/assets/site.css",
  "/assets/settings-defaults.js",
  "/assets/site.js",
  "/assets/pwa-install.js",
  "/assets/owner-app-icon-180.png",
  "/assets/owner-app-icon-192.png",
  "/assets/owner-app-icon-512.png"
];
const STATIC_PATHS = new Set(STATIC_FILES.map((path) => new URL(path, self.location.origin).pathname));

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("pyrai-owner-shell-") && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Keep Owner API responses, uploads, authenticated page data, and all cross-origin traffic out of Cache Storage.
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/media/")) return;
  if (!STATIC_PATHS.has(url.pathname)) return;
  const cacheKey = new Request(url.origin + url.pathname, { method: "GET" });

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)));
        }
        return response;
      })
      .catch(async () => (await caches.match(cacheKey)) || new Response("Aset aplikasi belum tersedia offline.", { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } }))
  );
});
