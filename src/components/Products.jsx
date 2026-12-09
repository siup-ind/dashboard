import { Link } from 'react-router-dom'
import { Box, Gem, Gift, Layers, Shapes, Shield } from 'lucide-react'
import categories from '../data/categories.json'
import { appConfig } from '../config/app.js'
import { productPrice } from '../lib/shop.js'
import { pagesDemo, productAsset } from './ui.jsx'

const categoryIcons = { souvenir: Gift, 'vandel-kaca': Shield, 'vandel-kayu': Box, 'vandel-akrilik': Layers, 'vandel-marmer': Gem }

export function CategoryIcon({ category, size = 25 }) {
  const Icon = categoryIcons[category] ?? Shapes
  return <Icon size={size} strokeWidth={1.55} />
}

export function ProductCard({ product }) {
  const image = product.images[0]
  const url = `/katalog/${product.slug}`
  return <article className="product-card">
    <Link to={url} className="product-image" aria-label={`Lihat detail ${product.name}`}>
      <img src={productAsset(image.file)} alt={image.alt} loading="lazy" width="540" height="435" />
      {product.badge && product.available && <span className="image-label">{product.badge}</span>}
    </Link>
    <div className="product-body">
      <div className="product-meta"><span>{categories.find(({ id }) => id === product.category)?.name ?? 'Cinderamata'}</span><span>{product.available ? (appConfig.exampleCatalog ? 'Contoh produk' : 'Katalog 2024') : 'Belum tersedia'}</span></div>
      <h3><Link to={url}>{product.name}</Link></h3>
      <p>{product.short}</p>
      <strong className="product-price">{productPrice(product)}</strong>
      <div className="product-actions"><Link className="button button-light-outline" to={url}>Lihat detail</Link>{product.available && <Link className="button button-primary" to={`${url}?tanya=1`}>{pagesDemo ? 'Tambah ke keranjang' : 'Tanya/Pesan'}</Link>}</div>
    </div>
  </article>
}
