import { Link } from 'react-router-dom'
import {
  beneficios,
  informacionGeneral,
  serviciosProductos,
} from '../data/cevicheriaData'
import '../styles/Inicio.css'

const Inicio = () => {
  const destacados = serviciosProductos.slice(0, 3)

  return (
    <div className="page inicio">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Frescura diaria en cada plato</p>
          <h2>{informacionGeneral.slogan}</h2>
          <p className="hero-text">{informacionGeneral.descripcion}</p>
          <div className="hero-actions">
            <Link className="btn" to="/servicios">
              Ver carta
            </Link>
            <Link className="btn ghost" to="/consulta">
              Reservar mesa
            </Link>
          </div>
          <div className="hero-info">
            <div>
              <span>Horario</span>
              <strong>{informacionGeneral.horarios}</strong>
            </div>
            <div>
              <span>Direccion</span>
              <strong>{informacionGeneral.direccion}</strong>
            </div>
          </div>
        </div>
        <div className="hero-card">
          <p className="hero-card-label">Recomendado</p>
          <h3>Ceviche clasico + chicha</h3>
          <p>Disponible todo el dia con insumos del mar.</p>
        </div>
      </section>

      <section className="highlight-grid">
        {beneficios.map((beneficio) => (
          <div key={beneficio.titulo} className="highlight-card">
            <h3>{beneficio.titulo}</h3>
            <p>{beneficio.detalle}</p>
          </div>
        ))}
      </section>

      <section className="featured">
        <div className="section-header">
          <h3>Platos destacados</h3>
          <Link to="/servicios">Ver toda la carta</Link>
        </div>
        <div className="card-grid">
          {destacados.map((item) => (
            <article key={item.id} className="dish-card">
              <p className="dish-category">{item.categoria}</p>
              <h4>{item.nombre}</h4>
              <p>{item.descripcion}</p>
              <span className="dish-price">{item.precio}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Inicio
