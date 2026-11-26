import { useState, useEffect } from 'react'
import { BASE } from '../data/sitio.js'

// Marco para fotos de producto.
// - La foto se muestra COMPLETA, sin recortarla ni estirarla, sea vertical, horizontal o cuadrada.
// - El recuadro siempre tiene el mismo tamaño y fondo blanco; lo que sobra queda como margen limpio.
// - Si el producto no tiene foto (o el archivo no existe), muestra el logo en el mismo recuadro.
export default function ImagenProducto({ src, alt = '', className = '', eager = false }) {
  const [fallo, setFallo] = useState(false)

  useEffect(() => { setFallo(false) }, [src])

  const hayFoto = Boolean(src) && !fallo

  return (
    <div className={'img-frame' + (className ? ' ' + className : '')}>
      {hayFoto ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          onError={() => setFallo(true)}
        />
      ) : (
        <div className="img-vacia">
          <img src={BASE + 'logo-tk.png'} alt="" />
          <span>Sin imagen</span>
        </div>
      )}
    </div>
  )
}
