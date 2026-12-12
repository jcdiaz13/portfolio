import { perfil, enlaces } from '../data/portfolio.js'

export default function Header({ secciones, activa }) {
  return (
    <>
      <nav className="nav" aria-label="Secciones">
        <a href="#top" className="nav__marca">{perfil.nombreCorto}</a>
        <ul>
          {secciones.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={activa === s.id ? 'true' : undefined}>{s.label}</a>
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
