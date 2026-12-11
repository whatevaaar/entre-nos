// Service worker de Entre Nos — caché stale-while-revalidate para cargas rápidas.
const CACHE = "entrenos-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      const fromNet = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            cache.put(req, res.clone());
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(fromNet);
        return cached;
      }
      const net = await fromNet;
      if (net) return net;
      if (req.mode === "navigate") {
        const home = await cache.match("/");
        if (home) return home;
      }
      return new Response("Sin conexión", {
        status: 503,
        statusText: "Offline",
      });
    })(),
  );
});
