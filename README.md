# Edukasi App - Frontend

Aplikasi web edukasi untuk belajar angka, huruf, warna, bermain kuis, dan latihan membaca. Frontend admin menyediakan pengelolaan konten dan kuis serta halaman keamanan dan persetujuan admin.

## Teknologi

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Axios

## Persyaratan

- Node.js dan npm
- Backend Edukasi App yang dapat diakses

## Menjalankan Secara Lokal

1. Masuk ke folder `edu-FE`.
2. Pasang dependency:

   ```bash
   npm install
   ```

3. (Opsional) Buat file `.env` untuk menentukan URL API:

   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

   Secara default, mode development memakai `http://localhost:5000/api`. Pada production, frontend memakai URL dari `VITE_API_URL`; jika tidak diatur, URL default-nya adalah `https://edukasi-app-be.vercel.app/api`.
4. Jalankan Vite:

   ```bash
   npm run dev
   ```

   Buka URL yang ditampilkan Vite di terminal, biasanya `http://localhost:5173`.

Pastikan backend dan database sudah berjalan agar data dari API dapat dimuat. `VITE_API_URL` merupakan konfigurasi publik yang masuk ke bundle frontend; jangan menyimpan secret atau service-role key di variabel `VITE_*`.

## Halaman

Halaman publik:

- `/` - Beranda
- `/angka` - Belajar angka
- `/huruf` - Belajar huruf
- `/warna` - Belajar warna
- `/quiz` - Kuis
- `/partgame` - Permainan membaca

Halaman admin:

- `/admin/login` dan `/admin/register` - Login dan registrasi admin
- `/admin/forgot-password` dan `/admin/reset-password` - Pemulihan password
- `/admin/angka`, `/admin/huruf`, `/admin/warna`, `/admin/quiz` - Pengelolaan materi dan soal
- `/admin/approval` - Persetujuan admin untuk super admin
- `/admin/security` dan `/admin/2fa/setup` - Pengaturan keamanan dan 2FA untuk super admin

## Perintah

```bash
npm run dev      # Menjalankan development server
npm run build    # Membuat build production di dist/
npm run preview   # Meninjau build production secara lokal
npm run lint     # Menjalankan ESLint
```

Untuk mencoba build production secara lokal:

```bash
npm run build
npm run preview
```

## Deploy

Build aplikasi dengan `npm run build`, lalu deploy isi direktori `dist/` ke static hosting. Atur `VITE_API_URL` pada environment build agar mengarah ke endpoint API production. Proyek menyertakan `vercel.json` untuk deployment ke Vercel.
