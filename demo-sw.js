// Service worker da demonstração: responde a /uploads/<nome> com o arquivo guardado no IndexedDB do navegador.
const DB = 'nexus-demo-arquivos'
const STORE = 'f'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

function ler(nome) {
  return new Promise((resolve) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onerror = () => resolve(null)
    req.onsuccess = () => {
      const g = req.result.transaction(STORE, 'readonly').objectStore(STORE).get(nome)
      g.onsuccess = () => resolve(g.result || null)
      g.onerror = () => resolve(null)
    }
  })
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (u.origin !== self.location.origin) return
  const m = /^\/uploads\/([A-Za-z0-9_-]{8,64}\.[a-z0-9]{2,4})$/.exec(u.pathname)
  if (!m) return
  e.respondWith(
    (async () => {
      const blob = await ler(m[1])
      if (!blob) return new Response('Arquivo não encontrado neste navegador', { status: 404 })
      const headers = { 'content-type': blob.type || 'application/octet-stream', 'accept-ranges': 'bytes', 'cache-control': 'no-store' }
      const range = /^bytes=(\d*)-(\d*)$/.exec(e.request.headers.get('range') || '')
      if (range && (range[1] || range[2])) {
        const total = blob.size
        let ini = range[1] ? Number(range[1]) : Math.max(0, total - Number(range[2]))
        let fim = range[1] && range[2] ? Number(range[2]) : total - 1
        fim = Math.min(fim, total - 1)
        if (ini > fim) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${total}` } })
        return new Response(blob.slice(ini, fim + 1), { status: 206, headers: { ...headers, 'content-range': `bytes ${ini}-${fim}/${total}`, 'content-length': String(fim - ini + 1) } })
      }
      return new Response(blob, { status: 200, headers: { ...headers, 'content-length': String(blob.size) } })
    })()
  )
})
