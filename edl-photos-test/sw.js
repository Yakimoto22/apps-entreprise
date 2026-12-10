// Garde l'appli disponible sans réseau (cave, sous-sol…).
/* Copie de TEST : ne supprime que ses propres caches (même domaine que la vraie appli, dont les caches ne doivent pas être touchés). */
const CACHE = "edl-test-v1";  /* à changer en même temps que APP_VERSION dans index.html */
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.png", "icon-180.png", "logo.png",
  "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE && x.startsWith("edl-test-")).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin && !FILES.includes(e.request.url)) return;  /* recherche d'adresse : jamais mise en cache */
  /* Toujours demander la dernière version au serveur (pas de copie périmée du navigateur), le cache ne sert que hors réseau. */
  const same = new URL(e.request.url).origin === location.origin;
  /* Réseau faible (chantier, cave) : au bout de 4 s on prend la copie enregistrée, si elle existe. */
  const net = fetch(e.request, same ? { cache: "no-cache" } : {}).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; });
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  const slow = new Promise(res => setTimeout(res, 4000)).then(cached).then(r => r || net);
  e.respondWith(Promise.race([net.catch(() => cached().then(r => r || Response.error())), slow]));
});
