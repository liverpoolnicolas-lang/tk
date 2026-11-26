import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { AtrasIcon } from '../components/Iconos.jsx'

export default function NotFound({ mensaje }) {
  return (
    <>
      <Navbar />
      <main className="page not-found">
        <div className="not-found-code">404</div>
        <h1>Página no encontrada</h1>
        <p>{mensaje || 'La página que buscas no existe o fue movida.'}</p>
        <Link to="/" className="btn-primary">
          <AtrasIcon size={16} /> Volver al inicio
        </Link>
      </main>
    </>
  )
}
