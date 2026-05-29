# 👾 BitFolio

**Isi form → Portofolio profesional siap publish**

BitFolio adalah sebuah SaaS (Software as a Service) Portfolio Generator berbasis No-Code yang memungkinkan pengguna untuk membuat halaman portofolio online secara instan. Menampilkan tema estetik gaya retro 8-bit dan cyberpunk, aplikasi ini sangat cocok untuk pengembang, desainer, dan pekerja kreatif yang ingin menampilkan karya mereka dengan gaya unik.

## 🚀 Fitur Utama
- **No-Code Portfolio Generation:** Cukup isi form pada dashboard, dan portofolio Anda langsung siap digunakan.
- **Customizable Themes:** Pilihan tema unik seperti *8-Bit Retro* dan *Cyberpunk City*.
- **Dynamic Routing:** Setiap pengguna mendapatkan URL unik publik berdasarkan username (contoh: `/rubby_ian`).
- **Media Uploads:** Pengelolaan gambar menggunakan Cloudinary dengan konversi otomatis ke WebP agar lebih ringan.
- **Rate-Limited Authentication:** Sistem otentikasi (register/login) yang aman menggunakan JWT dan dibatasi kecepatannya (rate limit) untuk mencegah serangan bot.
- **SEO Optimized (Open Graph):** Share link portofolio Anda ke platform sosial dengan preview card (OG Meta Tags) yang estetik.

## 🛠️ Stack Teknologi
- **Frontend / Fullstack Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS (dengan font retro khusus seperti Press Start 2P)
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Media Management:** Cloudinary SDK
- **Secret Management:** Google Secret Manager (Environment Variables)
- **Deployment:** Google Cloud Run (Region: asia-southeast2)
- **Container Registry:** Google Artifact Registry

## 📂 Struktur Aplikasi
Aplikasi ini dikembangkan sebagai layanan Monolith menggunakan Next.js Fullstack (Server Components, API Routes):
- `/app/api/*`: Endpoints untuk Authentication (Register/Login), Portfolio Data Management.
- `/app/dashboard`: Panel kontrol (Protected Route) untuk manajemen data personal, skill, edukasi, dan proyek.
- `/app/[username]`: Dynamic public route untuk menampilkan portofolio masing-masing pengguna.
- `/lib` & `/models`: Konfigurasi Database MongoDB (Mongoose Schema: `User` & `Portfolio`), JWT logic, dan Rate Limiting Middleware.

## 💻 Panduan Deploy (Google Cloud Run)
BitFolio dirancang agar stateless dan 100% kompatibel dengan Google Cloud Run. 
Pastikan file `.env` diisi dengan:
- `MONGO_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `NEXT_PUBLIC_API_URL`

Untuk deployment, gunakan gcloud CLI:
```bash
# Frontend/Fullstack Deploy
gcloud run deploy bitfolio \
  --image asia-southeast2-docker.pkg.dev/[PROJECT_ID]/repo/bitfolio:latest \
  --region asia-southeast2 \
  --allow-unauthenticated \
  --min-instances 1
```

## 👨‍💻 Pengembang
Dikembangkan khusus sebagai real-world project untuk **Rubby Ibnu Anantara** (Manajemen Informatika POLINELA).

_"Build your pixel perfect portfolio in the digital void."_
