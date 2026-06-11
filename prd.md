# Product Requirements Document (PRD)

## Landing Page Salon Kecantikan — **EvevDigital**

---

## 1. Ringkasan Eksekutif

Dokumen ini menjabarkan kebutuhan produk untuk pembuatan _landing page_ salon kecantikan bernama **EvevDigital** . Tujuan utama halaman ini adalah menarik calon pelanggan, membangun kredibilitas merek, dan mendorong konversi melalui pemesanan janji temu (_booking_). Desain harus modern, elegan, dan responsif di seluruh perangkat.

| Atribut           | Detail                        |
| ----------------- | ----------------------------- |
| Nama Produk       | EvevDigital Landing Page      |
| Jenis             | Single-Page Marketing Website |
| Industri          | Kecantikan & Perawatan Diri   |
| Target Peluncuran | Sesuai timeline tim           |
| Platform          | Web (Desktop, Tablet, Mobile) |
| Bahasa Utama      | Indonesia (opsi English)      |

---

## 2. Latar Belakang & Tujuan

### 2.1 Latar Belakang

Industri kecantikan sangat kompetitif dan bergantung pada kesan visual. Calon pelanggan menilai kredibilitas salon dalam hitungan detik berdasarkan tampilan situs. _Landing page_ yang profesional menjadi titik kontak pertama yang krusial.

### 2.2 Tujuan Bisnis

- **Meningkatkan jumlah booking** melalui _call-to-action_ (CTA) yang jelas.
- **Membangun brand awareness** sebagai salon modern dan terpercaya.
- **Menampilkan layanan & portofolio** secara menarik.
- **Mengumpulkan lead** melalui formulir kontak/WhatsApp.

### 2.3 Tujuan Pengguna

- Memahami layanan yang ditawarkan dengan cepat.
- Melihat hasil kerja (galeri _before/after_).
- Memesan janji temu dengan mudah.
- Menemukan lokasi dan jam operasional.

---

## 3. Target Pengguna (Persona)

| Persona              | Deskripsi                               | Kebutuhan Utama                   |
| -------------------- | --------------------------------------- | --------------------------------- |
| **Profesional Muda** | Usia 25–35, sibuk, menghargai efisiensi | Booking cepat, info layanan jelas |
| **Calon Pengantin**  | Mencari paket bridal/makeup             | Galeri portofolio, paket lengkap  |
| **Pelanggan Loyal**  | Sudah pernah datang                     | Promo, reservasi ulang mudah      |

---

## 4. Lingkup & Fitur (Scope)

### 4.1 Struktur Halaman (Sections)

Berikut urutan dan rincian setiap bagian halaman:

#### 1. **Navigation Bar (Header)** - Logo "EvevDigital" di kiri.

- Menu navigasi: _Home, Layanan, Galeri, Tentang, Testimoni, Kontak_.
- Tombol CTA menonjol: **"Booking Sekarang"** .
- _Sticky_ (menempel saat _scroll_), dengan efek transparan ke solid.

#### 2. **Hero Section** - Headline kuat, contoh: _"Pancarkan Kecantikan Terbaik Anda"_.

- Sub-headline singkat menjelaskan nilai jual.
- Dua CTA: **"Booking Sekarang"** (primer) & **"Lihat Layanan"** (sekunder).
- Gambar latar berkualitas tinggi dari Unsplash.

#### 3. **Layanan (Services)** - Grid kartu (3–4 kolom di desktop): Hair Styling, Facial, Makeup, Spa & Massage, Nail Art, Bridal Package.

- Setiap kartu: ikon/gambar, judul, deskripsi singkat, harga mulai dari.

#### 4. **Tentang Kami (About)** - Cerita singkat salon, visi, dan keunggulan.

- Statistik: jumlah pelanggan, tahun pengalaman, terapis ahli.

#### 5. **Galeri (Gallery)** - Grid masonry foto hasil kerja.

- Opsi _lightbox_ saat gambar diklik.

#### 6. **Testimoni** - Slider/carousel kartu ulasan pelanggan dengan foto, nama, dan rating bintang.

#### 7. **Promo / Paket Harga** - Tabel atau kartu paket (Basic, Premium, Bridal).

#### 8. **Kontak & Booking** - Formulir: nama, email, telepon, layanan, tanggal.

- Tombol WhatsApp langsung.
- Embed Google Maps + alamat & jam operasional.

#### 9. **Footer** - Logo, tautan cepat, sosial media, hak cipta.

### 4.2 Fitur Wajib (MoSCoW)

| Prioritas           | Fitur                                                        |
| ------------------- | ------------------------------------------------------------ |
| **Must Have**       | Responsif, Hero, Layanan, Booking form, WhatsApp CTA, Footer |
| **Should Have**     | Galeri lightbox, Testimoni slider, Google Maps               |
| **Could Have**      | Animasi scroll (AOS), Dark mode, Multi-bahasa                |
| **Won't Have (v1)** | Sistem pembayaran online, login member                       |

---

## 5. Persyaratan Desain (UI/UX)

### 5.1 Prinsip Desain

- **Modern & Elegan** : banyak _white space_, tipografi bersih.
- **Feminin namun Profesional** : palet warna lembut.
- **Konsistensi visual** di seluruh bagian.

### 5.2 Palet Warna (Saran)

| Peran      | Warna                   | Hex       |
| ---------- | ----------------------- | --------- |
| Primer     | Rose Gold / Pink lembut | `#E8B4B8` |
| Sekunder   | Cokelat Mocha           | `#6F4E37` |
| Aksen      | Emas                    | `#D4AF37` |
| Background | Krem / Putih gading     | `#FAF3F0` |
| Teks       | Abu gelap               | `#333333` |

### 5.3 Tipografi

- **Heading** : _Playfair Display_ atau _Cormorant Garamond_ (serif elegan).
- **Body** : _Poppins_ atau _Inter_ (sans-serif modern).

### 5.4 Sumber Gambar (Unsplash)

Gunakan gambar bebas royalti dari Unsplash. Saran kata kunci pencarian:

- `salon`, `beauty salon interior`, `facial treatment`, `makeup artist`, `spa`, `hair styling`, `manicure`.

Contoh pemanggilan gambar via URL Unsplash Source:

```html
<!-- Hero background -->
<img
  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=80"
  alt="Salon interior"
/>

<!-- Layanan: Hair -->
<img
  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80"
  alt="Hair styling"
/>

<!-- Layanan: Makeup -->
<img
  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80"
  alt="Makeup"
/>
```

> **Catatan** : Selalu verifikasi setiap URL gambar di browser sebelum produksi, karena ID foto Unsplash dapat berubah. Sertakan atribusi bila diperlukan sesuai lisensi.

---

## 6. Persyaratan Teknis

### 6.1 Tumpukan Teknologi (Rekomendasi)

| Lapisan        | Pilihan                       |
| -------------- | ----------------------------- |
| Markup         | HTML5                         |
| Styling        | CSS3 / Tailwind CSS           |
| Interaktivitas | Vanilla JS atau React/Next.js |
| Animasi        | AOS.js / Framer Motion        |
| Ikon           | Font Awesome / Lucide         |
| Hosting        | Vercel / Netlify              |

### 6.2 Persyaratan Non-Fungsional

- **Performa** : skor Google Lighthouse > 90; _lazy loading_ gambar.
- **Responsif** : _breakpoint_ mobile (<768px), tablet, desktop.
- **SEO** : meta tag, _semantic HTML_, _alt text_ gambar.
- **Aksesibilitas** : kontras WCAG AA, navigasi keyboard.
- **Kompatibilitas** : Chrome, Firefox, Safari, Edge versi terbaru.

---

## 7. Metrik Keberhasilan (KPI)

| Metrik                     | Target               |
| -------------------------- | -------------------- |
| Conversion rate (booking)  | ≥ 5%                 |
| Bounce rate                | < 40%                |
| Rata-rata waktu di halaman | > 1 menit            |
| Skor Lighthouse            | > 90                 |
| Klik tombol WhatsApp       | Terukur via tracking |

---

## 8. Roadmap Pengembangan (Fase)

```text
Fase 1: Desain wireframe & mockup (Figma)
Fase 2: Pengembangan front-end statis (HTML/CSS/JS)
Fase 3: Integrasi form, WhatsApp, Maps
Fase 4: Pengujian responsif & QA lintas-browser
Fase 5: Optimasi SEO & performa
Fase 6: Deploy & monitoring
```

---

## 9. Risiko & Mitigasi

| Risiko                        | Dampak         | Mitigasi                        |
| ----------------------------- | -------------- | ------------------------------- |
| URL gambar Unsplash mati      | Tampilan rusak | Unduh & host lokal gambar final |
| Form spam                     | Lead kotor     | Tambahkan reCAPTCHA             |
| Performa lambat akibat gambar | Bounce naik    | Kompresi & lazy load            |
