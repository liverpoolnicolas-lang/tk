import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import NotFound from './NotFound.jsx'
import ImagenProducto from '../components/ImagenProducto.jsx'
import Ficha from '../components/Ficha.jsx'
import { WaIcon, AtrasIcon } from '../components/Iconos.jsx'
import { useProductos } from '../hooks/useProductos.js'
import { waPorProducto, urlCategoria, imagenesDe } from '../data/sitio.js'
import '../promo.css'

// Extrae el ID de video de YouTube de cualquier formato de URL
function getYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([^&\n?#]+)/)
  return match ? match[1] : null
}

function SkeletonProducto() {
  return (
    <main className="page producto-page">
      <div className="producto-hero">
        <div className="skeleton" style={{ minHeight: 480 }} />
        <div style={{ padding: '64px 48px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="skeleton skeleton-line" style={{ width: '30%', height: 12 }} />
          <div className="skeleton skeleton-line" style={{ width: '80%', height: 56 }} />
          <div className="skeleton skeleton-line" style={{ width: '40%', height: 12 }} />
          <div className="skeleton skeleton-line" style={{ width: '100%', height: 14 }} />
          <div className="skeleton skeleton-line" style={{ width: '100%', height: 14 }} />
          <div className="skeleton skeleton-line" style={{ width: '90%', height: 14 }} />
          <div className="skeleton skeleton-line" style={{ width: '60%', height: 14 }} />
        </div>
      </div>
    </main>
  )
}

export default function ProductoPage() {
  const { slug } = useParams()
  const { productos, loading } = useProductos()
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => { window.scrollTo(0, 0); setImgIdx(0) }, [slug])

  if (loading) return <><Navbar /><SkeletonProducto /></>

  const producto = productos.find((p) => p.slug === slug)

  if (!producto) return <NotFound mensaje={`El producto "${slug}" no fue encontrado`} />

  const youtubeId = getYoutubeId(producto.video)
  // Galería: "imagenes" trae varias fotos; si el producto solo tiene "imagen" se usa esa
  const imagenes = imagenesDe(producto)
  const imgSrc = imagenes[0] || ''
  const imgActual = imagenes[imgIdx] || imagenes[0] || null
  const waMsg = encodeURIComponent(`Hola, quiero consultar el precio del ${producto.nombre}`)
  const waNumero = waPorProducto(producto)

  // Otros productos de la misma categoría
  const relacionados = productos
    .filter((p) => p.categoria === producto.categoria && p.id !== producto.id)
    .slice(0, 3)

  return (
    <>
      <Helmet>
        {/* SEO básico */}
        <title>{producto.nombre} | TK Truck Tools</title>
        <meta name="description" content={producto.descripcion} />
        <link rel="canonical" href={window.location.href} />

        {/* Open Graph (Facebook, WhatsApp) */}
        <meta property="og:title" content={`${producto.nombre} - TK Truck Tools`} />
        <meta property="og:description" content={producto.descripcion} />
        {imgSrc && <meta property="og:image" content={imgSrc} />}
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="product" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={producto.nombre} />
        <meta name="twitter:description" content={producto.descripcion} />
        {imgSrc && <meta name="twitter:image" content={imgSrc} />}
      </Helmet>

      <Navbar />
      <main className="page producto-page">
        {/* ── AVISO DE PRODUCTO NUEVO ── */}
        {producto.nuevo && (
          <div className="producto-nuevo-franja">
            <span className="tag-nuevo tag-nuevo--claro">Nuevo</span>
            <span>Producto nuevo en TK Truck Tools. Consulta su precio por WhatsApp.</span>
          </div>
        )}

        {/* ── HERO PRODUCTO ── */}
        <div className="producto-hero">
          {/* Imagen */}
          <div className="producto-img-side">
            <div className="producto-gallery">
              <ImagenProducto src={imgActual} alt={producto.nombre} className="producto-frame" eager />

              {imagenes.length > 1 && (
                <div className="producto-thumbs">
                  {imagenes.map((f, i) => (
                    <button
                      key={f}
                      type="button"
                      className={'producto-thumb' + (i === imgIdx ? ' active' : '')}
                      onClick={() => setImgIdx(i)}
                      aria-label={`Ver imagen ${i + 1} de ${imagenes.length}`}
                    >
                      <img src={f} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Información */}
          <div className="producto-info-side">
            <Link to={urlCategoria(producto.categoria)} className="producto-back">
              <AtrasIcon size={16} /> Volver a {producto.categoria}
            </Link>

            <h1 className="producto-title">{producto.nombre}</h1>
            <div className="producto-meta">
              <Link to={urlCategoria(producto.categoria)} className="chip chip--link">{producto.categoria}</Link>
              {producto.nuevo && <span className="promo-badge promo-badge--inline">Nuevo producto</span>}
            </div>
            <p className="producto-desc-full">{producto.descripcion}</p>

            {producto.puntos && producto.puntos.length > 0 && (
              <ul className="producto-puntos">
                {producto.puntos.map((punto, i) => (
                  <li key={i}>{punto}</li>
                ))}
              </ul>
            )}

            <a
              className="btn-whatsapp"
              href={`https://wa.me/${waNumero}/?text=${waMsg}`}
              target="_blank"
              rel="noreferrer"
            >
              <WaIcon size={20} /> Consultar precio por WhatsApp
            </a>
          </div>
        </div>

        {/* ── VIDEO ── */}
        {youtubeId && (
          <div className="video-section">
            <h2>Míralo en acción</h2>
            <div className="video-embed-wrap">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title={`Video de ${producto.nombre}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* ── MÁS DE LA CATEGORÍA ── */}
        {relacionados.length > 0 && (
          <section className="section relacionados">
            <h2 className="section-title section-title--sm">Más en {producto.categoria}</h2>
            <div className="ficha-grid">
              {relacionados.map((p) => <Ficha key={p.id} producto={p} />)}
            </div>
          </section>
        )}
      </main>

      <Footer waNumero={waNumero} waMensaje={waMsg} />
    </>
  )
}
