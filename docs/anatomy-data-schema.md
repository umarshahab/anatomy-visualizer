# Anatomy Data Schema — Human Anatomy 3D

Data anatomi didefinisikan secara terpisah dari komponen UI dan objek Three.js pada `src/features/anatomy/types/anatomy.types.ts` dan diimplementasikan di `src/data/organs.data.ts` serta `src/data/systems.data.ts`.

---

## 1. Skema Entitas Organ (`OrganData`)

```typescript
export interface OrganData {
  id: string;                          // ID unik internal, misal: 'heart', 'small-intestine'
  slug: string;                        // Slug URL Bahasa Indonesia, misal: 'jantung', 'usus-halus'
  name: string;                        // Nama Bahasa Indonesia ('Jantung')
  scientificName: string;              // Nama ilmiah Latin ('Cor')
  englishName: string;                 // Nama Bahasa Inggris ('Heart')
  systems: BodySystemId[];             // Mendukung relasi multi-sistem (misal Pankreas: ['digestive', 'endocrine'])
  modelGroup: OrganModelGroupKey | null; // Grup file GLB ('heart' | 'lungs' | 'brain' | 'digestive' | null)
  glbPath: string | null;              // Path publik GLB atau null bila belum tersedia
  meshNames: string[];                 // Daftar nama mesh Blender yang dipetakan ke organ ini
  subStructures: OrganSubStructure[];  // Penjelasan spesifik tiap sub-mesh (misal Atrium/Ventrikel/Serebelum)
  models: {
    male: boolean;                     // Ketersediaan 3D pada tubuh laki-laki
    female: boolean;                   // Ketersediaan 3D pada tubuh perempuan
  };
  animations: ('Heartbeat' | 'Breathing')[]; // Klip animasi biologis yang didukung
  shortSummary: string;                // Ringkasan satu kalimat untuk kartu Organ Library
  description: string;                 // Penjelasan komprehensif organ
  location: string;                    // Posisi spasial & batas anatomis
  functions: string[];                 // Daftar fungsi fisiologis utama
  structures: {
    name: string;
    scientificName?: string;
    detail: string;
  }[];
  workingMechanism: string[];          // Tahapan mekanisme kerja berurutan
  organRelationships: {
    organId: string;
    organName: string;
    relation: string;
  }[];
  relatedOrgans: string[];             // Daftar ID organ terkait untuk navigasi cepat
  clinicalOrEducationalFacts: string[];// Fakta ilmiah terverifikasi
  cameraFocus?: {
    target: [number, number, number];  // Titik fokus kamera 3D (meter, Y-up)
    cameraOffset: [number, number, number];
  };
  references: {
    title: string;
    authorsOrSource: string;
    editionOrYear: string;
  }[];
}
```

---

## 2. Pemetaan Mesh ke Organ (`organMapping.ts`)

Ketika pengguna mengklik atau mengarahkan kursor ke sebuah objek `THREE.Object3D` di viewport:

1. `resolveObject3DToOrgan` menelusuri objek yang terkena *raycast* ke atas sepanjang rantai `parent`.
2. Nama mesh dinormalisasi (menghapus akhiran otomatis glTF seperti `.001` atau `_primitive0`).
3. Dicocokkan dalam waktu `O(1)` terhadap tabel indeks `MESH_TO_ORGAN_MAP`, mengembalikan baik `organId` utama maupun `subStructure` spesifik yang diklik.

---

## 3. Penanganan Organ Tanpa Model 3D Interaktif

Organ yang belum memiliki aset 3D pada fase Proof of Concept (contoh: `Ginjal / Renes`) memiliki `models: { male: false, female: false }` dan `glbPath: null`. Antarmuka **Organ Library** dan **Organ Detail** secara otomatis menampilkan label *"Referensi Pustaka"* tanpa menampilkan tombol palsu ke model 3D yang belum dibuat.
