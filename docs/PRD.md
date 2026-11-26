# PRD — Portofoliov3 v3.0

## Tujuan
Portofolio single-page bilingual EN/ID yang menampilkan perjalanan Muhamad Refaldo dari Akuntansi dan operasional logistik ke pengembangan web. Tampilan Hand-Drawn Kirigami 3D membedakan portofolio dari template generik.

## Persona
- Rekruter/manneger operasional: ingin melihat pengalaman logistik, audit stok, dan bisnis kuliner.
- Klien/web owner: ingin melihat skill frontend dan contoh landing page yang dibangun.
- Pengunjung umum: ingin kontak cepat lewat email/WhatsApp.

## Fitur v3.0
- 5 section: Cover, Story, Works, Sketchpad, Postcard.
- Dual theme Paper/Chalk dan bahasa EN/ID.
- SpatialStage3D reusable untuk proyek dan sertifikat.
- OpenBookModal untuk studi proyek; flip 180° untuk sertifikat.
- Hero Kirigami pop-up, Polaroid wash, parallax desk, doodle opsional, airmail postcard.
- Form kontak membuka `mailto:` / `wa.me`; tanpa backend.
- Security headers dasar dan audit build/TypeScript/aksesibilitas.

## Non-goal v3.0
- Backend, database, autentikasi, command palette, AI assistant, cybersecurity claim.
- Klaim Next.js/TypeScript/MCP/Stockfish/OWASP sebagai skill utama (tidak sesuai data pengguna).
- Upload/internal tools untuk mengirim data pribadi ke layanan eksternal.

## Kriteria sukses
- `npm run build`, `npx tsc --noEmit`, `npm run lint`, `npm audit --omit=dev` lolos.
- Tidak ada horizontal overflow di 375px saat stage digeser.
- Semua interaksi utama bisa dipakai dengan keyboard dan touch.
- Data proyek/sertifikat sesuai CV dan konfirmasi pengguna; tidak ada klaim rekaan.

## Versi
- v3.0.0: rebuild pertama yang layak rilis.
- v3.1.0: polish, perf, dan konten tambahan setelah umpan balik.
