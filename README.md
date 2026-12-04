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

1. **Kiro / VSCodium / fork VS Code lain**: ikon Live Preview di title bar editor sering tidak muncul (bug ekstensi Live Preview pada fork VS Code). Jalankan lewat Command Palette: `Ctrl+Shift+P` → **Live Preview: Start Server**, atau klik kanan `index.html` di Explorer → **Show Preview**. Jika perintah itu tidak ada, ekstensinya belum terpasang.
2. **VS Code + Live Server**: klik kanan `index.html` → *Open with Live Server*.
3. **Server bawaan proyek (tanpa ekstensi)**: jalankan `node tools/preview-server.js`, lalu buka `http://localhost:5500`.
4. Mengetuk dua kali `index.html` juga tetap bisa, karena seluruh aset memakai jalur relatif.

## Cara Penggunaan

1. Buka `index.html` melalui Live Preview / Live Server.
2. Gunakan tombol **Gelap / Terang** di kanan atas untuk menyesuaikan tampilan layar.
3. Gunakan bilah pilah untuk menyaring materi berdasarkan jenjang atau status hafalan.
4. Tekan **Acak Surat** atau **Acak Hadits** untuk mengundi target setoran berikutnya dari daftar materi yang belum hafal.

## Catatan Teknis Versi Ini

- **Tanpa modulo bias**: `getTrueRandomIndex()` memakai *rejection sampling* di atas `crypto.getRandomValues`, sehingga setiap kandidat berpeluang sama persis.
- **Tanpa kedipan tema**: tema tersimpan diterapkan oleh skrip kecil di `<head>` sebelum `style.css` dimuat, sehingga pengguna mode gelap tidak melihat kilasan tema terang.
- **`localStorage` tervalidasi**: data yang korup/bukan array, id yang tidak ada di dataset, dan duplikat dibersihkan otomatis saat aplikasi dimuat; akses `localStorage` juga dibungkus `try/catch` agar tetap berjalan saat penyimpanan diblokir.

## Keterangan Pengembang

- **Keterangan:** copyright devlop by Faisal Ibrahim-NIM 2030113029-
- **Pengembang:** Faisal Ibrahim
- **NIM:** 2030113029
