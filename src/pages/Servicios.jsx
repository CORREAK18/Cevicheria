import { serviciosProductos } from '../data/cevicheriaData'
import '../styles/Servicios.css'

const Servicios = () => (
  <div className="page servicios">
    <section className="page-hero">
      <div>
        <p className="eyebrow">Carta completa</p>
        <h2>Servicios y platos</h2>
      </div>
      <p className="page-lead">
        Descubre nuestras especialidades de mar y combinaciones criollas.
      </p>
    </section>

    <section className="card-grid">
      {serviciosProductos.map((item) => (
        <article key={item.id} className="dish-card">
          <div className="dish-head">
            <h3>{item.nombre}</h3>
            <span className="dish-price">{item.precio}</span>
          </div>
          <p className="dish-category">{item.categoria}</p>
          <p>{item.descripcion}</p>
        </article>
      ))}
    </section>
  </div>
)

export default Servicios
