import { informacionGeneral } from '../data/cevicheriaData'
import '../styles/Header.css'

const Header = () => (
  <header className="header">
    <div className="container header-top">
      <img
        className="header-logo"
        src={`${import.meta.env.BASE_URL}imagenes/Cevicheria-logo.jpeg`}
        alt={`${informacionGeneral.nombre} logo`}
      />
    </div>
  </header>
)

export default Header
