import { useState } from 'react'
import { informacionGeneral } from '../data/cevicheriaData'
import '../styles/Consulta.css'

const Consulta = () => {
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    mensaje: '',
  })
  const [enviado, setEnviado] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setEnviado(true)
  }

  return (
    <div className="page consulta">
      <section className="page-hero">
        <div>
          <p className="eyebrow">Reserva y pedidos</p>
          <h2>Consulta rapida</h2>
        </div>
        <p className="page-lead">
          Escribenos para reservas, pedidos o eventos especiales.
        </p>
      </section>

      <div className="consulta-grid">
        <form className="consulta-form" onSubmit={handleSubmit}>
          <label>
            Nombre
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
            />
          </label>
          <label>
            Telefono
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="Tu telefono"
              required
            />
          </label>
          <label>
            Mensaje
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              placeholder="Que deseas pedir?"
              rows="4"
              required
            />
          </label>
          <button className="btn" type="submit">
            Enviar consulta
          </button>
          {enviado && (
            <p className="form-success">Gracias, te responderemos pronto.</p>
          )}
        </form>

        <div className="consulta-info">
          <h3>Visitanos</h3>
          <p>{informacionGeneral.direccion}</p>
          <p>{informacionGeneral.horarios}</p>
          <p>{informacionGeneral.telefono}</p>
          <p>{informacionGeneral.email}</p>
          <div className="info-card">
            <p>Delivery y recojo disponibles</p>
            <span>Consultas por WhatsApp o llamada directa.</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Consulta
