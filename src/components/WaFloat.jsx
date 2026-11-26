import { WA_MSG, WA_PRINCIPAL } from '../data/sitio.js'
import { WaIcon } from './Iconos.jsx'

export default function WaFloat({ mensaje = WA_MSG }) {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/+${WA_PRINCIPAL}/?text=${mensaje}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp a Correa Tools"
    >
      <WaIcon size={30} />
    </a>
  )
}
