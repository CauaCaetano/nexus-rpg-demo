// Aplica o tema visual guardado ANTES do primeiro desenho (sem piscar o tema padrão): o da mesa, no link de uma mesa,
// ou o da conta. Arquivo à parte porque a CSP não deixa script embutido no HTML. O resto fica em src/tema/tema.js.
;(function () {
  try {
    var t = localStorage.getItem('nexus.tema')
    var m = /\/mesa\/([A-Za-z0-9_-]+)/.exec(location.pathname)
    if (m) t = localStorage.getItem('nexus.tema.mesa.' + m[1]) || t
    if (t && /^[a-z]{2,20}$/.test(t)) document.documentElement.setAttribute('data-tema', t)
  } catch (e) {
    /* sem armazenamento: fica o padrão */
  }
})()
