import { Routes, Route } from 'react-router-dom'
import Inicio from '../pages/Inicio'
import Servicios from '../pages/Servicios'
import Consulta from '../pages/Consulta'
import Sorteo from '../pages/Sorteo'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Inicio />} />
    <Route path="/servicios" element={<Servicios />} />
    <Route path="/consulta" element={<Consulta />} />
    <Route path="/sorteo" element={<Sorteo />} />
  </Routes>
)

export default AppRoutes
