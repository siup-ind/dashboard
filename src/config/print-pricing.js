export const printPricing = {
  document: {
    sizes: [{ id: 'a4', name: 'A4', active: true }],
    types: [
      { id: 'black-white', name: 'Hitam putih', min: 250, max: 250 },
      { id: 'color', name: 'Warna', min: 500, max: 1000 },
    ],
    unit: 'lembar',
  },
  photo: {
    sizes: [
      { id: '2x3', name: '2 × 3', price: 400, active: true },
      { id: 'a4', name: 'A4', price: 6000, active: true },
      { id: '3x4', name: '3 × 4', price: null, active: false },
    ],
    unit: 'foto',
  },
}
