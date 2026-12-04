# Target Hafalan Visualizer (Al-Qur'an & Hadits MTs/MA)

Aplikasi web interaktif minimalis untuk membantu siswa dan guru jenjang Madrasah Tsanawiyah (MTs) dan Madrasah Aliyah (MA) dalam mengelola, menguji, dan memantau capaian hafalan ayat Al-Qur'an serta hadits riwayat Bukhari dan Muslim.

## Pembaruan & Fitur Utama

1. **Pengacakan Murni & Eksklusi Hafalan Selesai (Teken Nominasi)**
   - Menggunakan algoritma *Fisher-Yates Shuffle* dengan sumber keacakan `crypto.getRandomValues` agar hasil undian benar-benar acak dan tidak bias.
   - Surat atau hadits yang sudah ditandai **Sudah Hafal** otomatis dikeluarkan dari daftar undian sehingga pengacakan hanya memutar materi yang belum dikuasai.
2. **Mode Gelap & Terang (Dark / Light Mode)**
   - Dilengkapi tombol pengalih tema di pojok kanan atas untuk kenyamanan membaca teks Arab di berbagai kondisi pencahayaan, dengan preferensi yang tersimpan otomatis.
3. **Visualizer Progres Real-Time**
   - Menampilkan tiga indikator bilah kemajuan (*Total Ketuntasan*, *Ayat Al-Qur'an*, dan *Hadits*) yang terhubung dengan `localStorage` browser.
4. **Sistem 3 Pilah (Filter) Terpadu**
   - Memilah daftar materi berdasarkan jenis (*Semua*, *Ayat*, *Hadits*), jenjang pendidikan (*MTs* / *MA*), dan status penguasaan (*Belum Hafal* / *Sudah Hafal*).
5. **Mode Uji Hafalan Mandiri**
   - Fitur *Sembunyikan Teks* untuk memburamkan tulisan Arab pada masing-masing kartu saat siswa berlatih melafalkan hafalan.

## Struktur Berkas

```
proyek5/
├── index.html            # Entry point aplikasi
├── css/
│   └── style.css         # Seluruh gaya tampilan (tema terang/gelap)
├── js/
│   └── app.js            # Data materi, filter, pengacakan, dan progres
├── tools/
│   └── preview-server.js # Server preview tanpa dependensi (port 5500)
└── README.md             # Dokumentasi proyek
```

## Cara Menjalankan (Live Preview)

Aplikasi ini sudah **online dan siap dipakai langsung lewat browser** — tanpa perlu instalasi apa pun. Cukup buka tautan di bawah ini, lalu bagikan juga ke teman atau guru yang ingin mencoba:

> 🔗 **Live Demo:** https://hiemsiucay.github.io/Hafalan-Vizualizer-2530113029/

Halaman tersebut di-hosting otomatis lewat **GitHub Pages**, sehingga setiap perubahan yang masuk ke branch `main` akan langsung ikut diperbarui.

### Menjalankan Secara Lokal (untuk pengembangan)

Kalau kamu ingin mengubah kode atau mengembangkan proyek di komputer sendiri:

1. **Kiro / VSCodium / fork VS Code lain**: ikon Live Preview di title bar editor sering tidak muncul (bug ekstensi Live Preview pada fork VS Code). Jalankan lewat Command Palette: `Ctrl+Shift+P` → **Live Preview: Start Server**, atau klik kanan `index.html` di Explorer → **Show Preview**. Jika perintah itu tidak ada, ekstensinya belum terpasang.
2. **VS Code + Live Server**: klik kanan `index.html` → *Open with Live Server*.
3. **Server bawaan proyek (tanpa ekstensi)**: jalankan `node tools/preview-server.js`, lalu buka `http://localhost:5500`.
4. Mengetuk dua kali `index.html` juga tetap bisa, karena seluruh aset memakai jalur relatif.

## Cara Penggunaan

1. Buka **Live Demo** di https://hiemsiucay.github.io/Hafalan-Vizualizer-2530113029/ melalui browser favoritmu.
2. Gunakan tombol **Gelap / Terang** di kanan atas untuk menyesuaikan tampilan layar.
3. Gunakan bilah pilah untuk menyaring materi berdasarkan jenjang atau status hafalan.
4. Tekan **Acak Surat** atau **Acak Hadits** untuk mengundi target setoran berikutnya dari daftar materi yang belum hafal.
5. Tandai materi yang sudah dikuasai sebagai **Sudah Hafal** agar tidak muncul lagi di undian berikutnya.

## Catatan Teknis Versi Ini

- **Tanpa modulo bias**: `getTrueRandomIndex()` memakai *rejection sampling* di atas `crypto.getRandomValues`, sehingga setiap kandidat berpeluang sama persis.
- **Tanpa kedipan tema**: tema tersimpan diterapkan oleh skrip kecil di `<head>` sebelum `style.css` dimuat, sehingga pengguna mode gelap tidak melihat kilasan tema terang.
- **`localStorage` tervalidasi**: data yang korup/bukan array, id yang tidak ada di dataset, dan duplikat dibersihkan otomatis saat aplikasi dimuat; akses `localStorage` juga dibungkus `try/catch` agar tetap berjalan saat penyimpanan diblokir.

## Keterangan Pengembang

- **Keterangan:** copyright devlop by Faisal Ibrahim-NIM 2530113029-
- **Pengembang:** Faisal Ibrahim
- **NIM:** 2530113029

## Kolaborasi & Kontribusi

Proyek ini **terbuka untuk siapa saja yang ingin mengembangkan atau berkolaborasi**. Kalau kamu punya ide fitur baru, menemukan bug, atau ingin memperbaiki tampilan dan dokumentasi, kamu sangat dipersilakan ikut berkontribusi:

1. **Fork** repositori ini ke akun GitHub kamu.
2. Buat branch baru dengan nama yang jelas, misalnya:
   ```bash
   git checkout -b fitur/nama-fitur
   ```
3. Lakukan perubahan, lalu **commit** dengan pesan yang deskriptif:
   ```bash
   git commit -m "Tambah fitur ..."
   ```
4. **Push** branch kamu ke repositori hasil fork:
   ```bash
   git push origin fitur/nama-fitur
   ```
5. Buka **Pull Request** ke branch `main` repositori asli (`Hiemsiucay/Hafalan-Vizualizer-2530113029`) dan jelaskan perubahan yang kamu buat.

Selain lewat Pull Request, kamu juga bisa membuka **Issues** untuk melaporkan bug atau mengusulkan ide. Kontribusi dalam bentuk apa pun — kode, desain, dokumentasi, maupun masukan — sangat kami hargai. 🙌
