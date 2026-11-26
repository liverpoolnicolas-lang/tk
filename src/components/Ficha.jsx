import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'
import { imagenDe } from '../data/sitio.js'
import '../promo.css'

// Ficha de producto: foto cuadrada, categoría y nombre. Se usa en el catálogo y en "Más en ..." de cada producto.
export default function Ficha({ producto }) {
  return (
    <Link to={'/producto/' + producto.slug} className={'ficha' + (producto.nuevo ? ' ficha--nuevo' : '')}>
      <div className="ficha-img">
        <ImagenProducto src={imagenDe(producto)} alt={producto.nombre} />
        {producto.nuevo && <span className="promo-badge">Nuevo producto</span>}
      </div>
      <div className="ficha-info">
        <span className="ficha-cat">{producto.categoria}</span>
        <h3 className="ficha-name">{producto.nombre}</h3>
        <span className="ficha-barra" />
      </div>
    </Link>
  )
}
