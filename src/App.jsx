import Header from './components/Header.jsx'
import Ahora from './components/Ahora.jsx'
import Purgatio from './components/Purgatio.jsx'
import Proyectos from './components/Proyectos.jsx'
import Habilidades from './components/Habilidades.jsx'
import Formacion from './components/Formacion.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'

const SECCIONES = [
  { id: 'purgatio', label: 'Purgatio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contacto' },
]

export default function App() {
  const activa = useActiveSection(['ahora', ...SECCIONES.map((s) => s.id)])
  return (
    <>
      <Header secciones={SECCIONES} activa={activa} />
      <main>
        <Ahora />
        <Purgatio />
        <Proyectos />
        <Habilidades />
        <Formacion />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
