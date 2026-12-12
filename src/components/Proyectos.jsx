import Bloque from './Bloque.jsx'
import { proyectos } from '../data/portfolio.js'

export default function Proyectos() {
  return (
    <Bloque id="proyectos" titulo="Otros proyectos">
      <ul className="proyectos">
        {proyectos.map((p) => (
          <li key={p.titulo}>
            <div className="proyectos__cab">
              <h3>{p.titulo}</h3>
              <span className="meta">{p.año}</span>
            </div>
            <p>{p.descripcion}</p>
            <p className="meta">{p.stack}</p>
            <p className="acciones">
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo <span aria-hidden="true">↗</span></a>}
              {p.codigo && <a href={p.codigo} target="_blank" rel="noreferrer">Código <span aria-hidden="true">↗</span></a>}
            </p>
          </li>
        ))}
      </ul>
    </Bloque>
  )
}
