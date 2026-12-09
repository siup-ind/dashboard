import assert from 'node:assert/strict'
import test from 'node:test'
import { cartTotals, priceRange, printEstimate, printMessage, printOptions, printTotals, productPrice, quantity, souvenirMessage, whatsappLink } from '../src/lib/shop.js'

const pricing = {
  document: {
    sizes: [{ id: 'a4', name: 'A4', active: true }],
    types: [{ id: 'black-white', name: 'Hitam putih', min: 250, max: 250 }, { id: 'color', name: 'Warna', min: 500, max: 1000 }],
    unit: 'lembar',
  },
  photo: {
    sizes: [{ id: '2x3', name: '2 × 3', price: 400, active: true }, { id: 'a4', name: 'A4', price: 6000, active: true }, { id: '3x4', name: '3 × 4', price: null, active: false }],
    unit: 'foto',
  },
}
const documentEstimate = (type, count) => printEstimate({ service: 'document', size: 'a4', type, count }, pricing)
const photoEstimate = (size, count) => printEstimate({ service: 'photo', size, count }, pricing)

test('estimasi gabungan mempertahankan harga pasti dan rentang warna', () => {
  const items = [documentEstimate('black-white', 10), documentEstimate('color', 5), photoEstimate('2x3', 10)]
  assert.deepEqual(printTotals(items), { min: 9000, max: 11500, pending: 0 })
  assert.equal(photoEstimate('a4', 2).min, 12000)
  assert.equal(priceRange(9000, 11500), 'Rp9.000–Rp11.500')
  assert.match(printMessage(items), /Ukuran: 2 × 3[\s\S]+TOTAL ESTIMASI\nRp9\.000–Rp11\.500/)
})

test('jumlah tidak valid dan ukuran nonaktif ditolak', () => {
  for (const count of ['', 0, -3, '1.2', '3e2', 'sepuluh', 1000000]) {
    assert.equal(quantity(count), null)
    assert.equal(documentEstimate('color', count), null)
  }
  assert.equal(quantity(2, 3), null)
  assert.equal(photoEstimate('3x4', 10), null)
  assert.deepEqual(printOptions('photo', pricing).map(({ id }) => id), ['2x3', 'a4'])
})

test('opsi aktif tanpa tarif tetap menjadi permintaan penawaran', () => {
  const quotePricing = structuredClone(pricing)
  quotePricing.photo.sizes.find(({ id }) => id === '3x4').active = true
  const quote = printEstimate({ service: 'photo', size: '3x4', count: 10 }, quotePricing)
  assert.equal(quote.min, null)
  assert.deepEqual(printTotals([photoEstimate('a4', 2), quote]), { min: 12000, max: 12000, pending: 1 })
  assert.match(printMessage([quote]), /SUBTOTAL YANG DAPAT DIHITUNG\nMenunggu penawaran/)
})

test('subtotal cinderamata hanya menghitung harga pasti dan draf mempertahankan rincian pelanggan', () => {
  const fixed = { name: 'Piala', priceType: 'fixed', price: 30000 }
  const starting = { name: 'Medali', priceType: 'starting_from', startingPrice: 5000 }
  const quote = { name: 'Plakat', priceType: 'quote' }
  const reference = { name: 'Box Vandel', priceType: 'reference', price: 95000, maxPrice: 105000 }
  const items = [fixed, starting, quote, reference].map((product) => ({ product, quantity: 2, options: { Warna: 'Navy' }, notes: 'Nama & logo' }))
  assert.deepEqual(cartTotals(items), { subtotal: 60000, pending: 3 })
  assert.equal(productPrice(starting), 'Mulai Rp5.000')
  assert.equal(productPrice(quote), 'Hubungi kami untuk harga')
  const message = souvenirMessage(items, { name: 'Rani', method: 'Dikirim', address: 'Telang' }, true)
  assert.match(message, /Nama: Rani[\s\S]+Alamat pengiriman: Telang[\s\S]+Warna: Navy[\s\S]+Subtotal harga tetap: Rp60\.000/)
  assert.ok(message.includes('Harga referensi katalog: Rp95.000–Rp105.000'))
  const url = new URL(whatsappLink('6281235686671', message))
  assert.equal(url.pathname, '/6281235686671')
  assert.equal(url.searchParams.get('text'), message)
  assert.equal(whatsappLink('+62 812', message), null)
})
