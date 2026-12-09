import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, Search, ShoppingBag } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/Products.jsx'
import { CatalogNote, Empty, PageHeading, pagesDemo, productAsset, WhatsApp } from '../components/ui.jsx'
import { appConfig } from '../config/app.js'
import { useOrders } from '../context/OrderContext.jsx'
import categories from '../data/categories.json'
import products from '../data/products.json'
import { maxQuantity, notesLimit, productPrice, quantity, souvenirMessage } from '../lib/shop.js'

const knownPrice = (product) => product.priceType === 'starting_from' ? product.startingPrice : product.price
const pageSize = 24

export function Catalog() {
  const [params, setParams] = useSearchParams()
  const category = categories.some(({ id }) => id === params.get('kategori')) ? params.get('kategori') : ''
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(pageSize)
  const filtered = products.filter((product) => (!category || product.category === category) && product.name.toLowerCase().includes(search.trim().toLowerCase()))
  filtered.sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name, 'id')
    if (sort === 'price') return (knownPrice(a) ?? Infinity) - (knownPrice(b) ?? Infinity) || a.name.localeCompare(b.name, 'id')
    return Number(b.featured) - Number(a.featured)
  })

  function reset() {
    setParams({}, { replace: true })
    setSearch('')
    setSort('featured')
    setVisibleCount(pageSize)
  }

  return <>
    <PageHeading eyebrow="Koleksi Ukir Pecah" title="Katalog cinderamata">Temukan souvenir serta vandel kaca, kayu, akrilik, dan marmer untuk acara Anda.</PageHeading>
    <section className="container page-section" aria-label="Daftar produk">
      <div className="catalog-toolbar"><label className="search"><Search size={19} /><span className="sr-only">Cari nama produk</span><input type="search" placeholder="Cari nama produk…" value={search} onChange={(event) => { setSearch(event.target.value); setVisibleCount(pageSize) }} /></label><label className="sort-label">Urutkan<select value={sort} onChange={(event) => { setSort(event.target.value); setVisibleCount(pageSize) }}><option value="featured">Unggulan</option><option value="name">Nama (A–Z)</option><option value="price">Harga terendah</option></select></label></div>
      <div className="filter-row" aria-label="Filter kategori">{[{ id: '', name: 'Semua produk' }, ...categories].map(({ id, name }) => <button type="button" key={id} aria-pressed={category === id} onClick={() => { setParams(id ? { kategori: id } : {}, { replace: true }); setVisibleCount(pageSize) }}>{name}</button>)}</div>
      <CatalogNote />
      <p className="results-count" aria-live="polite">{filtered.length} produk</p>
      {filtered.length ? <div className="product-grid">{filtered.slice(0, visibleCount).map((product) => <ProductCard key={product.id} product={product} />)}</div> : <Empty title="Produk tidak ditemukan" icon={Search}><p>Coba kata kunci atau kategori lain.</p><button type="button" className="button button-light-outline" onClick={reset}>Reset pencarian</button></Empty>}
      {filtered.length > visibleCount && <div className="catalog-more"><button type="button" className="button button-light-outline" onClick={() => setVisibleCount(visibleCount + pageSize)}>Tampilkan lebih banyak</button><span className="muted" aria-live="polite">{visibleCount} dari {filtered.length} produk ditampilkan</span></div>}
    </section>
  </>
}

export function ProductDetail() {
  const { slug } = useParams()
  const [params] = useSearchParams()
  const product = products.find((entry) => entry.slug === slug)
  if (!product) return <section className="container page-section"><Empty title="Produk tidak ditemukan"><Link className="button button-primary" to="/katalog">Kembali ke katalog</Link></Empty></section>
  return <Product key={slug} product={product} focusForm={params.get('tanya') === '1'} />
}

function Product({ product, focusForm }) {
  const minimum = product.minOrder ?? 1
  const [activeImage, setActiveImage] = useState(0)
  const [count, setCount] = useState(String(minimum))
  const [options, setOptions] = useState({})
  const [notes, setNotes] = useState('')
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')
  const { addItem } = useOrders()
  const countInput = useRef(null)
  const category = categories.find(({ id }) => id === product.category)
  const currentImage = product.images[activeImage]
  const validCount = quantity(count, minimum)
  const details = { quantity: validCount, options, notes: notes.trim() }

  useEffect(() => {
    if (focusForm && countInput.current) countInput.current.focus()
  }, [focusForm])

  function add(event) {
    event.preventDefault()
    if (!validCount) {
      setError(`Masukkan jumlah bulat antara ${minimum} dan ${maxQuantity}.`)
      countInput.current?.focus()
      return
    }
    addItem(product, details)
    setAdded(true)
    setError('')
  }

  return <section className="container page-section detail-section">
    <Link to="/katalog" className="text-link back-link"><ChevronLeft size={17} />Kembali ke katalog</Link>
    <div className="detail-grid">
      <div className="gallery">
        <img className="gallery-main" src={productAsset(currentImage.file)} alt={currentImage.alt} width="600" height="525" />
        {product.images.length > 1 && <div className="gallery-thumbs">{product.images.map((image, index) => <button key={image.file} type="button" aria-label={`Tampilkan foto ${index + 1}: ${image.alt}`} aria-pressed={index === activeImage} onClick={() => setActiveImage(index)}><img src={productAsset(image.file)} alt="" width="80" height="70" loading="lazy" /></button>)}</div>}
      </div>
      <div className="detail-content">
        <p className="eyebrow"><span />{category?.name ?? 'Cinderamata'}</p><h1>{product.name}</h1><p className="detail-description">{product.description}</p>
        <p className="detail-price">{productPrice(product)}</p>
        <p className="availability">{product.available ? 'Referensi katalog 2024 · konfirmasi harga dan ketersediaan ke admin' : 'Belum tersedia'}</p>
        {(product.customization || product.leadTime || product.minOrder) && <dl className="specs">
          {product.customization && <div><dt>Personalisasi</dt><dd>{product.customization}</dd></div>}
          {product.minOrder && <div><dt>Minimum pesanan</dt><dd>{minimum} item</dd></div>}
          {product.leadTime && <div><dt>Waktu pengerjaan</dt><dd>{product.leadTime}</dd></div>}
        </dl>}
        {product.available && <form className="form-grid" onSubmit={add} noValidate onChange={() => { setAdded(false); setError('') }}>
          {Object.entries(product.options ?? {}).map(([label, choices]) => <label className="field" key={label}>{label}<select value={options[label] ?? ''} onChange={(event) => setOptions({ ...options, [label]: event.target.value })}><option value="">Diskusikan dengan admin</option>{choices.map((choice) => <option key={choice}>{choice}</option>)}</select></label>)}
          <label className="field">Jumlah<input ref={countInput} type="number" min={minimum} max={maxQuantity} step="1" inputMode="numeric" required value={count} onChange={(event) => setCount(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'product-error' : undefined} /></label>
          <label className="field full"><span>Catatan atau spesifikasi <span className="optional">Opsional</span></span><textarea maxLength={notesLimit} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Nama acara, tulisan, atau kebutuhan desain" /></label>
          {error && <p className="error full" role="alert" id="product-error">{error}</p>}
          <div className="actions full"><button className="button button-primary" type="submit"><ShoppingBag size={17} />{pagesDemo ? 'Tambah ke keranjang' : 'Tambahkan ke pesanan'}</button>{validCount && <WhatsApp className="button button-light-outline" message={souvenirMessage([{ product, ...details }], {}, appConfig.exampleCatalog)}>Tanya via WhatsApp</WhatsApp>}</div>
          {added && <div className="notice full" role="status">Produk ditambahkan. <Link to="/pesanan" className="text-link">Lihat daftar pesanan</Link></div>}
        </form>}
      </div>
    </div>
  </section>
}
