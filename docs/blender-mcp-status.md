# Status Koneksi & Kapabilitas Blender MCP

**Tanggal Verifikasi:** 17 Desember 2026  
**Status Koneksi:** **TERHUBUNG & TERVERIFIKASI AKTIF**

---

## 1. Detail Konfigurasi yang Digunakan

Konfigurasi yang digunakan adalah konfigurasi asli yang telah terdaftar sebelumnya (tanpa modifikasi atau duplikasi):

- **File Konfigurasi:** `C:\Users\ASUS\.gemini\config\mcp_config.json`
- **Nama Server MCP:** `blender`
- **Command Bridge:** `C:\Users\ASUS\AppData\Roaming\Python\Python315\Scripts\mcp-for-blender.exe`
- **Target Socket:** `BLENDER_HOST=localhost`, `BLENDER_PORT=9876`
- **Add-on Blender:** `MCP for Blender` v2.8 (`blender_mcp.py` pada Blender 5.3.1)
- **Versi Protokol:** Protocol Version `21` (`up_to_date: true`, sesuai dengan `expected_protocol_version: 21`)

---

## 2. Diagnosis & Proses Reconnection

1. **Pemeriksaan Awal:** Pemanggilan awal `get_addon_status` mengembalikan pesan `Could not connect to Blender at localhost:9876` karena meskipun proses `mcp-for-blender.exe` berjalan, instance aplikasi `Blender 5.3.1` belum terbuka.
2. **Aktivasi Kembali:** Add-on `MCP for Blender` v2.8 memiliki mekanisme `_blendermcp_ensure_server_running` (`auto_start_server = True`) yang otomatis membuka socket listener pada port `9876` ketika Blender dijalankan dalam mode GUI.
3. **Pengujian Koneksi:** Setelah `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe` dijalankan sebagai proses latar belakang (*daemon*), port `9876` aktif dalam ~1 detik dan merespons seluruh panggilan MCP.

---

## 3. Tool Blender MCP yang Tersedia

Berdasarkan skema pada `C:\Users\ASUS\.gemini\antigravity\mcp\blender\`, tool berikut terdaftar pada server `blender`:

| Nama Tool | Status | Fungsi untuk Proyek Human Anatomy 3D |
| :--- | :--- | :--- |
| `get_addon_status` | Aktif | Memeriksa versi Blender (`5.3.1`), protokol (`21`), dan status provider eksternal |
| `get_scene_info` | Aktif | Memeriksa daftar objek, ukuran bounding box, jumlah face/bone, material, dan animasi |
| `execute_blender_code` | Aktif | Menjalankan kode Python (`bpy`, `bmesh`, `mathutils`) untuk modeling anatomi, material PBR, rigging/keyframe animasi, penyimpanan `.blend`, dan ekspor `.glb` |
| `look` | Aktif | Mengambil tangkapan visual viewport/render dari berbagai sudut (`front`, `right`, `three_quarter`, `frames`) untuk memvalidasi bentuk anatomi secara visual |
| `search_assets` | Nonaktif (`off`) | Library eksternal (`polyhaven`, `sketchfab`, `polypizza`) saat ini berstatus `off` pada preferensi add-on pengguna |
| `import_asset` | Nonaktif (`off`) | Bergantung pada library eksternal yang saat ini `off` |
| `generate_3d` | Nonaktif (`off`) | Generator AI (`tripo`, `hunyuan3d`, `hyper3d`, `meshy`) berstatus `off` |
| `render_cloud` / `generate_image` / `generate_video` | Nonaktif (`off`) | Layanan berbayar, tidak digunakan |

---

## 4. Hasil Uji Pengiriman Perintah (`execute_blender_code` & `get_scene_info`)

- **`get_scene_info`:** Berhasil membaca scene awal (`Scene 'Scene' | 1 camera, 1 light, 1 mesh | engine BLENDER_EEVEE | frames 1-250 at 24 fps`).
- **`execute_blender_code`:**
  - `bpy.app.version_string` -> `5.3.1`
  - Objek awal -> `['Camera', 'Cube', 'Light']`
  - `hasattr(bpy.ops.export_scene, "gltf")` -> `True`

---

## 5. Strategi Produksi Model 3D Proof of Concept

Karena library eksternal (`sketchfab`, `polyhaven`, `polypizza`) dan generator berbayar berstatus `off` pada pengaturan Blender pengguna, pembuatan 6 model Proof of Concept (`Male Body Base`, `Female Body Base`, `Heart`, `Lungs`, `Brain`, `Digestive System Basic`) akan dilakukan langsung di dalam Blender 5.3.1 melalui `execute_blender_code` menggunakan **teknik *anatomical procedural sculpting & spline/metaball/subdivision mesh modeling*** (`bmesh`, *skin/subsurf modifiers*, *bezier tube lofting* untuk pembuluh darah/trakea/usus, *gyri/sulci displacement* untuk korteks otak, *anatomical PBR Principled BSDF materials*, dan *keyframed NLA/Action animations* untuk `Heartbeat` serta `Breathing`), kemudian divalidasi secara visual menggunakan tool `look` dan diekspor ke `.glb` serta `.blend`.
