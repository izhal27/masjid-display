# Masjid Display

Tampilan jadwal sholat untuk TV + admin panel. Express + SQLite (`node:sqlite`, tanpa dependensi native).

## Menjalankan
```
npm install
npm start
```
- TV: `http://IP-DEVICE:3000/`  · Admin: `http://IP-DEVICE:3000/admin`
- Saat pertama jalan, akun admin dibuat dan password sementaranya dicetak di terminal (wajib diganti saat login).
- Node 22.5–22.12 butuh flag `--experimental-sqlite` (sudah ada di `npm start`). Node 22.13+ tidak butuh, tetapi aman.

## Lupa password semua admin
```
npm run reset-password -- admin
```

## Otomatis jalan saat DEVICE menyala (systemd)
`/etc/systemd/system/masjid.service`
```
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
Lalu: `sudo systemctl enable --now masjid`

## Chromium kiosk
```
chromium --kiosk --noerrdialogs --disable-infobars --autoplay-policy=no-user-gesture-required http://localhost:3000/
```

## Backup
Salin folder `data/` (berisi `masjid.db` dan `uploads/`).
