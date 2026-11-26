// Datos compartidos por todo el sitio.
// Aquí se edita la información de contacto y el horario.

export const BASE = import.meta.env.BASE_URL

/* ── INFORMACIÓN DEL NEGOCIO ── */
export const NEGOCIO = {
  nombre: 'TK Truck Tools',
  direccion: ['Locales 22-23, Cra 22 #17-60', 'Bogotá, Colombia'],
  telefonos: [
    { texto: '+57 320 494 6978', tel: '+573204946978', wa: '573204946978' },
    { texto: '+57 310 333 5225', tel: '+573103335225', wa: '573103335225' },
  ],
  horario: [
    ['Lunes', '7:30 a. m. – 5:30 p. m.'],
    ['Martes', '7:30 a. m. – 5:30 p. m.'],
    ['Miércoles', '7:30 a. m. – 5:30 p. m.'],
    ['Jueves', '7:30 a. m. – 5:30 p. m.'],
    ['Viernes', '7:30 a. m. – 5:30 p. m.'],
    ['Sábado', '8:00 a. m. – 12:00 p. m.'],
    ['Domingo', 'Cerrado'],
  ],
  horarioResumen: [
    'Lunes a viernes 7:30 a. m. – 5:30 p. m.',
    'Sábado 8:00 a. m. – 12:00 p. m.',
  ],
  mapaEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.7968!2d-74.08600!3d4.61500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCra+22+%2317-60%2C+Bogot%C3%A1!5e0!3m2!1ses!2sco!4v1',
  mapaLink: 'https://www.google.com/maps/search/Cra+22+%2317-60+Bogot%C3%A1',
}

/* ── WHATSAPP ── */
export const WA_PRINCIPAL = '573204946978'
export const WA_MSG = 'Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n%20%F0%9F%94%A7' // ya codificado
export const waUrl = (numero = WA_PRINCIPAL, mensajeCodificado = WA_MSG) =>
  `https://wa.me/${numero}/?text=${mensajeCodificado}`

// Número de WhatsApp según el producto (los productos TK usan el número de TK)
export const waPorProducto = (p) =>
  p && typeof p.id === 'string' && p.id.startsWith('TK') ? '573103335225' : WA_PRINCIPAL

// Enlace de WhatsApp para consultar el precio de un producto
export const waConsultaUrl = (p) =>
  `https://wa.me/${waPorProducto(p)}/?text=${encodeURIComponent('Hola, quiero consultar el precio del ' + p.nombre)}`

// Producto destacado como nuevo: el primero con "nuevo": true en productos.json
export const productoNuevo = (productos) => productos.find((p) => p.nuevo) || null

// Ícono de WhatsApp (path del SVG, viewBox 0 0 24 24)
export const WA_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z'

/* ── PRODUCTOS ── */
export const slugDe = (p) =>
  p.slug ||
  p.nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

// Fotos de un producto: acepta "imagen" (una foto) o "imagenes" (varias fotos). Devuelve URLs completas.
export const imagenesDe = (p) => {
  const lista = Array.isArray(p.imagenes) && p.imagenes.length ? p.imagenes : p.imagen ? [p.imagen] : []
  return lista.map((f) => BASE + 'img/' + f)
}
// Foto principal (o null si el producto aún no tiene foto)
export const imagenDe = (p) => imagenesDe(p)[0] || null

// Carga productos.json una sola vez para todo el sitio (menú, pie de página, etc.)
let _cache = null
export async function cargarProductos() {
  if (_cache) return _cache
  try {
    const r = await fetch(BASE + 'productos.json')
    if (!r.ok) throw new Error('No se pudo cargar productos.json')
    const data = await r.json()
    _cache = data.map((p) => ({ ...p, slug: slugDe(p) }))
  } catch {
    _cache = []
  }
  return _cache
}

// Agrupa los productos por categoría, respetando el orden en que aparecen en productos.json
export function agruparCategorias(productos) {
  const mapa = new Map()
  productos.forEach((p) => {
    const nombre = p.categoria || 'Otros'
    if (!mapa.has(nombre)) mapa.set(nombre, [])
    mapa.get(nombre).push(p)
  })
  return [...mapa].map(([nombre, items]) => ({ nombre, items }))
}

export const urlCategoria = (nombre) => '/productos?categoria=' + encodeURIComponent(nombre)

// Quita tildes y mayúsculas para comparar textos al buscar
export const normalizar = (s) =>
  (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export const coincide = (p, texto) => {
  const t = normalizar(texto).trim()
  if (!t) return true
  return normalizar(`${p.nombre} ${p.descripcion || ''} ${p.categoria || ''}`).includes(t)
}
