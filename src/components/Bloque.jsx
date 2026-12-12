// Fila: etiqueta a la izquierda, contenido a la derecha (se apila en móvil)
export default function Bloque({ id, titulo, children }) {
  return (
    <section id={id} className="bloque">
      <h2 className="bloque__label">{titulo}</h2>
      <div className="bloque__body">{children}</div>
    </section>
  )
}
