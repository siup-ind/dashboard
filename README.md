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
- Kelola produk di [src/data/products.json](src/data/products.json) dan kategori di [src/data/categories.json](src/data/categories.json). Pertahankan `id` dan `slug` yang unik dan stabil untuk produk yang sama. Nilai `category` harus cocok dengan `id` kategori.
- Foto produk berasal dari `public/assets/products/Foto_Produk_Katalog_2024/`. Isi `file` dengan path relatif terhadap `public/assets/products/` dan isi `alt` dengan deskripsi foto. Tambahkan lebih dari satu entri `images` untuk menampilkan galeri. Banner `public/assets/hero.webp` merupakan ilustrasi ImageGen.
- Gunakan `priceType: "fixed"` dan `price` untuk harga pasti, `priceType: "starting_from"` dan `startingPrice` untuk harga mulai dari, atau `priceType: "quote"` untuk minta penawaran. Tulis nominal dalam Rupiah sebagai bilangan bulat. Gunakan `options`, `customization`, `minOrder`, dan `leadTime` sesuai data masing-masing produk. `available` mengatur apakah produk dapat ditambahkan, dan `featured` menampilkan produk di beranda.
- Harga ecer dari PDF katalog 2024 memakai `priceType: "reference"` dan `price`. Jika terdapat rentang varian, `maxPrice` menyimpan nilai tertinggi. Harga referensi dan harga mulai dari perlu dikonfirmasi admin dan dikecualikan dari subtotal harga tetap.
- Edit tarif di [src/config/print-pricing.js](src/config/print-pricing.js). Kertas dokumen memakai A4 sesuai contoh PRD sebagai pengaturan awal. Konfirmasikan cakupan tarif sebelum toko dipublikasikan. Ukuran foto aktif dengan `price: null` tersedia untuk permintaan penawaran. Ukuran berstatus `active: false` disembunyikan dari kalkulator.

Daftar produk tersimpan melalui LocalStorage perangkat. Perhitungan cetak tersedia selama sesi halaman. Nama, alamat, dan detail formulir checkout dipakai saat pengguna membuka draf WhatsApp. Pelanggan memeriksa dan mengirim pesan serta lampiran langsung dari chat.

## GitHub dan publikasi

[GitHub Actions](.github/workflows/ci.yml) menjalankan tes dan build untuk push ke `main`, pull request, atau pemicu manual. GitHub Pages membatasi penggunaan untuk situs yang fungsi utamanya memfasilitasi transaksi komersial. Gunakan repositori GitHub untuk kode dan CI, lalu gunakan hosting statis yang mendukung toko aktif untuk versi dengan pemesanan WhatsApp. [Batas penggunaan GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Pengaturan build untuk hosting statis adalah `npm ci`, `npm run build`, dan direktori publikasi `dist`. Vite memakai path relatif dan HashRouter sehingga aset dan rute bekerja saat aplikasi disajikan di root maupun subdirektori. [Dokumentasi path relatif Vite](https://vite.dev/guide/build.html#relative-base).

Setelah workflow pada branch `main` berhasil, buka tab **Actions** dan unduh **ukir-pecah-dist** dari bagian **Artifacts** pada run tersebut. Ekstrak ZIP dan unggah isinya ke hosting statis. Pastikan `index.html` berada di root direktori publikasi. Folder `dist/` tetap diabaikan Git.
`npm run build:pages` membuat demo nonkomersial di `dist-pages/`. Untuk menerbitkannya, pilih **GitHub Actions** di **Settings → Pages → Source**. Workflow **Deploy demo to GitHub Pages** berjalan saat push ke main dan dapat dipicu dari tab Actions.
