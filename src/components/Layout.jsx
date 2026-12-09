import { useLayoutEffect, useRef, useState } from 'react'
import { Clock3, MapPin, Menu, ShoppingBag, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { appConfig } from '../config/app.js'
import { useOrders } from '../context/OrderContext.jsx'
import { Brand, pagesDemo, WhatsApp } from './ui.jsx'

const links = [['/', 'Beranda'], ['/katalog', 'Katalog'], ['/percetakan', 'Percetakan'], ['/tentang', 'Tentang'], ['/kontak', 'Kontak']]

export default function Layout() {
  const { items } = useOrders()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef(pathname)
  const menuButton = useRef(null)
  useLayoutEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    setOpen(false)
    if (navigationType !== 'POP') {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [pathname, navigationType])

  return <>
    <a className="skip-link" href="#main-content" onClick={(event) => {
      event.preventDefault()
      document.getElementById('main-content')?.focus()
    }}>Lewati ke konten</a>
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="container header-inner">
        <Brand />
        <nav id="site-navigation" aria-label="Navigasi utama" className={`navigation ${open ? 'is-open' : ''}`}>
          {links.filter(([url]) => !pagesDemo || url !== '/kontak').map(([url, text]) => <NavLink key={url} to={url} end={url === '/'} onClick={() => setOpen(false)}>{text}</NavLink>)}
        </nav>
        <div className="header-actions">
          {!pagesDemo && <NavLink className="cart-link" to="/pesanan" aria-label={`Daftar pesanan, ${items.length} item`}><ShoppingBag size={18} /><span>{items.length}</span></NavLink>}
          <WhatsApp className="button button-header" />
          <button ref={menuButton} type="button" className="icon-button mobile-toggle" aria-controls="site-navigation" aria-expanded={open} aria-label={open ? 'Tutup menu' : 'Buka menu'} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>
    {pagesDemo && <p className="notice text-center">Demo nonkomersial Ukir Pecah · Katalog dan simulasi biaya cetak</p>}
    <main id="main-content" tabIndex={-1}><Outlet /></main>
    <footer className="footer">
      <div className="container footer-grid">
        <div><Brand /><p>Cinderamata personal dan layanan cetak di Kamal, Bangkalan.</p></div>
        <div><h2>Jelajahi</h2><Link to="/katalog">Katalog cinderamata</Link><Link to="/percetakan">Kalkulator percetakan</Link>{!pagesDemo && <Link to="/pesanan">Daftar pesanan</Link>}</div>
        {!pagesDemo && <div><h2>Kunjungi toko</h2>{appConfig.address && <p className="contact-line"><MapPin size={17} />{appConfig.address}</p>}{appConfig.operatingHours && <p className="contact-line"><Clock3 size={17} />{appConfig.operatingHours}</p>}</div>}
        {!pagesDemo && <div><h2>Hubungi kami</h2><WhatsApp className="button button-dark-outline">Chat WhatsApp</WhatsApp>{appConfig.instagramUrl && <a href={appConfig.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>}</div>}
      </div>
      <div className="container footer-base">© {new Date().getFullYear()} Ukir Pecah</div>
    </footer>
  </>
}
