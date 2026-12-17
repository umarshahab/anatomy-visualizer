# Project Overview — Human Anatomy 3D

## Identitas Proyek

- **Nama Proyek:** Human Anatomy 3D
- **Tagline:** *Explore the Human Body. Understand How Life Works.*
- **Konsep:** Interactive 3D Human Anatomy Learning Platform
- **Bahasa Utama:** Bahasa Indonesia (dilengkapi terminologi ilmiah Latin / *Terminologia Anatomica* dan bahasa Inggris)

---

## Tujuan Utama

1. Menyediakan media pembelajaran anatomi tubuh manusia berbasis web 3D interaktif yang mudah diakses melalui peramban modern.
2. Memvisualisasikan proporsi tubuh laki-laki (*male*) dan perempuan (*female*) beserta posisi spasial organ internalnya secara akurat.
3. Memungkinkan eksplorasi langsung: putar 360°, zoom, klik sub-struktur organ, sorot (*highlight*), sembunyikan/tampilkan (*hide/show*), serta atur transparansi permukaan kulit.
4. Menyajikan penjelasan terstruktur mengenai deskripsi, lokasi anatomis, struktur, fungsi fisiologis, mekanisme kerja, dan hubungan antarorgan berdasarkan literatur kedokteran terverifikasi.
5. Menampilkan animasi biologis siklus detak jantung (`Heartbeat`) dan ventilasi pernapasan paru-paru (`Breathing`).
6. Menyediakan modul pembelajaran terarah dan kuis evaluasi interaktif dengan penyimpanan progres lokal.

---

## Cakupan Tahap Awal (Phase 0 – Phase 5 Proof of Concept)

Sesuai strategi arsitektur bertahap, rilis fondasi ini memvalidasi seluruh alur *end-to-end* (Blender MCP → glTF/GLB → React Three Fiber → Sistem Pembelajaran) menggunakan 6 aset 3D inti:

1. **Male Human Body Base** (`public/models/male/body-base.glb`)
2. **Female Human Body Base** (`public/models/female/body-base.glb`)
3. **Heart** (`public/models/organs/heart.glb`) — 9 sub-mesh + animasi `Heartbeat`
4. **Lungs** (`public/models/organs/lungs.glb`) — 4 sub-mesh + animasi `Breathing`
5. **Brain** (`public/models/organs/brain.glb`) — 3 sub-mesh (`Cerebrum`, `Cerebellum`, `Brainstem`)
6. **Digestive System (Basic)** (`public/models/organs/digestive-system.glb`) — 6 organ terpisah (`Esophagus`, `Stomach`, `Liver`, `Pancreas`, `Small_Intestine`, `Large_Intestine`)

Seluruh 12 sistem organ manusia juga telah didokumentasikan pada halaman **Body Systems** (`/systems`) sebagai kerangka kurikulum siap ekspansi ke **Phase 6**.
