# Ukir Pecah

Katalog cinderamata, kalkulator percetakan, dan pemesanan melalui WhatsApp untuk Ukir Pecah di Kamal, Bangkalan. Aplikasi ini berjalan di browser menggunakan React, Vite, Tailwind CSS, dan React Router.

## Jalankan secara lokal

Gunakan Node.js 24 LTS.

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

## Kelola toko dan katalog

- Ubah nomor WhatsApp, alamat, jam buka, tautan Instagram, dan pin Google Maps di [src/config/app.js](src/config/app.js). Nomor WhatsApp memakai format internasional tanpa `+` atau spasi. Isi `siteUrl` dengan URL produksi HTTPS untuk menambahkan URL kanonis dan gambar Open Graph.
- Ganti produk ilustrasi di [src/data/products.json](src/data/products.json) dengan katalog asli. Pertahankan `id` yang unik dan stabil untuk produk yang sama, dan gunakan `slug` unik untuk tautan produknya. Edit kategori di [src/data/categories.json](src/data/categories.json). Nilai `category` harus cocok dengan `id` kategori.
- Simpan foto WebP di `public/assets/products/`. Untuk `plakat.webp`, isi `file` dengan `plakat` dan `alt` dengan deskripsi fotonya. Tambahkan lebih dari satu entri `images` untuk menampilkan galeri. Foto awal dan `public/assets/hero.webp` merupakan ilustrasi buatan ImageGen. Atur `exampleCatalog: false` setelah katalog dan foto resmi terpasang.
- Gunakan `priceType: "fixed"` dan `price` untuk harga pasti, `priceType: "starting_from"` dan `startingPrice` untuk harga mulai dari, atau `priceType: "quote"` untuk minta penawaran. Tulis nominal dalam Rupiah sebagai bilangan bulat. Gunakan `options`, `customization`, `minOrder`, dan `leadTime` sesuai data masing-masing produk. `available` mengatur apakah produk dapat ditambahkan, dan `featured` menampilkan produk di beranda.
- Edit tarif di [src/config/print-pricing.js](src/config/print-pricing.js). Kertas dokumen memakai A4 sesuai contoh PRD sebagai pengaturan awal. Konfirmasikan cakupan tarif sebelum toko dipublikasikan. Ukuran foto aktif dengan `price: null` tersedia untuk permintaan penawaran. Ukuran berstatus `active: false` disembunyikan dari kalkulator.

Daftar produk tersimpan melalui LocalStorage perangkat. Perhitungan cetak tersedia selama sesi halaman. Nama, alamat, dan detail formulir checkout dipakai saat pengguna membuka draf WhatsApp. Pelanggan memeriksa dan mengirim pesan serta lampiran langsung dari chat.

## GitHub dan publikasi

[GitHub Actions](.github/workflows/ci.yml) menjalankan tes dan build untuk push ke `main`, pull request, atau pemicu manual. GitHub Pages membatasi penggunaan untuk situs yang fungsi utamanya memfasilitasi transaksi komersial. Gunakan repositori GitHub untuk kode dan CI, lalu gunakan hosting statis yang mendukung toko aktif untuk versi dengan pemesanan WhatsApp. [Batas penggunaan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Pengaturan build untuk hosting statis adalah `npm ci`, `npm run build`, dan direktori publikasi `dist`. Vite memakai path relatif dan HashRouter sehingga aset dan rute bekerja saat aplikasi disajikan di root maupun subdirektori. [Dokumentasi path relatif Vite](https://vite.dev/guide/build.html#relative-base).
