import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import '../styles/Menu.css'

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const getLinkClass = ({ isActive }) =>
    `menu-link${isActive ? ' active' : ''}`

  return (
    <nav className="menu">
      <div className="container menu-content">
        <p className="menu-label">Carta y novedades</p>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? 'Cerrar' : 'Menu'}
        </button>
        <div className={`menu-links${isOpen ? ' open' : ''}`}>
          <NavLink to="/" end className={getLinkClass}>
            Inicio
          </NavLink>
          <NavLink to="/servicios" className={getLinkClass}>
            Servicios
          </NavLink>
          <NavLink to="/consulta" className={getLinkClass}>
            Consulta
          </NavLink>
          <NavLink to="/sorteo" className={getLinkClass}>
            Sorteo
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Menu
