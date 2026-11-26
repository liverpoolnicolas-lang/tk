import { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { PinIcon, WaIcon } from '../components/Iconos.jsx'
import { NEGOCIO, waUrl } from '../data/sitio.js'

export default function Contactenos() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <Navbar />

      <main className="page">
        {/* ── MAPA A TODO EL ANCHO + TARJETA FLOTANTE ── */}
        <section className="mapa-wrap">
          <div className="mapa-hero">
            <iframe
              src={NEGOCIO.mapaEmbed}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación TK Truck Tools"
            />
          </div>

          <div className="mapa-card">
            <h1>Visítanos</h1>
            <address>
              {NEGOCIO.direccion.map((linea) => <span key={linea}>{linea}</span>)}
            </address>
            <p className="mapa-card-texto">
              Atención personalizada para servitecas y talleres automotrices en todo el país.
            </p>
            <a className="btn-primary" href={NEGOCIO.mapaLink} target="_blank" rel="noreferrer">
              <PinIcon size={16} /> Ver en Google Maps
            </a>
          </div>
        </section>

        {/* ── FRANJA: TELÉFONOS, WHATSAPP Y HORARIO ── */}
        <section className="contacto-franja">
          <div className="franja-col">
            <h2>Celular / WhatsApp</h2>
            <div className="franja-tel">
              {NEGOCIO.telefonos.map((t) => (
                <a key={t.tel} href={'tel:' + t.tel}>{t.texto}</a>
              ))}
            </div>
          </div>

          <div className="franja-col">
            <h2>WhatsApp directo</h2>
            <p className="franja-texto">Escríbenos por WhatsApp y te asesoramos.</p>
            <a className="btn-primary" href={waUrl('+573204946978')} target="_blank" rel="noreferrer">
              <WaIcon size={18} /> Enviar mensaje
            </a>
          </div>

          <div className="franja-col">
            <h2>Horario de atención</h2>
            <table className="horario-table">
              <tbody>
                {NEGOCIO.horario.map(([dia, hora]) => (
                  <tr key={dia} className={hora === 'Cerrado' ? 'horario-cerrado' : ''}>
                    <td className="horario-dia">{dia}</td>
                    <td className="horario-hora">{hora}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
