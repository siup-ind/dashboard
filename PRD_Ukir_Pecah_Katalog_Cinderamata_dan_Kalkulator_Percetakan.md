# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# Website Katalog dan Pemesanan Ukir Pecah

**Nama Usaha:** Ukir Pecah  
**Versi Dokumen:** 1.0  
**Platform:** Web Application  
**Deployment:** GitHub Pages (`github.io`)  
**Arsitektur:** Static Web Application  
**Teknologi yang Direkomendasikan:** ReactJS + Vite  
**Metode Pemesanan:** WhatsApp Click to Chat

---

## 1. Project Overview

### 1.1 Latar Belakang

Ukir Pecah merupakan toko yang menyediakan produk cinderamata seperti plakat, produk akrilik, piala, dan produk sejenis untuk kebutuhan penghargaan, kenang-kenangan, acara, maupun kebutuhan personal.

Selain penjualan cinderamata, Ukir Pecah juga menyediakan layanan percetakan, baik cetak dokumen biasa maupun cetak foto dengan beberapa pilihan ukuran.

Website ini dirancang sebagai media informasi dan pemesanan online dengan dua fungsi utama:

1. **Katalog cinderamata:** menampilkan produk, foto, informasi, dan detail pilihan produk. Pelanggan dapat mengajukan pemesanan atau permintaan custom melalui WhatsApp.
2. **Kalkulator percetakan:** membantu pelanggan menghitung estimasi biaya cetak berdasarkan jenis layanan, jumlah lembar, atau ukuran foto sebelum meneruskan permintaan ke WhatsApp.

Website akan di-deploy menggunakan GitHub Pages. Oleh karena itu, versi awal menggunakan pendekatan static website tanpa backend dan database server.

### 1.2 Tujuan Aplikasi

1. Memperkenalkan produk dan layanan Ukir Pecah melalui website.
2. Menyediakan katalog cinderamata yang mudah dijelajahi.
3. Memudahkan pelanggan meminta penawaran untuk plakat, akrilik, piala, dan produk custom.
4. Menyediakan kalkulator estimasi biaya percetakan.
5. Mengurangi pertanyaan berulang terkait harga dasar layanan cetak.
6. Mengarahkan pemesanan dan konfirmasi transaksi ke WhatsApp admin.
7. Menyediakan website yang responsif, ringan, dan mudah diakses.

### 1.3 Target Pengguna

- Individu yang membutuhkan plakat, piala, atau cinderamata.
- Instansi, sekolah, kampus, komunitas, dan perusahaan yang memesan produk penghargaan.
- Pelanggan yang membutuhkan produk akrilik custom.
- Pelanggan yang membutuhkan layanan cetak dokumen atau cetak foto.
- Admin atau pemilik Ukir Pecah yang menerima dan menindaklanjuti pesanan melalui WhatsApp.

### 1.4 Prinsip Pengembangan

- Website mengutamakan tampilan mobile-first.
- Informasi produk dan harga dasar disimpan sebagai file konfigurasi/data.
- Pemesanan tidak diproses sebagai transaksi online di website.
- WhatsApp menjadi kanal komunikasi dan konfirmasi pesanan.
- Estimasi kalkulator bukan invoice atau harga final.
- Perubahan katalog dan harga pada versi awal dilakukan melalui pembaruan file di repository GitHub.

---

## 2. Scope Aplikasi

### 2.1 Modul Utama

| No. | Modul | Deskripsi |
|---|---|---|
| 1 | Homepage | Landing page yang memperkenalkan Ukir Pecah dan layanan utama |
| 2 | Product Catalog | Katalog cinderamata dan produk custom |
| 3 | Product Category | Filter produk berdasarkan kategori |
| 4 | Product Detail | Informasi dan foto detail produk |
| 5 | Product Inquiry | Form permintaan produk atau custom order |
| 6 | Print Calculator | Kalkulator estimasi biaya cetak dokumen dan foto |
| 7 | Order Summary | Ringkasan produk dan/atau layanan cetak yang akan ditanyakan |
| 8 | WhatsApp Integration | Mengirim ringkasan permintaan ke WhatsApp admin |
| 9 | Contact & About | Informasi toko, alamat, jam operasional, dan media sosial |
| 10 | Responsive Design | Tampilan untuk mobile, tablet, dan desktop |

### 2.2 Di Luar Scope Versi Pertama

Fitur berikut tidak termasuk dalam MVP:

- Payment gateway dan pembayaran online.
- User registration dan login.
- Dashboard admin berbasis backend.
- Database server.
- Manajemen stok real-time.
- Status pesanan otomatis.
- Invoice dan nota otomatis.
- Integrasi kurir atau perhitungan ongkos kirim otomatis.
- Upload file ke server.
- Sinkronisasi keranjang antarperangkat.
- WhatsApp Business API atau pengiriman pesan otomatis tanpa tindakan pelanggan.

---

## 3. Struktur Navigasi Website

Navigasi utama yang disarankan:

1. **Beranda**
2. **Katalog Cinderamata**
3. **Kalkulator Percetakan**
4. **Tentang Kami**
5. **Kontak**
6. **Keranjang / Daftar Pesanan**

Pada tampilan mobile, navigasi dapat menggunakan menu hamburger. Tombol WhatsApp dapat ditampilkan sebagai call-to-action yang mudah ditemukan.

---

## 4. Functional Requirements

### 4.1 Homepage

Homepage menjadi halaman pengenalan usaha Ukir Pecah.

Komponen yang disarankan:

- Navigation bar dengan logo/nama Ukir Pecah.
- Hero section dengan foto produk unggulan.
- Headline yang menjelaskan layanan Ukir Pecah.
- Tombol "Lihat Katalog".
- Tombol "Hitung Biaya Cetak".
- Kategori produk unggulan.
- Produk pilihan atau best seller.
- Ringkasan layanan percetakan.
- Keunggulan layanan, misalnya layanan custom atau pengerjaan sesuai kebutuhan.
- CTA untuk konsultasi dan pemesanan WhatsApp.
- Informasi lokasi, jam operasional, dan media sosial.
- Footer.

Contoh pesan utama:

> Cinderamata dan kebutuhan cetak untuk setiap momen berharga.

Teks final dapat disesuaikan dengan identitas dan gaya komunikasi bisnis Ukir Pecah.

### 4.2 Katalog Cinderamata

Halaman katalog menampilkan produk yang ditawarkan Ukir Pecah.

#### 4.2.1 Kategori Produk

| Kategori | Contoh Produk |
|---|---|
| Plakat | Plakat penghargaan, plakat wisuda, plakat kenang-kenangan |
| Akrilik | Plakat akrilik, display akrilik, souvenir akrilik |
| Piala | Piala perlombaan, piala penghargaan, trophy custom |
| Medali | Medali perlombaan atau penghargaan |
| Vandel dan Cinderamata | Vandel, souvenir acara, produk kenang-kenangan |
| Custom | Produk sesuai desain atau permintaan pelanggan |

Kategori dapat ditambah, diubah, atau dihapus melalui data konfigurasi produk.

#### 4.2.2 Informasi pada Product Card

Setiap kartu produk minimal menampilkan:

- Foto utama produk.
- Nama produk.
- Kategori.
- Deskripsi singkat.
- Harga atau informasi harga.
- Label seperti Best Seller atau Custom (opsional).
- Tombol "Lihat Detail".
- Tombol "Tanya/Pesan".

#### 4.2.3 Fitur Katalog

- Menampilkan produk dalam grid.
- Filter produk berdasarkan kategori.
- Pencarian berdasarkan nama produk.
- Pengurutan produk (misalnya nama atau harga) jika data harga tersedia.
- Menampilkan status ketersediaan.
- Menampilkan produk unggulan.
- Menampilkan empty state apabila produk tidak ditemukan.

#### 4.2.4 Jenis Informasi Harga

Tidak semua produk cinderamata harus memiliki harga tetap. Data produk perlu mendukung tiga jenis harga:

| Tipe Harga | Perilaku |
|---|---|
| Fixed Price | Menampilkan harga pasti |
| Starting From | Menampilkan harga mulai dari nominal tertentu |
| Request Quote | Menampilkan keterangan "Hubungi kami untuk harga" |

Untuk produk custom, harga final dapat bergantung pada ukuran, bahan, ketebalan, desain, jumlah pesanan, dan tingkat kerumitan pengerjaan. Website tidak boleh mengarang harga final untuk produk yang belum memiliki harga pasti.

### 4.3 Product Detail

Halaman detail produk menampilkan informasi yang lebih lengkap.

Informasi minimal:

- Galeri foto produk.
- Nama produk.
- Kategori.
- Deskripsi lengkap.
- Harga atau keterangan harga.
- Pilihan ukuran (jika tersedia).
- Pilihan bahan atau material (jika tersedia).
- Pilihan warna atau finishing (jika tersedia).
- Informasi customisasi.
- Minimum pemesanan (jika ada).
- Estimasi waktu pengerjaan (jika tersedia).
- Status ketersediaan.
- Input jumlah pesanan.
- Input catatan atau spesifikasi custom.
- Tombol "Tambahkan ke Daftar Pesanan".
- Tombol "Tanya via WhatsApp".

Pilihan customisasi ditampilkan sesuai konfigurasi masing-masing produk. Jangan menampilkan pilihan yang tidak relevan untuk produk tersebut.

### 4.4 Daftar Pesanan / Cart Cinderamata

Daftar pesanan digunakan untuk mengumpulkan satu atau beberapa produk sebelum pelanggan mengirimkan permintaan ke WhatsApp.

Informasi yang ditampilkan:

- Foto produk.
- Nama produk.
- Pilihan variasi/customisasi.
- Jumlah.
- Harga satuan atau keterangan "Menunggu penawaran".
- Catatan per produk.
- Hapus produk.

Fitur:

- Menambah produk dari katalog.
- Mengubah jumlah produk.
- Mengubah atau meninjau catatan pesanan.
- Menghapus produk.
- Mengosongkan daftar pesanan.
- Melanjutkan ke formulir permintaan.
- Menggabungkan beberapa produk ke dalam satu pesan WhatsApp.

Karena beberapa produk memerlukan penawaran manual, total harga keranjang hanya ditampilkan apabila semua item memiliki harga yang dapat dihitung. Jika ada item dengan harga mulai dari atau request quote, tampilkan subtotal yang diketahui dan beri keterangan bahwa total final perlu dikonfirmasi admin.

Data daftar pesanan disimpan menggunakan LocalStorage browser.

### 4.5 Form Permintaan Cinderamata

Sebelum diteruskan ke WhatsApp, pelanggan dapat mengisi informasi berikut:

| Field | Tipe | Required | Keterangan |
|---|---|---|---|
| Nama Pemesan | Text | Ya | Nama individu atau instansi |
| Nomor Kontak | Text | Tidak | Nomor yang dapat dihubungi |
| Nama Instansi | Text | Tidak | Jika pemesanan mewakili instansi |
| Jumlah/Kebutuhan | Number | Ya | Dapat diisi per item |
| Tanggal Dibutuhkan | Date | Tidak | Tanggal target penggunaan |
| Catatan Tambahan | Textarea | Tidak | Detail desain atau permintaan lain |
| Metode Penerimaan | Select | Tidak | Pickup atau delivery |
| Alamat Pengiriman | Textarea | Kondisional | Wajib jika memilih delivery |

Pelanggan juga dapat diminta mengirimkan referensi desain atau gambar secara manual melalui WhatsApp setelah jendela chat terbuka. Website statis tidak menyimpan file tersebut di server.

### 4.6 Kalkulator Percetakan

#### 4.6.1 Tujuan

Kalkulator percetakan membantu pelanggan memperoleh estimasi biaya cetak sebelum menghubungi admin Ukir Pecah.

Kalkulator terdiri dari dua jenis layanan:

1. **Cetak dokumen biasa:** hitam putih dan warna, dihitung berdasarkan jumlah lembar.
2. **Cetak foto:** dihitung berdasarkan ukuran foto dan jumlah cetakan.

Kalkulator harus dapat menghitung beberapa jenis layanan dalam satu daftar estimasi sehingga pelanggan dapat mengirim seluruh kebutuhan cetak dalam satu pesan WhatsApp.

#### 4.6.2 Jenis Layanan Cetak Dokumen

Tarif awal berdasarkan informasi pemilik usaha:

| Jenis Cetak | Tarif |
|---|---:|
| Hitam Putih | Rp250 per lembar |
| Warna | Rp500–Rp1.000 per lembar |

Untuk cetak warna, website menampilkan estimasi harga minimum dan maksimum karena tarif pastinya bergantung pada kebutuhan cetak dan konfirmasi toko.

Contoh perhitungan 10 lembar:

- Hitam putih: 10 × Rp250 = **Rp2.500**.
- Warna: 10 × Rp500 sampai 10 × Rp1.000 = **Rp5.000–Rp10.000**.

**Catatan:** Tarif di atas merupakan tarif awal yang diberikan untuk perencanaan aplikasi. Pemilik Ukir Pecah perlu memastikan apakah tarif berlaku untuk ukuran kertas tertentu (misalnya A4), jenis kertas tertentu, atau seluruh ukuran kertas sebelum website dipublikasikan.

#### 4.6.3 Input Kalkulator Cetak Dokumen

| Field | Tipe | Required | Keterangan |
|---|---|---|---|
| Jenis Cetak | Select | Ya | Hitam putih atau warna |
| Ukuran Kertas | Select | Ya | Daftar ukuran dikonfigurasi toko |
| Jumlah Lembar | Number | Ya | Bilangan bulat positif |
| Catatan | Textarea | Tidak | Misalnya kebutuhan khusus |

Perilaku:

- Pelanggan memilih jenis cetak.
- Pelanggan memilih ukuran kertas yang tersedia.
- Pelanggan memasukkan jumlah lembar.
- Sistem menghitung estimasi biaya.
- Pelanggan dapat menambahkan kebutuhan cetak lain.
- Pelanggan dapat menghapus baris perhitungan.

Rumus:

```text
Hitam Putih:
Total = Jumlah Lembar × Tarif Hitam Putih

Warna:
Estimasi Minimum = Jumlah Lembar × Tarif Minimum Warna
Estimasi Maksimum = Jumlah Lembar × Tarif Maksimum Warna
```

Dengan tarif awal:

```text
Tarif Hitam Putih = Rp250 / lembar
Tarif Minimum Warna = Rp500 / lembar
Tarif Maksimum Warna = Rp1.000 / lembar
```

Contoh hasil yang ditampilkan:

```text
Layanan       : Cetak Dokumen
Jenis         : Hitam Putih
Ukuran Kertas : A4
Jumlah        : 10 lembar
Estimasi      : Rp2.500
```

Untuk cetak warna:

```text
Layanan       : Cetak Dokumen
Jenis         : Warna
Ukuran Kertas : A4
Jumlah        : 10 lembar
Estimasi      : Rp5.000 - Rp10.000
```

#### 4.6.4 Jenis Layanan Cetak Foto

Cetak foto dihitung berdasarkan ukuran foto dan jumlah cetakan.

Tarif yang telah diketahui:

| Ukuran Foto | Tarif Awal |
|---|---:|
| 2 × 3 | Rp400 |
| A4 | Rp6.000 |

Harga ukuran lainnya perlu dikonfirmasi dan diisi oleh pemilik toko. Aplikasi tidak boleh membuat sendiri harga ukuran perantara yang belum ditentukan.

Ukuran lain yang dapat disediakan sebagai pilihan setelah tarifnya dikonfirmasi, misalnya:

- 3 × 4.
- 4 × 6.
- 2R.
- 3R.
- 4R.
- 5R.
- 6R.
- A5.

Ukuran dengan harga yang belum dikonfigurasi sebaiknya tidak ditampilkan sebagai pilihan aktif untuk kalkulasi. Alternatifnya, tampilkan sebagai pilihan "Minta penawaran" yang mengarahkan pelanggan ke WhatsApp tanpa menghitung harga.

#### 4.6.5 Input Kalkulator Cetak Foto

| Field | Tipe | Required | Keterangan |
|---|---|---|---|
| Ukuran Foto | Select | Ya | Hanya ukuran yang aktif |
| Jumlah Cetak | Number | Ya | Bilangan bulat positif |
| Catatan | Textarea | Tidak | Catatan tambahan |

Rumus:

```text
Total Cetak Foto = Jumlah Cetak × Harga per Foto
```

Contoh:

```text
Layanan      : Cetak Foto
Ukuran       : 2 × 3
Jumlah Cetak : 10
Harga Satuan : Rp400
Total        : Rp4.000
```

Contoh ukuran A4:

```text
Layanan      : Cetak Foto
Ukuran       : A4
Jumlah Cetak : 2
Harga Satuan : Rp6.000
Total        : Rp12.000
```

#### 4.6.6 Daftar Estimasi dan Total

Kalkulator mendukung beberapa baris layanan dalam satu sesi, misalnya:

| No. | Layanan | Detail | Qty | Estimasi |
|---|---|---|---:|---:|
| 1 | Cetak Dokumen | Hitam Putih | 10 lembar | Rp2.500 |
| 2 | Cetak Dokumen | Warna | 5 lembar | Rp2.500–Rp5.000 |
| 3 | Cetak Foto | 2 × 3 | 10 foto | Rp4.000 |

Untuk contoh di atas:

- Estimasi minimum: **Rp9.000**.
- Estimasi maksimum: **Rp11.500**.

Ketentuan perhitungan:

- Jika semua item memiliki harga pasti, tampilkan total pasti.
- Jika ada item dengan tarif rentang, tampilkan total minimum dan maksimum.
- Jika ada item yang memerlukan penawaran, tampilkan subtotal item terhitung dan keterangan bahwa total akhir menunggu konfirmasi admin.
- Semua nominal menggunakan format Rupiah.
- Jumlah harus lebih besar dari nol.
- Input kosong, nol, negatif, atau bukan angka harus ditolak.
- Perhitungan dilakukan di frontend dan tidak dianggap sebagai tagihan final.

#### 4.6.7 Tombol Aksi Kalkulator

- **Tambah Perhitungan:** menambahkan baris layanan baru.
- **Hapus:** menghapus baris yang dipilih.
- **Reset:** menghapus semua input/perhitungan.
- **Pesan via WhatsApp:** membuat ringkasan kebutuhan cetak dan membuka WhatsApp admin.

Pelanggan dapat menggunakan kalkulator tanpa harus mengisi data pribadi terlebih dahulu. Data pelanggan dapat diminta dalam langkah ringkasan sebelum menuju WhatsApp, atau pelanggan dapat melengkapinya langsung melalui chat.

#### 4.6.8 Ketentuan Estimasi Harga

- Tarif harus disimpan dalam konfigurasi terpisah dari komponen UI.
- Admin/developer dapat memperbarui tarif melalui file konfigurasi pada repository.
- Tarif warna ditampilkan sebagai rentang Rp500–Rp1.000 per lembar sampai toko menetapkan aturan harga yang lebih rinci.
- Tarif foto hanya ditampilkan untuk ukuran yang sudah memiliki harga terkonfirmasi.
- Harga dapat berubah sewaktu-waktu dan perlu dikonfirmasi admin.
- Kalkulator tidak menghitung biaya desain, editing, laminasi, jenis kertas khusus, atau layanan tambahan lain kecuali nantinya ditambahkan ke konfigurasi.

### 4.7 Integrasi WhatsApp

WhatsApp menjadi kanal untuk mengirim permintaan cinderamata dan kebutuhan percetakan.

Format URL:

```text
https://wa.me/62XXXXXXXXXX?text=ENCODED_MESSAGE
```

Nomor WhatsApp disimpan pada konfigurasi aplikasi dengan format internasional tanpa tanda `+`, spasi, atau tanda baca.

#### 4.7.1 Pesan WhatsApp untuk Cinderamata

Contoh format pesan:

```text
Halo Ukir Pecah, saya ingin bertanya/memesan produk cinderamata.

DATA PEMESAN
Nama: [Nama Pemesan]
Instansi: [Nama Instansi]
Tanggal Dibutuhkan: [Tanggal]

DAFTAR PRODUK
1. Plakat Akrilik Custom
   Jumlah: 2
   Spesifikasi: Ukuran 20 x 15 cm, desain custom
   Harga: Mohon penawaran

2. Piala
   Jumlah: 1
   Spesifikasi: [Detail pilihan]
   Harga: Rp[Harga jika tersedia]

CATATAN
[Catatan pelanggan]

Mohon informasi ketersediaan, estimasi pengerjaan, dan penawaran harga.
Terima kasih.
```

#### 4.7.2 Pesan WhatsApp untuk Percetakan

Contoh format pesan:

```text
Halo Ukir Pecah, saya ingin memesan layanan percetakan.

DATA PEMESAN
Nama: [Nama Pemesan]

DAFTAR CETAK
1. Cetak Dokumen
   Jenis: Hitam Putih
   Ukuran: A4
   Jumlah: 10 lembar
   Estimasi: Rp2.500

2. Cetak Dokumen
   Jenis: Warna
   Ukuran: A4
   Jumlah: 5 lembar
   Estimasi: Rp2.500 - Rp5.000

3. Cetak Foto
   Ukuran: 2 x 3
   Jumlah: 10 foto
   Estimasi: Rp4.000

TOTAL ESTIMASI
Rp9.000 - Rp11.500

Catatan:
[Catatan pelanggan]

Mohon konfirmasi harga dan proses pengerjaannya.
Terima kasih.
```

#### 4.7.3 Pesan Gabungan

Jika pelanggan memilih produk cinderamata dan layanan cetak dalam satu sesi, aplikasi dapat menyediakan opsi untuk menggabungkan keduanya dalam satu pesan WhatsApp.

Pada versi MVP, dua tombol terpisah juga dapat digunakan:

- Pesan Cinderamata via WhatsApp.
- Pesan Percetakan via WhatsApp.

#### 4.7.4 Perilaku Integrasi

1. Sistem memvalidasi data.
2. Sistem mengambil item yang dipilih pelanggan.
3. Sistem menghitung subtotal dan/atau rentang estimasi.
4. Sistem menyusun pesan dengan format yang mudah dibaca.
5. Sistem melakukan URL encoding pada isi pesan.
6. Sistem membuka WhatsApp melalui `wa.me`.
7. Pelanggan memeriksa pesan dan mengirimkannya secara manual.
8. Admin mengonfirmasi detail, harga final, ketersediaan, dan waktu pengerjaan.

Website tidak dapat mengetahui apakah pelanggan benar-benar menekan tombol kirim di WhatsApp. Jangan menampilkan status "Pesanan berhasil dikirim" hanya karena tautan WhatsApp telah dibuka.

---

## 5. Non-Functional Requirements

### 5.1 Performance

- Website harus ringan dan cepat diakses.
- Gunakan gambar yang telah dikompresi.
- Prioritaskan format WebP atau format gambar modern.
- Gunakan lazy loading untuk gambar katalog.
- Hindari library yang tidak diperlukan.
- Kalkulasi harga dilakukan secara lokal di browser.

### 5.2 Responsive Design

Website harus mendukung:

- Smartphone Android.
- iPhone/iOS.
- Tablet.
- Desktop.

Desain menggunakan pendekatan mobile-first. Kalkulator harus mudah digunakan di layar kecil, termasuk input jumlah, dropdown, ringkasan estimasi, dan tombol WhatsApp.

### 5.3 Usability

- Harga dan satuan harus terlihat jelas.
- Perbedaan harga pasti, harga mulai dari, rentang harga, dan harga penawaran harus dibedakan.
- Hasil kalkulator diperbarui setelah input valid.
- Pesan kesalahan ditampilkan dengan bahasa yang mudah dipahami.
- Tombol utama memiliki label yang jelas.
- Pelanggan dapat menghapus atau mengulang perhitungan.

### 5.4 Security dan Privacy

- Website tidak menyimpan data pembayaran atau informasi sensitif.
- Jangan menyimpan API key atau credential rahasia di frontend.
- Nomor WhatsApp admin merupakan informasi publik pada aplikasi.
- LocalStorage hanya digunakan untuk daftar pesanan/keranjang dan preferensi sederhana.
- Berikan informasi bahwa data daftar pesanan tersimpan pada browser/perangkat pelanggan.
- Validasi seluruh input sebelum membuat pesan WhatsApp.

### 5.5 SEO

- Gunakan semantic HTML.
- Sediakan meta title dan meta description.
- Sediakan Open Graph untuk preview saat website dibagikan.
- Gunakan alt text pada foto produk.
- Optimalkan ukuran gambar.
- Gunakan judul dan deskripsi yang relevan dengan layanan Ukir Pecah.

---

## 6. UI/UX Design Concept

### 6.1 Design Direction

Konsep desain yang disarankan:

**Modern Craft – Professional – Elegant**

Tampilan harus mencerminkan usaha kerajinan dan percetakan: profesional, rapi, dan tetap menarik.

Karakteristik:

- Layout bersih dan tidak terlalu ramai.
- Foto plakat, akrilik, piala, dan hasil cetak menjadi fokus.
- Tipografi tegas dan mudah dibaca.
- Tombol aksi yang jelas.
- Kartu produk dengan foto yang konsisten.
- Kalkulator dibuat sederhana dengan hasil estimasi yang mudah dipahami.

### 6.2 Rekomendasi Color Palette

| Penggunaan | Warna | Hex |
|---|---|---|
| Primary | Charcoal | `#252525` |
| Secondary | Warm White | `#F8F6F2` |
| Accent | Gold | `#C6A15B` |
| Supporting | Light Gray | `#E8E6E1` |
| Text | Dark Gray | `#333333` |

Palet ini merupakan usulan awal dan dapat disesuaikan dengan logo atau identitas visual resmi Ukir Pecah.

### 6.3 Halaman Aplikasi

1. Home
2. Catalog
3. Product Detail
4. Order List / Cart
5. Print Calculator
6. About Us
7. Contact

### 6.4 Prinsip Tampilan Kalkulator

- Pilihan cetak dokumen dan cetak foto dibuat jelas.
- Input jumlah menggunakan angka dan memiliki nilai minimum 1.
- Harga satuan tampil di dekat pilihan layanan.
- Hasil estimasi terlihat tanpa perlu membuka halaman lain.
- Untuk cetak warna, tampilkan rentang harga.
- Untuk ukuran foto yang belum memiliki tarif, tampilkan "Hubungi admin".
- Tampilkan catatan bahwa harga akhir dikonfirmasi oleh admin.

---

## 7. Data Structure

Karena menggunakan GitHub Pages tanpa backend, data katalog, kategori, konfigurasi toko, dan tarif percetakan disimpan dalam file JSON atau JavaScript di repository.

### 7.1 Product

Contoh struktur produk:

```json
{
  "id": "PLK-001",
  "name": "Plakat Akrilik Custom",
  "slug": "plakat-akrilik-custom",
  "category": "plakat",
  "description": "Plakat akrilik custom untuk kebutuhan penghargaan dan kenang-kenangan.",
  "images": [
    "/assets/products/plakat-akrilik-1.webp",
    "/assets/products/plakat-akrilik-2.webp"
  ],
  "price_type": "quote",
  "price": null,
  "starting_price": null,
  "is_available": true,
  "is_featured": true,
  "custom_options": [
    "Ukuran",
    "Ketebalan Akrilik",
    "Desain",
    "Jenis Dudukan"
  ],
  "badge": "Custom"
}
```

Nilai `price_type`:

- `fixed`: menggunakan `price`.
- `starting_from`: menggunakan `starting_price`.
- `quote`: harga harus ditanyakan ke admin.

### 7.2 Category

```json
{
  "id": "plakat",
  "name": "Plakat",
  "slug": "plakat",
  "description": "Produk plakat untuk penghargaan dan kenang-kenangan.",
  "image": "/assets/categories/plakat.webp",
  "is_active": true
}
```

### 7.3 Print Pricing Configuration

Contoh konfigurasi tarif awal:

```javascript
export const printPricing = {
  document: {
    paperSizes: [
      {
        id: "a4",
        name: "A4",
        isActive: true
      }
    ],
    blackWhite: {
      minPrice: 250,
      maxPrice: 250,
      unit: "lembar"
    },
    color: {
      minPrice: 500,
      maxPrice: 1000,
      unit: "lembar"
    }
  },

  photo: {
    sizes: [
      {
        id: "2x3",
        name: "2 x 3",
        price: 400,
        isActive: true
      },
      {
        id: "a4",
        name: "A4",
        price: 6000,
        isActive: true
      },
      {
        id: "3x4",
        name: "3 x 4",
        price: null,
        isActive: false
      }
    ]
  }
};
```

Catatan:

- Tarif hitam putih dan warna merupakan tarif awal yang perlu dikonfirmasi.
- Contoh ukuran kertas A4 harus disesuaikan jika toko menerima ukuran kertas lain.
- Ukuran foto dengan `price: null` tidak boleh dihitung sebagai harga pasti.
- Ukuran dan tarif lain dapat ditambahkan setelah dikonfirmasi pemilik toko.
- Seluruh nilai harga menggunakan Rupiah dalam bilangan bulat.

### 7.4 Business Configuration

```javascript
export const appConfig = {
  businessName: "Ukir Pecah",
  whatsappNumber: "62XXXXXXXXXX",
  address: "Alamat toko Ukir Pecah",
  operatingHours: "Jam operasional toko",
  instagramUrl: "",
  mapsUrl: "",
  currency: "IDR"
};
```

Nomor WhatsApp, alamat, jam operasional, dan tautan media sosial harus diperbarui dengan informasi resmi sebelum website dipublikasikan.

### 7.5 Order List / Cart

Contoh data daftar pesanan:

```json
[
  {
    "product_id": "PLK-001",
    "name": "Plakat Akrilik Custom",
    "quantity": 2,
    "price_type": "quote",
    "price": null,
    "notes": "Ukuran 20 x 15 cm"
  }
]
```

Daftar perhitungan cetak dapat disimpan sebagai state aplikasi dan/atau LocalStorage selama sesi pelanggan.

Contoh data kalkulasi:

```json
[
  {
    "id": "print-001",
    "service_type": "document",
    "print_type": "black_white",
    "paper_size": "a4",
    "quantity": 10,
    "min_total": 2500,
    "max_total": 2500
  },
  {
    "id": "print-002",
    "service_type": "document",
    "print_type": "color",
    "paper_size": "a4",
    "quantity": 5,
    "min_total": 2500,
    "max_total": 5000
  },
  {
    "id": "print-003",
    "service_type": "photo",
    "photo_size": "2x3",
    "quantity": 10,
    "unit_price": 400,
    "min_total": 4000,
    "max_total": 4000
  }
]
```

---

## 8. Technology Stack

Rekomendasi teknologi:

| Layer | Teknologi |
|---|---|
| Frontend | ReactJS |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router (`HashRouter`) |
| State Management | React Context atau Zustand |
| Storage | LocalStorage |
| Catalog Data | JSON |
| Pricing Configuration | JavaScript atau JSON |
| Icon | Lucide React |
| Image | WebP |
| Deployment | GitHub Pages |
| Order Channel | WhatsApp Click to Chat |

### 8.1 Alasan Menggunakan Static Website

GitHub Pages hanya menyajikan file statis. Karena kebutuhan versi pertama tidak membutuhkan autentikasi, database, atau transaksi online, katalog dan kalkulator dapat berjalan sepenuhnya di browser pelanggan.

Keuntungan:

- Tidak membutuhkan VPS.
- Tidak membutuhkan backend.
- Tidak membutuhkan database server.
- Biaya infrastruktur awal minimal.
- Deployment dapat dilakukan otomatis dari repository GitHub.

Batasan:

- Perubahan data produk dan tarif dilakukan melalui repository.
- Tidak ada stok real-time.
- Tidak ada dashboard admin.
- Data LocalStorage hanya tersedia pada browser/perangkat yang sama.
- Pesanan tetap harus dikonfirmasi manual melalui WhatsApp.

### 8.2 Deployment Architecture

```text
GitHub Repository
       |
       v
GitHub Actions
       |
       v
Vite Build Process
       |
       v
Static Files (dist)
       |
       v
GitHub Pages
       |
       v
Customer Browser
       |
       +------> Product Catalog
       |
       +------> Print Calculator
       |
       +------> WhatsApp Admin
```

### 8.3 GitHub Pages Configuration

Deployment menggunakan GitHub Actions.

Tahapan:

1. Developer melakukan push ke branch `main`.
2. GitHub Actions menjalankan instalasi dependency dan build.
3. Vite menghasilkan folder `dist`.
4. GitHub Actions mengunggah hasil build ke GitHub Pages.
5. Website dapat diakses melalui alamat GitHub Pages.

Catatan teknis:

- Konfigurasi Vite `base` harus menyesuaikan nama repository jika menggunakan GitHub Pages project site.
- Gunakan `HashRouter` agar navigasi halaman tidak membutuhkan konfigurasi rewrite server.
- Pastikan seluruh path asset kompatibel dengan base URL.
- Aktifkan GitHub Pages menggunakan GitHub Actions pada pengaturan repository.

---

## 9. Rekomendasi Project Structure

```text
ukir-pecah/
│
├── public/
│   ├── assets/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── banners/
│   │   └── logo/
│   │
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── ProductGallery.jsx
│   │   ├── OrderListItem.jsx
│   │   ├── PrintCalculatorForm.jsx
│   │   ├── PrintCalculationItem.jsx
│   │   └── WhatsAppButton.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Catalog.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── OrderList.jsx
│   │   ├── PrintCalculator.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── context/
│   │   ├── OrderContext.jsx
│   │   └── PrintCalculatorContext.jsx
│   │
│   ├── data/
│   │   ├── products.json
│   │   └── categories.json
│   │
│   ├── config/
│   │   ├── app.config.js
│   │   └── print-pricing.js
│   │
│   ├── utils/
│   │   ├── currency.js
│   │   ├── price-calculator.js
│   │   ├── whatsapp.js
│   │   └── validation.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 10. Acceptance Criteria

### 10.1 Homepage dan Katalog

1. Homepage menampilkan identitas Ukir Pecah.
2. Navigasi menuju katalog dan kalkulator dapat digunakan.
3. Produk dapat ditampilkan dari file data.
4. Kategori dapat digunakan untuk memfilter produk.
5. Pencarian produk berfungsi.
6. Detail produk menampilkan informasi yang benar.
7. Produk dengan harga tetap, harga mulai dari, dan harga penawaran dibedakan.
8. Website menampilkan tampilan yang sesuai pada mobile dan desktop.

### 10.2 Pemesanan Cinderamata

1. Pelanggan dapat memilih produk dari katalog.
2. Pelanggan dapat menentukan jumlah produk.
3. Pelanggan dapat menambahkan catatan/customisasi.
4. Pelanggan dapat mengumpulkan beberapa produk dalam daftar pesanan.
5. Pelanggan dapat mengubah jumlah atau menghapus item.
6. Ringkasan pesanan dibuat dengan benar.
7. Tombol WhatsApp membuka chat admin dengan pesan yang sudah terisi.
8. Harga yang belum pasti tidak ditampilkan sebagai harga final.

### 10.3 Kalkulator Percetakan

1. Pelanggan dapat memilih layanan cetak dokumen atau cetak foto.
2. Pelanggan dapat memilih hitam putih atau warna untuk cetak dokumen.
3. Tarif hitam putih menggunakan konfigurasi awal Rp250 per lembar.
4. Tarif warna menampilkan rentang Rp500–Rp1.000 per lembar.
5. Pelanggan dapat memasukkan jumlah lembar/cetakan.
6. Pelanggan dapat memilih ukuran foto yang memiliki tarif aktif.
7. Ukuran foto 2 × 3 menggunakan tarif awal Rp400.
8. Ukuran foto A4 menggunakan tarif awal Rp6.000.
9. Ukuran foto yang belum memiliki tarif tidak dihitung sebagai harga pasti.
10. Kalkulator dapat menambahkan lebih dari satu baris perhitungan.
11. Kalkulator dapat menghapus baris dan melakukan reset.
12. Total atau rentang estimasi dihitung dengan benar.
13. Input jumlah kosong, nol, negatif, dan tidak valid ditolak.
14. Ringkasan kalkulasi dapat diteruskan ke WhatsApp.
15. Website menampilkan catatan bahwa harga akhir harus dikonfirmasi admin.

### 10.4 Deployment

1. Project berhasil dijalankan secara lokal.
2. Build Vite berhasil menghasilkan folder `dist`.
3. GitHub Actions berhasil menjalankan deployment.
4. Website dapat diakses melalui URL GitHub Pages.
5. Navigasi dan asset tidak mengalami masalah path pada production.

---

## 11. Development Roadmap

### Phase 1 – Foundation

- Membuat repository GitHub.
- Setup ReactJS dan Vite.
- Setup Tailwind CSS.
- Setup React Router dengan HashRouter.
- Membuat struktur folder.
- Menyiapkan konfigurasi bisnis, data produk, dan tarif percetakan.

### Phase 2 – UI Development

- Membuat layout utama.
- Membuat navigation bar dan footer.
- Membuat homepage.
- Membuat katalog dan filter kategori.
- Membuat product card.
- Membuat product detail.
- Membuat halaman tentang dan kontak.

### Phase 3 – Cinderamata Ordering

- Membuat daftar pesanan/keranjang.
- Membuat pengaturan jumlah produk.
- Membuat input catatan dan customisasi.
- Membuat ringkasan pesanan.
- Membuat generator pesan WhatsApp.

### Phase 4 – Print Calculator

- Membuat pilihan layanan cetak dokumen dan foto.
- Membuat input jenis cetak hitam putih/warna.
- Membuat pilihan ukuran kertas dan ukuran foto.
- Membuat fungsi perhitungan harga pasti dan rentang harga.
- Membuat daftar beberapa perhitungan.
- Membuat validasi input.
- Membuat ringkasan kalkulasi.
- Mengintegrasikan ringkasan dengan WhatsApp.

### Phase 5 – Testing

- Functional testing katalog.
- Functional testing daftar pesanan.
- Pengujian seluruh rumus kalkulator.
- Pengujian tarif minimum dan maksimum.
- Pengujian ukuran foto yang belum memiliki tarif.
- Pengujian format pesan WhatsApp.
- Responsive testing.
- Browser compatibility testing.

### Phase 6 – Deployment

- Membuat GitHub Actions workflow.
- Mengatur Vite base path.
- Mengaktifkan GitHub Pages.
- Melakukan deployment.
- Melakukan smoke test pada URL production.

---

## 12. Future Enhancement

Pengembangan lanjutan yang dapat dipertimbangkan:

1. **Admin Dashboard:** mengelola katalog, kategori, harga, dan tarif percetakan tanpa mengedit kode.
2. **CMS Integration:** menggunakan CMS berbasis Git untuk mengelola data katalog.
3. **Custom Product Builder:** pelanggan memilih ukuran, bahan, warna, finishing, dan opsi personalisasi produk.
4. **Print Service Options:** menambahkan jenis kertas, laminasi, jilid, atau layanan cetak lain.
5. **File Reference:** menyediakan cara yang lebih praktis untuk mengirim file cetak atau referensi desain.
6. **Order Management:** menyimpan dan memantau pesanan menggunakan backend.
7. **Quotation Generator:** membuat penawaran harga untuk pesanan custom.
8. **Database Integration:** menyimpan produk, tarif, dan pesanan secara terpusat.
9. **Analytics:** melihat produk yang paling sering dilihat dan layanan cetak yang paling banyak dihitung.

---

## 13. Assumptions, Dependencies, and Limitations

### 13.1 Asumsi

1. Nama usaha yang digunakan adalah **Ukir Pecah**.
2. Katalog awal berisi produk plakat, akrilik, piala, dan kategori cinderamata lain yang akan ditentukan pemilik.
3. Pemesanan cinderamata dilakukan melalui WhatsApp.
4. Layanan percetakan yang dihitung pada versi pertama adalah cetak dokumen hitam putih, cetak dokumen warna, dan cetak foto.
5. Tarif hitam putih awal adalah Rp250 per lembar.
6. Tarif warna awal adalah Rp500–Rp1.000 per lembar.
7. Tarif cetak foto awal adalah Rp400 untuk ukuran 2 × 3 dan Rp6.000 untuk ukuran A4.
8. Harga ukuran foto lainnya belum ditentukan dan harus dikonfirmasi pemilik.
9. Harga final produk custom dan layanan cetak tetap dikonfirmasi oleh admin.

### 13.2 Hal yang Harus Dikonfirmasi Sebelum Production

- Nomor WhatsApp resmi Ukir Pecah.
- Alamat toko, jam operasional, dan tautan media sosial.
- Daftar kategori dan produk yang benar-benar dijual.
- Foto produk yang boleh ditampilkan.
- Produk mana yang memiliki harga tetap dan mana yang harus melalui penawaran.
- Apakah tarif cetak dokumen berlaku untuk kertas A4 atau ukuran lain.
- Apakah tarif cetak dokumen berbeda berdasarkan jenis/ketebalan kertas.
- Daftar ukuran foto yang dilayani dan harga masing-masing.
- Apakah terdapat tarif tambahan untuk editing, laminasi, atau layanan lainnya.
- Ketentuan minimum order dan estimasi pengerjaan produk custom.

### 13.3 Batasan Teknis

1. GitHub Pages hanya menyajikan file statis dan tidak menjalankan backend.
2. Katalog dan tarif diperbarui melalui repository pada MVP.
3. Data keranjang hanya tersimpan pada browser/perangkat pelanggan.
4. Website tidak dapat memastikan pesan WhatsApp telah dikirim.
5. Website tidak mengelola stok dan status pesanan secara real-time.
6. Tarif kalkulator merupakan estimasi berdasarkan konfigurasi frontend dan dapat berubah.
7. Pelanggan perlu mengirim file cetak atau gambar referensi secara manual melalui WhatsApp jika dibutuhkan.

---

## 14. Conclusion

Website Ukir Pecah dirancang sebagai platform katalog cinderamata sekaligus sarana informasi layanan percetakan.

Pelanggan dapat menjelajahi produk plakat, akrilik, piala, dan cinderamata lainnya melalui katalog. Untuk produk yang membutuhkan penyesuaian, pelanggan dapat mengirimkan spesifikasi dan meminta penawaran melalui WhatsApp.

Untuk layanan percetakan, pelanggan dapat menggunakan kalkulator untuk memperkirakan biaya cetak dokumen hitam putih, dokumen warna, dan foto berdasarkan jumlah serta ukuran yang tersedia. Hasil kalkulasi dapat diteruskan ke WhatsApp agar admin dapat melakukan konfirmasi.

Dengan pendekatan ReactJS, Vite, dan GitHub Pages, versi awal dapat dibangun tanpa backend dan database server. Struktur data dan konfigurasi tarif dibuat terpisah agar pemeliharaan katalog serta penyesuaian harga lebih mudah dilakukan.

**Hasil yang diharapkan:** website Ukir Pecah yang informatif, mudah digunakan, responsif, memiliki katalog produk, kalkulator percetakan, dan alur pemesanan yang terhubung ke WhatsApp.
