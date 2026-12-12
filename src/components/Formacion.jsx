import Bloque from './Bloque.jsx'
import { formacion } from '../data/portfolio.js'

export default function Formacion() {
  return (
    <Bloque id="formacion" titulo="Formación">
      <dl className="filas">
        {formacion.map((f) => (
          <div key={f.titulo}>
            <dt className="meta">{f.fechas}</dt>
            <dd>
              {f.titulo}
              <span className="filas__sub">{f.centro}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Bloque>
  )
}
