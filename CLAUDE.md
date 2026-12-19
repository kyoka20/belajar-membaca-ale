# Belajar Membaca Ale — Panduan Proyek & Workflow

Aplikasi PWA + Android APK (100% offline-first) untuk belajar membaca & petualangan 3D bagi Ale (balita 3 tahun).

## Daftar Isi & File Penting
- `index.html` — Struktur tab (Huruf, Suku Kata, Main, Koleksi) dan modal (Peta Harta Karun, Popup Event, Pengaturan Ortu).
- `app.js` — Logika utama, TTS Google Translate ID + fallback `AndroidTTS`, mini-game, popup event & Slidephoto 3 detik (`showEventPopup`), dan Peta Harta Karun.
- `adventure3d.js` — Dunia 3D Three.js (`WORLD_R = 66`), Rumah Ale, Kebun Binatang (8 kandang), Lahan Roket, Rawa Buaya, Jalan Raya + 3D Spatial Audio Doppler, Cuaca Hujan 65 detik.
- `astronot.js` — Game fullscreen Galaksi Terbuka Astronot Ale.
- `style.css` — Tema pastel ramah HP/tablet, animasi slow Ken Burns zoom & slidephoto.
- `sw.js` — Service Worker PWA (naikkan `CACHE_NAME` setiap update & daftarkan aset baru di `STATIC_ASSETS`).
- `android/` & `.github/workflows/build-apk.yml` — Wrapper WebView Android 100% offline-first (otomatis build & rilis APK saat push ke `main`).
- `images/events/` — Semua ilustrasi event & keyframe animasi slidephoto.

## Aturan Wajib: Generate Ilustrasi Pakai `gemini-img` CLI (Nano Banana via Gemini Desktop)
- **JANGAN PERNAH** mengganti ilustrasi event dengan gambar SVG hasil coding!
- **JANGAN** pakai `GEMINI_API_KEY` REST API (sering 429).
- **SELALU gunakan CLI Gemini Desktop lokal milik user di `D:\Projects\gemini-cli\gemini-img.js`** (memakai kuota Nano Banana akun Pro di Gemini Desktop):
  ```powershell
  node D:\Projects\gemini-cli\gemini-img.js "<prompt>" -o "D:\Projects\Belajar Membaca Ale\images\events" --json
  ```
  *(Jalankan **satu per satu / berurutan**, jangan paralel, karena memakai 1 sesi Gemini Desktop; tambahkan `--continue` bila ingin mengedit gambar terakhir.)*
- **Gaya Artstyle Wajib:** `2D colorful soft pastel gouache/vector children's storybook cartoon, completely lineless (no black outlines, no dark lineart), hyperbolic cute expressive mood, zero text or letters anywhere. Square 1:1.`
- Setelah file ter-generate, kompres ke `640x640` JPEG (`quality=84`) di `images/events/<nama>.jpg`, daftarkan di `sw.js` (`STATIC_ASSETS` + bump `CACHE_NAME`), lalu push ke `main` untuk auto-deploy Web & APK.

## Aturan Deploy & Rilis
- Push ke branch `main` otomatis men-deploy **GitHub Pages** (`https://kyoka20.github.io/belajar-membaca-ale/`) dan mem-build **Android APK** (`https://github.com/kyoka20/belajar-membaca-ale/releases/download/v1.0.0/BelajarMembacaAle.apk`).
- Selalu jalankan `node --check adventure3d.js`, `node --check app.js`, `node --check astronot.js`, `node --check sw.js` sebelum push.
