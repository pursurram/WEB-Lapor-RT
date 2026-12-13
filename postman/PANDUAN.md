# Pengujian Postman

1. Jalankan aplikasi di XAMPP sesuai README, impor SQL Sarah, lalu buat akun pengurus melalui script CLI.
2. Import `Lapor-RT.postman_collection.json` ke Postman.
3. Pada Variables collection, isi `base_url`, `pengurus_username`, dan `pengurus_password` untuk akun yang baru dibuat. Isi password hanya di nilai lokal dan jangan ekspor nilai rahasia ke GitHub.
4. Pastikan cookie jar aktif. Jangan mencampur `localhost` dengan `127.0.0.1` karena cookie berbeda.
5. Jalankan request 01–28 secara berurutan melalui Collection Runner. Script menyimpan cookie melalui Postman, memperbarui token CSRF setelah login, serta menyimpan ID laporan untuk request selanjutnya.
6. Simpan hasil runner dan screenshot request/respons sebagai bukti pengujian Laluy. Setiap run membuat dua warga baru dan satu laporan baru; gunakan database demo.

Request registrasi sengaja menyertakan `role: pengurus` untuk membuktikan server tetap membuat warga. Request laporan sengaja menyertakan `id_user: 999` dan `status: Selesai` untuk memeriksa bahwa server memakai ID session dan status awal Menunggu.

## Pengujian foto secara manual

Setelah request 26, warga A masih login dan variabel `csrf` telah diperbarui. Buat request POST ke `{{base_url}}/api/index.php?path=laporan`, header `X-CSRF-Token: {{csrf}}`, lalu pilih Body → form-data:

| Key | Tipe | Contoh |
|---|---|---|
| id_kategori | Text | 1 |
| judul | Text | Sampah dekat pos |
| tanggal_kejadian | Text | 2026-12-01 |
| lokasi | Text | Pos RT 006 |
| keterangan | Text | Sampah belum diangkut. |
| foto[] | File | Pilih satu JPG/PNG |
| foto[] | File | Foto kedua, opsional |
| foto[] | File | Foto ketiga, opsional |

Jangan mengisi header Content-Type secara manual. Postman perlu membuat boundary multipart sendiri.

Periksa hasil berikut:

- Tanpa foto, satu foto, atau tiga foto valid: 201.
- Empat foto: 422.
- Foto berukuran lebih dari 5 MiB: 422; total request melampaui `post_max_size`: 413.
- File teks/PHP yang diganti nama menjadi `.jpg` atau `.png`: 422.
- MIME JPG dengan ekstensi PNG, atau sebaliknya: 422.
- Buka `data.foto[].url` dari respons detail: pemilik/pengurus mendapat gambar; warga lain mendapat 404.
- Akses langsung ke `storage/uploads/nama_file`: 403 dari Apache, termasuk saat login.
- Status 403 untuk CSRF salah; 401 saat session habis; 404 untuk ID yang tidak ada atau bukan milik warga.

## Pengujian website

Daftar dua warga, kirim laporan dari warga A, login pengurus untuk mengubah status, lalu login kembali sebagai warga A dan muat ulang Laporan Saya. Login sebagai warga B untuk memastikan laporan A tidak terlihat. Coba ID laporan/foto A lewat URL akun B. Periksa profil, logout, pesan input salah, dan tombol kembali. HTML/CSS lama hanya menjadi referensi; gunakan halaman melalui `index.php`.
