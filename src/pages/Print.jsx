import { useRef, useState } from 'react'
import { Images, Plus, Printer, ReceiptText, Trash2 } from 'lucide-react'
import { PageHeading, WhatsApp } from '../components/ui.jsx'
import { printPricing } from '../config/print-pricing.js'
import { useOrders } from '../context/OrderContext.jsx'
import { maxQuantity, money, notesLimit, priceRange, printEstimate, printMessage, printOptions, printTotals, whatsappLink } from '../lib/shop.js'
import { appConfig } from '../config/app.js'

const initialDraft = (service = 'document') => ({ service, type: printPricing.document.types[0].id, size: printOptions(service)[0]?.id ?? '', count: '1', notes: '' })

export default function Print() {
  const { printItems, setPrintItems } = useOrders()
  const [draft, setDraft] = useState(initialDraft)
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const countInput = useRef(null)
  const isDocument = draft.service === 'document'
  const sizes = printOptions(draft.service)
  const chosenSize = sizes.find(({ id }) => id === draft.size)
  const documentRate = printPricing.document.types.find((type) => type.id === draft.type)
  const rateLabel = isDocument && documentRate ? priceRange(documentRate.min, documentRate.max) : Number.isSafeInteger(chosenSize?.price) && chosenSize.price >= 0 ? money(chosenSize.price) : 'Minta penawaran'
  const estimate = printEstimate(draft)
  const totals = printTotals(printItems)
  const message = printItems.length ? printMessage(printItems) : ''
  const tooLong = whatsappLink(appConfig.whatsappNumber, message)?.length > 8000
  const unit = printPricing[draft.service].unit

  function update(key, value) {
    setDraft((current) => ({ ...current, [key]: value }))
    setError('')
    setStatus('')
  }

  function add(event) {
    event.preventDefault()
    if (!estimate) {
      setError(chosenSize ? `Masukkan jumlah bulat antara 1 dan ${maxQuantity}.` : 'Pilih ukuran cetak yang tersedia.')
      if (chosenSize) countInput.current?.focus()
      return
    }
    setPrintItems((current) => [...current, { ...estimate, id: crypto.randomUUID() }])
    setDraft({ ...draft, count: '1', notes: '' })
    setError('')
    setStatus(`${estimate.name} ditambahkan ke daftar estimasi.`)
  }

  function reset() {
    setDraft(initialDraft())
    setPrintItems([])
    setError('')
    setStatus('Kalkulator telah direset.')
  }

  return <>
    <PageHeading eyebrow="Layanan cetak" title="Kalkulator percetakan">Hitung estimasi biaya cetak dokumen dan foto, lalu kirim ringkasannya ke admin.</PageHeading>
    <section className="container page-section workspace-grid print-grid">
      <div className="panel">
        <div className="panel-heading"><h2>Spesifikasi cetak</h2><button className="text-button" type="button" onClick={reset}>Reset</button></div>
        <div className="service-tabs" role="group" aria-label="Jenis layanan cetak">{[['document', Printer, 'Cetak dokumen'], ['photo', Images, 'Cetak foto']].map(([id, Icon, label]) => <button key={id} type="button" aria-pressed={draft.service === id} onClick={() => { if (draft.service !== id) { setDraft(initialDraft(id)); setError(''); setStatus('') } }}><Icon size={20} />{label}</button>)}</div>
        <form className="form-grid" onSubmit={add} noValidate>
          {isDocument && <label className="field">Jenis cetak<select value={draft.type} onChange={(event) => update('type', event.target.value)}>{printPricing.document.types.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select></label>}
          <label className="field">{isDocument ? 'Ukuran kertas' : 'Ukuran foto'}<select value={draft.size} onChange={(event) => update('size', event.target.value)} required>{!sizes.length && <option value="">Ukuran belum tersedia</option>}{sizes.map(({ id, name, price }) => <option key={id} value={id}>{name}{!isDocument && price == null ? ' · Minta penawaran' : ''}</option>)}</select></label>
          <label className="field">{isDocument ? 'Jumlah lembar' : 'Jumlah cetak'}<input ref={countInput} type="number" inputMode="numeric" step="1" min="1" max={maxQuantity} required value={draft.count} onChange={(event) => update('count', event.target.value)} aria-invalid={Boolean(error && chosenSize)} aria-describedby={error ? 'print-error' : undefined} /></label>
          <label className="field full"><span>Catatan <span className="optional">Opsional</span></span><textarea maxLength={notesLimit} value={draft.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Misalnya, kebutuhan kertas atau hasil cetak" /></label>
          <div className="draft-estimate full" aria-live="polite"><div><span>Estimasi perhitungan</span><small>{rateLabel}{rateLabel !== 'Minta penawaran' ? ` / ${unit}` : ''}</small></div><strong>{estimate ? (estimate.min === null ? 'Minta penawaran' : priceRange(estimate.min, estimate.max)) : '—'}</strong></div>
          {error && <p id="print-error" className="error full" role="alert">{error}</p>}
          <button type="submit" className="button button-primary full"><Plus size={19} />Tambah perhitungan</button>
          <span className="sr-only" role="status">{status}</span>
        </form>
      </div>
      <div className="panel estimate-panel">
        <div className="panel-heading"><h2>Daftar estimasi</h2><span className="count-label">{printItems.length} layanan</span></div>
        {!printItems.length && <div className="empty estimate-empty"><span className="empty-icon"><ReceiptText size={25} strokeWidth={1.6} /></span><h3>Belum ada perhitungan</h3><p>Tambahkan layanan untuk melihat total biaya cetak.</p></div>}
        {printItems.map((item) => <article className="estimate-item" key={item.id}>
          <span className="category-icon">{item.service === 'document' ? <Printer size={19} /> : <Images size={19} />}</span>
          <div><h3>{item.name}</h3><p>{[item.type, item.size, `${item.quantity} ${item.unit}`].filter(Boolean).join(' · ')}</p>{item.notes && <p className="estimate-notes">{item.notes}</p>}<strong>{item.min === null ? 'Minta penawaran' : priceRange(item.min, item.max)}</strong></div>
          <button className="icon-button remove-button" type="button" aria-label={`Hapus ${item.name} ${item.type || ''} ${item.size}`} onClick={() => setPrintItems((current) => current.filter(({ id }) => id !== item.id))}><Trash2 size={18} /></button>
        </article>)}
        <div className="estimate-total" aria-live="polite"><span>{totals.pending ? 'Subtotal estimasi' : 'Total estimasi'}</span><strong>{totals.pending && totals.pending === printItems.length ? 'Minta penawaran' : priceRange(totals.min, totals.max)}</strong></div>
        <p className="muted">Harga akhir dan layanan tambahan dikonfirmasi oleh admin. Kirim file cetak langsung melalui chat.</p>
        {tooLong ? <p className="error" role="alert">Daftar terlalu panjang untuk satu pesan. Hapus beberapa perhitungan dan kirim secara terpisah.</p> : Boolean(printItems.length) && <WhatsApp message={message}>Pesan via WhatsApp</WhatsApp>}
      </div>
    </section>
  </>
}
