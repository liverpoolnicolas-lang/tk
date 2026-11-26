import { useState, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  BASE,
  NEGOCIO,
  WA_MSG,
  WA_PRINCIPAL,
  cargarProductos,
  agruparCategorias,
  urlCategoria,
} from '../data/sitio.js'
import { WaIcon } from './Iconos.jsx'

export default function Footer({
  waNumero = '+' + WA_PRINCIPAL,
  waMensaje = WA_MSG,
}) {
  const [productos, setProductos] = useState([])

  useEffect(() => {
    let vivo = true
    cargarProductos().then((p) => vivo && setProductos(p))
    return () => { vivo = false }
  }, [])

  const categorias = useMemo(() => agruparCategorias(productos), [productos])

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="TK Truck Tools, ir al inicio">
            <img src={`${BASE}logo-tk.png`} alt="TK Truck Tools" />
            <span>TK Truck Tools</span>
          </Link>
          <p className="footer-about">
            Equipos y herramientas para mecánica automotriz. Asesoría personalizada y envío a todo el país.
          </p>
          <a className="btn-light" href={`https://wa.me/${waNumero}/?text=${waMensaje}`} target="_blank" rel="noreferrer">
            <WaIcon size={18} /> Escríbenos
          </a>
        </div>

        <div className="footer-col">
          <h3>Explorar</h3>
          <ul className="footer-list">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/clientes">Clientes</Link></li>
            <li><Link to="/contactenos">Contáctenos</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Categorías</h3>
          <ul className="footer-list">
            {categorias.map((c) => (
              <li key={c.nombre}><Link to={urlCategoria(c.nombre)}>{c.nombre}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Visítanos</h3>
          <address className="footer-address">
            {NEGOCIO.direccion.map((l) => <span key={l}>{l}</span>)}
          </address>
          <ul className="footer-list footer-phones">
            {NEGOCIO.telefonos.map((t) => (
              <li key={t.tel}><a href={'tel:' + t.tel}>{t.texto}</a></li>
            ))}
          </ul>
          <p className="footer-horario">
            {NEGOCIO.horarioResumen.map((l) => <span key={l}>{l}</span>)}
            <span>Domingo cerrado</span>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2018 <strong>TK</strong>. Bogotá, Colombia. Todos los derechos reservados.</p>
        <p>Equipos y herramientas para mecánica automotriz</p>
      </div>
    </footer>
  )
}
