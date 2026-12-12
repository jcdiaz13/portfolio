import { perfil, ahora, enlaces } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="pie">
      <p>{perfil.nombre} · {ahora.actualizado}</p>
      <a href={enlaces.github} target="_blank" rel="noreferrer">{enlaces.github.replace(/^https?:\/\//, '')}</a>
    </footer>
  )
}
