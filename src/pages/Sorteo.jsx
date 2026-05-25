import { sorteo } from '../data/cevicheriaData'
import '../styles/Sorteo.css'

const FORM_URL1 = import.meta.env.VITE_SORTEO_FORM_URL1 || ''
const FORM_URL2 = import.meta.env.VITE_SORTEO_FORM_URL2 || ''
const Sorteo = () => (
  <div className="page sorteo">
    <section className="page-hero">
      <div>
        <p className="eyebrow">Sorteo especial</p>
        <h2>{sorteo.titulo}</h2>
      </div>
      <p className="page-lead">{sorteo.descripcion}</p>
    </section>

    <section className="sorteo-hero">
      <div>
        <h3>Participa por combos y experiencias cevicheras</h3>
        <p>
          Completa tus datos y adjunta tu comprobante para recibir tu ticket de
          participacion.
        </p>
      </div>
      <span className="sorteo-tag">{sorteo.mensajeCTA}</span>
    </section>

    <section className="sorteo-form-wrapper" id="formulario">
      <div className="sorteo-iframe-card">
        
        <iframe
          className="sorteo-iframe"
          src={FORM_URL2}
          title="Formulario de sorteo"
          loading="lazy"
        />
        <p className="form-note">Todos los datos son obligatorios.</p>
        <iframe
          className="sorteo-iframe"
          src={FORM_URL1}
          title="Formulario de sorteo"
          loading="lazy"
        />

      </div>

      <aside className="sorteo-info">
        <h4>Requisitos</h4>
        <ul>
          <li>Adjunta una imagen clara del comprobante.</li>
          <li>Ingresa tus datos reales para el contacto.</li>
          <li>Un ticket por compra registrada.</li>
        </ul>
        <p className="info-note">
          Si tienes dudas, escribenos por WhatsApp desde el footer.
        </p>
      </aside>
    </section>
  </div>
)

export default Sorteo
