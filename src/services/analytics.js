const DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN
const URL = import.meta.env.VITE_PLAUSIBLE_URL || 'https://plausible.io'

let inicializado = false

export function initAnalytics() {
  if (!DOMAIN) {
    console.log('[Analytics] VITE_PLAUSIBLE_DOMAIN no configurado — omitiendo')
    return false
  }

  const script = document.createElement('script')
  script.src = `${URL}/js/script.js`
  script.setAttribute('data-domain', DOMAIN)
  script.defer = true
  document.head.appendChild(script)

  inicializado = true
  console.log(`[Analytics] Plausible inicializado para ${DOMAIN}`)
  return true
}

export function trackEvent(nombre, props = {}) {
  if (!inicializado || !window.plausible) {
    console.log(`[Analytics] Evento omitido (no inicializado): ${nombre}`, props)
    return
  }
  window.plausible(nombre, { props })
}
