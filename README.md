# BitFolio — No-Code Portfolio Generator

![Next.js](https://img.shields.io/badge/Next.js-15.4-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss&logoColor=white)

**Isi form → Portofolio online siap publikasi.**

**BitFolio** adalah aplikasi web SaaS (*full-stack monolith* Next.js) untuk membuat dan mempublikasikan halaman portofolio secara instan tanpa menulis kode. Mengusung tampilan bergaya retro 8-bit dan cyberpunk, setiap pengguna mendapatkan tautan publik dinamis berdasarkan username (`/[username]`).

<div align="center">
  <img src="./public/bitfolio_og_preview.png" width="720" alt="Pratinjau Open Graph BitFolio" />
</div>

---

## Fitur Utama

- **Pembuat Portofolio No-Code (`/dashboard`)** — Panel kontrol terproteksi untuk mengelola biodata, keahlian, pendidikan, dan daftar karya/proyek.
- **Manajemen Proyek dengan Soft & Permanent Delete** — Penghapusan proyek aman mendukung pemulihan (*soft delete*) maupun penghapusan permanen melalui `/api/portfolio/projects/[id]`.
- **URL Publik Dinamis (`/[username]`)** — Halaman portofolio publik unik untuk setiap pengguna lengkap dengan metadata **Open Graph (SEO)** untuk pratinjau media sosial.
- **Tema Retro & Cyberpunk** — Pilihan tampilan visual khas (8-Bit Retro dan Cyberpunk City) dengan animasi transisi halaman (`motion`).
- **Dukungan Multi-Bahasa (i18n)** — Pengalih bahasa (`LanguageSwitcher`), konteks bahasa (`LanguageContext`), kamus statis (`lib/dictionary.ts`), serta endpoint translasi (`/api/translate`).
- **Autentikasi Aman & Rate Limiting** — Registrasi dan login berbasis JWT + `bcrypt` dengan pembatasan laju permintaan (`lib/rateLimit.ts`).
- **Halaman Informasi Lengkap** — Dilengkapi halaman `/features`, `/showcase`, `/design-guide`, `/docs`, `/blog`, `/changelog`, `/help`, `/about`, `/contact`, dan `/privacy`.

---

## Teknologi yang Digunakan

| Kategori | Teknologi |
|---|---|
| Framework Full-Stack | Next.js `15.4` (App Router & API Routes), React `19.2`, TypeScript `5.9` |
| Styling & Animasi | Tailwind CSS `4.1`, `motion`, `lucide-react`, `class-variance-authority` |
| Basis Data & ODM | MongoDB (Atlas / lokal) via Mongoose `^9.6.3` |
| Keamanan & Auth | `jsonwebtoken`, `bcrypt`, custom rate limiter |
| AI / Translasi | `@google/genai` |
| Media & Deployment | Cloudinary, Google Cloud Run (`asia-southeast2`) |

---

## Struktur Proyek

```text
BitFolio/
├── app/
│   ├── [username]/             # Halaman portofolio publik dinamis
│   ├── api/
│   │   ├── auth/               # login & register endpoints
│   │   ├── portfolio/
│   │   │   ├── me/             # Profil portofolio pengguna aktif
│   │   │   └── projects/       # CRUD proyek, soft delete & permanent delete
│   │   ├── public/[username]/  # API data portofolio publik
│   │   └── translate/          # Endpoint translasi multi-bahasa
│   ├── dashboard/              # Panel kelola portofolio (protected)
│   ├── login/                  # Halaman autentikasi
│   ├── about/ contact/ privacy/ features/ showcase/
│   ├── blog/ changelog/ docs/ design-guide/ help/
│   └── page.tsx                # Landing page utama
├── components/                 # LanguageSwitcher, LanguageWrapper, MobileMenu, PageTransition
├── context/                    # LanguageContext (state i18n)
├── lib/                        # auth, mongodb, rateLimit, dictionary, utils
├── models/                     # Skema Mongoose (User.ts, Portfolio.ts)
├── public/                     # Aset statis termasuk bitfolio_og_preview.png
├── src/assets/images/          # Aset gambar tema (cyberpunk, ilustrasi)
├── .env.example
└── package.json
```

---

## Prasyarat & Instalasi Lokal

### Prasyarat
- Node.js versi 20 atau lebih baru
- Database MongoDB aktif (MongoDB Atlas atau lokal)

### Langkah Menjalankan

1. **Clone repository dan instal dependensi:**
   ```bash
   git clone https://github.com/nuby911/BitFolio.git
   cd BitFolio
   npm install
   ```

2. **Salin dan isi environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   | Variabel | Deskripsi |
   |---|---|
   | `MONGO_URI` | Connection string MongoDB |
   | `JWT_SECRET` | Kunci rahasia acak panjang untuk token JWT |
   | `NEXT_PUBLIC_API_URL` | Base URL backend / aplikasi |
   | `APP_URL` | URL publik aplikasi (callback & tautan self-referential) |
   | `CLOUDINARY_CLOUD_NAME` | Nama cloud Cloudinary |
   | `CLOUDINARY_API_KEY` | API key Cloudinary |
   | `CLOUDINARY_API_SECRET` | API secret Cloudinary |
   | `GEMINI_API_KEY` | API key Gemini untuk fitur AI/translasi |

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Akses aplikasi di `http://localhost:3000`.

---

## Skrip Tersedia

- `npm run dev` — Menjalankan server pengembangan Next.js.
- `npm run build` — Mem-build aplikasi produksi.
- `npm start` — Menjalankan server produksi.
- `npm run lint` — Pemeriksaan linter (`eslint .`).
- `npm run clean` — Membersihkan cache build Next.js.

## Deployment (Google Cloud Run)

Aplikasi bersifat *stateless* dan dapat di-deploy ke **Google Cloud Run** menggunakan `gcloud CLI`:

```bash
gcloud run deploy bitfolio \
  --image asia-southeast2-docker.pkg.dev/[PROJECT_ID]/repo/bitfolio:latest \
  --region asia-southeast2 \
  --allow-unauthenticated \
  --min-instances 1
```
