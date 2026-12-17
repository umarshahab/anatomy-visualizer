# Panduan Pengujian (Testing Guide) — Human Anatomy 3D

Panduan ini menjelaskan prosedur pengujian fungsional, visual 3D, responsivitas, dan fitur edukasi untuk memverifikasi kualitas platform.

---

## 1. Menjalankan Aplikasi Secara Lokal

```powershell
# Pemeriksaan tipe TypeScript
npm run typecheck

# Menjalankan server pengembangan (http://localhost:5173)
npm run dev

# Membuat paket produksi
npm run build
```

---

## 2. Daftar Periksa Pengujian (*Test Matrix*)

### A. Pengujian Frontend & Responsivitas
1. Buka seluruh rute navigasi utama: `/`, `/explore`, `/organs`, `/organs/jantung`, `/systems`, `/learning`, `/about`.
2. Pastikan tidak terdapat *uncaught runtime error* pada konsol browser.
3. Uji ukuran layar *mobile* (`390x844`): pastikan halaman `/explore` menyembunyikan *sidebar* tiga kolom desktop dan menggantinya dengan tombol pemicu *drawer* **Tubuh & Organ** serta *bottom sheet* **Detail Organ**.

### B. Pengujian 3D Engine & Interaksi (`/explore`)
1. **Gender Switching:** Klik tombol **Laki-laki** dan **Perempuan**; pastikan siluet tubuh berganti secara reaktif tanpa *page reload* dan seluruh organ tetap berada presisi di dalam tubuh.
2. **Pemilihan & Highlight Organ:** Klik langsung mesh Jantung, Paru-paru, Otak, atau Hati di viewport 3D (maupun melalui daftar di panel kiri); pastikan mesh menyala (*emissive highlight*) dan panel kanan menampilkan informasi organ yang sesuai.
3. **Sub-Struktur:** Pada saat Jantung atau Otak terpilih, klik tombol sub-struktur (misalnya *Ventrikel Kiri* atau *Otak Kecil / Serebelum*) dan pastikan sorotan fokus beserta penjelasan sub-struktur muncul.
4. **Visibilitas & Lapisan:** Uji sakelar sembunyikan/tampilkan organ individual, tombol **Isolasi Organ**, tombol **Pulihkan**, serta slider **Transparansi Kulit**.
5. **Animasi Biologis & Kamera:** Uji pemilih animasi `Detak Jantung (Heartbeat)` dan `Pernapasan (Breathing)`, tombol `Play/Pause`, `Reset Animasi`, kecepatan `0.5x–2x`, serta preset kamera `Depan`, `Samping`, `Belakang`, `Zoom In`, `Zoom Out`, dan `Reset Kamera`.

### C. Pengujian Fitur Pembelajaran (`/organs`, `/systems`, `/learning`)
1. Ketik kata kunci pada kotak pencarian **Organ Library** (misal `"Cor"` atau `"Pankreas"`) dan uji filter sistem organ.
2. Buka halaman **Body Systems** dan pastikan seluruh 12 sistem organ tampil lengkap beserta tautan eksplorasinya.
3. Pada **Learning & Quiz**, tandai satu modul materi selesai, lalu jalankan kuis hingga akhir dan verifikasi perhitungan persentase skor.
