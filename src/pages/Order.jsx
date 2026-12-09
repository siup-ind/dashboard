import { useState } from 'react'
import { MessageCircle, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CatalogNote, Empty, PageHeading, pagesDemo, productAsset } from '../components/ui.jsx'
import { appConfig } from '../config/app.js'
import { useOrders } from '../context/OrderContext.jsx'
import { cartTotals, maxQuantity, money, notesLimit, productPrice, quantity, souvenirMessage, whatsappLink } from '../lib/shop.js'

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

export default function Order() {
  const { items, updateItem, removeItem, clearCart, storageAvailable } = useOrders()
  const [drafts, setDrafts] = useState({})
  const [method, setMethod] = useState('')
  const [error, setError] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)
  const totals = cartTotals(items)
  const invalidItems = items.some((item) => !quantity(drafts[item.id] ?? item.quantity, item.product.minOrder ?? 1) || !item.product.available)

  function updateQuantity(item, value) {
    setDrafts((current) => ({ ...current, [item.id]: value }))
    const count = quantity(value, item.product.minOrder ?? 1)
    if (count) updateItem(item.id, { quantity: count })
    setError('')
  }

  function checkout(event) {
    event.preventDefault()
    const values = Object.fromEntries([...new FormData(event.currentTarget)].map(([name, value]) => [name, value.trim()]))
    if (invalidItems) return setError('Periksa jumlah dan ketersediaan setiap produk sebelum melanjutkan.')
    if (!values.name || (method === 'Dikirim' && !values.address)) return setError('Isi nama pemesan dan alamat jika pesanan akan dikirim.')
    if (values.contact && (!/^\+?[0-9() .-]+$/.test(values.contact) || values.contact.replace(/\D/g, '').length < 6)) return setError('Masukkan nomor kontak yang valid.')
    if (values.date && values.date < today()) return setError('Pilih tanggal dibutuhkan mulai hari ini.')
    const href = whatsappLink(appConfig.whatsappNumber, souvenirMessage(items, values, appConfig.exampleCatalog))
    if (!href) return setError('WhatsApp toko belum tersedia.')
    if (href.length > 8000) return setError('Ringkasan terlalu panjang. Ringkas catatan atau ajukan pesanan dalam beberapa pesan.')
    setError('')
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return <>
    <PageHeading eyebrow="Cinderamata" title="Daftar pesanan">{pagesDemo ? 'Tinjau dan ubah produk dalam keranjang demo.' : 'Tinjau produk dan spesifikasi sebelum meminta penawaran melalui WhatsApp.'}</PageHeading>
    <section className="container page-section">
      {!items.length ? <Empty title="Daftar pesanan masih kosong" icon={ShoppingBag}><p>Jelajahi katalog dan tambahkan cinderamata yang Anda inginkan.</p><Link to="/katalog" className="button button-primary">Lihat katalog</Link></Empty> : <>
        <CatalogNote />
        <div className="workspace-grid cart-grid">
          <div className="panel">
            <div className="panel-heading"><h2>Produk pilihan</h2><button type="button" className="text-button" onClick={() => setConfirmClear(!confirmClear)}>Kosongkan</button></div>
            {confirmClear && <div className="clear-confirm"><p>Hapus semua produk dari daftar?</p><div className="actions"><button className="button button-danger" type="button" onClick={() => { clearCart(); setConfirmClear(false); setDrafts({}); setError('') }}>Hapus semua</button><button className="button button-light-outline" type="button" onClick={() => setConfirmClear(false)}>Batal</button></div></div>}
            {items.map((item) => {
              const { product, id } = item
              const image = product.images[0]
              const minimum = product.minOrder ?? 1
              const value = drafts[id] ?? item.quantity
              const valid = quantity(value, minimum)
              return <article className="cart-item" key={id}>
                <img src={productAsset(image.file)} alt={image.alt} width="88" height="88" loading="lazy" />
                <div className="cart-item-info"><h3><Link to={`/katalog/${product.slug}`}>{product.name}</Link></h3><p>{productPrice(product)}{product.priceType === 'fixed' ? ' / item' : ''}</p>{!product.available && <p className="error">Produk sedang tidak tersedia.</p>}{Object.entries(item.options).filter(([, option]) => option).map(([label, option]) => <p className="muted" key={label}>{label}: {option}</p>)}</div>
                <button type="button" className="icon-button remove-button" aria-label={`Hapus ${product.name}`} onClick={() => { removeItem(id); setError('') }}><Trash2 size={19} /></button>
                <label className="field cart-quantity">Jumlah<span className="sr-only"> {product.name}</span><input type="number" inputMode="numeric" min={minimum} max={maxQuantity} step="1" value={value} onChange={(event) => updateQuantity(item, event.target.value)} aria-invalid={!valid} aria-describedby={!valid ? `quantity-${id}` : undefined} />{!valid && <span className="error" id={`quantity-${id}`}>Masukkan jumlah valid (minimal {minimum}).</span>}</label>
                <label className="field cart-notes">Catatan<span className="sr-only"> {product.name}</span><textarea rows="2" maxLength={notesLimit} placeholder="Catatan produk" value={item.notes} onChange={(event) => updateItem(id, { notes: event.target.value })} /></label>
              </article>
            })}
            <div className="subtotal"><span>{totals.pending ? 'Subtotal harga tetap' : 'Total produk'}</span><strong>{invalidItems || totals.pending === items.length ? '—' : money(totals.subtotal)}</strong></div>
            {totals.pending > 0 && <p className="muted">Harga referensi katalog, harga mulai dari, dan penawaran dikonfirmasi oleh admin.</p>}
            <p className="muted">{storageAvailable ? 'Daftar produk tersimpan di browser perangkat ini.' : 'Penyimpanan browser tidak tersedia. Daftar produk berlaku selama halaman terbuka.'}</p>
          </div>
          {pagesDemo ? <div className="panel"><h2>Keranjang demo</h2><p className="muted">Produk bisa ditambah, diubah, atau dihapus untuk simulasi.</p></div> : <div className="panel checkout-panel"><h2>Data pemesan</h2><p className="muted">Detail ini dimasukkan ke draf WhatsApp.</p>
            <form className="form-grid" onSubmit={checkout} onChange={() => setError('')}>
              <label className="field full">Nama pemesan<input name="name" autoComplete="name" maxLength="100" required /></label>
              <label className="field"><span>Nomor kontak <span className="optional">Opsional</span></span><input type="tel" name="contact" autoComplete="tel" maxLength="24" /></label>
              <label className="field"><span>Nama instansi <span className="optional">Opsional</span></span><input name="organization" autoComplete="organization" maxLength="120" /></label>
              <label className="field"><span>Tanggal dibutuhkan <span className="optional">Opsional</span></span><input type="date" name="date" min={today()} /></label>
              <label className="field"><span>Cara penerimaan <span className="optional">Opsional</span></span><select name="method" value={method} onChange={(event) => setMethod(event.target.value)}><option value="">Diskusikan dengan admin</option><option value="Ambil di toko">Ambil di toko</option><option value="Dikirim">Dikirim</option></select></label>
              {method === 'Dikirim' && <label className="field full">Alamat pengiriman<textarea name="address" autoComplete="street-address" maxLength={notesLimit} required /></label>}
              <label className="field full"><span>Catatan tambahan <span className="optional">Opsional</span></span><textarea name="notes" maxLength={notesLimit} /></label>
              {error && <p className="error full" role="alert">{error}</p>}
              <button className="button button-primary full" type="submit"><MessageCircle size={18} />Buka draf WhatsApp</button>
              <p className="muted full">Periksa dan kirim pesan dari WhatsApp. File desain bisa dilampirkan melalui chat.</p>
            </form>
          </div>}
        </div>
      </>}
    </section>
  </>
}
