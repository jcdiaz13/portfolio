import Bloque from './Bloque.jsx'
import { habilidades } from '../data/portfolio.js'

export default function Habilidades() {
  return (
    <Bloque id="habilidades" titulo="Habilidades">
      <dl className="filas">
        {habilidades.map((h) => (
          <div key={h.area}>
            <dt>{h.area}</dt>
            <dd>{h.texto}</dd>
          </div>
        ))}
      </dl>
    </Bloque>
  )
}
