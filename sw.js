// Сначала берём свежую версию из сети, без интернета — сохранённую
self.addEventListener("install", e => e.waitUntil(
  caches.open("v1").then(c => c.addAll(["./", "manifest.json", "icon.svg"]))
));
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open("v1").then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match(e.request))
));
