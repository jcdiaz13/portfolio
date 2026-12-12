import Bloque from './Bloque.jsx'
import { purgatio } from '../data/portfolio.js'

export default function Purgatio() {
  return (
    <Bloque id="purgatio" titulo="Proyecto principal">
      <article className="destacado">
        <h3>{purgatio.titulo}</h3>
        <p className="destacado__sub">{purgatio.subtitulo}</p>
        <ol className="linea">
          {purgatio.capitulos.map((c, i) => (
            <li key={c.cuando} className={i === purgatio.capitulos.length - 1 ? 'is-hoy' : ''}>
              <span className="linea__cuando">{c.cuando}</span>
              <p>{c.texto}</p>
            </li>
          ))}
        </ol>
        <p className="meta">{purgatio.stack}</p>
        <p className="acciones">
          <a href={purgatio.demo} target="_blank" rel="noreferrer">Jugar <span aria-hidden="true">↗</span></a>
          <a href={purgatio.codigo} target="_blank" rel="noreferrer">Código <span aria-hidden="true">↗</span></a>
        </p>
      </article>
    </Bloque>
  )
}
