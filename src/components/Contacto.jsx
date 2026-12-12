import { useState } from 'react'
import Bloque from './Bloque.jsx'
import { enlaces } from '../data/portfolio.js'

export default function Contacto() {
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(enlaces.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      /* si el navegador no deja copiar, el correo sigue visible */
    }
  }
  return (
    <Bloque id="contacto" titulo="Contacto">
      <p className="contacto__texto">
        ¿Tienes una oferta de trabajo o una pregunta sobre algo de lo que hay aquí? Escríbeme, contesto rápido.
      </p>
      <div className="contacto__mail">
        <a href={`mailto:${enlaces.email}`}>{enlaces.email}</a>
        <button type="button" onClick={copiar}>{copiado ? 'Copiado' : 'Copiar'}</button>
      </div>
    </Bloque>
  )
}
