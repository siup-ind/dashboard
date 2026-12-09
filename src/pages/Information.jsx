import { Clock3, Instagram, MapPin, MessageCircle, Printer, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { asset, PageHeading, WhatsApp } from '../components/ui.jsx'
import { appConfig } from '../config/app.js'

export function About() {
  return <>
    <PageHeading eyebrow="Tentang kami" title="Kenali Ukir Pecah">Cinderamata personal dan layanan percetakan di Kamal, Bangkalan.</PageHeading>
    <section className="container page-section about-grid">
      <img src={asset('hero.webp')} className="about-image" alt="Plakat akrilik dan medali dengan pencahayaan studio navy" width="768" height="512" />
      <div><h2>Cinderamata untuk momen penting.</h2><p>Ukir Pecah melayani kebutuhan cinderamata untuk penghargaan, perlombaan, acara kampus, dan kegiatan komunitas. Anda dapat mendiskusikan nama, logo, tulisan, dan bentuk yang sesuai dengan acara.</p><p>Kami juga menyediakan layanan cetak dokumen dan foto. Gunakan kalkulator untuk memperkirakan biaya, lalu kirim spesifikasi dan file cetak lewat WhatsApp.</p><div className="actions"><Link className="button button-primary" to="/katalog"><Sparkles size={17} />Jelajahi katalog</Link><Link className="button button-light-outline" to="/percetakan"><Printer size={17} />Hitung biaya cetak</Link></div></div>
    </section>
  </>
}

export function Contact() {
  const maps = appConfig.mapsUrl || (appConfig.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(appConfig.address)}`)
  return <>
    <PageHeading eyebrow="Kontak" title="Hubungi Ukir Pecah">Konsultasikan desain, tanyakan ketersediaan, atau kunjungi toko kami.</PageHeading>
    <section className="container page-section contact-grid">
      {appConfig.address && <div className="panel contact-card"><span className="category-icon"><MapPin size={25} /></span><h2>Alamat toko</h2><p>{appConfig.address}</p>{maps && <a className="text-link" href={maps} target="_blank" rel="noopener noreferrer">Buka di Google Maps</a>}</div>}
      {appConfig.operatingHours && <div className="panel contact-card"><span className="category-icon"><Clock3 size={25} /></span><h2>Jam operasional</h2><p>{appConfig.operatingHours}</p></div>}
      <div className="panel contact-card"><span className="category-icon"><MessageCircle size={25} /></span><h2>WhatsApp</h2>{appConfig.whatsappNumber && <p>+{appConfig.whatsappNumber}</p>}<p>Kirim pertanyaan, file cetak, atau referensi desain kepada admin.</p><WhatsApp>Chat dengan admin</WhatsApp></div>
      {appConfig.instagramUrl && <div className="panel contact-card"><span className="category-icon"><Instagram size={25} /></span><h2>Instagram</h2><a className="text-link" href={appConfig.instagramUrl} target="_blank" rel="noopener noreferrer">Lihat Instagram Ukir Pecah</a></div>}
    </section>
  </>
}
