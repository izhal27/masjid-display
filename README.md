<div align="center">

# 🕌 Masjid Display

**Layar jadwal sholat untuk TV masjid, dikelola dari HP atau laptop.**
Berjalan penuh tanpa internet, ringan di STB dan Raspberry Pi, tanpa proses build.

![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2022.5-3c873a?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-node%3Asqlite-003b57?logo=sqlite&logoColor=white)
![Offline](https://img.shields.io/badge/Offline-100%25-e0b64f)
![Tanpa build](https://img.shields.io/badge/Tanpa%20build%20%26%20CDN-%E2%9C%93-1b7f4b)
![Lisensi](https://img.shields.io/github/license/izhal27/masjid-display)

![Layar jadwal sholat](docs/screenshots/tv-jadwal.jpg)

</div>

---

## 📸 Tampilan

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/tv-kegiatan.jpg" alt="Kegiatan dan kas"><br><sub><b>Kegiatan &amp; kas</b>: bergantian otomatis dengan layar jadwal</sub></td>
    <td width="50%"><img src="docs/screenshots/tv-iqomah.jpg" alt="Layar IQOMAH"><br><sub><b>Layar IQOMAH</b>: hitung mundur menuju iqomah</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/tv-shaf.jpg" alt="Luruskan shaf"><br><sub><b>Luruskan shaf</b>: tampil setelah iqomah</sub></td>
    <td width="50%"><img src="docs/screenshots/admin-pengaturan.png" alt="Admin panel"><br><sub><b>Admin panel</b>: pengaturan dikelompokkan, mode gelap/terang</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/admin-tema.png" alt="Tema TV"><br><sub><b>Tema TV</b>: sembilan warna, empat preset, pratinjau langsung</sub></td>
    <td width="50%"><img src="docs/screenshots/admin-gambar.png" alt="Carousel foto"><br><sub><b>Carousel foto</b>: unggah, beri keterangan, hapus</sub></td>
  </tr>
</table>

> Foto masjid pada tangkapan layar hanyalah ilustrasi contoh. Gantilah dengan foto masjid Anda lewat admin panel.

---

## ✨ Fitur

### 📺 Tampilan TV
- **Jam besar dengan detik**, tanggal Masehi, dan tanggal Hijriah.
- **Kotak "Waktu berikutnya"** berisi nama sholat, jam, dan hitung mundur. Lebarnya tetap, tidak bergeser saat nama sholat berganti.
- **Tujuh waktu sekaligus**: Imsak, Subuh, Terbit, Dzuhur, Ashar, Maghrib, Isya. Waktu berikutnya disorot, yang sudah lewat diredupkan, masing-masing dengan ikon SVG.
- **Carousel foto** dengan keterangan, dan **teks berjalan** di bagian bawah.
- **Ornamen islami** (pola bintang segi delapan) sebagai latar agar layar tidak polos.

### 🧮 Jadwal sholat offline
- Dihitung sendiri oleh aplikasi dengan rumus astronomi, tanpa API dan tanpa internet.
- Mengikuti **metode Kemenag RI**: Subuh 20°, Isya 18°, Ashar mazhab Syafi'i, Imsak 10 menit sebelum Subuh.
- **Koreksi (ihtiyat) per waktu** untuk mencocokkan dengan jadwal resmi setempat.
- Zona waktu bebas: WIB, WITA, atau WIT.

### 🔔 Iqomah, alarm, dan layar khusus
- **Jeda adzan ke iqomah per sholat**, bisa dimatikan untuk sholat yang langsung qomat (misalnya Maghrib).
- **Hari Jumat tanpa jeda iqomah**. Dzuhur otomatis tampil sebagai "Jumat".
- **Alarm 10 bunyi**: satu beep per detik pada 10 detik terakhir menuju iqomah, lalu satu bunyi panjang saat iqomah tiba.
- **Layar IQOMAH**: tulisan besar *"IQOMAH, Menuju Ashar"* dengan hitung mundur menit:detik di tengah. Nama masjid, lokasi, dan teks berjalan tetap terlihat.
- **Layar "Luruskan Shaf"**: setelah iqomah, tampil *"Waktunya Sholat Ashar"* dengan ilustrasi barisan jamaah sebagai latar.
- Semua durasi bisa diatur, atau dimatikan dengan mengisi 0.

### 🗓️ Kegiatan dan kas masjid
- **Daftar kegiatan** (tanggal, jam, tempat) yang akan datang.
- **Kas masjid**: pemasukan dan pengeluaran, saldo, ringkasan bulan berjalan lengkap dengan nama bulan, dan lima transaksi terakhir. Saldo tidak pernah di-reset, hanya ringkasan bulannya yang menyesuaikan.
- **Tiga mode tampilan**: layar penuh bergantian dengan jadwal, hanya panel jam yang diganti, atau nonaktif (hanya jadwal sholat).
- Kegiatan atau kas bisa dimatikan sendiri-sendiri. Tempatnya otomatis diganti **carousel foto**.
- **Layar tidak berganti menjelang sholat**: jadwal ditahan sekian menit sebelum waktu masuk, dan selama jeda iqomah.

### 🎨 Tema
- **Sembilan warna** yang bisa diubah: latar, panel, teks, teks redup, aksen, teks di atas aksen, garis, pemasukan, pengeluaran.
- **Empat preset**: Hijau masjid, Biru malam, Hitam elegan, Terang. Ada pratinjau langsung sebelum disimpan.

### 🛠️ Admin panel
- Dibuka dari HP atau laptop di jaringan yang sama, tanpa instalasi tambahan.
- **Pengaturan dalam lima kelompok**: Masjid & lokasi, Waktu sholat, Iqomah & alarm, Tampilan layar, Teks berjalan.
- Kelola **kegiatan, kas, foto carousel**, dan **tema**.
- **Mode gelap (default) dan terang** dengan satu tombol.
- **Notifikasi singkat** setiap kali menyimpan atau terjadi kesalahan.
- Foto **dikecilkan otomatis di browser** (maksimal 1280 px) sebelum diunggah, jadi tidak membebani STB.
- Perubahan sampai ke TV dalam sekitar **30 detik**, tanpa refresh manual.

### 🔐 Pengguna dan keamanan
- Dua peran: **admin** (kelola pengguna) dan **editor** (isi konten dan atur tampilan).
- Admin menambah pengguna dengan **password sementara** yang wajib diganti saat login pertama, dan bisa **mereset password** pengguna lain.
- **Reset lewat terminal** jika semua admin lupa password.
- Password di-hash dengan **scrypt**, sesi memakai cookie `HttpOnly`, dan login dibatasi **5 kali salah** per IP sebelum terkunci 5 menit.

### ⚙️ Teknis
- **Satu dependensi saja**: `express`. Database memakai `node:sqlite` bawaan Node, tanpa kompilasi native.
- Tanpa framework frontend, tanpa build, tanpa CDN. Semua ikon, font, dan ornamen ada di dalam file.
- Ringan: cukup untuk STB berRAM 2 GB bersama Chromium.

---

## 🧭 Bagaimana jadwal dihitung tanpa internet?

Posisi matahari bisa dihitung dari tiga hal yang sudah ada di perangkat: **tanggal, lokasi, dan jam**.

1. Dari tanggal, dihitung kemiringan matahari dan selisih "tengah hari" matahari terhadap jam biasa.
2. **Dzuhur** adalah saat matahari di titik tertinggi, ditentukan oleh bujur dan zona waktu.
3. Waktu lainnya adalah sudut matahari terhadap cakrawala:

| Waktu | Posisi matahari |
|---|---|
| Subuh | 20° di bawah cakrawala |
| Terbit / Maghrib | Tepi matahari di cakrawala (±0,83°) |
| Ashar | Panjang bayangan benda = tinggi benda |
| Isya | 18° di bawah cakrawala |

4. Hasil dibulatkan ke atas ke menit, lalu ditambah koreksi (ihtiyat).

Kodenya ada di fungsi `computeDay` pada `public/index.html`. Hasilnya biasanya selisih 1 sampai 2 menit dari jadwal resmi, dan bisa dicocokkan lewat koreksi per waktu.

> ⏰ **Satu syarat:** jam perangkat harus benar. STB umumnya tidak punya baterai jam, jadi setelah mati listrik, sambungkan ke internet sesekali agar jam tersinkronisasi.

---

## 🚀 Mulai cepat

**Persyaratan:** Node.js **22.5 atau lebih baru**.

```bash
git clone https://github.com/<akun-anda>/masjid-display.git
cd masjid-display
npm install
npm start
```

- Layar TV: `http://localhost:3000/`
- Admin panel: `http://localhost:3000/admin`

Saat pertama kali jalan, akun admin dibuat otomatis dan **password sementaranya dicetak di terminal**. Anda diminta menggantinya saat login pertama.

```
 Akun admin pertama dibuat
 username : admin
 password : xxxxxxxxxxxx   (wajib diganti saat login)
```

Setelah login: isi nama dan koordinat masjid, cocokkan koreksi dengan jadwal Kemenag, lalu tambahkan kegiatan, kas, dan foto.

> Node 22.5 sampai 22.12 membutuhkan flag `--experimental-sqlite`, yang sudah ada di `npm start`. Node 22.13 ke atas tidak membutuhkannya.

---

## 📺 Memasang di STB atau Raspberry Pi

### 1. Jalan otomatis saat menyala (systemd)

`/etc/systemd/system/masjid.service`

```ini
[Unit]
Description=Masjid Display
After=network.target

[Service]
WorkingDirectory=/home/USER/masjid-display
ExecStart=/usr/bin/npm start
Restart=always
User=USER

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now masjid
```

### 2. Browser layar penuh (kiosk)

```bash
chromium --kiosk --noerrdialogs --disable-infobars \
  --autoplay-policy=no-user-gesture-required \
  http://localhost:3000/
```

Flag `--autoplay-policy` penting agar **alarm iqomah bisa berbunyi** tanpa ada yang mengklik layar. Jika suara masih diblokir, ikon speaker bersilang kecil muncul di pojok kanan atas layar.

### 3. Cegah layar mati

Nonaktifkan screen blanking, misalnya dengan `xset s off -dpms` atau lewat `raspi-config`. Pastikan juga zona waktu perangkat sesuai (`timedatectl set-timezone Asia/Makassar`).

### 4. Suara

Suara keluar lewat HDMI ke TV secara default. Untuk speaker masjid, pilih output audio jack 3,5 mm di pengaturan audio perangkat.

---

## 🔧 Konfigurasi

### Variabel lingkungan

| Variabel | Default | Fungsi |
|---|---|---|
| `PORT` | `3000` | Port server |
| `DATA_DIR` | `./data` | Lokasi database dan foto yang diunggah |
| `ADMIN_USER` | `admin` | Username admin pertama (hanya dipakai saat database masih kosong) |
| `ADMIN_PASS` | acak | Password admin pertama (hanya dipakai saat database masih kosong) |

### Mode uji

Tidak perlu menunggu waktu sholat untuk mencoba layar iqomah dan alarm. Buka:

```
http://IP-PERANGKAT:3000/?tes=iqomah
```

Layar menyimulasikan 15 detik sebelum iqomah sholat pertama yang memakai jeda, lengkap dengan alarm, layar IQOMAH, dan layar Luruskan Shaf.

---

## 🗂️ Struktur proyek

```
masjid-display/
├── server.js                 titik masuk
├── src/
│   ├── app.js                rangkaian middleware dan route
│   ├── config.js             port, folder data
│   ├── db.js                 skema SQLite
│   ├── auth.js               hash password, sesi, hak akses
│   ├── settings.js           nilai bawaan dan penyimpanan pengaturan
│   ├── crud.js               pembuat route CRUD (kegiatan, kas)
│   └── routes/               auth, users, settings, activities,
│                             finance, media, display
├── public/
│   ├── index.html            tampilan TV
│   └── admin.html            admin panel
├── scripts/reset-password.js
├── docs/screenshots/         gambar untuk README
└── data/                     database dan unggahan (tidak masuk Git)
```

## 🔌 API ringkas

| Endpoint | Akses | Fungsi |
|---|---|---|
| `GET /api/display` | publik | Data lengkap untuk layar TV |
| `/api/auth/*` | publik / sesi | Login, logout, ganti password |
| `/api/settings` | login | Baca dan simpan pengaturan serta tema |
| `/api/activities` | login | CRUD kegiatan |
| `/api/finance` | login | CRUD transaksi kas |
| `/api/media` | login | Unggah, keterangan, dan hapus foto |
| `/api/users` | admin | Kelola pengguna dan reset password |

---

## 💾 Backup, pindah data, dan reset password

- **Backup:** hentikan aplikasi, lalu salin seluruh folder `data/` (berisi `masjid.db` dan `uploads/`).
- **Pindah mesin:** salin folder `data/` ke mesin baru, lalu jalankan aplikasi. Akun dan data ikut terbawa.
- **Pembaruan lewat Git** (`git pull`) tidak menyentuh `data/`, karena folder itu ada di `.gitignore`.
- **Lupa password semua admin:**

```bash
npm run reset-password -- admin
```

Perintah ini mencetak password sementara baru yang wajib diganti saat login.

---

## ❓ Pemecahan masalah

| Masalah | Penyebab dan solusi |
|---|---|
| `No such built-in module: node:sqlite` | Versi Node di bawah 22.5. Perbarui Node, atau gunakan `npm start` yang sudah memakai flag. |
| Alarm tidak berbunyi | Browser memblokir suara. Pakai flag `--autoplay-policy=no-user-gesture-required`, atau klik layar sekali. |
| Jadwal meleset beberapa jam | Jam perangkat salah, atau zona waktu tidak sesuai. Periksa `date` dan `timedatectl`. |
| Jadwal meleset 1-2 menit | Normal. Sesuaikan lewat Pengaturan, Waktu sholat, Koreksi. |
| Perubahan di admin belum tampil di TV | Tunggu sekitar 30 detik, TV mengambil data berkala. |
| Tab Tema TV kosong setelah pembaruan | Aplikasi belum di-restart setelah `src/settings.js` diperbarui. |
| Layar TV tidak berubah setelah file diganti | Refresh paksa (`Ctrl+F5`) pada browser. |

## ⚠️ Batasan yang diketahui

- Akses hanya lewat **HTTP**. Aplikasi dirancang untuk **jaringan lokal masjid**, jangan dibuka ke internet publik tanpa reverse proxy HTTPS.
- Kegiatan dan kas yang sudah tersimpan belum bisa diedit dari antarmuka (hapus lalu tambah ulang). Endpoint `PUT` sudah tersedia.
- Urutan foto carousel mengikuti urutan unggah, belum bisa diatur.
- Alarm memakai beep bawaan, belum bisa diganti file suara dari admin.

---

## 🤝 Kontribusi

Saran, laporan masalah, dan pull request sangat diterima. Untuk perubahan besar, silakan buka *issue* terlebih dahulu agar bisa didiskusikan.

## 📄 Lisensi

Hak cipta © 2026 Risal Walangadi. Dirilis di bawah [Lisensi MIT](LICENSE).

---

<div align="center">
<sub>Dibuat untuk memudahkan pengurus masjid. Semoga bermanfaat. 🤲</sub>
</div>
