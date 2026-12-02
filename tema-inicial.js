// Aplica o tema visual guardado ANTES do primeiro desenho (sem piscar o tema padrão): o da mesa, no link de uma mesa,
// ou o da conta. Arquivo à parte porque a CSP não deixa script embutido no HTML. O resto fica em src/tema/tema.js.
;(function () {
  try {
    var t = localStorage.getItem('nexus.tema')
    var m = /\/mesa\/([A-Za-z0-9_-]+)/.exec(location.pathname)
    if (m) t = localStorage.getItem('nexus.tema.mesa.' + m[1]) || t
    // temas que saíram em 12/2026 viram o equivalente (o mesmo mapa de shared/src/temas.js, TEMAS_ANTIGOS)
    var antigos = { terror: 'lovecraft', gotico: 'vampiro', cyber: 'cacadores' }
    if (t && antigos[t]) t = antigos[t]
    if (t && /^[a-z]{2,20}$/.test(t)) document.documentElement.setAttribute('data-tema', t)
  } catch (e) {
    /* sem armazenamento: fica o padrão */
  }
})()
