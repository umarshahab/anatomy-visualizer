# Blender Asset Guidelines — Human Anatomy 3D

Panduan standar teknis ini wajib diikuti saat memperluas aset anatomi baru (termasuk pada ekspansi Phase 6) agar kompatibel penuh dengan mesin 3D React Three Fiber.

---

## 1. Sistem Koordinat Kanonik (Referensi Berdiri 1,74 m)

Seluruh model dibuat di Blender pada posisi anatomi standar (*Standard Anatomical Position*):

- **Sumbu Blender:**
  - `+Z`: Superior (Atas). Telapak kaki menyentuh `Z = 0.000 m`, puncak kepala (*vertex*) laki-laki pada `Z = 1.740 m` dan perempuan pada `Z = 1.640 m`.
  - `-Y`: Anterior (Menghadap ke depan). `+Y` adalah Posterior (Punggung).
  - `+X`: Sisi **Kiri Anatomis (*Sinister*)** subjek (misalnya apeks jantung, lambung, paru kiri).
  - `-X`: Sisi **Kanan Anatomis (*Dexter*)** subjek (misalnya lobus kanan hati, sekum, atrium kanan, paru kanan).
- **Konversi Ekspor glTF (`export_yup=True`):**
  - Otomatis mengonversi `+Z` Blender menjadi `+Y` (Up) di Three.js dan `-Y` Blender menjadi `+Z` (Forward) di Three.js tanpa rotasi manual di kode frontend.

---

## 2. Konvensi Penamaan Mesh (*Naming Convention*)

Dilarang menggunakan nama generik seperti `Cube.001` atau `Sphere.002`. Gunakan `PascalCase_With_Underscores`:

| File GLB | Nama Objek / Mesh Wajib |
| :--- | :--- |
| `male/body-base.glb` | `Male_Body_Base` |
| `female/body-base.glb` | `Female_Body_Base` |
| `organs/heart.glb` | `Heart_Right_Atrium`, `Heart_Left_Atrium`, `Heart_Right_Ventricle`, `Heart_Left_Ventricle`, `Aorta`, `Pulmonary_Artery`, `Pulmonary_Veins`, `Vena_Cava`, `Heart_Valves` |
| `organs/lungs.glb` | `Lung_Left`, `Lung_Right`, `Trachea`, `Bronchi` |
| `organs/brain.glb` | `Brain`, `Cerebrum`, `Cerebellum`, `Brainstem` |
| `organs/digestive-system.glb` | `Esophagus`, `Stomach`, `Liver`, `Pancreas`, `Small_Intestine`, `Large_Intestine` |

Setiap mesh baru wajib didaftarkan pada array `meshNames` (dan opsional `subStructures`) di `src/data/organs.data.ts`.

---

## 3. Standar Topologi, Material, dan Animasi

- **Anggaran Poligon (*Polygon Budget*):**
  - Siluet tubuh dasar: `8.000 – 15.000` poligon.
  - Satu sistem/kelompok organ: `2.500 – 15.000` poligon.
  - Pastikan `mesh.validate()` bersih tanpa *non-manifold* ekstrem.
- **Material:**
  - Gunakan *Principled BSDF* standar tanpa node prosedural khusus Cycles yang tidak didukung spesifikasi glTF 2.0.
- **Animasi:**
  - Satukan animasi multi-komponen dalam satu `Armature` dengan satu nama `Action` yang jelas (contoh: `Heartbeat`, `Breathing`) dan pastikan keyframe frame pertama identik dengan frame terakhir agar *looping* berjalan mulus.
