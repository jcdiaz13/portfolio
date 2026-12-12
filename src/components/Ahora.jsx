import Bloque from './Bloque.jsx'
import { ahora } from '../data/portfolio.js'

export default function Ahora() {
  return (
    <Bloque id="ahora" titulo="Ahora mismo">
      <ul className="lista">
        {ahora.items.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <p className="meta">Actualizado en {ahora.actualizado}</p>
    </Bloque>
  )
}
