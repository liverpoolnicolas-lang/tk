import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { WaIcon } from '../components/Iconos.jsx'
import { BASE } from '../data/sitio.js'
import './Clientes.css'

const WA_NUMERO = '573204946978'

// ── ENTREGAS A CLIENTES ──
// Para agregar una nueva: copia la foto en public/clientes/ y añade un bloque aquí.
// "producto" es opcional: el slug de la página del producto (activa el botón "Ver producto").
// El slug debe existir en public/productos.json; si el producto no está en el catálogo, deja "producto" sin definir.
const ENTREGAS = [
  {
    id: 'compresor-tk',
    foto: 'cliente-compresor-tk.jpeg',
    alt: 'Entrega de un compresor de aire de 5 HP marca TK a un cliente de TK Truck Tools',
    etiqueta: 'Compresor de aire',
    titulo: 'Compresor de aire 5 HP marca TK',
    texto:
      'Entregamos a nuestro cliente un compresor de aire de 5 HP marca TK, listo para trabajar en su taller. Gracias por confiar en TK Truck Tools.',
    mensaje: 'Hola, vi el compresor de aire 5 HP marca TK que entregaron a un cliente y quiero consultar el precio 🔧',
    producto: 'compresor-de-5-hp',
  },
]

export default function Clientes() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Helmet>
        <title>Nuestros clientes | TK Truck Tools</title>
        <meta
          name="description"
          content="Clientes satisfechos de TK Truck Tools: equipos y herramientas automotrices entregados a talleres y servitecas."
        />
      </Helmet>

      <Navbar />

      <main className="page">
        <div className="subhero">
          <h1 className="subhero-title">Nuestros clientes</h1>
          <p className="subhero-sub">
            Equipos entregados y listos para trabajar en talleres y servitecas. Gracias por confiar en nosotros.
          </p>
        </div>

        <div className="subpage-content">
          <div className="cli-grid">
            {ENTREGAS.map((e) => (
              <article className="cli-card" key={e.id}>
                <div className="cli-photo">
                  <img src={BASE + 'clientes/' + e.foto} alt={e.alt} loading="lazy" />
                </div>
                <div className="cli-body">
                  <span className="chip">{e.etiqueta}</span>
                  <h2 className="cli-title">{e.titulo}</h2>
                  <p className="cli-text">{e.texto}</p>
                  <div className="cli-actions">
                    {e.producto && (
                      <Link className="btn-secondary" to={'/producto/' + e.producto}>
                        Ver producto
                      </Link>
                    )}
                    <a
                      className="btn-primary"
                      href={`https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(e.mensaje)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <WaIcon size={16} /> Consultar precio
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
