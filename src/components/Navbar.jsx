import { useState, useRef, useEffect, useMemo } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  BASE,
  NEGOCIO,
  cargarProductos,
  agruparCategorias,
  urlCategoria,
  coincide,
  imagenDe,
  productoNuevo,
} from '../data/sitio.js'
import ImagenProducto from './ImagenProducto.jsx'
import { BuscarIcon, CerrarIcon, ChevronIcon, FlechaIcon } from './Iconos.jsx'

const MAX_ITEMS_MENU = 7

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [catActiva, setCatActiva] = useState(null)
  const [accOpen, setAccOpen] = useState(false)
  const [localSearch, setLocalSearch] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [productos, setProductos] = useState([])
  const closeTimer = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path) => location.pathname === path
  const enProductos = location.pathname === '/productos' || location.pathname.startsWith('/producto/')

  // Productos para el menú y las sugerencias (se cargan una sola vez)
  useEffect(() => {
    let vivo = true
    cargarProductos().then((p) => vivo && setProductos(p))
    return () => { vivo = false }
  }, [])

  const categorias = useMemo(() => agruparCategorias(productos), [productos])
  const nuevo = useMemo(() => productoNuevo(productos), [productos])
  // Al abrir el menú se muestra primero la categoría del producto nuevo (si hay uno)
  const catSel =
    categorias.find((c) => c.nombre === catActiva) ||
    categorias.find((c) => nuevo && c.nombre === nuevo.categoria) ||
    categorias[0]
  // En la lista del menú, los productos nuevos van primero
  const itemsMenu = catSel ? [...catSel.items].sort((a, b) => (b.nuevo ? 1 : 0) - (a.nuevo ? 1 : 0)) : []

  // Cierra menús al cambiar de página o de categoría
  useEffect(() => {
    setMenuOpen(false)
    setMegaOpen(false)
  }, [location.pathname, location.search])

  // Cierra sugerencias al hacer clic fuera del buscador
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('.nav-search, .mobile-search')) setSuggestions([])
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Escape cierra el menú de productos
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMegaOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const abrirMega = () => {
    clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const cerrarMega = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140)
  }

  const handleSearchChange = (val) => {
    setLocalSearch(val)
    if (val.trim().length > 1) {
      setSuggestions(productos.filter((p) => coincide(p, val)).slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (producto) => {
    setSuggestions([])
    setLocalSearch('')
    setMenuOpen(false)
    navigate('/producto/' + producto.slug)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const texto = localSearch.trim()
    setSuggestions([])
    setMenuOpen(false)
    navigate(texto ? '/productos?q=' + encodeURIComponent(texto) : '/productos')
  }

  const clearSearch = () => {
    setLocalSearch('')
    setSuggestions([])
  }

  const renderSugerencias = () =>
    suggestions.length > 0 && (
      <div className="nav-suggestions">
        {suggestions.map((p) => (
          <button key={p.id} type="button" className="nav-suggestion" onClick={() => handleSuggestionClick(p)}>
            {imagenDe(p) ? (
              <img
                src={imagenDe(p)}
                alt=""
                className="nav-suggestion-img"
                onError={(e) => { e.target.style.visibility = 'hidden' }}
              />
            ) : (
              <span className="nav-suggestion-img" />
            )}
            <span className="nav-suggestion-info">
              <span className="nav-suggestion-name">{p.nombre}</span>
              <span className="nav-suggestion-cat">{p.categoria}</span>
            </span>
            <FlechaIcon size={13} />
          </button>
        ))}
      </div>
    )

  const campoBusqueda = (clase, claseInput) => (
    <form className={clase} onSubmit={handleSubmit} role="search">
      <span className="nav-search-icon"><BuscarIcon size={16} /></span>
      <input
        className={claseInput}
        type="text"
        placeholder="Buscar producto..."
        aria-label="Buscar producto"
        value={localSearch}
        onChange={(e) => handleSearchChange(e.target.value)}
      />
      {localSearch && (
        <button type="button" className="nav-search-clear" onClick={clearSearch} aria-label="Borrar búsqueda">
          <CerrarIcon size={13} />
        </button>
      )}
      {renderSugerencias()}
    </form>
  )

  return (
    <header className="site-header">
      {/* ── BARRA SUPERIOR: dirección, horario y teléfonos ── */}
      <div className={'topbar' + (nuevo ? ' has-promo' : '')}>
        <div className="topbar-inner">
          <div className="topbar-group topbar-info">
            <span>{NEGOCIO.direccion[0]}, Bogotá</span>
            <span className="topbar-horario">{NEGOCIO.horarioResumen[0]}</span>
          </div>

          {/* Aviso del producto nuevo: visible en todas las páginas */}
          {nuevo && (
            <Link to={'/producto/' + nuevo.slug} className="topbar-promo">
              <span className="topbar-promo-tag">Nuevo</span>
              <span className="topbar-promo-text">{nuevo.nombre}</span>
              <span className="topbar-promo-cta">Ver producto <FlechaIcon size={12} /></span>
            </Link>
          )}

          <div className="topbar-group topbar-phones">
            {NEGOCIO.telefonos.map((t) => (
              <a key={t.tel} href={'tel:' + t.tel}>{t.texto}</a>
            ))}
          </div>
        </div>
      </div>

      {/* ── NAVEGACIÓN ── */}
      <nav className="site-nav" aria-label="Principal">
        {/* Logo + nombre: al hacer clic llevan al inicio */}
        <Link to="/" className="nav-logo" aria-label="TK Truck Tools, ir al inicio">
          <img src={BASE + 'logo-tk.png'} alt="TK Truck Tools" className="nav-logo-img" />
          <span className="nav-logo-text">TK Truck Tools</span>
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" className={'nav-link' + (isActive('/') ? ' active' : '')}>Inicio</Link>
          </li>

          {/* Productos: al pasar el mouse se abre el panel vertical con las categorías */}
          <li
            className={'has-mega' + (megaOpen ? ' open' : '')}
            onMouseEnter={abrirMega}
            onMouseLeave={cerrarMega}
            onFocus={abrirMega}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) cerrarMega() }}
          >
            <Link
              to="/productos"
              className={'nav-link' + (enProductos ? ' active' : '')}
              aria-haspopup="true"
              aria-expanded={megaOpen}
            >
              Productos <ChevronIcon size={13} />
            </Link>

            <div className={'mega' + (megaOpen ? ' open' : '')}>
              <div className={'mega-inner' + (nuevo ? ' con-promo' : '')}>
                <div className="mega-cats">
                  <p className="mega-title">Categorías</p>
                  {categorias.length === 0 && <p className="mega-vacio">Cargando categorías...</p>}
                  {categorias.map((c) => (
                    <Link
                      key={c.nombre}
                      to={urlCategoria(c.nombre)}
                      className={'mega-cat' + (catSel && catSel.nombre === c.nombre ? ' is-active' : '')}
                      onMouseEnter={() => setCatActiva(c.nombre)}
                      onFocus={() => setCatActiva(c.nombre)}
                    >
                      <span className="mega-cat-name">
                        {c.nombre}
                        {c.items.some((p) => p.nuevo) && <span className="tag-nuevo">Nuevo</span>}
                      </span>
                      <span className="mega-cat-count">{c.items.length}</span>
                    </Link>
                  ))}
                </div>

                <div className="mega-items">
                  {catSel && (
                    <>
                      <p className="mega-title">{catSel.nombre}</p>
                      <ul className="mega-item-list">
                        {itemsMenu.slice(0, MAX_ITEMS_MENU).map((p) => (
                          <li key={p.id}>
                            <Link to={'/producto/' + p.slug} className={'mega-item' + (p.nuevo ? ' mega-item--nuevo' : '')}>
                              {p.nombre}
                              {p.nuevo && <span className="tag-nuevo">Nuevo</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link to={urlCategoria(catSel.nombre)} className="mega-more">
                        Ver los {catSel.items.length} productos <FlechaIcon size={14} />
                      </Link>
                    </>
                  )}
                </div>

                {/* Publicidad del producto nuevo dentro del menú */}
                {nuevo && (
                  <Link to={'/producto/' + nuevo.slug} className="mega-promo">
                    <span className="mega-promo-badge">Nuevo producto</span>
                    <span className="mega-promo-img">
                      <ImagenProducto src={imagenDe(nuevo)} alt={nuevo.nombre} eager />
                    </span>
                    <span className="mega-promo-nombre">{nuevo.nombre}</span>
                    <span className="mega-promo-cta">Ver producto <FlechaIcon size={14} /></span>
                  </Link>
                )}
              </div>
            </div>
          </li>

          <li>
            <Link to="/clientes" className={'nav-link' + (isActive('/clientes') ? ' active' : '')}>Clientes</Link>
          </li>
          <li>
            <Link to="/contactenos" className={'nav-link' + (isActive('/contactenos') ? ' active' : '')}>Contáctenos</Link>
          </li>
        </ul>

        {/* Buscador */}
        <div className="nav-search">{campoBusqueda('nav-search-form', 'nav-search-input')}</div>

        <button
          className={'hamburger' + (menuOpen ? ' open' : '')}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menú"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MENÚ MÓVIL ── */}
      <div className={'mobile-menu' + (menuOpen ? ' open' : '')}>
        <div className="mobile-search">{campoBusqueda('nav-search-form mobile-search-form', 'nav-search-input')}</div>

        {nuevo && (
          <Link to={'/producto/' + nuevo.slug} className="mobile-promo">
            <span className="tag-nuevo tag-nuevo--claro">Nuevo</span>
            <span>{nuevo.nombre}</span>
            <FlechaIcon size={16} />
          </Link>
        )}

        <Link to="/" className="mobile-link">Inicio</Link>

        <button
          type="button"
          className="mobile-link mobile-acc-btn"
          onClick={() => setAccOpen((o) => !o)}
          aria-expanded={accOpen}
        >
          Productos <span className={'mobile-chev' + (accOpen ? ' open' : '')}><ChevronIcon size={16} /></span>
        </button>
        {accOpen && (
          <div className="mobile-acc">
            {categorias.map((c) => (
              <Link key={c.nombre} to={urlCategoria(c.nombre)}>
                {c.nombre} <span className="mega-cat-count">{c.items.length}</span>
              </Link>
            ))}
            <Link to="/productos">Ver todas las categorías</Link>
          </div>
        )}

        <Link to="/clientes" className="mobile-link">Clientes</Link>
        <Link to="/contactenos" className="mobile-link">Contáctenos</Link>
      </div>
    </header>
  )
}
