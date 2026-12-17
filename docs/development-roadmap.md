# Development Roadmap — Human Anatomy 3D

## Status Fase Pengembangan

| Fase | Nama Fase | Status | Ringkasan Capaian |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Environment Audit & MCP Reconnection | **Selesai** | Audit workspace, rekoneksi aktif Blender 5.3.1 MCP (`localhost:9876`, protokol v21). |
| **Phase 1** | Website Foundation | **Selesai** | Arsitektur React + Vite + TS + Tailwind Modern Medical UI dan 7 halaman utama. |
| **Phase 2** | Blender Integration & 3D PoC | **Selesai** | Produksi 6 model 3D awal (`Male`, `Female`, `Heart`, `Lungs`, `Brain`, `Digestive`) & integrasi R3F. |
| **Phase 3** | Animation & Layer Interaction | **Selesai** | Animasi `Heartbeat` & `Breathing`, kontrol kecepatan, transparansi kulit, isolasi & hide/show organ. |
| **Phase 4** | Learning Features | **Selesai** | Pustaka organ dengan pencarian/filter, 12 sistem organ, modul materi, dan kuis 3 kategori dengan progres lokal. |
| **Phase 5** | Validation & Optimization | **Selesai** | *Code-splitting* kanvas 3D, validasi biner GLB, pengujian browser desktop & mobile, laporan validasi. |
| **Phase 6** | Complete Anatomy Expansion | **Menunggu Evaluasi & Persetujuan** | Belum dimulai sesuai instruksi spesifikasi (dimulai hanya setelah Phase 0–5 ditinjau pengguna). |

---

## Rencana Ekspansi Tahap Berikutnya (Phase 6 & Backend Masa Depan)

Setelah fondasi Phase 0–5 dievaluasi dan disetujui:

1. **Ekspansi Lapisan Anatomi Lengkap:**
   - Menambahkan model 3D **Sistem Rangka (`skeletal`)** dan **Sistem Otot (`muscular`)** sehingga lapisan di `layers.data.ts` dapat diaktifkan penuh.
2. **Penyelesaian 12 Sistem Organ 3D:**
   - Menambahkan model 3D Sistem Urinaria (ginjal, ureter, kandung kemih), Sistem Endokrin lengkap, Sistem Limfatik, Sistem Saraf Tepi, Organ Indra khusus, serta Sistem Reproduksi spesifik laki-laki dan perempuan.
3. **Animasi & Simulasi Biologis Lanjutan:**
   - Gelombang peristaltik esofagus-lambung, vektor aliran darah lintas katup jantung, dan jalur transmisi impuls saraf.
4. **Integrasi Backend & Akun Pengguna (Supabase):**
   - Autentikasi pelajar/pengajar melalui Supabase Auth, sinkronisasi progres belajar dan riwayat nilai kuis di PostgreSQL.
