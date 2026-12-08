self.addEventListener('push', event => {
  let data; try { data = event.data.json(); } catch { data = { title: 'Status update', body: event.data?.text() || '' }; }
  event.waitUntil(self.registration.showNotification(String(data.title || 'Status update'), { body: String(data.body || ''), data: { url: data.url }, tag: data.id || undefined }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close(); const url = new URL(event.notification.data?.url || './', self.location.href);
  if (url.origin === self.location.origin) event.waitUntil(self.clients.openWindow(url.href));
});
