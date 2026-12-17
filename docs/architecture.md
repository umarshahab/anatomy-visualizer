# Arsitektur Sistem — Human Anatomy 3D

## 1. Technology Stack

### Frontend & UI
- **React 19.3 + TypeScript 5.8 + Vite 8.4** — Kerangka aplikasi SPA modular dengan *code-splitting* pada komponen kanvas 3D.
- **Tailwind CSS 4.3** — Implementasi *Modern Medical Interface* (`#1976D2`, `#64B5F6`, `#EAF3FA`, `#F3F6F9`, `#263746`, `#64748B`).
- **React Router v7** — Pengelolaan rute halaman (`/`, `/explore`, `/organs`, `/organs/:slug`, `/systems`, `/learning`, `/about`) serta *deep-linking* parameter kueri (`/explore?organ=heart&gender=female`).
- **Zustand v5** — State management global ringan untuk sinkronisasi viewport 3D (`anatomyStore.ts`) dan persistensi progres belajar lokal (`learningStore.ts`).
- **Framer Motion & Lucide React** — Transisi antarmuka halus dan ikonografi medis konsisten.

### 3D Engine & Asset Pipeline
- **Three.js 0.187 + React Three Fiber 9.8 + `@react-three/drei` 10.7** — Mesin rendering WebGL deklaratif.
- **Blender 5.3.1 + MCP for Blender v2.8** — Pembuatan model anatomi organik, material PBR *Principled BSDF*, *Armature skinning*, animasi *keyframe*, dan ekspor biner `.glb`.

---

## 2. Struktur Direktori Proyek

```text
d:\anatomy-visualizer\
├── assets/
│   └── blender/                 # File sumber Blender (.blend)
├── docs/                        # Dokumentasi teknis, audit, dan laporan validasi
├── public/
│   └── models/                  # Aset runtime GLB
│       ├── male/body-base.glb
│       ├── female/body-base.glb
│       ├── organs/
│       │   ├── heart.glb
│       │   ├── lungs.glb
│       │   ├── brain.glb
│       │   └── digestive-system.glb
│       └── animations/
└── src/
    ├── components/layout/       # Navbar, Footer, AppLayout
    ├── data/                    # Data anatomi terpisah dari UI & 3D
    │   ├── layers.data.ts
    │   ├── learning.data.ts
    │   ├── organs.data.ts
    │   └── systems.data.ts
    ├── features/anatomy/        # Modul 3D Engine & Interaksi
    │   ├── components/
    │   │   ├── AnatomyCanvas.tsx
    │   │   ├── AnimationControls.tsx
    │   │   ├── CameraControls.tsx
    │   │   ├── HumanModel.tsx
    │   │   ├── LayerControls.tsx
    │   │   ├── OrganHighlight.tsx
    │   │   ├── OrganInfoPanel.tsx
    │   │   ├── OrganModel.tsx
    │   │   └── OrganSelector.tsx
    │   ├── hooks/
    │   │   ├── useAnatomyModel.ts
    │   │   ├── useAnimationController.ts
    │   │   └── useOrganSelection.ts
    │   ├── stores/anatomyStore.ts
    │   ├── types/anatomy.types.ts
    │   └── utils/
    │       ├── modelLoader.ts
    │       └── organMapping.ts
    ├── pages/                   # 7 Halaman Utama Aplikasi
    └── stores/learningStore.ts  # State progres materi & riwayat skor kuis
```

---

## 3. Prinsip Pemisahan Tanggung Jawab (*Separation of Concerns*)

1. **Data Layer (`src/data/`):** Menyimpan fakta anatomi, nama ilmiah, relasi sistem, dan nama mesh kanonik dalam struktur TypeScript murni tanpa ketergantungan pada objek Three.js.
2. **State Layer (`anatomyStore.ts`):** Hanya menyimpan ID/primitif ringan (`selectedGender`, `selectedOrgan`, `selectedSubMesh`, `visibleLayers`, `hiddenOrgans`, `activeAnimation`, `animationPlaying`, `animationSpeed`, `cameraView`). Objek `THREE.Mesh` atau `THREE.AnimationMixer` tidak pernah disimpan di store global untuk mencegah kebocoran memori.
3. **3D Presentation Layer (`src/features/anatomy/components/`):** Mengkloning scene GLTF beserta materialnya secara lokal, menerapkan *emissive highlight* reversibel, menjalankan `AnimationMixer` pada siklus `useFrame`, dan melepaskan (*dispose*) klon material saat komponen di-*unmount*.
