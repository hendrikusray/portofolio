# Hendrikus Adi Purnama — Portfolio

Website portofolio responsif berbahasa Indonesia, berdasarkan CV yang diberikan. Dibangun dengan HTML, CSS, dan JavaScript tanpa build step atau dependency runtime.

## Jalankan

```sh
npm run dev
```

Buka http://localhost:3000. Memerlukan Python 3. Alternatif: buka `index.html` langsung; salin email memerlukan secure context dan izin clipboard browser.

## Fitur

- Filter enam proyek berdasarkan kategori dan dialog detail yang mendukung Escape.
- Accordion pengalaman kerja, navigasi bagian aktif, unduhan CV, email, dan LinkedIn.
- Layout mobile, navigasi keyboard, reduced motion, dan status aksesibel.

Konten proyek ada di `app.js`, konten profil di `index.html`, dan desain di `styles.css`. Visual proyek adalah ilustrasi konseptual. Font Google bersifat opsional dengan fallback sans-serif. CV unduhan memuat informasi kontak dari dokumen asli; tinjau sebelum publikasi.

## Validasi

`npm run check` memeriksa sintaks JavaScript. Untuk deployment statis, unggah `index.html`, `styles.css`, `app.js`, dan folder `assets`.
