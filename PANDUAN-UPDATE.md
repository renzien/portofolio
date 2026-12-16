# Memasang tema baru di website yang sudah berjalan

Database MongoDB tetap dipakai. Email/password admin, profil, proyek, tautan, dan gambar unggahan tersimpan di database, sehingga tidak perlu dibuat ulang.

## 1. Ekstrak paket

Ekstrak ZIP tema terbaru. Buka folder `alif-rizki-portfolio` yang berisi `package.json`, `app`, `components`, dan `public`.

## 2. Perbarui repositori GitHub yang sama

1. Buka repositori `portofolio` yang sudah terhubung ke Vercel.
2. Pilih **Add file → Upload files** pada root repositori.
3. Tarik **isi folder** hasil ekstrak ke halaman upload, bukan folder pembungkus `alif-rizki-portfolio`.
4. Sertakan `app`, `components`, `lib`, `public`, `scripts`, `tests`, `package.json`, `package-lock.json`, dan berkas konfigurasi lain di paket. Sertakan juga `postcss.config.mjs`, folder `components/liquid-glass` beserta lisensinya, dan gambar `public/images/twilight.webp`.
5. Commit ke branch yang digunakan Vercel, biasanya `main`.

Root Directory Vercel harus tetap mengarah ke folder yang berisi `package.json`. Paket tidak menyertakan file `.env.local` dan `.admin-bootstrap.json`. Jangan unggah file tersebut dari salinan lama.

Jika memakai Git di komputer, salin source baru ke checkout lama, pertahankan `.git` dan `.env.local`, tinjau perubahan, lalu commit dan push seperti biasa.

## 3. Pertahankan konfigurasi Vercel

Tetap gunakan proyek Vercel dan integrasi MongoDB yang sama. Jangan menghapus atau mengganti variabel yang sudah bekerja:

| Variabel      | Nilai                                                           |
| ------------- | --------------------------------------------------------------- |
| `MONGODB_URI` | Koneksi MongoDB yang sudah terpasang                            |
| `MONGODB_DB`  | `alif_portfolio`, atau nama database lama jika kamu mengubahnya |
| `APP_URL`     | `https://alifrizki.vercel.app`, jika domain itu yang dipakai    |

**Tidak perlu menjalankan seed, reset password, atau membuat cluster baru.** Seluruh perubahan tema ada di source. Akun admin lama tetap dipakai.

## 4. Tunggu deployment selesai

Vercel biasanya melakukan deploy setelah commit ke branch production. Periksa menu Deployments. Jika belum berjalan otomatis, gunakan Redeploy pada deployment proyek yang sama.

Setelah status Ready, buka website dan lakukan refresh. Jika browser masih menampilkan desain lama, gunakan Ctrl+F5. Login ke `/admin` menggunakan akun yang sudah ada.

## Mengelola konten

1. Di **Pengalaman**, cek tiga riwayat awal yang sudah dikonfirmasi. Gunakan **Tambah pengalaman** atau edit langsung di kartu yang tersedia. Isi jabatan, perusahaan atau organisasi, dan bulan mulai. Kosongkan bulan selesai untuk menampilkan “Sekarang”.
2. Gunakan tombol panah untuk mengubah urutan. Tombol tempat sampah menghapus entri dari daftar setelah konfirmasi. Klik **Simpan pengalaman** untuk menerapkan perubahan. Jika kamu menyimpan daftar kosong, bagian Pengalaman dan tautan navigasinya ikut hilang.
3. Riwayat awal berasal dari kode hingga penyimpanan pertama. Setelah itu daftar tersimpan di dokumen profil MongoDB. Perbarui riwayat melalui admin jika profil LinkedIn berubah.
4. **Profil & kontak** mengatur nama, profesi, bio, keahlian, lokasi, serta tautan GitHub, LinkedIn, dan email.
5. **Beranda & tampilan** mengatur perkenalan, judul pengantar di bagian Tentang, dan dua latar tambahan. Gunakan panah di bawah beranda untuk beralih dari ilustrasi senja ke latar tambahan.
6. **Karya & proyek** mengelola proyek Android, Unity, serta App. Draf hanya muncul di admin.

## Menjalankan di komputer (opsional)

Gunakan Node.js 24. Dari folder yang berisi `package.json`:

```powershell
npm.cmd ci
npm.cmd run dev
```

Untuk melihat isi MongoDB lama di komputer, gunakan `.env.local` milikmu dengan koneksi yang sama. Tanpa koneksi database, halaman menampilkan proyek contoh sebagai pratinjau lokal.
