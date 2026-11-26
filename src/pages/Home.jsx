import { Link, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import ImagenProducto from '../components/ImagenProducto.jsx'
import { BuscarIcon, FlechaIcon, WaIcon } from '../components/Iconos.jsx'
import { useProductos } from '../hooks/useProductos.js'
import {
  agruparCategorias,
  urlCategoria,
  imagenDe,
  productoNuevo,
  waConsultaUrl,
} from '../data/sitio.js'

export default function Home() {
  const { productos, loading } = useProductos()
  const categorias = useMemo(() => agruparCategorias(productos), [productos])
  const nuevo = useMemo(() => productoNuevo(productos), [productos])
  const [texto, setTexto] = useState('')
  const navigate = useNavigate()

  const buscar = (e) => {
    e.preventDefault()
    const t = texto.trim()
    navigate(t ? '/productos?q=' + encodeURIComponent(t) : '/productos')
  }

  // Datos del producto nuevo para la sección destacada
  const datos = nuevo ? (nuevo.puntos || []).slice(0, 4) : []
  const garantia = nuevo ? (nuevo.puntos || []).find((p) => /garant/i.test(p)) : null

  return (
    <>
      <Navbar />

      <main className="page">
        {/* ── PORTADA ── */}
        <section className="hero">
          <div className="hero-inner">
            {nuevo && (
              <Link to={'/producto/' + nuevo.slug} className="hero-nuevo">
                <span className="hero-nuevo-tag">Nuevo</span>
                <span className="hero-nuevo-texto">{nuevo.nombre}</span>
                <FlechaIcon size={15} />
              </Link>
            )}

            <h1 className="hero-title">
              Todo lo que tu taller necesita en TK Truck Tools.
            </h1>

            <form className="hero-search" onSubmit={buscar} role="search">
              <span className="hero-search-icon"><BuscarIcon size={22} /></span>
              <input
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="¿Qué equipo necesitas? Escribe el nombre del producto"
                aria-label="Buscar producto"
              />
              <button type="submit">Buscar</button>
            </form>

            {categorias.length > 0 && (
              <div className="hero-chips">
                <span className="hero-chips-label">O entra directo a:</span>
                {categorias.map((c) => (
                  <Link key={c.nombre} to={urlCategoria(c.nombre)} className="hero-chip">{c.nombre}</Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── PRODUCTO NUEVO: PUBLICIDAD DESTACADA ── */}
        {nuevo && (
          <section className="nuevo" aria-label="Producto nuevo">
            <div className="nuevo-inner">
              <Link to={'/producto/' + nuevo.slug} className="nuevo-media" aria-label={'Ver ' + nuevo.nombre}>
                <span className="nuevo-sello" aria-hidden="true">NUEVO</span>
                <ImagenProducto src={imagenDe(nuevo)} alt={nuevo.nombre} eager />
              </Link>

              <div className="nuevo-copy">
                <span className="nuevo-etiqueta">
                  <span className="nuevo-punto" /> Nuevo producto
                </span>
                <h2 className="nuevo-titulo">{nuevo.nombre}</h2>
                <p className="nuevo-desc">{nuevo.descripcion}</p>

                {datos.length > 0 && (
                  <ul className="nuevo-datos">
                    {datos.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}

                {garantia && <p className="nuevo-garantia">{garantia}</p>}

                <div className="nuevo-acciones">
                  <Link className="btn-primary" to={'/producto/' + nuevo.slug}>
                    Ver producto <FlechaIcon size={16} />
                  </Link>
                  <a className="btn-secondary" href={waConsultaUrl(nuevo)} target="_blank" rel="noreferrer">
                    <WaIcon size={18} /> Consultar precio
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── CATÁLOGO COMO ÍNDICE ── */}
        <section className="catalogo">
          <div className="catalogo-intro">
            <h2 className="section-title">Todo para el taller, por categoría</h2>
            <p className="section-sub">Entra a una categoría para ver sus productos.</p>
          </div>

          <ul className="indice">
            {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <li key={i}><div className="skeleton indice-skeleton" /></li>
              ))}

            {!loading &&
              categorias.map((c) => (
                <li key={c.nombre}>
                  <Link to={urlCategoria(c.nombre)} className="indice-fila">
                    <span className="indice-texto">
                      <span className="indice-nombre">
                        {c.nombre}
                        {c.items.some((p) => p.nuevo) && <span className="tag-nuevo">Nuevo</span>}
                      </span>
                      <span className="indice-cant">
                        {c.items.length} producto{c.items.length !== 1 ? 's' : ''}
                      </span>
                    </span>
                    <span className="indice-img">
                      <ImagenProducto src={imagenDe(c.items.find((p) => p.nuevo) || c.items[0])} />
                    </span>
                    <span className="indice-flecha"><FlechaIcon size={18} /></span>
                  </Link>
                </li>
              ))}

            {!loading && productos.length > 0 && (
              <li>
                <Link to="/productos" className="indice-fila indice-fila--todos">
                  <span className="indice-texto">
                    <span className="indice-nombre">Ver todos los productos</span>
                    <span className="indice-cant">{productos.length} en total</span>
                  </span>
                  <span className="indice-flecha"><FlechaIcon size={18} /></span>
                </Link>
              </li>
            )}
          </ul>
        </section>
      </main>

      <Footer />
    </>
  )
}
