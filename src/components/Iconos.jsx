import { WA_PATH } from '../data/sitio.js'

// Íconos reutilizables. Todos heredan el color del texto (currentColor).

const trazo = (size, children, ancho = 2) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={ancho}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const WaIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={WA_PATH} />
  </svg>
)

export const FlechaIcon = ({ size = 16 }) => trazo(size, <path d="M5 12h14M12 5l7 7-7 7" />, 2.4)
export const AtrasIcon = ({ size = 16 }) => trazo(size, <path d="M19 12H5M12 19l-7-7 7-7" />, 2.4)
export const BuscarIcon = ({ size = 16 }) =>
  trazo(size, <><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></>, 2.2)
export const CerrarIcon = ({ size = 14 }) => trazo(size, <path d="M18 6L6 18M6 6l12 12" />, 2.5)
export const ChevronIcon = ({ size = 14 }) => trazo(size, <path d="M6 9l6 6 6-6" />, 2.5)
export const PinIcon = ({ size = 20 }) =>
  trazo(size, <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>)
export const TelIcon = ({ size = 20 }) =>
  trazo(
    size,
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  )
export const RelojIcon = ({ size = 20 }) =>
  trazo(size, <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>)
export const ChatIcon = ({ size = 20 }) =>
  trazo(size, <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />)
export const PdfIcon = ({ size = 18 }) =>
  trazo(size, <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" /></>)
export const PersonasIcon = ({ size = 18 }) =>
  trazo(
    size,
    <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>
  )
