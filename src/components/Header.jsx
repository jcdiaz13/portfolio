import { useEffect, useState } from 'react'
import { perfil, enlaces } from '../data/portfolio.js'

export default function Header({ secciones, activa }) {
  const [abierto, setAbierto] = useState(false)

  // Cierra el menú con Escape o si la pantalla pasa a escritorio
  useEffect(() => {
    if (!abierto) return
    const tecla = (e) => e.key === 'Escape' && setAbierto(false)
    const mq = window.matchMedia('(min-width: 761px)')
    const cambio = (e) => e.matches && setAbierto(false)
    window.addEventListener('keydown', tecla)
    mq.addEventListener('change', cambio)
    return () => {
      window.removeEventListener('keydown', tecla)
      mq.removeEventListener('change', cambio)
    }
  }, [abierto])

  return (
    <>
      <nav className={`nav${abierto ? ' is-abierto' : ''}`} aria-label="Secciones">
        <a href="#top" className="nav__marca" onClick={() => setAbierto(false)}>{perfil.nombreCorto}</a>
        <button
          type="button"
          className="nav__boton"
          aria-expanded={abierto}
          aria-controls="nav-menu"
          onClick={() => setAbierto((a) => !a)}
        >
          {abierto ? 'Cerrar' : 'Menú'}
          <span className="nav__icono" aria-hidden="true" />
        </button>
        <ul id="nav-menu">
          {secciones.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={activa === s.id ? 'true' : undefined}
                onClick={() => setAbierto(false)}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <header id="top" className="hero">
        <img className="hero__foto" src={perfil.foto} alt={`Foto de ${perfil.nombre}`} width="96" height="96" />
        <p className="hero__rol">Desarrollador web y multiplataforma · {perfil.ubicacion}</p>
        <h1>{perfil.nombre}</h1>
        <p className="hero__intro">{perfil.intro}</p>
        <p className="hero__busco">
          <span className="punto" aria-hidden="true" />
          {perfil.buscando}
        </p>
        <ul className="enlaces">
          <li><a href={`mailto:${enlaces.email}`}>Email</a></li>
          <li><a href={enlaces.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
          <li><a href={enlaces.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
          <li><a href={enlaces.cv} target="_blank" rel="noreferrer">CV <span aria-hidden="true">↗</span></a></li>
        </ul>
      </header>
    </>
  )
}
