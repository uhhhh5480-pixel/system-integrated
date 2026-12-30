const CACHE_NAME = "system-integrated-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // نترك الطلبات تمر مباشرة من الإنترنت
  // حتى لا نخزن بيانات Supabase أو جلسات المستخدمين.
});