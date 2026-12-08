/* Page shell only. Audio, video, and book files are never cached. */
var CACHE = "neelam-shell-v30";
var PRECACHE = [
  "/",
  "/index.html",
  "/about/",
  "/assets/about/about-note.css",
  "/assets/portrait/portrait.webp",
  "/about/index.html",
  "/contact/",
  "/contact/index.html",
  "/contact/thanks/",
  "/contact/thanks/index.html",
  "/privacy/",
  "/privacy/index.html",
  "/icons/icon-maskable-192.png",
  "/css/style.css",
  "/js/site.js",
  "/js/player.js",
  "/read/",
  "/read/index.html",
  "/manifest.json",
  "/favicon.svg",
  "/feed.xml",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/404.html",
  "/books/pathiyum-muzhumaiyum/",
  "/books/pathiyum-muzhumaiyum/index.html",
  "/books/uppu-petti/",
  "/books/uppu-petti/index.html",
  "/books/adiyogi/",
  "/books/adiyogi/index.html",
  "/books/bible-to-quran/",
  "/books/bible-to-quran/index.html",
  "/books/peniel/",
  "/books/peniel/index.html",
  "/books/tireless-machine/",
  "/books/tireless-machine/index.html",
  "/books/francisco/",
  "/books/francisco/index.html",
  "/books/haetaron/",
  "/books/haetaron/index.html",
  "/books/hakai/",
  "/books/hakai/index.html",
  "/books/jathikkummi/",
  "/books/jathikkummi/index.html",
  "/books/joko-aishi/",
  "/books/joko-aishi/index.html",
  "/books/las-casas-indies/",
  "/books/las-casas-indies/index.html",
  "/books/layali-satih/",
  "/books/layali-satih/index.html",
  "/books/multan/",
  "/books/multan/index.html",
  "/books/prugavin-monastery-prisons/",
  "/books/prugavin-monastery-prisons/index.html",
  "/books/rauschenbusch/",
  "/books/rauschenbusch/index.html",
  "/books/rettaimalai-srinivasan/",
  "/books/rettaimalai-srinivasan/index.html",
  "/books/southern-horrors/",
  "/books/southern-horrors/index.html",
  "/books/walkers-appeal/",
  "/books/walkers-appeal/index.html",
  "/books/native-life-south-africa/",
  "/books/native-life-south-africa/index.html",
  "/books/urimai-namathu/",
  "/books/urimai-namathu/index.html",
  "/books/urimai-namathu-2/",
  "/books/urimai-namathu-2/index.html",
  "/books/urimai-namathu-3/",
  "/books/urimai-namathu-3/index.html",
  "/books/abraham-manal/",
  "/books/abraham-manal/index.html",
  "/books/athikaaramum-aramum/",
  "/books/athikaaramum-aramum/index.html",
  "/books/idhayamum-kuruthiyum/",
  "/books/idhayamum-kuruthiyum/index.html",
  "/books/maruthuva-pazhamozhigal/",
  "/books/maruthuva-pazhamozhigal/index.html",
  "/books/manitha-udalin-amaippu/",
  "/books/manitha-udalin-amaippu/index.html",
  "/books/manitha-udalin-amaippu-2/",
  "/books/manitha-udalin-amaippu-2/index.html",
  "/books/manitha-udalin-amaippu-3/",
  "/books/manitha-udalin-amaippu-3/index.html",
  "/books/manitha-udalin-amaippu-4/",
  "/books/manitha-udalin-amaippu-4/index.html",
  "/books/manitha-udalin-amaippu-5/",
  "/books/manitha-udalin-amaippu-5/index.html",
  "/books/kannum-kaanaatha-kari/",
  "/books/kannum-kaanaatha-kari/index.html",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE; }).map(function (key) {
          return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.destination === "audio" || req.destination === "video") return;
  if (/\.(pdf|mp3|mp4|m4a|wav|webm|zip)$/i.test(url.pathname)) return;
  if (url.pathname.indexOf("/data/") === 0) return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match("/index.html");
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res.ok && /\.(css|js|svg|png|xml|json)$/i.test(url.pathname)) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
