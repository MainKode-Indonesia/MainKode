<div align="center">

# MAIN<span style="color:#22d3ee">KODE.</span>

**Ideas into Real Code.**  
*Developer Portfolio, Creative Engineering & Project Showcase — Bagian dari [Ekosistem Nafeka](https://nafeka.my.id/).*

[![Astro](https://img.shields.io/badge/Astro-7.4.1-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_%26_Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A522.0.0-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[Live Website](https://mainkode.nafeka.my.id/) · [GitHub Organization](https://github.com/MainKode-Indonesia) · [Nafeka Ecosystem](https://nafeka.my.id/)

</div>

---

## Ringkasan

**MainKode** adalah platform portofolio developer dan *project showcase* bertema gelap modern yang dibangun menggunakan **Astro (SSR dengan `@astrojs/node`)**, **Tailwind CSS v4**, **TypeScript**, serta **Firebase (Cloud Firestore & Firebase Authentication)**.

Seluruh data proyek dikelola langsung melalui panel admin terproteksi di `/admin`, lengkap dengan sistem upload gambar cover, pratinjau kartu proyek (*live preview*), validasi Firestore Security Rules, optimasi SEO & Open Graph dinamis untuk setiap proyek, serta tombol berbagi ke berbagai media sosial.

---

## Fitur Lengkap

### 1. Halaman Publik & Showcase
- **Beranda (`/`)** — Menampilkan bagian hero utama (*Ideas into Real Code*) dan daftar **Featured Projects** yang diambil langsung dari Firestore untuk proyek berstatus `published` dan `featured`.
- **Katalog Proyek Interaktif (`/projects`)** — Menampilkan seluruh proyek terpublikasi dengan fitur filter *real-time* di sisi klien berdasarkan **Kategori** dan **Status Pengembangan** (`Completed` / `In Development`), lengkap dengan penghitung jumlah proyek dan reset filter saat hasil kosong.
- **Halaman Detail Proyek (`/project/[slug]`)** — Halaman SSR dinamis per proyek yang menampilkan:
  - Cover gambar beresolusi penuh dalam bingkai kartu arsitektural.
  - Deskripsi lengkap, kategori, status pengembangan, daftar *tech stack*, serta tombol menuju **Live Demo** dan **Repositori GitHub**.
  - Rekomendasi **Proyek Lainnya** di bagian bawah halaman.
- **Tentang (`/about`) & Kontak (`/contact`)** — Memaparkan filosofi rekayasa MainKode (**Build · Explore · Create**), daftar teknologi inti, keterhubungan dengan ekosistem Nafeka, serta komposer pesan kontak.

### 2. Panel Admin Terproteksi (`/admin`)
- **Autentikasi Email & Password** — Menggunakan Firebase Authentication khusus Email & Password (tanpa akun Google), dilengkapi alur verifikasi email wajib (`emailVerified`), pembaruan token sesi otomatis (`getIdToken(true)`), dan diagnostik error otorisasi yang informatif.
- **Manajemen Proyek (CRUD Penuh)** — Tambah, ubah, dan hapus proyek secara langsung ke Cloud Firestore (`slug`, judul, kategori, deskripsi, teknologi, status publikasi `draft`/`published`, status pengembangan `development`/`completed`, toggle `featured`, URL demo, dan URL GitHub).
- **Upload Gambar Cover Proyek** — Mendukung *drag-and-drop* maupun pemilih file lokal (`JPG`, `PNG`, `WebP`) dengan:
  - Kompresi dan optimasi ukuran gambar di browser sebelum diunggah.
  - Endpoint upload terproteksi (`POST /api/upload-cover`) yang memverifikasi token ID Firebase, status admin (`/admins/{uid}` / admin bootstrap), serta validasi *magic bytes* file gambar.
  - Penyimpanan terisolasi di server dan disajikan publik melalui `GET` / `HEAD /api/covers/[filename]` dengan header `Content-Type`, `Content-Length`, dan `Cache-Control` agar dapat diambil oleh browser maupun crawler media sosial.
- **Live Project Card Preview** — Simulasi visual secara langsung di `/admin` untuk melihat bagaimana kartu proyek (judul, kategori, cover, status, deskripsi, dan tag teknologi) akan tampil di halaman publik sebelum dipublikasikan ke database.
- **Keamanan & Kontrol Akses (RBAC)** — Didukung `firestore.rules` dan `firebase-blueprint.json` untuk memisahkan proyek `draft` dari publik, memvalidasi tipe dan panjang setiap field, membatasi akses tulis hanya untuk admin terverifikasi, serta lolos audit `@firebase/eslint-plugin-security-rules`.

### 3. SEO, Meta Tag Dinamis & Social Sharing
- **Meta Tag Khusus Setiap Proyek (`/project/[slug]`)**:
  - **Title**: `<title>`, `og:title`, `twitter:title`, dan `itemprop="name"` otomatis memakai **nama proyek**.
  - **Excerpt / Description**: `<meta name="description">`, `og:description`, `twitter:description`, dan `itemprop="description"` otomatis membentuk **kutipan ringkas (~160 karakter)** dari deskripsi proyek.
  - **Cover Image**: `og:image`, `og:image:secure_url`, `name="image" property="og:image"`, `og:image:type`, `og:image:width`/`height`, `twitter:image`, dan `itemprop="image"` otomatis memakai **gambar cover proyek** dengan resolusi origin dinamis (`x-forwarded-proto` & `x-forwarded-host`) sehingga pratinjau link di **WhatsApp**, **LinkedIn**, Facebook, X, Telegram, dan Discord tampil akurat.
  - **Structured Data & Sitemap**: JSON-LD (`WebSite`, `Organization`, dan `CreativeWork`/`SoftwareApplication`), canonical URL, `robots.txt`, serta sitemap XML otomatis melalui `@astrojs/sitemap`.
- **Panel Berbagi Media Sosial (`ShareButtons.astro`)** — Tersedia di halaman detail proyek dengan tombol utama **WhatsApp** dan **LinkedIn**, didukung kanal **X (Twitter)**, **Facebook**, **Telegram**, **Threads**, tombol **Salin Link**, serta dukungan **Web Share API** (`Lainnya`) pada perangkat yang kompatibel.

---

## Tech Stack

| Lapisan | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Framework** | [Astro 7](https://astro.build/) (`output: 'server'`) | Routing SSR & komponen web performa tinggi |
| **Runtime Adapter** | `@astrojs/node` (standalone) | Server Node.js produksi & API route upload/cover |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Styling utilitas via `@tailwindcss/vite` |
| **Bahasa** | [TypeScript](https://www.typescriptlang.org/) | Tipe data ketat & skema proyek |
| **Database & Auth** | [Firebase](https://firebase.google.com/) (Firestore & Auth) | Penyimpanan proyek real-time & autentikasi admin |
| **Security Linting** | `@firebase/eslint-plugin-security-rules` | Audit otomatis aturan keamanan `firestore.rules` |
| **SEO & Diagnostics** | `@astrojs/sitemap`, `@astrojs/check` | Sitemap XML, metadata sosial & pengecekan tipe Astro |

---

## Struktur Proyek

```text
├── public/                      # Aset statis (favicon, og-image.png, robots.txt)
├── src/
│   ├── components/
│   │   ├── FeaturedProjects.astro # Daftar proyek unggulan di beranda
│   │   ├── Footer.astro           # Footer navigasi & tautan ekosistem
│   │   ├── Hero.astro             # Bagian hero beranda
│   │   ├── Navbar.astro           # Navigasi utama responsif
│   │   ├── ProjectCard.astro      # Kartu proyek arsitektural dengan preview cover
│   │   └── ShareButtons.astro     # Tombol share WhatsApp, LinkedIn & medsos lainnya
│   ├── data/
│   │   └── projects.ts            # Definisi interface TypeScript Project
│   ├── layouts/
│   │   └── BaseLayout.astro       # Shell HTML global, meta SEO, Open Graph & JSON-LD
│   ├── lib/
│   │   ├── cover-storage.ts       # Validasi magic bytes, auth server & path storage cover
│   │   ├── firebase.ts            # Inisialisasi Firebase SDK, Firestore & Auth
│   │   └── projects.ts            # Query Firestore proyek published & lookup by slug
│   ├── pages/
│   │   ├── index.astro            # Beranda
│   │   ├── about.astro            # Profil studio, prinsip & tech stack
│   │   ├── contact.astro          # Informasi kontak & penyusun email
│   │   ├── admin.astro            # Dashboard admin, upload cover & live card preview
│   │   ├── projects/
│   │   │   └── index.astro        # Katalog proyek dengan filter interaktif
│   │   ├── project/
│   │   │   └── [slug].astro       # Detail proyek SSR, meta dinamis & share panel
│   │   └── api/
│   │       ├── upload-cover.ts    # POST endpoint terautentikasi untuk upload cover
│   │       └── covers/
│   │           └── [filename].ts  # GET & HEAD endpoint publik penyaji gambar cover
│   └── styles/
│       └── global.css             # Entry Tailwind v4, pola grid & aturan aksesibilitas
├── .env.example                   # Contoh variabel lingkungan opsional
├── .gitignore                     # Mengabaikan build artifacts, env & firebase-applet-config.json
├── astro.config.mjs               # Konfigurasi Astro SSR, Node adapter, Tailwind & sitemap
├── firebase-blueprint.json        # Skema entitas Project & AdminUser
├── firestore.rules                # Aturan keamanan produksi Cloud Firestore
└── package.json                   # Dependensi dan skrip npm
```

---

## Skema Data Firestore

Mengacu pada `firebase-blueprint.json`:

### Koleksi `/projects/{projectId}`

| Field | Tipe | Deskripsi |
| :--- | :--- | :--- |
| `slug` | `string` | Identifier unik URL-safe untuk ID dokumen & route `/project/[slug]` |
| `title` | `string` | Judul tampilan proyek (dipakai juga sebagai meta title) |
| `category` | `string` | Kategori proyek (mis. `Web Development`, `Company Profile`) |
| `description` | `string` | Deskripsi lengkap proyek (otomatis diringkas untuk meta description) |
| `coverUrl` | `string` | URL / path gambar cover proyek (`/api/covers/...` atau HTTPS) |
| `technologies` | `string[]` | Daftar teknologi yang digunakan (maksimal 15 item) |
| `featured` | `boolean` | Menentukan apakah proyek tampil di bagian unggulan beranda |
| `status` | `'draft' \| 'published'` | Status visibilitas publikasi di CMS |
| `developmentStatus` | `'development' \| 'completed'` | Status progres pengerjaan proyek |
| `demoUrl` | `string?` | Tautan opsional menuju aplikasi live |
| `githubUrl` | `string?` | Tautan opsional menuju repositori GitHub |
| `authorId` | `string` | UID admin pembuat proyek |
| `createdAt` | `timestamp` | Waktu pembuatan dokumen di server |
| `updatedAt` | `timestamp` | Waktu pembaruan terakhir di server |

### Koleksi `/admins/{adminId}`

Menyimpan metadata role administrator (`email`, `role: "admin"`, `createdAt`) berdasarkan UID Firebase Authentication.

---

## Memulai Pengembangan Lokal

### Prasyarat
- **Node.js** `>= 22.0.0`
- **npm** (bawaan Node.js)
- Proyek **Firebase** dengan **Cloud Firestore** dan **Firebase Authentication (Email/Password)** aktif

### 1. Instal Dependensi

```bash
npm install
```

### 2. Konfigurasi Firebase & Environment

Pastikan file `firebase-applet-config.json` tersedia di root proyek (file ini otomatis diabaikan oleh `.gitignore` agar kredensial konfigurasi tidak ikut ter-commit ke repositori):

```json
{
  "projectId": "your-firebase-project-id",
  "appId": "your-app-id",
  "apiKey": "your-web-api-key",
  "authDomain": "your-project.firebaseapp.com",
  "firestoreDatabaseId": "your-firestore-database-id",
  "storageBucket": "your-project.firebasestorage.app",
  "messagingSenderId": "your-sender-id"
}
```

Jika ingin menentukan URL kanonik default secara eksplisit, salin `.env.example` ke `.env`:

```bash
cp .env.example .env
```

```env
PUBLIC_SITE_URL=https://mainkode.nafeka.my.id
```

### 3. Jalankan Server Pengembangan

```bash
npm run dev
```

Aplikasi akan berjalan pada **`http://localhost:3000`**.

---

## Daftar Skrip

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Astro SSR di `0.0.0.0:3000` |
| `npm run build` | Membangun aplikasi SSR produksi (`dist/server` & `dist/client`) beserta sitemap |
| `npm run start` | Menjalankan build produksi Node.js pada port `3000` |
| `npm run preview` | Menjalankan preview lokal hasil build Astro |
| `npm run lint` | Menjalankan `astro check` di seluruh file `.astro` dan `.ts` |

---

## Ekosistem Nafeka

MainKode merupakan bagian dari jaringan platform digital di bawah naungan **Nafeka**:

- **[Nafeka](https://nafeka.my.id/)** — Hub utama merek dan layanan digital
- **[MainKode](https://mainkode.nafeka.my.id/)** — Portofolio developer dan showcase proyek
- **[KataKode](https://blog.nafeka.my.id/)** — Platform publikasi tulisan dan catatan teknis

---

## Kontak & Kontribusi

Kontribusi, masukan, dan peluang kolaborasi selalu terbuka:

- **Email:** [mainkode4@gmail.com](mailto:mainkode4@gmail.com)
- **GitHub:** [@MainKode-Indonesia](https://github.com/MainKode-Indonesia)

Pastikan `npm run lint` dan `npm run build` berjalan tanpa error sebelum mengajukan perubahan.

---

<div align="center">

**MainKode** — *Always learning. Always building.*

</div>
