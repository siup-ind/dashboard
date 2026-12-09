import { printPricing } from '../config/print-pricing.js'

const rupiah = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 })
export const money = (value) => `Rp${rupiah.format(value)}`
export const priceRange = (min, max) => min === max ? money(min) : `${money(min)}–${money(max)}`
export const maxQuantity = 999999
export const notesLimit = 500

export function quantity(value, minimum = 1) {
  if (!/^\d+$/.test(String(value).trim())) return null
  const count = Number(value)
  return Number.isSafeInteger(count) && count >= minimum && count <= maxQuantity ? count : null
}

export function productPrice(product) {
  if (product.priceType === 'fixed' && Number.isSafeInteger(product.price) && product.price >= 0) return money(product.price)
  if (product.priceType === 'reference' && Number.isSafeInteger(product.price) && product.price >= 0) return priceRange(product.price, product.maxPrice ?? product.price)
  if (product.priceType === 'starting_from' && Number.isSafeInteger(product.startingPrice) && product.startingPrice >= 0) return `Mulai ${money(product.startingPrice)}`
  return 'Hubungi kami untuk harga'
}

export function cartTotals(items) {
  return items.reduce((totals, { product, quantity: count }) => {
    if (product.priceType === 'fixed' && Number.isSafeInteger(product.price) && product.price >= 0) totals.subtotal += product.price * count
    else totals.pending += 1
    return totals
  }, { subtotal: 0, pending: 0 })
}

export function printOptions(service, pricing = printPricing) {
  return pricing[service]?.sizes.filter(({ active }) => active) ?? []
}

export function printEstimate({ service, type, size, count, notes = '' }, pricing = printPricing) {
  const amount = quantity(count)
  const sizeOption = printOptions(service, pricing).find(({ id }) => id === size)
  if (!amount || !sizeOption) return null
  const base = { service, size: sizeOption.name, quantity: amount, unit: pricing[service].unit, notes: notes.trim() }
  if (service === 'document') {
    const rate = pricing.document.types.find(({ id }) => id === type)
    if (!rate) return null
    return { ...base, name: 'Cetak dokumen', type: rate.name, min: rate.min * amount, max: rate.max * amount }
  }
  const rate = sizeOption.price
  if (!Number.isSafeInteger(rate) || rate < 0) return { ...base, name: 'Cetak foto', min: null, max: null }
  return { ...base, name: 'Cetak foto', min: rate * amount, max: rate * amount }
}

export function printTotals(items) {
  return items.reduce((totals, item) => {
    if (item.min === null || item.max === null) totals.pending += 1
    else {
      totals.min += item.min
      totals.max += item.max
    }
    return totals
  }, { min: 0, max: 0, pending: 0 })
}

export function whatsappLink(number, message) {
  return /^[1-9]\d{7,14}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message.toWellFormed())}` : null
}

export function souvenirMessage(items, customer = {}, example = false) {
  const totals = cartTotals(items)
  const customerFields = [
    ['Nama', customer.name], ['Kontak', customer.contact], ['Instansi', customer.organization],
    ['Tanggal dibutuhkan', customer.date], ['Penerimaan', customer.method], ['Alamat pengiriman', customer.address],
  ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)

  return [
    'Halo Ukir Pecah, saya ingin bertanya tentang cinderamata.',
    ...(example ? ['Saya melihat ilustrasi katalog dan ingin menanyakan produk yang tersedia.'] : []),
    ...(customerFields.length ? ['', 'DATA PEMESAN', ...customerFields] : []),
    '', 'DAFTAR PRODUK',
    ...items.flatMap(({ product, quantity: count, options, notes }, index) => [
      `${index + 1}. ${product.name}`, `   Jumlah: ${count}`,
      ...Object.entries(options).filter(([, value]) => value).map(([label, value]) => `   ${label}: ${value}`),
      `   ${product.priceType === 'reference' ? 'Harga referensi katalog' : 'Harga satuan'}: ${productPrice(product)}`,
      ...(notes ? [`   Catatan: ${notes}`] : []),
    ]),
    ...(totals.subtotal || !totals.pending ? ['', `${totals.pending ? 'Subtotal harga tetap' : 'Total produk'}: ${money(totals.subtotal)}`] : []),
    ...(customer.notes ? ['', `Catatan tambahan: ${customer.notes}`] : []),
    '', 'Mohon konfirmasi ketersediaan, waktu pengerjaan, dan harga akhir. Terima kasih.',
  ].join('\n')
}

export function printMessage(items) {
  const totals = printTotals(items)
  return [
    'Halo Ukir Pecah, saya ingin memesan layanan percetakan.', '', 'DAFTAR CETAK',
    ...items.flatMap((item, index) => [
      `${index + 1}. ${item.name}`, ...(item.type ? [`   Jenis: ${item.type}`] : []),
      `   Ukuran: ${item.size}`, `   Jumlah: ${item.quantity} ${item.unit}`,
      `   Estimasi: ${item.min === null ? 'Minta penawaran' : priceRange(item.min, item.max)}`,
      ...(item.notes ? [`   Catatan: ${item.notes}`] : []),
    ]),
    '', totals.pending ? 'SUBTOTAL YANG DAPAT DIHITUNG' : 'TOTAL ESTIMASI',
    items.length === totals.pending ? 'Menunggu penawaran' : priceRange(totals.min, totals.max),
    '', 'Mohon konfirmasi harga dan waktu pengerjaan. File cetak akan saya kirim melalui chat. Terima kasih.',
  ].join('\n')
}
