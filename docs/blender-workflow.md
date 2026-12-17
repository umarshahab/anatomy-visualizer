# Blender MCP Workflow — Human Anatomy 3D

Dokumen ini menjelaskan alur kerja aktual pembuatan, verifikasi visual, dan ekspor model anatomi 3D menggunakan **Blender 5.3.1** yang dikontrol secara langsung melalui **MCP for Blender (v2.8)**.

---

## 1. Alur Kerja End-to-End

1. **Verifikasi Koneksi MCP:**
   - Memanggil `get_addon_status` untuk memastikan Blender `5.3.1` aktif pada `localhost:9876` dengan protokol versi `21`.
   - Memanggil `get_scene_info` untuk menginspeksi objek pada scene aktif.
2. **Pemodelan Anatomi Terprogram (`execute_blender_code`):**
   - **Siluet Tubuh (`Male` & `Female`):** Dibangun menggunakan teknik *parametric anatomical cross-section lofting* pada `bmesh` (torso, kepala, leher, ekstremitas atas A-pose, ekstremitas bawah, telapak kaki), digabungkan melalui modifier `REMESH` (`mode='VOXEL'`) dan `SMOOTH`, lalu dioptimasi menggunakan `DECIMATE` sehingga menghasilkan satu permukaan kulit *watertight* bebas *non-manifold*.
   - **Organ Viseral (`Heart`, `Lungs`, `Brain`, `Digestive System`):** Dibangun menggunakan kombinasi deformasi organik berbasis ruang anatomis, *parallel-transport Catmull-Rom tube lofting* (untuk lengkung aorta, arteri pulmonalis, vena, esofagus, lambung berbentuk J, duodenum-jejunum-ileum, serta kolon ber-*haustra*), dan *ridged 3D noise displacement* untuk lipatan girus-sulkus korteks serebri serta folia serebelum.
3. **Pengaturan Material PBR:**
   - Node shader dicari berdasarkan `n.type == "BSDF_PRINCIPLED"` (tidak pernah menggunakan nama string terlokalisasi).
   - Menggunakan parameter `Base Color`, `Roughness` (`0.24–0.38`), `Coat Weight` (`0.15–0.50`), dan `Subsurface Weight` untuk merepresentasikan jaringan biologis lembap (*serous/pericardial/pleural sheen*).
4. **Rigging & Animasi Fisiologis:**
   - `heart.blend`: `Heart_Armature` dengan tulang `Bone_Heart_Root`, `Bone_Atria`, `Bone_Ventricles`, dan `Bone_Arterial_Pulse`. Klip Action bernama `Heartbeat` (36 frame @ 24 fps) memodelkan fase sistol atrial diikuti sistol ventrikular dan gelombang nadi arteri.
   - `lungs.blend`: `Lungs_Armature` dengan tulang `Bone_Airway_Root`, `Bone_Bronchi`, `Bone_Lung_Right`, dan `Bone_Lung_Left`. Klip Action bernama `Breathing` (72 frame @ 24 fps) memodelkan ekspansi inspirasi tiga sumbu dan ekspirasi elastis.
5. **Inspeksi Visual (`look`):**
   - Setiap aset diperiksa menggunakan `look(mode="angles", shading="material", views=["front", "right", "back", "three_quarter"])` serta dirakit bersama dalam mode `shading="xray"` untuk memastikan seluruh organ berada tepat di dalam rongga tubuh tanpa menembus kulit.
6. **Penyimpanan Sumber & Ekspor GLB:**
   - File sumber disimpan ke `assets/blender/<nama>.blend`.
   - File runtime diekspor ke `public/models/.../*.glb` (`export_format='GLB'`, `export_yup=True`, `export_animations=True`).
   - Chunk JSON di dalam biner `.glb` diparsing secara langsung untuk memverifikasi daftar `nodes` dan keberadaan `animations`.
