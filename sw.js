// Prato Garantido - service worker simples (permite instalar o app).
// Não guarda dados: o app sempre busca a versão mais nova na internet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
