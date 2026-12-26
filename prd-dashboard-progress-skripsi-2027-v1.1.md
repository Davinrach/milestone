# PRD — Dashboard Progress Skripsi 2027

**Versi:** 1.1  
**Tanggal dokumen:** 26 Desember 2026  
**Pemilik:** Mahasiswa Sistem Informasi  
**Periode proyek:** 26 Desember 2026 – 18 Juni 2027  
**Objek penelitian:** SMK Barunawati Surabaya  
**Status:** Draft kebutuhan produk

---

## 1. Ringkasan Produk

Dashboard Progress Skripsi adalah antarmuka web pribadi untuk membantu mahasiswa merencanakan, memantau, dan mengevaluasi proses tugas akhir dari persiapan penelitian hingga seluruh tahapan akademik selesai.

Dashboard berfungsi sebagai **alat visualisasi dan pelacakan progres**, bukan sebagai sistem akademik kampus dan bukan sebagai aplikasi pengelolaan data peserta SPMB.

Pengguna perlu dapat melihat:
- Posisi pengerjaan skripsi saat ini.
- Timeline dan milestone dari Januari sampai Juni 2027.
- Daftar tugas, tenggat, status, dan prioritas.
- Progres setiap fase dan progres keseluruhan.
- Risiko penelitian serta keputusan kapan Plan B perlu diaktifkan.
- Catatan konsultasi, kendala, dan evaluasi mingguan.

### Tujuan utama

Membantu pengguna mengetahui **apa yang harus dikerjakan berikutnya**, apa yang tertunda, dan apakah pengerjaan masih sesuai target 18 Juni 2027.

---

## 2. Latar Belakang dan Kondisi Awal

Mahasiswa berada di semester 7 dan sedang mempersiapkan tugas akhir. Kondisi awal yang menjadi dasar dashboard:

- Belum melaksanakan seminar proposal (sempro).
- Belum memiliki jadwal sempro.
- Bab I, Bab II, dan Bab III belum mulai ditulis.
- Surat izin penelitian ke SMK Barunawati Surabaya belum diserahkan.
- Observasi dijadwalkan mulai **6 Januari 2027**; surat dari kampus sudah dibuat dan tinggal diantar.
- Form pendaftaran awal SPMB yang publik tidak meminta NIK/Nomor KK; keberadaannya di biodata setelah login perlu dikonfirmasi.
- Periode penelitian pada surat: **6 Januari–6 Mei 2027**.
- Batas akhir seluruh proses tugas akhir: **18 Juni 2027**.
- Sudah tersedia cloning website SPMB untuk dikembangkan menjadi prototipe penelitian. Pastikan sekolah/pengembang mengizinkan penggunaannya, dan jangan memakai data asli.
- Pengguna berencana mempelajari AES-256-GCM dan HMAC-SHA256 sebagai persiapan teknis.

### Ringkasan topik penelitian

**Judul kerja:**

Rancang Bangun Prototipe Perlindungan Data NIK dan Nomor KK Menggunakan AES-256-GCM dengan Blind Index HMAC-SHA256 pada Sistem Penerimaan Murid Baru (Studi Kasus: SMK Barunawati Surabaya).

**Rancangan metode:** penelitian terapan dengan model pengembangan prototipe.

**Batasan penting dari rancangan awal:**
- Data yang dilindungi hanya NIK dan Nomor KK.
- Pencarian hanya exact match untuk 16 digit.
- Scan KK, file ekspor, dan backup di luar kolom database tidak dibahas.
- Keamanan jaringan, server, dan serangan aplikasi seperti SQL injection tidak diuji.
- Pengujian menggunakan data tiruan.
- Kunci AES dan HMAC dipisahkan dan disimpan di luar database.
- Rotasi kunci dirancang, tetapi tidak diuji.

> Catatan: judul pada surat izin masih lebih umum daripada judul kerja pada rancangan penelitian. Dashboard harus menyediakan catatan/peringatan agar kesesuaian judul dikonfirmasi kepada dosen pembimbing sebelum proposal difinalisasi.

---

## 3. Tujuan dan Indikator Keberhasilan

### Tujuan produk

1. Menyediakan gambaran menyeluruh perjalanan skripsi.
2. Memecah target besar menjadi tugas yang dapat dikerjakan.
3. Menampilkan tenggat dan status pekerjaan secara jelas.
4. Menyediakan pemantauan Plan A dan Plan B.
5. Membantu evaluasi mingguan agar hambatan diketahui lebih awal.

### Indikator keberhasilan

Dashboard dianggap memenuhi kebutuhan apabila pengguna dapat:

- Menemukan tiga tugas terpenting yang perlu dikerjakan berikutnya.
- Melihat fase yang sedang berjalan dan fase berikutnya.
- Menandai tugas sebagai belum dimulai, dikerjakan, tertunda, atau selesai.
- Melihat tugas yang terlambat dan tenggat terdekat.
- Melihat progres per fase dan progres keseluruhan.
- Melihat pemicu aktivasi Plan B.
- Mencatat hasil konsultasi dan evaluasi mingguan.

---

## 4. Target Pengguna

### Pengguna utama

Satu mahasiswa yang mengelola tugas akhirnya sendiri.

### Kebutuhan pengguna

- Tampilan ringkas, tidak ramai, dan mudah dipahami.
- Informasi penting terlihat tanpa membuka banyak halaman.
- Dapat memperbarui status tugas dengan cepat.
- Timeline mudah dibaca berdasarkan tanggal dan fase.
- Tidak menganggap jadwal target pribadi sebagai jadwal resmi kampus.
- Dapat mengubah tanggal jika dosen atau kampus menetapkan jadwal berbeda.

Tidak diperlukan role admin, dosen, atau panitia sekolah pada versi awal.

---

## 5. Ruang Lingkup Produk

### Termasuk dalam MVP

- Dashboard ringkasan.
- Timeline fase dan milestone.
- Daftar tugas dengan status, prioritas, dan tenggat.
- Detail fase dan checklist.
- Tampilan Plan A dan Plan B.
- Daftar risiko dan pemicu eskalasi.
- Catatan konsultasi.
- Evaluasi mingguan.
- Pengaturan tanggal target.
- Data contoh/mock untuk demonstrasi antarmuka.

### Tidak termasuk dalam MVP

- Sistem login multi-pengguna.
- Sinkronisasi dengan sistem akademik kampus.
- Pengiriman email atau WhatsApp otomatis.
- Integrasi kalender eksternal.
- Pengelolaan data asli siswa.
- Implementasi fitur SPMB atau kriptografi di dashboard skripsi.
- Penyimpanan dokumen skripsi di cloud.
- Perhitungan otomatis jadwal resmi sempro, semhas, atau sidang dari kampus.

### Asumsi implementasi

Jika proyek ini dibuat sebagai tampilan/front-end saja:
- Gunakan data mock atau data statis terlebih dahulu.
- Interaksi dapat berupa perubahan state di sisi browser untuk demonstrasi.
- Jangan mengklaim data tersimpan permanen jika belum ada backend atau mekanisme penyimpanan.
- Sediakan struktur data yang mudah dihubungkan ke backend di kemudian hari.

---

## 6. Struktur Informasi dan Navigasi

Navigasi utama yang disarankan:

1. **Overview** — ringkasan progres dan tugas terdekat.
2. **Timeline** — fase, tanggal, dan milestone.
3. **Tasks** — daftar seluruh tugas dan filter.
4. **Plan B & Risks** — skenario cadangan dan risiko.
5. **Research Notes** — observasi, konsultasi, dan evaluasi mingguan.
6. **Settings** — tanggal target dan preferensi tampilan.

---

## 7. Kebutuhan Fungsional

### FR-01 — Dashboard Overview

Dashboard harus menampilkan:

- Judul singkat penelitian.
- Target akhir: 18 Juni 2027.
- Hari tersisa menuju target akhir.
- Persentase progres keseluruhan.
- Fase yang sedang aktif.
- Milestone berikutnya.
- Tiga tugas prioritas terdekat.
- Tugas terlambat, jika ada.
- Status Plan A/Plan B.

**Kriteria penerimaan:**
- Pengguna dapat memahami kondisi skripsi dalam sekali lihat.
- Tanggal target akhir terlihat jelas.
- Tugas terdekat ditampilkan berdasarkan tenggat dan prioritas.
- Progres tidak hanya ditampilkan sebagai angka; harus ada label fase/status.

### FR-02 — Timeline Fase

Timeline menampilkan fase secara kronologis, dengan tanggal mulai, tanggal akhir, status, dan hasil yang diharapkan.

Fase awal yang direncanakan:

| Fase | Periode target | Hasil utama |
|---|---|---|
| Persiapan | 26 Des 2026–5 Jan 2027 | Surat diserahkan, pertanyaan observasi, kerangka proposal, dan uji coba kecil enkripsi |
| Observasi & proposal | 6–31 Jan 2027 | Observasi awal dan draft Bab I–III |
| Sempro & revisi | 1–20 Feb 2027 | Sempro dan revisi proposal |
| Analisis & prototipe | 21 Feb–31 Mar 2027 | Prototipe SPMB dengan mekanisme perlindungan data |
| Pengujian & analisis | 1–20 Apr 2027 | Hasil pengujian dan analisis |
| Penulisan & semhas | 21 Apr–20 Mei 2027 | Bab IV–V dan target semhas |
| Finalisasi | 21 Mei–12 Jun 2027 | Revisi, sidang akhir, dan administrasi |
| Buffer | 13–18 Jun 2027 | Cadangan penyelesaian seluruh proses |

**Catatan:** Ini adalah target kerja pribadi, bukan jadwal resmi kampus. Jadwal sempro, semhas, dan sidang harus dapat diedit setelah memperoleh informasi resmi.

### FR-03 — Task Management

Setiap tugas memiliki atribut:

- Nama tugas.
- Deskripsi.
- Fase terkait.
- Tanggal mulai (opsional).
- Tenggat.
- Status: Belum dimulai, Dikerjakan, Menunggu, Tertunda, Selesai.
- Prioritas: Tinggi, Sedang, Rendah.
- Catatan atau tautan referensi (opsional).

Pengguna dapat:
- Menambah tugas.
- Mengedit tugas.
- Mengubah status.
- Mengubah prioritas.
- Memfilter berdasarkan fase, status, dan prioritas.
- Melihat tugas yang sudah lewat tenggat.

**Kriteria penerimaan:**
- Status tugas dapat diperbarui dari daftar maupun detail tugas.
- Tugas selesai tidak dihitung sebagai tugas aktif.
- Tugas tertunda tetap terlihat dan tidak hilang dari daftar.
- Perubahan tanggal dapat dilakukan tanpa mengubah tanggal target akhir secara otomatis.

### FR-04 — Detail Fase dan Checklist

Setiap fase memiliki:
- Tujuan fase.
- Rentang tanggal.
- Daftar aktivitas.
- Output/deliverable.
- Checklist.
- Catatan hambatan.
- Status fase.

Contoh output fase observasi:
- Catatan observasi alur SPMB.
- Hasil wawancara panitia.
- Daftar kebutuhan sistem.
- Identifikasi proses pengumpulan, penyimpanan, dan akses NIK/KK.

### FR-05 — Plan A dan Plan B

Tampilkan Plan A dan Plan B sebagai jalur yang berbeda.

**Plan A — SMK Barunawati**
- Menyerahkan surat izin.
- Mendapatkan konfirmasi sekolah.
- Melakukan observasi dan wawancara.
- Memvalidasi kebutuhan sistem.
- Membangun dan menguji prototipe sesuai rancangan.

**Plan B1 — Objek alternatif**
- Mencari sekolah alternatif.
- Memastikan kesediaan objek.
- Mengurus izin baru.
- Menyesuaikan deskripsi studi kasus dan kebutuhan sistem.

**Plan B2 — Perubahan pendekatan**
- Mendiskusikan perubahan dengan dosen pembimbing.
- Mempertahankan fokus perlindungan NIK dan Nomor KK jika disetujui.
- Menggunakan data sintetis.
- Menyesuaikan judul, rumusan masalah, metode, dan validasi kebutuhan sesuai persetujuan pembimbing.

**Kriteria penerimaan:**
- Status tiap jalur terlihat.
- Pengguna dapat mencatat alasan aktivasi Plan B.
- Plan B tidak otomatis aktif hanya karena tanggal terlewati; pengguna harus mengonfirmasi keputusan.

### FR-06 — Risk Register

Setiap risiko memiliki:
- Nama risiko.
- Deskripsi.
- Kemungkinan: Rendah/Sedang/Tinggi.
- Dampak: Rendah/Sedang/Tinggi.
- Tanggal pemeriksaan.
- Strategi mitigasi.
- Status: Dipantau, Terjadi, Ditangani, Ditutup.

Risiko awal:

| Risiko | Mitigasi |
|---|---|
| Surat/izin sekolah terlambat | Follow-up dan konsultasi pembimbing |
| Informasi teknis sekolah terbatas | Wawancara alur dan validasi kebutuhan; jangan meminta data pribadi asli |
| Prototipe terlambat | Kembangkan modul secara bertahap |
| Jadwal sempro/semhas mundur | Siapkan naskah lebih awal dan pantau kalender akademik |
| Penelitian utama tidak dapat dilanjutkan | Evaluasi Plan B1, lalu Plan B2 dengan persetujuan pembimbing |

### FR-07 — Research Notes

Sediakan catatan berdasarkan kategori:
- Observasi sekolah.
- Wawancara.
- Konsultasi dosen.
- Keputusan penelitian.
- Kendala dan tindak lanjut.

Setiap catatan memiliki tanggal, kategori, judul, isi, dan tindak lanjut.

Jangan menyimpan NIK, Nomor KK, atau data pribadi peserta didik asli di dashboard ini.

### FR-08 — Weekly Review

Sediakan formulir evaluasi mingguan dengan pertanyaan:

1. Apa yang selesai minggu ini?
2. Apa yang belum selesai?
3. Hambatan apa yang muncul?
4. Apa tiga target utama minggu depan?
5. Apakah ada risiko yang perlu dinaikkan statusnya?

Tampilkan riwayat evaluasi berdasarkan minggu.

---

## 8. Detail Timeline dan Daftar Tugas Awal

Daftar berikut adalah baseline yang dapat dimasukkan ke dashboard. Tanggal bersifat target pribadi dan dapat direvisi.

### Persiapan — 26 Desember 2026–6 Januari 2027 (per hari)

| Tanggal | Quest | Prioritas |
|---|---|---|
| Sab, 26 Des | Hubungi admin SPMB soal waktu antar surat; cari 5–10 penelitian terdahulu | Tinggi |
| Min, 27 Des | Bandingkan penelitian: metode, hasil, celah | Sedang |
| Sen, 28 Des | Antar surat izin dan minta tanda terima; pelajari AES-256-GCM | Tinggi |
| Sel, 29 Des | Pelajari HMAC dan blind index; buat diagram alur simpan dan cari | Sedang |
| Rab, 30 Des | Kerangka Bab I; baca UU PDP soal data anak | Tinggi |
| Kam, 31 Des | Rancang ERD, hak akses, pengelolaan kunci | Sedang |
| Jum, 1 Jan | Istirahat | - |
| Sab, 2 Jan | Kerangka Bab II; coba enkripsi dan blind index dengan data tiruan | Tinggi |
| Min, 3 Jan | Kerangka Bab III; uji duplikat dan ubah ciphertext | Tinggi |
| Sen, 4 Jan | Konsultasi pembimbing, jika bisa dihubungi | Tinggi |
| Sel, 5 Jan | Konfirmasi surat; siapkan checklist dan pertanyaan observasi | Tinggi |
| Rab, 6 Jan | Observasi awal di sekolah | Tinggi |

### Observasi & proposal — 6–31 Januari 2027

| Tugas | Target | Prioritas |
|---|---|---|
| Observasi awal alur SPMB (termasuk apakah NIK/KK disimpan) | 6 Jan | Tinggi |
| Wawancara panitia | 14 Jan | Tinggi |
| Identifikasi kebutuhan sistem | 17 Jan | Tinggi |
| Draft Bab I | 18 Jan | Tinggi |
| Draft Bab II | 23 Jan | Tinggi |
| Draft Bab III | 27 Jan | Tinggi |
| Konsultasi proposal | 28–31 Jan | Tinggi |

### Sempro & revisi — 1–20 Februari 2027

- Finalisasi proposal.
- Memenuhi persyaratan administrasi sempro.
- Menyiapkan slide presentasi.
- Mengikuti sempro sesuai jadwal resmi.
- Mencatat dan menyelesaikan revisi.

### Analisis & prototipe — 21 Februari–31 Maret 2027

- Analisis kebutuhan dan ancaman.
- Perancangan database.
- Perancangan alur enkripsi dan dekripsi.
- Implementasi AES-256-GCM.
- Implementasi blind index HMAC-SHA256.
- Implementasi exact-match search.
- Implementasi pengecekan duplikasi NIK.
- Implementasi masking NIK.
- Pengujian integrasi awal.

### Pengujian & analisis — 1–20 April 2027

- Pengujian fungsional.
- Pengujian duplikasi.
- Pengujian integritas ciphertext.
- Pengujian kebocoran database tanpa kunci.
- Pengujian kinerja pada 1.000, 10.000, dan 100.000 data sintetis.
- Analisis waktu proses dan ruang penyimpanan.

### Penulisan & semhas — 21 April–20 Mei 2027

- Menulis Bab IV.
- Menulis Bab V.
- Konsultasi naskah lengkap.
- Menyiapkan presentasi semhas.
- Mengikuti semhas sesuai jadwal resmi.
- Mencatat revisi.

### Finalisasi — 21 Mei–12 Juni 2027

- Menyelesaikan revisi semhas.
- Menyiapkan sidang akhir jika diwajibkan.
- Mengikuti sidang sesuai jadwal resmi.
- Menyelesaikan revisi akhir.
- Menyelesaikan administrasi tugas akhir.

### Buffer — 13–18 Juni 2027

- Menangani revisi atau administrasi tersisa.
- Memastikan seluruh tahapan tugas akhir selesai sebelum batas akhir.

---

## 9. Aturan Pemicu Plan B

Dashboard harus menampilkan pengingat berdasarkan tanggal berikut:

| Tanggal pemeriksaan | Kondisi | Tindakan |
|---|---|---|
| 5 Jan 2027 | Surat belum dikonfirmasi | Follow-up sekolah |
| 10 Jan 2027 | Belum ada kepastian izin | Konsultasi pembimbing |
| 17 Jan 2027 | Observasi belum dapat dilakukan | Mulai mencari objek alternatif |
| 24 Jan 2027 | Objek alternatif belum tersedia | Bahas Plan B2 dengan pembimbing |
| 31 Jan 2027 | Pendekatan belum jelas | Tetapkan keputusan bersama pembimbing |

Pengingat ini adalah aturan manajemen proyek pribadi, bukan ketentuan resmi kampus.

---

## 10. Kebutuhan Antarmuka dan UX

### Prinsip desain

- Informatif tetapi tidak padat.
- Mengutamakan keterbacaan.
- Menggunakan warna status secara konsisten.
- Tanggal dan progres mudah dipindai.
- Hindari terlalu banyak grafik dekoratif.
- Prioritaskan tampilan desktop, tetap responsif di tablet dan ponsel.

### Tema game: "Petualangan Skripsi"

- **Peta dunia:** delapan fase tampil sebagai delapan wilayah yang dilalui berurutan; posisi sekarang ditandai avatar orisinal.
- **Quest:** tugas tampil sebagai kartu quest. Prioritas Tinggi 30 XP, Sedang 20 XP, Rendah 10 XP.
- **Level:** naik setiap 100 XP. XP hanya hiburan; progres resmi tetap dihitung sesuai bagian 12.
- **Boss:** sempro, semhas, dan sidang. Boss baru kalah setelah benar-benar dilaksanakan.
- **Lencana:** misalnya Surat Terkirim, Observasi Perdana, Proposal Siap.
- **Jalur cadangan:** Plan B tampil sebagai rute alternatif di peta, aktif hanya setelah dikonfirmasi.
- **Tanpa hukuman:** tidak ada XP yang hilang atau streak yang hangus; hari istirahat sah.
- **Keterbacaan:** tanggal dan status tetap berupa teks; animasi singkat saat quest selesai dan dapat dimatikan.

### Rekomendasi layout Overview

1. Header: judul skripsi, tanggal hari ini, target akhir.
2. Ringkasan: progres total, fase aktif, tugas terlambat, milestone berikutnya.
3. Timeline ringkas: fase dari Januari sampai Juni.
4. Fokus minggu ini: tiga sampai lima tugas prioritas.
5. Risk alert: risiko yang perlu ditindaklanjuti.
6. Panel Plan A/Plan B.
7. Ringkasan evaluasi mingguan terakhir.

### Komponen visual

- Progress bar untuk progres fase.
- Timeline vertikal atau horizontal.
- Status badge untuk tugas.
- Kalender/tenggat.
- Checklist.
- Tabel risk register.
- Kartu catatan konsultasi.
- Grafik sederhana untuk progres tugas per fase.

### Status warna

- Belum dimulai: netral.
- Dikerjakan: biru.
- Menunggu: kuning.
- Tertunda/terlambat: merah.
- Selesai: hijau.

Warna harus selalu disertai teks status, tidak hanya mengandalkan warna.

---

## 11. Model Data Awal

Struktur data konseptual yang disarankan:

### Project

- `id`
- `title`
- `case_study`
- `start_date`
- `target_end_date`
- `current_plan`
- `overall_status`

### Phase

- `id`
- `name`
- `start_date`
- `end_date`
- `description`
- `status`
- `progress`

### Task

- `id`
- `phase_id`
- `title`
- `description`
- `due_date`
- `priority`
- `status`
- `completed_at`
- `notes`

### Milestone

- `id`
- `title`
- `target_date`
- `actual_date`
- `status`
- `notes`

### Risk

- `id`
- `title`
- `description`
- `probability`
- `impact`
- `mitigation`
- `trigger_date`
- `status`

### ResearchNote

- `id`
- `date`
- `category`
- `title`
- `content`
- `follow_up`

### WeeklyReview

- `id`
- `week_start`
- `week_end`
- `completed_work`
- `unfinished_work`
- `blockers`
- `next_week_priorities`

---

## 12. Aturan Perhitungan Progres

Agar progres tidak menyesatkan:

1. Progres tugas dihitung dari jumlah tugas selesai dibanding jumlah seluruh tugas dalam fase.
2. Progres fase dihitung dari tugas yang sudah selesai, bukan dari berlalunya waktu.
3. Progres keseluruhan dihitung dari agregasi progres fase.
4. Fase yang belum dimulai tidak boleh otomatis bertambah progres hanya karena tanggal berjalan.
5. Tugas yang dibatalkan atau tidak relevan harus dikeluarkan dari perhitungan dengan catatan alasan.
6. Milestone akademik seperti sempro dan semhas baru berstatus selesai setelah benar-benar dilaksanakan.

Untuk versi awal, gunakan bobot fase yang sama atau tampilkan progres per fase tanpa satu angka total. Jika menggunakan bobot berbeda, bobot harus dapat dilihat dan diedit pengguna.

---

## 13. Prioritas Pengembangan Antarmuka

### P0 — Wajib untuk versi pertama

- Overview dashboard.
- Peta fase, kartu quest, XP, dan level (lencana dan animasi masuk P1).
- Timeline fase.
- Daftar tugas.
- Perubahan status tugas.
- Progress bar.
- Panel Plan A/Plan B.
- Risk register.
- Tampilan responsif.

### P1 — Sangat berguna

- Detail tugas.
- Catatan konsultasi dan observasi.
- Weekly review.
- Filter dan pencarian tugas.
- Pengaturan tanggal target.
- Pengingat visual untuk tenggat.

### P2 — Pengembangan berikutnya

- Kalender bulanan.
- Ekspor ringkasan progres ke PDF.
- Grafik tren progres mingguan.
- Penyimpanan permanen/backend.
- Integrasi kalender eksternal.

---

## 14. Kriteria Penerimaan MVP

MVP dianggap selesai apabila:

- [ ] Menyelesaikan quest menambah XP, dan membatalkannya mengurangi XP yang sama.
- [ ] Dashboard menampilkan judul penelitian dan target 18 Juni 2027.
- [ ] Seluruh fase Januari–Juni tampil berurutan.
- [ ] Setiap fase memiliki tanggal dan output.
- [ ] Pengguna dapat melihat dan memperbarui status tugas.
- [ ] Progres fase berubah sesuai tugas yang selesai.
- [ ] Tugas terlambat dapat dikenali.
- [ ] Plan A, Plan B1, dan Plan B2 dapat dibaca dengan jelas.
- [ ] Tanggal pemicu Plan B tampil.
- [ ] Pengguna dapat mencatat konsultasi atau observasi.
- [ ] Pengguna dapat mengisi evaluasi mingguan.
- [ ] Tampilan nyaman digunakan di desktop dan ponsel.
- [ ] Tidak ada data pribadi siswa asli yang dimasukkan ke dashboard.

---

## 15. Hal yang Perlu Dikonfirmasi

Sebelum jadwal dianggap final, pengguna perlu mengonfirmasi:

1. Apakah observasi awal boleh dilakukan sebelum sempro menurut aturan program studi?
2. Siapa dosen pembimbing dan kapan konsultasi pertama dapat dilakukan?
3. Apakah semhas dan sidang akhir merupakan dua tahapan terpisah?
4. Apakah 18 Juni adalah batas penyelesaian administrasi, sidang, atau seluruh proses akademik?
5. Apakah sekolah bersedia menerima penelitian dan memberikan akses observasi?
6. Apakah judul pada surat izin perlu diselaraskan dengan judul penelitian yang lebih spesifik?

---

## 16. Catatan Risiko dan Batasan Akademik

- Timeline ini adalah rencana kerja pribadi, bukan pengganti kalender akademik.
- Persetujuan dosen pembimbing dan aturan program studi menjadi acuan utama.
- Perubahan objek atau metode harus dikonsultasikan dan disetujui sebelum diterapkan.
- Penggunaan data sintetis untuk pengujian tidak otomatis menggantikan kebutuhan observasi atau validasi studi kasus.
- Jangan memasukkan NIK, Nomor KK, atau data pribadi peserta didik asli ke dashboard pemantauan skripsi.
- Jangan menyatakan sistem telah aman secara menyeluruh hanya berdasarkan pengujian yang tercantum dalam batasan penelitian.

---

## 17. Definisi Selesai

Proyek dashboard dianggap selesai untuk kebutuhan pribadi apabila pengguna dapat membuka dashboard, memahami posisi pengerjaan, memilih tugas berikutnya, memperbarui progres, melihat risiko, dan melakukan evaluasi mingguan tanpa harus menyusun ulang rencana dari awal.

**Prinsip produk:**

> Dashboard bukan untuk membuat pengguna terlihat sibuk. Dashboard harus membantu pengguna menyelesaikan pekerjaan yang paling penting berikutnya.
