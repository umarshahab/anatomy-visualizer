# Human Anatomy 3D

> **Explore the Human Body. Understand How Life Works.**

Platform pembelajaran anatomi tubuh manusia berbasis web 3D interaktif yang memungkinkan pelajar, mahasiswa, pengajar, dan masyarakat umum mempelajari struktur, posisi spasial, fungsi fisiologis, dan cara kerja organ tubuh manusia laki-laki serta perempuan langsung di peramban.

---

## Status Progres Pengembangan

Saat ini proyek telah menyelesaikan **Fondasi & Proof of Concept (Phase 0 – Phase 5)** dan siap dievaluasi sebelum memasuki ekspansi anatomi penuh (**Phase 6**).

| Fase | Ruang Lingkup | Status |
| :--- | :--- | :--- |
| **Phase 0** | Audit Environment & Rekoneksi Blender MCP (`Blender 5.3.1`, protokol v21) | Selesai |
| **Phase 1** | Fondasi Website React + Vite + TypeScript + Tailwind CSS (Modern Medical UI) | Selesai |
| **Phase 2** | Pemodelan 6 Aset 3D Proof of Concept via Blender MCP & Integrasi React Three Fiber | Selesai |
| **Phase 3** | Animasi Biologis (`Heartbeat`, `Breathing`), Kontrol Lapisan, & Visibilitas Organ | Selesai |
| **Phase 4** | Organ Library, Organ Detail, 12 Body Systems, Modul Materi, & Kuis Lokal | Selesai |
| **Phase 5** | Validasi End-to-End Browser Desktop/Mobile, Optimasi Build, & Dokumentasi Teknis | Selesai |
| **Phase 6** | Ekspansi Lengkap 12 Sistem Organ 3D, Rangka/Otot, Reproduksi, & Backend Supabase | Belum Dimulai |

---

## Fitur yang Sudah Tersedia

### 1. Anatomy Explorer 3D (`/explore`)
- **Pergantian Model Tubuh (`Laki-laki` & `Perempuan`):** Berganti siluet tubuh 3D secara reaktif tanpa me-reload halaman, dengan kalibrasi proporsi rongga organ internal.
- **Pemilihan Organ & Sub-Struktur Langsung:** Klik langsung menembus siluet kulit transparan (*click-through shell*) ke organ dan sub-mesh di dalamnya (misalnya *Ventrikel Kiri*, *Aorta*, *Serebelum*, *Trakea*, dll.) disertai *emissive highlight* biru medis.
- **Kontrol Lapisan & Visibilitas:** Pengaturan visibilitas permukaan kulit + *slider* transparansi (8%–75%), sembunyikan/tampilkan per organ, **Isolasi Organ**, dan **Pulihkan**.
- **Animasi Biologis Real-Time:** Pemutaran klip `Heartbeat` (Jantung) dan `Breathing` (Paru-paru) berbasis *SkinnedMesh Armature* dengan kontrol `Play`, `Pause`, `Reset Animasi`, serta kecepatan `0.5x – 2.0x`.
- **Kontrol Kamera & Responsivitas:** Orbit, pan, zoom, preset sudut (`Depan`, `Samping`, `Belakang`), `Fokus ke Organ`, `Reset Kamera`, serta tata letak *drawer* dan *bottom sheet* khusus perangkat mobile (`390×844`).

### 2. Fitur Edukasi & Kurikulum
- **Homepage (`/`):** Pengenalan platform, preview 3D interaktif langsung, fitur unggulan, ringkasan sistem organ, dan daftar referensi ilmiah.
- **Organ Library (`/organs`) & Organ Detail (`/organs/:slug`):** 10 entri organ (9 organ dengan model 3D aktif + Ginjal sebagai entri referensi pustaka), pencarian Bahasa Indonesia/Latin/Inggris, filter sistem organ, mekanisme kerja, relasi antarorgan, dan tautan langsung ke 3D Explorer.
- **Body Systems (`/systems`):** Pemetaan kurikulum **12 sistem organ utama manusia** beserta fungsi utama, organ penyusun, dan hubungan antarsistem.
- **Learning & Quiz (`/learning`):** 3 modul materi terstruktur dan 9 soal kuis pilihan ganda pada 3 kategori (*Identifikasi Organ*, *Fungsi Organ*, *Sistem Organ*) dengan perhitungan skor otomatis dan penyimpanan progres di `localStorage`.
- **About (`/about`):** Metodologi pembelajaran, sumber literatur kedokteran terverifikasi, dan disclaimer edukasi medis.

---

## Aset Model 3D Proof of Concept

Seluruh aset dibuat di **Blender 5.3.1** melalui **MCP for Blender** dan diekspor dalam format biner **glTF 2.0 / GLB**:

| Kategori | File GLB (`public/models/`) | Sumber Blender (`assets/blender/`) | Sub-Mesh & Animasi |
| :--- | :--- | :--- | :--- |
| **Tubuh Laki-laki** | `male/body-base.glb` | `male-body.blend` | `Male_Body_Base` (tinggi kanonik 1,74 m) |
| **Tubuh Perempuan** | `female/body-base.glb` | `female-body.blend` | `Female_Body_Base` (tinggi kanonik 1,64 m) |
| **Jantung** | `organs/heart.glb` | `heart.blend` | 9 sub-mesh (`Heart_Right_Atrium`, `Heart_Left_Atrium`, `Heart_Right_Ventricle`, `Heart_Left_Ventricle`, `Aorta`, `Pulmonary_Artery`, `Pulmonary_Veins`, `Vena_Cava`, `Heart_Valves`) + klip **`Heartbeat`** |
| **Paru-paru** | `organs/lungs.glb` | `lungs.blend` | 4 sub-mesh (`Lung_Left`, `Lung_Right`, `Trachea`, `Bronchi`) + klip **`Breathing`** |
| **Otak** | `organs/brain.glb` | `brain.blend` | `Cerebrum`, `Cerebellum`, `Brainstem` (root `Brain`) |
| **Sistem Pencernaan** | `organs/digestive-system.glb` | `digestive-system.blend` | 6 organ terpisah (`Esophagus`, `Stomach`, `Liver`, `Pancreas`, `Small_Intestine`, `Large_Intestine`) |

---

## Tech Stack

- **Frontend:** React 19, Vite 8, TypeScript 5.8, Tailwind CSS 4, React Router 7, Zustand 5, Framer Motion, Lucide React
- **3D Engine:** Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`, `GLTFLoader`
- **3D Authoring:** Blender 5.3.1 + MCP for Blender

---

## Struktur Proyek

```text
├── assets/blender/          # File sumber .blend
├── docs/                    # 11 dokumen teknis, audit MCP, arsitektur, & laporan validasi
├── public/models/           # Aset GLB runtime (male/, female/, organs/, animations/)
└── src/
    ├── components/layout/   # Navbar, Footer, AppLayout
    ├── data/                # Data anatomi, sistem tubuh, lapisan, & kuis (lokal)
    ├── features/anatomy/    # Komponen R3F 3D, hooks, store Zustand, & mapping mesh
    ├── pages/               # Home, Explore, OrganLibrary, OrganDetail, BodySystems, Learning, About
    └── stores/              # State persistensi progres belajar lokal
```

---

## Cara Menjalankan Proyek

Pastikan **Node.js** dan **npm** telah terinstal:

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server pengembangan (http://localhost:5173)
npm run dev

# 3. Pemeriksaan tipe TypeScript
npm run typecheck

# 4. Build produksi
npm run build
```

---

## Dokumentasi Teknis (`docs/`)

- `docs/project-overview.md` — Ringkasan identitas dan cakupan proyek
- `docs/architecture.md` — Arsitektur frontend, state, dan pemisahan data
- `docs/environment-audit.md` — Hasil audit lingkungan awal
- `docs/blender-mcp-status.md` — Status koneksi dan kapabilitas Blender MCP
- `docs/blender-workflow.md` — Alur kerja pembuatan dan ekspor aset di Blender
- `docs/blender-asset-guidelines.md` — Standar koordinat, penamaan mesh, dan poligon
- `docs/anatomy-data-schema.md` — Skema data anatomi dan pemetaan mesh
- `docs/3d-integration.md` — Detail teknis integrasi React Three Fiber & Three.js
- `docs/testing-guide.md` — Panduan pengujian fungsional
- `docs/development-roadmap.md` — Roadmap fase pengembangan
- `docs/phase-5-validation-report.md` — Laporan validasi build, GLB, dan pengujian browser

---

## Rencana Selanjutnya (Phase 6)

- [ ] Penambahan lapisan 3D **Sistem Rangka (`skeletal`)** dan **Sistem Otot (`muscular`)**
- [ ] Pemodelan 3D lengkap untuk seluruh **12 sistem organ** (Urinaria, Endokrin lengkap, Limfatik, Saraf Tepi, Indra, dan Reproduksi)
- [ ] Animasi fisiologis lanjutan (peristaltik saluran cerna, aliran darah, impuls saraf)
- [ ] Integrasi backend **Supabase** (autentikasi pengguna, progres belajar, dan riwayat skor kuis di PostgreSQL)

---

## Disclaimer Edukasi

Seluruh visualisasi 3D, animasi biologis, dan materi anatomi pada **Human Anatomy 3D** disusun khusus untuk tujuan pendidikan dan literasi sains, serta **tidak dimaksudkan** sebagai alat diagnosis medis atau pengganti konsultasi tenaga medis profesional.
