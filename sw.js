/* Lucky Table service worker: the app opens from this phone's own files, with or without signal,
   and the next version is fetched behind it. So a deploy shows on the SECOND open after it. */
var VERSION = 'lt-v23';
/* Cache Storage is shared across every app on this origin (marktran4.github.io), so the
   activate sweep must only ever touch OUR caches — deleting by "not the current version"
   would wipe the other PWAs hosted here. */
var CACHE_PREFIX = 'lt-';
var ASSETS = ['index.html', 'manifest.webmanifest', 'firebase-config.js', 'places-config.js', 'icon-180.png', 'icon-512.png'];

/* The files are kept as whole SETS, one cache per version ('lt-v23.<time>'). index.html and the
   config files only make sense together, so a set is never edited: a refresh saves a complete
   new one or nothing, and a page keeps the set it opened from even if a newer one lands while
   it is still loading. */
var pages = {}, lastSet = null;          // page id -> its set; and the set last opened

function setNames(){                     // newest first
  return caches.keys().then(function (keys) {
    return keys.filter(function (k) { return k.lastIndexOf(VERSION + '.', 0) === 0; }).sort().reverse();
  });
}
/* Newest complete set, or null. Incomplete = the phone stopped us part-way through saving it. */
function newestSet(){
  return setNames().then(function (names) {
    return names.reduce(function (found, n) {
      return found.then(function (hit) {
        if (hit) return hit;
        return caches.open(n).then(function (c) { return c.keys(); }).then(function (k) { return k.length >= ASSETS.length ? n : null; });
      });
    }, Promise.resolve(null));
  });
}
/* Fetch every file; save them as a new set only if all arrived and something changed. */
function refresh(){
  return Promise.all(ASSETS.map(function (a) {
    return fetch(a, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw new Error(a + ' ' + res.status);
      return res.clone().text().then(function (t) { return { url: a, res: res, text: t }; });
    });
  })).then(function (files) {
    var after = 0;                       // the set it replaces; a new one always sorts later, whatever the phone's clock says
    return newestSet().then(function (n) {
      if (!n) return false;
      after = +n.slice(VERSION.length + 1);
      return caches.open(n).then(function (c) {
        return Promise.all(files.map(function (f) {
          return c.match(f.url).then(function (old) { return old ? old.text() : null; }).then(function (t) { return t === f.text; });
        }));
      }).then(function (same) { return same.every(Boolean); });
    }).then(function (unchanged) {
      if (unchanged) return;
      return caches.open(VERSION + '.' + Math.max(Date.now(), after + 1)).then(function (c) {
        return Promise.all(files.map(function (f) { return c.put(f.url, f.res); }));
      }).then(setNames).then(function (names) {      // keep the new one, and the one now on screen
        return Promise.all(names.slice(1).filter(function (n) { return n !== lastSet; }).map(function (n) { return caches.delete(n); }));
      });
    });
  });
}

self.addEventListener('install', function (e) {
  e.waitUntil(refresh().then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.lastIndexOf(CACHE_PREFIX, 0) === 0 && k.lastIndexOf(VERSION + '.', 0) !== 0;   // our old versions only
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url), scope = new URL('./', self.location.href);
  if (e.request.method !== 'GET' || url.origin !== scope.origin || url.pathname.lastIndexOf(scope.pathname, 0) !== 0) return;
  // Cross-origin (Firebase SDK, Google Places, place photos): the browser handles it normally.
  var open = e.request.mode === 'navigate', file = url.pathname.slice(scope.pathname.length) || 'index.html';
  if (ASSETS.indexOf(file) === -1) return;

  var from = open ? newestSet() : Promise.resolve(pages[e.clientId] || lastSet || newestSet());
  e.respondWith(from.then(function (n) {
    if (open){ lastSet = n; if (e.resultingClientId) pages[e.resultingClientId] = n; }
    if (!n) return fetch(e.request);
    return caches.open(n).then(function (c) { return c.match(file); }).then(function (hit) { return hit || fetch(e.request); });
  }));
  if (open) e.waitUntil(from.then(refresh).catch(function () {}));   // offline: try again next open
});
