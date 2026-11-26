import { useEffect, useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Ficha from '../components/Ficha.jsx'
import NuevoBanner from '../components/NuevoBanner.jsx'
import { BuscarIcon, CerrarIcon } from '../components/Iconos.jsx'
import { useProductos } from '../hooks/useProductos.js'
import { agruparCategorias, coincide, urlCategoria, productoNuevo } from '../data/sitio.js'

// ── SKELETON ──
function SkeletonFicha() {
  return (
    <div className="ficha-skeleton">
      <div className="skeleton ficha-skeleton-img" />
      <div className="skeleton skeleton-line" style={{ width: '40%', marginTop: 14 }} />
      <div className="skeleton skeleton-line" style={{ width: '85%' }} />
    </div>
  )
}

// ── PÁGINA ──
// La URL manda: /productos (todos), /productos?categoria=Nombre (una categoría) y /productos?q=texto (búsqueda).
// Así el menú desplegable, el buscador de la barra y los enlaces funcionan directo.
export default function Productos() {
  const { productos, loading } = useProductos()
  const [params] = useSearchParams()

  const categoriaParam = params.get('categoria')
  const q = (params.get('q') || '').trim()
  const [texto, setTexto] = useState(q)

  const categorias = useMemo(() => agruparCategorias(productos), [productos])
  const categoriaValida = !categoriaParam || categorias.some((c) => c.nombre === categoriaParam)

  // Al cambiar de categoría o de búsqueda, el campo de búsqueda toma el valor de la URL
  useEffect(() => { setTexto(q) }, [q, categoriaParam])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [categoriaParam, q])

  // Los productos nuevos aparecen primero en cualquier listado
  const lista = useMemo(
    () =>
      productos
        .filter((p) => (!categoriaParam || p.categoria === categoriaParam) && coincide(p, texto))
        .sort((a, b) => (b.nuevo ? 1 : 0) - (a.nuevo ? 1 : 0)),
    [productos, categoriaParam, texto]
  )

  // Banner del producto nuevo: en "Todos" y en su categoría, cuando no se está buscando
  const nuevo = useMemo(() => productoNuevo(productos), [productos])
  const mostrarBanner = Boolean(nuevo) && !q && !texto && (!categoriaParam || categoriaParam === nuevo.categoria)

  const titulo = categoriaParam || (q ? `Resultados para “${q}”` : 'Todos los productos')

  return (
    <>
      <Navbar />

      <main className="page">
        <div className="cat-layout">
          {/* ── BARRA LATERAL DE CATEGORÍAS ── */}
          <aside className="cat-rail" aria-label="Categorías">
            <p className="cat-rail-title">Categorías</p>
            <ul className="cat-rail-list">
              <li>
                <Link
                  to="/productos"
                  className={'cat-rail-item' + (!categoriaParam ? ' is-active' : '')}
                >
                  <span>Todos los productos</span>
                  {!loading && <span className="cat-rail-count">{productos.length}</span>}
                </Link>
              </li>
              {categorias.map((c) => (
                <li key={c.nombre}>
                  <Link
                    to={urlCategoria(c.nombre)}
                    className={'cat-rail-item' + (categoriaParam === c.nombre ? ' is-active' : '')}
                  >
                    <span>
                      {c.nombre}
                      {c.items.some((p) => p.nuevo) && <span className="tag-nuevo">Nuevo</span>}
                    </span>
                    <span className="cat-rail-count">{c.items.length}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>

          {/* ── PRODUCTOS ── */}
          <section className="cat-main">
            {!loading && mostrarBanner && <NuevoBanner producto={nuevo} />}

            <div className="cat-top">
              <div>
                <h1>{titulo}</h1>
                {!loading && categoriaValida && (
                  <p className="cat-top-meta">
                    {lista.length} producto{lista.length !== 1 ? 's' : ''}
                  </p>
                )}
              </div>

              <div className="cat-buscar">
                <BuscarIcon size={16} />
                <input
                  type="text"
                  value={texto}
                  onChange={(e) => setTexto(e.target.value)}
                  placeholder={categoriaParam ? 'Buscar en esta categoría' : 'Buscar en el catálogo'}
                  aria-label="Buscar en el catálogo"
                />
                {texto && (
                  <button type="button" onClick={() => setTexto('')} aria-label="Borrar búsqueda">
                    <CerrarIcon size={13} />
                  </button>
                )}
              </div>
            </div>

            <div className="ficha-grid">
              {loading && Array.from({ length: 8 }).map((_, i) => <SkeletonFicha key={i} />)}

              {!loading && categoriaParam && !categoriaValida && (
                <div className="no-resultados">
                  <p>No encontramos la categoría <strong>“{categoriaParam}”</strong>.</p>
                  <Link className="btn-primary" to="/productos">Ver todos los productos</Link>
                </div>
              )}

              {!loading && categoriaValida && lista.length === 0 && (
                <div className="no-resultados">
                  <p>Sin resultados para <strong>“{texto}”</strong>.</p>
                  <button className="btn-primary" onClick={() => setTexto('')}>Limpiar búsqueda</button>
                </div>
              )}

              {!loading && categoriaValida && lista.map((p) => <Ficha key={p.id} producto={p} />)}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}
