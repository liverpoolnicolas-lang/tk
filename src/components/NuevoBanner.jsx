import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'
import { WaIcon, FlechaIcon } from './Iconos.jsx'
import { imagenDe, waConsultaUrl } from '../data/sitio.js'

// Banner grande para el producto marcado como "nuevo" en productos.json.
// Se usa en la página de productos.
export default function NuevoBanner({ producto }) {
  const datos = (producto.puntos || []).slice(0, 4)
  const url = '/producto/' + producto.slug

  return (
    <div className="nuevo-banner">
      <Link to={url} className="nuevo-banner-img" aria-label={'Ver ' + producto.nombre}>
        <ImagenProducto src={imagenDe(producto)} alt={producto.nombre} eager />
      </Link>

      <div className="nuevo-banner-texto">
        <span className="nuevo-banner-tag">Nuevo producto</span>
        <Link to={url} className="nuevo-banner-titulo">{producto.nombre}</Link>
        <p className="nuevo-banner-desc">{producto.descripcion}</p>
        {datos.length > 0 && (
          <ul className="nuevo-banner-datos">
            {datos.map((d) => <li key={d}>{d}</li>)}
          </ul>
        )}
      </div>

      <div className="nuevo-banner-acciones">
        <Link className="btn-light" to={url}>Ver producto <FlechaIcon size={15} /></Link>
        <a className="btn-ghost" href={waConsultaUrl(producto)} target="_blank" rel="noreferrer">
          <WaIcon size={16} /> Consultar precio
        </a>
      </div>
    </div>
  )
}
