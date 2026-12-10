# Build APK Android Offline

Repository ini menyiapkan APK Android menggunakan Capacitor dan GitHub Actions.

## Cara membuat APK
1. Buka tab **Actions** pada repository GitHub.
2. Pilih workflow **Build APK Android Offline**.
3. Tekan **Run workflow**.
4. Tunggu proses sampai selesai dengan status hijau.
5. Buka hasil workflow, bagian **Artifacts**.
6. Unduh `ranah-cctv-project-system-apk`, lalu ekstrak ZIP untuk memperoleh `app-debug.apk`.
7. Kirim APK ke HP Android dan instal. Jika diminta, izinkan instalasi aplikasi dari sumber tersebut.

## Penggunaan offline
Aset aplikasi dimasukkan langsung ke dalam APK. Data transaksi disimpan di penyimpanan lokal aplikasi (localStorage), sehingga tidak memerlukan koneksi internet untuk pemakaian harian. Jangan menghapus data aplikasi atau uninstall sebelum membuat backup JSON.

## Catatan
APK debug dapat dipasang untuk uji coba. Untuk distribusi publik melalui Play Store, diperlukan proses signing release dan penyesuaian kebijakan Play Console.
