import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata(
  'Sobre nosotros',
  'Conocé al equipo detrás del blog y nuestra misión.',
  '/sobre-nosotros'
)

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'ByteHub'

export default function SobreNosotros() {
  return (
    <div style={{ maxWidth: 800, margin: '3rem auto', padding: '0 1.5rem' }}>
      <h1>{SITE_NAME} — Sobre nosotros</h1>
      <div className="prose">
        <p>
          {SITE_NAME} es un blog de tecnología en español creado para ayudar a desarrolladores, estudiantes y entusiastas
          a mantenerse al día con las últimas novedades en inteligencia artificial, software y herramientas digitales.
        </p>
        <h2>Nuestra misión</h2>
        <p>
          Creemos que el conocimiento tecnológico de calidad debe estar disponible en español. Nuestros artículos están
          escritos por personas que usan estas herramientas a diario y comparten su experiencia real, sin tecnicismos
          innecesarios y con ejemplos prácticos.
        </p>
        <h2>Qué encontrás acá</h2>
        <ul>
          <li><strong>Reviews honestas</strong> de herramientas de IA y software</li>
          <li><strong>Tutoriales paso a paso</strong> para developers de todos los niveles</li>
          <li><strong>Comparativas</strong> para ayudarte a elegir la mejor herramienta</li>
          <li><strong>Noticias</strong> del mundo tech filtradas y explicadas en español</li>
        </ul>
        <h2>Transparencia</h2>
        <p>
          Algunos artículos pueden contener enlaces de afiliados o publicidad de Google AdSense. Esto nos permite
          mantener el blog gratuito y seguir produciendo contenido. Nuestra editorial no está influenciada por los
          anunciantes — solo recomendamos lo que realmente usamos.
        </p>
        <h2>Contacto</h2>
        <p>
          ¿Tenés una pregunta, sugerencia o querés colaborar? Visitá nuestra{' '}
          <a href="/contacto">página de contacto</a>.
        </p>
      </div>
    </div>
  )
}
