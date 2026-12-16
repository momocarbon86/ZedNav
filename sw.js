// ZedNav offline cache. Change VERSION after every update so phones fetch the new files.
const VERSION = 'zednav-2.5.0-1';
const FILES = [
 "./",
 "./app/",
 "./app/assets/AssetManifest.bin",
 "./app/assets/AssetManifest.bin.json",
 "./app/assets/FontManifest.json",
 "./app/assets/NOTICES",
 "./app/assets/assets/branding/logo.png",
 "./app/assets/assets/data/zambia_outline.json",
 "./app/assets/assets/map/land_theme.xml",
 "./app/assets/fonts/MaterialIcons-Regular.otf",
 "./app/assets/fonts/fallback/Roboto-Regular.ttf",
 "./app/assets/packages/cupertino_icons/assets/CupertinoIcons.ttf",
 "./app/assets/packages/flutter_map/lib/assets/flutter_map_logo.png",
 "./app/assets/packages/flutter_map/lib/assets/fonts/icons/AttributionLayerInfoIcons.ttf",
 "./app/assets/packages/flutter_map_vector_tiles/shaders/hillshade.frag",
 "./app/assets/packages/flutter_map_vector_tiles/shaders/hillshade_prepare.frag",
 "./app/assets/packages/material_ui/shaders/ink_sparkle.frag",
 "./app/assets/packages/wakelock_plus/assets/no_sleep.js",
 "./app/assets/shaders/ink_sparkle.frag",
 "./app/assets/shaders/stretch_effect.frag",
 "./app/canvaskit/canvaskit.js",
 "./app/canvaskit/canvaskit.wasm",
 "./app/canvaskit/chromium/canvaskit.js",
 "./app/canvaskit/chromium/canvaskit.wasm",
 "./app/embed.js",
 "./app/favicon.png",
 "./app/flutter.js",
 "./app/flutter_bootstrap.js",
 "./app/icons/Icon-192.png",
 "./app/icons/Icon-512.png",
 "./app/icons/Icon-maskable-192.png",
 "./app/icons/Icon-maskable-512.png",
 "./app/index.html",
 "./app/main.dart.js",
 "./app/pdfjs/pdf.min.mjs",
 "./app/pdfjs/pdf.worker.min.mjs",
 "./app/version.json",
 "./favicon.ico",
 "./icons/zednav-icon-180.png",
 "./icons/zednav-icon-192.png",
 "./icons/zednav-icon-512.png",
 "./icons/zednav-icon-maskable-192.png",
 "./icons/zednav-icon-maskable-512.png",
 "./index.html",
 "./logo/zednav-logo-512.png",
 "./logo/zednav-logo.svg",
 "./logo/zednav-wordmark-dark.svg",
 "./logo/zednav-wordmark-light.svg",
 "./logo/zednav-wordmark-white.svg",
 "./manifest.webmanifest",
 "./shots/compass.webp",
 "./shots/drawer.webp",
 "./shots/hub.webp",
 "./shots/land.webp",
 "./shots/layers.webp",
 "./shots/map.webp",
 "./shots/settings.webp",
 "./shots/tips.webp",
 "./shots/welcome.webp"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // Pages: try the network first so updates show, fall back to the saved copy offline.
    e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); }
    return res;
  })));
});
