import { Link, Route, Routes } from 'react-router-dom'
import { OrderProvider } from './context/OrderContext.jsx'
import Layout from './components/Layout.jsx'
import { Empty, pagesDemo } from './components/ui.jsx'
import Home from './pages/Home.jsx'
import { Catalog, ProductDetail } from './pages/Catalog.jsx'
import Order from './pages/Order.jsx'
import Print from './pages/Print.jsx'
import { About, Contact } from './pages/Information.jsx'

export default function App() {
  return <OrderProvider><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="katalog" element={<Catalog />} />
    <Route path="katalog/:slug" element={<ProductDetail />} />
    <Route path="percetakan" element={<Print />} />
    {!pagesDemo && <Route path="pesanan" element={<Order />} />}
    <Route path="tentang" element={<About />} />
    {!pagesDemo && <Route path="kontak" element={<Contact />} />}
    <Route path="*" element={<section className="container page-section"><Empty title="Halaman tidak ditemukan"><Link className="button button-primary" to="/">Kembali ke beranda</Link></Empty></section>} />
  </Route></Routes></OrderProvider>
}
