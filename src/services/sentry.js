import * as Sentry from '@sentry/react'

const dsn = import.meta.env.VITE_SENTRY_DSN

export function initSentry() {
  if (!dsn) {
    console.log('[Sentry] DSN no configurado — omitiendo inicialización')
    return false
  }

  Sentry.init({
    dsn,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.replayIntegration(),
    ],
    tracesSampleRate: 0.1,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    environment: import.meta.env.PROD ? 'production' : 'development',
    release: `proyecto2@${__APP_VERSION__}`,
  })

  console.log('[Sentry] Inicializado correctamente')
  return true
}

export default Sentry
