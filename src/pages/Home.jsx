import { Clock3, Gem, Images, Printer, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CategoryIcon, ProductCard } from '../components/Products.jsx'
import { asset, CatalogNote, pagesDemo, WhatsApp } from '../components/ui.jsx'
import { appConfig } from '../config/app.js'
import { printPricing } from '../config/print-pricing.js'
import categories from '../data/categories.json'
import products from '../data/products.json'
import { priceRange } from '../lib/shop.js'

export default function Home() {
  const featured = products.filter(({ featured }) => featured).slice(0, 3)
  return <>
    <section className="hero">
      <img className="hero-image" src={asset('hero.webp')} width="1536" height="1024" alt="Plakat akrilik bersegi dan medali pada latar navy" fetchPriority="high" />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="eyebrow"><span />Cinderamata & percetakan</p>
          <h1>Ukir momen.<br /><em>Simpan maknanya.</em></h1>
          <p className="hero-copy">Plakat, piala, dan cinderamata yang bisa dipersonalisasi. Lengkapi kebutuhan acara dengan cetak dokumen dan foto.</p>
          <div className="actions"><Link to="/katalog" className="button button-accent"><Gem size={17} />Lihat katalog</Link><Link to="/percetakan" className="button button-dark-outline"><Printer size={17} />Hitung biaya cetak</Link></div>
        </div>
      </div>
    </section>
    <section className="service-strip" aria-label="Layanan Ukir Pecah">
      <div className="container service-grid">
        <div><Sparkles size={23} /><span><strong>Desain personal</strong><small>Nama, logo, dan pesan pilihanmu</small></span></div>
        <div><Printer size={23} /><span><strong>Cetak dokumen & foto</strong><small>Estimasi biaya langsung di sini</small></span></div>
        <div><Clock3 size={23} /><span><strong>Toko di Kamal, Bangkalan</strong>{appConfig.operatingHours && <small>Buka {appConfig.operatingHours}</small>}</span></div>
      </div>
    </section>
    <section className="container home-section">
      <div className="section-heading"><div><p className="eyebrow"><span />Koleksi cinderamata</p><h2>Pilih sesuai momenmu.</h2></div><Link to="/katalog" className="text-link">Lihat semua produk</Link></div>
      <div className="category-grid">{categories.map((category) => <Link key={category.id} to={`/katalog?kategori=${category.id}`} className="category-card"><span className="category-icon"><CategoryIcon category={category.id} /></span><strong>{category.name}</strong><small>{category.description}</small></Link>)}</div>
    </section>
    {featured.length > 0 && <section className="featured-section"><div className="container home-section">
      <div className="section-heading"><div><p className="eyebrow"><span />Inspirasi pilihan</p><h2>Cinderamata untuk acara Anda.</h2></div></div>
      <CatalogNote /><div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </div></section>}
    <section className="container home-section"><div className="print-promo">
      <div><p className="eyebrow"><span />Layanan percetakan</p><h2>Ketahui biaya cetak<br className="wide-only" /> sebelum memesan.</h2><p>Gabungkan beberapa kebutuhan cetak dokumen dan foto dalam satu estimasi.</p><Link to="/percetakan" className="button button-accent"><Printer size={17} />Buka kalkulator</Link></div>
      <div className="rate-preview"><div><Printer /><span><strong>Cetak dokumen</strong><small>Hitam putih dan warna</small></span></div>{printPricing.document.types.map((type) => <p key={type.id}><span>{type.name}</span><strong>{priceRange(type.min, type.max)} / lembar</strong></p>)}<div><Images /><span><strong>Cetak foto</strong><small>{printPricing.photo.sizes.filter(({ active }) => active).map(({ name }) => name).join(' · ') || 'Tanyakan pilihan ukuran ke admin'}</small></span></div></div>
    </div></section>
    {!pagesDemo && <section className="container consultation"><div><h2>Punya desain sendiri?</h2><p>Ceritakan kebutuhanmu. Kirim logo atau referensi desain melalui WhatsApp.</p></div><WhatsApp>Diskusi desain</WhatsApp></section>}
  </>
}
