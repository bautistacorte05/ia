import { generatePageMetadata } from '@/lib/metadata'

export const metadata = generatePageMetadata(
  'Contacto',
  'Ponete en contacto con el equipo de ByteHub.',
  '/contacto'
)

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'ByteHub'

export default function Contacto() {
  return (
    <div style={{ maxWidth: 800, margin: '3rem auto', padding: '0 1.5rem' }}>
      <h1>Contacto</h1>
      <div className="prose">
        <p>
          ¿Tenés alguna pregunta, sugerencia de artículo, corrección o querés colaborar con {SITE_NAME}?
          Nos encanta escuchar a nuestra comunidad.
        </p>
        <h2>Cómo contactarnos</h2>
        <p>
          Podés escribirnos a: <a href="mailto:hola@tu-dominio.com">hola@tu-dominio.com</a>
        </p>
        <p>Respondemos en un plazo de 24 a 48 horas hábiles.</p>
        <h2>Para qué podés contactarnos</h2>
        <ul>
          <li>Sugerir temas o herramientas para revisar</li>
          <li>Reportar errores o información desactualizada en un artículo</li>
          <li>Propuestas de colaboración o guest posts</li>
          <li>Consultas sobre publicidad o patrocinios</li>
          <li>Cualquier otro tema relacionado con el blog</li>
        </ul>
        <h2>Tiempo de respuesta</h2>
        <p>
          Nuestro equipo revisa los mensajes de lunes a viernes. Para consultas urgentes, también podés
          encontrarnos en nuestras redes sociales.
        </p>
      </div>
    </div>
  )
}
