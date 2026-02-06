# 📚 Perpustakaan Mobile (Library App)

Aplikasi manajemen perpustakaan modern yang dibangun dengan React Native Expo. Aplikasi ini memiliki desain premium dengan fitur yang lengkap untuk Siswa maupun Petugas.

## ✨ Fitur Utama

- **Desain Premium**: Tampilan modern menggunakan efek blur, gradasi warna, dan animasi halus.
- **Sistem Role**: Bisa login sebagai Siswa, Umum, atau Petugas dengan hak akses berbeda.
- **Katalog Buku**: Fitur cari buku, filter kategori, dan rekomendasi buku pintar.
- **Manajemen Peminjaman**: User bisa pinjam buku, pilih tanggal balik, dan cek status pinjaman.
- **Panel Petugas**: Fitur khusus petugas untuk tambah/edit/hapus buku dan approve peminjaman.
- **Mode Gelap/Terang**: Mendukung tema Dark Mode dan Light Mode yang nyaman di mata.
- **Multi Bahasa**: Tersedia pilihan Bahasa Indonesia dan Bahasa Inggris.

## 🛠️ Teknologi yang Digunakan

Aplikasi ini dibangun menggunakan tools berikut:

- **Expo (React Native)**: Framework utama untuk membuat aplikasi mobile.
- **NativeWind**: Untuk styling atau desain tampilan menggunakan Tailwind CSS.
- **React Native Paper**: Library komponen UI untuk tombol, input, dan element lainnya.
- **Lucide React Native**: Library ikon yang modern dan bersih.
- **Expo Router**: Untuk sistem navigasi antar halaman (pindah screen).
- **Async Storage**: Untuk menyimpan data user dan data pinjaman secara lokal di HP.
- **React Native Reanimated**: Untuk menangani animasi agar aplikasi terasa lebih hidup.
- **Expo Blur & Linear Gradient**: Untuk efek kaca (transparan) dan warna gradasi.

## 📁 Struktur Folder

- **app/**: Berisi semua halaman aplikasi (Routing).
- **components/**: Berisi komponen kecil yang bisa dipakai berulang kali.
- **contexts/**: Tempat pengaturan tema (Dark/Light) dan bahasa (Indo/English).
- **data/**: Berisi file JSON untuk data buku dan user awal.
- **utils/**: Berisi fungsi bantuan untuk urusan storage dan logika data.

## 🚀 Cara Menjalankan

1. Instal semua library yang dibutuhkan:
   ```bash
   npm install
   ```
2. Jalankan server development:
   ```bash
   npx expo start
   ```
3. Scan QR Code yang muncul menggunakan aplikasi **Expo Go** di HP kamu.

---

Dibuat dengan ❤️ untuk sistem manajemen perpustakaan yang lebih canggih.
