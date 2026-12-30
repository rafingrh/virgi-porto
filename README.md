# Portofolio Veyof Studio

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Jalankan `npm run lint` dan `npm run build` untuk pemeriksaan sebelum publikasi.

## Mengisi proyek dan gambar

1. Pastikan izin publikasi gambar sudah diperoleh. Letakkan file gambar di `public/images/`.
2. Edit `src/data/projects.ts`. Ganti `image` dengan objek `{ src: "/images/nama-file.jpg", alt: "Deskripsi gambar yang terlihat" }`. Gambar proyek pertama juga dipakai sebagai visual hero.
3. Jika tersedia, isi `gallery` dan `drawings` sebagai array objek `{ src, alt }`. Gambar kerja dapat dibuka dalam ukuran penuh. Isi `year`, `role`, `area`, `software`, dan `story` hanya setelah dikonfirmasi; bagian kosong tidak ditampilkan.
4. Path gambar di atas berlaku untuk file lokal. Untuk gambar eksternal, konfigurasi host di `next.config.ts` juga diperlukan.

Alt text harus menjelaskan isi gambar, bukan sekadar nama file. Periksa hasil pada layar kecil dan pastikan teks gambar kerja tetap terbaca.

## Metadata produksi

Tetapkan `NEXT_PUBLIC_SITE_URL` ke URL dasar produksi yang valid, misalnya `https://domain-anda.id`, saat build. URL ini digunakan untuk metadata dan canonical. Halaman proyek menggunakan gambar proyek sebagai gambar Open Graph ketika gambar asli dan URL produksi tersedia. Verifikasi pratinjau setelah domain dan aset final tersedia.
