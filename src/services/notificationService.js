let permiso = Notification.permission

export async function solicitarPermiso() {
  if (!('Notification' in window)) return false
  if (permiso === 'granted') return true
  if (permiso === 'denied') return false
  const res = await Notification.requestPermission()
  permiso = res
  return res === 'granted'
}

export function mostrarNotificacion({ titulo, cuerpo, sonido, onClick }) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return

  const n = new Notification(titulo, {
    body: cuerpo,
    icon: '/vite.svg',
  })

  if (sonido) {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      osc.frequency.value = 800
      osc.type = 'sine'
      osc.connect(ctx.destination)
      osc.start()
      setTimeout(() => osc.stop(), 200)
    } catch {}
  }

  if (onClick) {
    n.onclick = () => {
      window.focus()
      onClick()
    }
  }
}

export function puedeNotificar() {
  return 'Notification' in window && Notification.permission === 'granted'
}
