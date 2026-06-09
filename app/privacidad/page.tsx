import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata(
  'Política de privacidad',
  'Cómo recopilamos, usamos y protegemos tu información.',
  '/privacidad'
)

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'ByteHub'
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tu-dominio.com'

export default function Privacidad() {
  return (
    <div style={{ maxWidth: 800, margin: '3rem auto', padding: '0 1.5rem' }}>
      <h1>Política de privacidad</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Última actualización: junio de 2026</p>
      <div className="prose">
        <p>
          En {SITE_NAME} ({SITE_URL}) nos tomamos muy en serio tu privacidad. Esta política explica
          qué información recopilamos y cómo la usamos.
        </p>
        <h2>Información que recopilamos</h2>
        <p>
          No recopilamos información personal identificable directamente. Sin embargo, utilizamos servicios de terceros
          que pueden recopilar información de forma anónima:
        </p>
        <ul>
          <li><strong>Google AdSense:</strong> muestra anuncios personalizados basados en tus intereses. Utiliza cookies para este fin.</li>
          <li><strong>Google Analytics</strong> (si está habilitado): recopila datos anónimos de visitas para mejorar el contenido.</li>
        </ul>
        <h2>Cookies</h2>
        <p>
          Utilizamos cookies técnicas necesarias para el funcionamiento del sitio y cookies de terceros (Google AdSense)
          para la personalización de anuncios. Al continuar navegando, aceptás el uso de cookies conforme a esta política.
        </p>
        <h2>Google AdSense</h2>
        <p>
          Google utiliza la cookie DART para mostrar anuncios basados en visitas anteriores a este sitio y a otros sitios
          en Internet. Podés deshabilitar el uso de la cookie DART visitando la{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Política de privacidad de Google Ads
          </a>.
        </p>
        <h2>Tus derechos</h2>
        <p>
          Tenés derecho a acceder, rectificar y suprimir tus datos. Para ejercer estos derechos, contactanos a través
          de nuestra <a href="/contacto">página de contacto</a>.
        </p>
        <h2>Cambios en esta política</h2>
        <p>
          Podemos actualizar esta política periódicamente. Te notificaremos de cambios significativos publicando la
          nueva versión en esta página con la fecha de actualización.
        </p>
      </div>
    </div>
  )
}
