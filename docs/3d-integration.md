# Dokumentasi Integrasi 3D Engine — Human Anatomy 3D

Dokumen ini merinci arsitektur integrasi **Three.js**, **React Three Fiber**, dan **`@react-three/drei`** pada modul `src/features/anatomy/`.

---

## 1. Komponen & Hook Utama

- **`AnatomyCanvas.tsx`:** Menyediakan `<Canvas>` WebGL dengan pencahayaan studio medis 3 titik (*ambient*, *hemisphere*, dan 3 *directional lights*), `<Suspense>` dengan indikator progres `useProgress`, `CanvasErrorBoundary`, deteksi *fallback* non-WebGL (`isWebGLAvailable`), serta *tooltip* melayang saat kursor menyentuh organ.
- **`HumanModel.tsx`:** Memuat `male/body-base.glb` atau `female/body-base.glb` sesuai `selectedGender` tanpa me-reload halaman.
  - **Teknik Tembus Klik (*Click-Through Shell*):** Mesh permukaan kulit diberikan `mesh.raycast = () => {}`, `transparent = true`, `depthWrite = false`, dan `renderOrder = 10` sehingga pengguna dapat melihat siluet tubuh 3D secara utuh sekaligus mengklik organ internal di dalamnya secara langsung tanpa terhalang mesh kulit.
  - **Kalibrasi Rongga Tubuh (`GENDER_ORGAN_CAVITY_TRANSFORM`):** Menyesuaikan skala grup organ viseral (`[0.92, 0.9425, 0.92]`) saat beralih ke model perempuan (`1,64 m`) sehingga organ bersama (*shared organs*) tetap berada presisi di dalam rongga kranial, toraks, dan abdomen.
- **`OrganModel.tsx` & `useAnatomyModel.ts`:**
  - Mengkloning scene GLTF dan mengkloning setiap `MeshStandardMaterial` ke instance terpisah sambil menyimpan `originalSnapshot` (`emissiveHex`, `emissiveIntensity`, `opacity`, `transparent`).
  - Memastikan material asli tidak pernah rusak ketika organ dipilih/dibatalkan pilihannya, dan memanggil `disposeClonedScene` saat *unmount* untuk mencegah kebocoran memori GPU.
- **`OrganHighlight.tsx`:** Memberikan *emissive medical highlight* biru (`#1976D2` / `#0284C7`) pada organ maupun sub-struktur yang aktif atau di-*hover*.
- **`useAnimationController.ts`:** Mengelola `THREE.AnimationMixer` per grup organ untuk memutar klip `Heartbeat` dan `Breathing`, mendukung perintah *Play*, *Pause*, *Reset* (kembali ke `time = 0`), dan pengatur kecepatan (`0.5x` – `2.0x`).
- **`CameraControls.tsx`:** Membungkus `OrbitControls` dengan pembatas jarak zoom (`0.30 m – 3.90 m`) dan interpolasi kamera halus (`useFrame` *exponential damping*) untuk sudut *Depan*, *Samping*, *Belakang*, *Zoom In/Out*, *Reset Kamera*, serta *Fokus Organ Terpilih*.
