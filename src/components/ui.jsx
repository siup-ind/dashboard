import { Gem, MessageCircle, PackageOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { appConfig } from '../config/app.js'
import { whatsappLink } from '../lib/shop.js'

export const asset = (path) => `${import.meta.env.BASE_URL}assets/${path}`
export const productAsset = (file) => {
  const path = /\.[a-z0-9]+$/i.test(file) ? file : `${file}.webp`
  return asset(`products/${path.split('/').map(encodeURIComponent).join('/')}`)
}
export const consultation = 'Halo Ukir Pecah, saya ingin berkonsultasi tentang cinderamata atau layanan percetakan.'
export const pagesDemo = import.meta.env.MODE === 'pages'

export function Brand() {
  return <Link to="/" className="brand"><span className="brand-mark"><Gem size={23} strokeWidth={1.45} /></span><span>Ukir <strong>Pecah</strong></span></Link>
}

export function WhatsApp({ message = consultation, className = 'button button-primary', children, ...props }) {
  if (pagesDemo) return null
  const href = whatsappLink(appConfig.whatsappNumber, message)
  if (!href) return <span className="notice">WhatsApp toko belum tersedia.</span>
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}><MessageCircle size={17} />{children ?? 'WhatsApp'}</a>
}

export function PageHeading({ eyebrow, title, children }) {
  return <section className="page-heading"><div className="container"><p className="eyebrow"><span />{eyebrow}</p><h1>{title}</h1>{children && <p>{children}</p>}</div></section>
}

export function Empty({ title, children, icon: Icon = PackageOpen }) {
  return <div className="empty"><span className="empty-icon"><Icon size={25} strokeWidth={1.6} /></span><h2>{title}</h2>{children}</div>
}

export function CatalogNote() {
  if (pagesDemo) return <p className="notice">Harga historis dari katalog 2024 ditampilkan untuk demonstrasi.</p>
  return <p className="notice">Harga mengacu pada katalog 2024. Konfirmasi harga terkini dan ketersediaan dengan admin.</p>
}
