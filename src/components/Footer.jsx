import { informacionGeneral, configuracion } from '../data/cevicheriaData'
import '../styles/Footer.css'

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <h3>{informacionGeneral.nombre}</h3>
        <p>{informacionGeneral.descripcion}</p>
      </div>
      <div>
        <h4>Contacto</h4>
        <p>{informacionGeneral.telefono}</p>
        <p>{informacionGeneral.email}</p>
        <p>{informacionGeneral.direccion}</p>
        <p>{informacionGeneral.horarios}</p>
        <div className="footer-actions">
          <a className="btn small" href={`tel:${informacionGeneral.telefono}`}>
            Llamar
          </a>
          <a
            className="btn ghost small"
            href={`https://wa.me/${informacionGeneral.telefono.replace(/\D/g, '')}?text=${encodeURIComponent(
              configuracion.whatsappMensaje,
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div>
        <h4>Redes</h4>
        <a href={configuracion.redesSociales.facebook} target="_blank" rel="noreferrer">
          Facebook
        </a>
        <a href={configuracion.redesSociales.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
      </div>
    </div>
    <p className="footer-copy">© 2026 {informacionGeneral.nombre}</p>
  </footer>
)

export default Footer
