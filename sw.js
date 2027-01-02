
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "HEATBEAT", {
    body: d.body || "新しいニュースがあります",
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: d.tag || "heatbeat-news",
    renotify: true,
    data: { url: d.url || "./#news" }
  }));
});

self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var u = new URL((e.notification.data && e.notification.data.url) || "./#news", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i];
      if (c.url.indexOf(self.registration.scope) === 0 && "focus" in c) {
        c.postMessage({ open: /#star$/.test(u) ? "star" : "news" });
        return c.focus();
      }
    }
    return self.clients.openWindow(u);
  }));
});
