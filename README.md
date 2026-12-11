# SMP3 Maintenance Reminder (PWA)

App peringatan PM fasiliti SMP3.

**URL live:** https://rja9291.github.io/smp3-pm-reminder/

Cara install: Android (Chrome), buka URL, menu ⋮, pilih **Install app** atau **Add to Home screen**. iPhone (mesti guna Safari), buka URL, tekan Share, pilih **Add to Home Screen**.

Cara update: edit fail dalam folder ini, `git commit`, `git push`. GitHub Pages akan kemaskini dalam 1–2 minit. Tukar nilai `CACHE` dalam `sw.js` (contoh `smp3pm-v2`) supaya telefon ambil versi baru. Tugasan PM dan pelan 3 bulan diambil daripada `SMP3_Facilities_Maintenance_Program.xlsx`.

## Apa yang app ni buat
- **Hari Ini**: tugasan yang lewat, due hari ini dan due dalam 7 hari, serta aktiviti pelan yang sedang berjalan.
- **Tugasan PM**: semua tugasan, boleh tapis ikut sistem atau kritikal A. Boleh tambah, edit atau padam tugasan.
- **Selesai / Terlepas**: rekod kerja. Tarikh due seterusnya dikira sendiri (Harian = Isnin hingga Jumaat, Bulanan = setiap 4 minggu, Suku tahun = setiap 13 minggu, sama macam jadual Excel).
- **Pelan 3 Bulan**: 19 aktiviti. Tandakan yang dah siap.
- **Rekod**: sejarah kerja. Eksport ke CSV untuk kemaskini sheet "Jadual PM 13 Minggu" (tukar P kepada D atau X).
- **Notifikasi**: keluar bila app dibuka (selepas waktu peringatan) dan setiap 15 minit selagi app terbuka.
- **Eksport ke Kalendar (.ics)**: setiap tugasan jadi event berulang yang ada alarm dalam Google Calendar, Outlook atau kalendar iPhone. Cara ini paling boleh diharap untuk dapat peringatan walaupun app ditutup.

## Had (penting)
- Data disimpan dalam telefon atau browser itu sahaja (localStorage). Setiap orang ada data sendiri. Guna "Muat turun backup" untuk simpan salinan.
- PWA tak boleh hantar notifikasi bila app ditutup sepenuhnya kalau tak ada server push. Sebab itu ada pilihan eksport ke kalendar.
- Untuk install di telefon ("Add to Home Screen"), app mesti dihoskan di alamat **https** (contoh GitHub Pages). Bila buka terus daripada fail (`file://`), app masih berjalan tapi tak boleh di-install dan tak boleh guna offline.

## Uji di PC
```powershell
python -m http.server 8781 --directory SMP3_Reminder_PWA
```
Lepas tu buka http://localhost:8781
