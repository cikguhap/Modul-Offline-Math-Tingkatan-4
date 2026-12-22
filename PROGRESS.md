# PROGRESS: Permainan Interaktif Matematik Tingkatan 4

Fail ini untuk Tingkatan 4 sahaja. Tingkatan 5 mempunyai `PROGRESS.md` sendiri dalam repo T5
(murid dan modul berbeza).

- Dikemas kini: 22 Dis 2026
- Status: **Fasa 2 selesai (22 Dis 2026): permainan Bab 1 hingga Bab 10 dan Pertarungan Pulau pada main (`b66326c`, PR #15).** Yang tinggal: ujian pada telefon sebenar. Ringkasan: **bahagian 23**.

---

## 1. Keputusan guru (17 Dis 2026)

| # | Perkara | Keputusan |
|---|---|---|
| 1 | Seni bina | `permainan.html` berasingan (satu fail HTML) |
| 2 | Pintu masuk | Tambah butang **Mod Permainan** dalam modul sedia ada (`index.html`). Ini satu-satunya perubahan yang dibenarkan pada modul |
| 3 | Sumber | `index.html` dalam repo GitHub ialah sumber kanonik, bukan salinan di Desktop |
| 4 | Log masuk | `permainan.html` guna `pengawal.js` (log masuk lobi Sekolah Maya) seperti modul |
| 5 | PROGRESS.md | Diasingkan: satu bagi T4, satu bagi T5 |
| 6 | GitHub | Pasang GitHub CLI; Claude menolak (push) cawangan dan membuka PR. Guru yang menggabungkan |
| 7 | Susunan | Perintis Bab 2. Cawangan baharu dibuat selepas PR sebelumnya digabungkan |
| 8 | Jenis permainan | Claude memeriksa soalan setiap bab dan memilih (bahagian 3) |
| 9 | Pemasa | Pilihan, lalai MATI |
| 10 | Penjana baharu | Dibenarkan. Contoh soalan dan jawapan dihantar kepada guru untuk disahkan sebelum PR |
| 11 | Liputan SP | Dipersetujui (bahagian 3) |

---

## 2. Senarai bab dan status

Modul T4 (`index.html`, commit 99d1d11): 10 bab, 70 modul, 226 misi, ditambah Cabaran Campuran.
Semua bab dwibahasa BM/EN dan mempunyai "Saya tersangkut" + Petak Jawapan (blok dikongsi `hx-b6d683c5f`).

| Bab | Tajuk | Modul (SP) | Misi | Penjana soalan | Modul ulang kaji | Permainan |
|---|---|---|---|---|---|---|
| 1 | Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah | 8 (1.1.1–1.1.8) | 24 | 52 | Siap | Siap (PR #5 digabungkan) |
| 2 | Asas Nombor | 4 (2.1.1–2.1.4) | 15 | 27 | Siap | Siap (PR #1 digabungkan) |
| 3 | Penaakulan Logik | 12 (3.1.1–3.2.6) | 36 | 78 | Siap | Siap (PR #2 digabungkan) |
| 4 | Operasi Set | 9 (4.1.1–4.3.3) | 28 | 52 | Siap | Siap (PR #6 digabungkan) |
| 5 | Rangkaian dalam Teori Graf | 5 (5.1.1–5.1.5) | 19 | 35 | Siap | Siap (PR #7 digabungkan) |
| 6 | Ketaksamaan Linear dalam Dua Pemboleh Ubah | 7 (6.1.1–6.2.4) | 22 | 46 | Siap | Siap (PR #8 digabungkan) |
| 7 | Graf Gerakan | 7 (7.1.1–7.2.4) | 23 | 45 | Siap | Siap (PR #9 digabungkan) |
| 8 | Sukatan Serakan Data Tak Terkumpul | 8 (8.1.1–8.2.6) | 26 | 53 | Siap | Siap (PR #10 digabungkan) |
| 9 | Kebarangkalian Peristiwa Bergabung | 8 (9.1.1–9.4.1) | 24 | 51 | Siap | Siap (PR #12 digabungkan) |
| 10 | Matematik Pengguna: Pengurusan Kewangan | 2 (10.1.1–10.1.2) | 9 | 14 | Siap | Siap (PR #13 digabungkan) |
| – | Cabaran Campuran | – | – | – | Siap | Digabungkan (PR #15) |

---

## 3. Pemeriksaan soalan dan pilihan permainan

### Cara pemeriksaan
Setiap modul dibuka dalam Edge tanpa rangkaian. Setiap penjana soalan (`U.challenge` dan `K.quiz`)
dipanggil 4 kali dan bentuk soalannya direkodkan. Jumlahnya 453 penjana dan 1 812 sampel soalan.
Hasilnya: 0 ralat, dan semua soalan berbentuk **aneka pilihan** atau **petak nombor**.

| Bab | Sampel aneka pilihan | (daripadanya 2 pilihan) | Sampel petak nombor | Rajah SVG |
|---|---|---|---|---|
| 1 | 119 | 6 | 89 | graf dan lakaran sebagai pilihan jawapan |
| 2 | 15 | 2 | 93 | tiada |
| 3 | 280 | 83 | 32 | tiada |
| 4 | 96 | 7 | 112 | gambar rajah Venn |
| 5 | 74 | 13 | 66 | graf rangkaian |
| 6 | 170 | 25 | 14 | rantau dan garis |
| 7 | 57 | 4 | 123 | graf gerakan |
| 8 | 102 | 20 | 110 | plot titik, plot kotak |
| 9 | 61 | 52 | 143 | gambar rajah pokok, Venn |
| 10 | 28 | 13 | 28 | tiada |

### Kesimpulan reka bentuk
- Permainan **memanggil penjana dan paparan soalan modul itu sendiri** (`U.challenge` dengan satu soalan
  setiap kali). Dengan ini bantuan "Saya tersangkut", Petak Jawapan, penyemak jawapan dan terjemahan EN
  kekal sama seperti modul. Tiada soalan ditulis semula.
- Lapisan permainan hanya menambah: skor, rentetan (streak), nyawa, peringkat, pemasa pilihan, kesan dan
  peta kemajuan.
- Tiga mod permainan dikongsi oleh semua bab:
  - **Perlumbaan**: avatar bergerak di trek bagi setiap jawapan betul. Rentetan memberi bonus. Pemasa pilihan.
  - **Misi Berperingkat**: satu peringkat bagi setiap modul (SP), 3 nyawa, dan peringkat bos (soalan cabaran campuran bab).
  - **Kad Pantas**: untuk soalan 2–3 pilihan. Butang besar, rentetan, dan maklum balas segera.
- Mekanik baharu (penjana dan penyemak baharu) hanya pada Bab 4. Contohnya dihantar kepada guru untuk disahkan dahulu.

### Pilihan permainan bagi setiap bab

| Bab | Permainan | Mod | Alasan (berdasarkan soalan sebenar) | Penjana | SP dalam permainan | SP kekal dalam modul sahaja |
|---|---|---|---|---|---|---|
| 1 | **Pendakian Parabola** | Misi Berperingkat (8 peringkat + bos) | Soalan campur pilihan graf dan nombor, menurut tertib SP daripada ciri ungkapan hingga penyelesaian masalah. Peringkat menjaga tertib itu | Guna semula | 1.1.1–1.1.8 | – |
| 2 | **Perlumbaan Penukar Asas** | Perlumbaan | 93 daripada 108 sampel ialah jawapan nombor (tukar asas, nilai digit, tambah dan tolak). Kemahiran prosedur yang mendapat manfaat daripada latihan pantas berulang | Guna semula | 2.1.1–2.1.4 | – |
| 3 | **Mahkamah Logik** | Kad Pantas, kemudian Misi Berperingkat | 280 sampel aneka pilihan, banyak 2–3 pilihan (Benar/Palsu, deduktif/induktif, sah/munasabah). Sesuai untuk keputusan pantas. Hujah dan pola nombor di peringkat akhir | Guna semula | 3.1.1–3.2.5 | 3.2.6 (penyelesaian masalah, kekal dalam modul) |
| 4 | **Lorek Venn** | Misi Berperingkat + teka-teki ketik rantau | Soalan sedia ada meminta murid memilih rajah berlorek. Mengetik rantau sendiri lebih aktif. Masalah bilangan unsur (112 sampel nombor) menjadi peringkat seterusnya | Rantau: **baharu** (perlu pengesahan guru). Lain-lain: guna semula | 4.1.1–4.3.3 | – |
| 5 | **Peta Rangkaian** | Misi Berperingkat | Soalan darjah, bilangan tepi, jenis graf, pokok dan laluan terpendek menurut tertib SP | Guna semula | 5.1.1–5.1.5 | – |
| 6 | **Kawal Rantau** | Kad Pantas (titik dalam/luar rantau), kemudian Misi Berperingkat | 170 sampel aneka pilihan tentang titik, garis sempadan dan rantau. Soalan "adakah titik memuaskan" sesuai untuk keputusan pantas | Guna semula | 6.1.1–6.2.4 | – |
| 7 | **Perlumbaan Perjalanan** | Perlumbaan | 123 sampel nombor (laju, jarak, masa, pecutan) dengan graf. Tema perjalanan sepadan dengan isi bab | Guna semula | 7.1.1–7.2.4 | – |
| 8 | **Detektif Data** | Misi Berperingkat | Gabungan bacaan plot dan pengiraan sukatan, kemudian perbandingan dua set data (SP 8.2.5) di peringkat akhir | Guna semula | 8.1.1–8.2.6 | – |
| 9 | **Pokok Peluang** | Kad Pantas (bersandar/tak bersandar, saling eksklusif), kemudian Misi Berperingkat | 52 sampel ialah 2 pilihan (klasifikasi peristiwa). Pengiraan kebarangkalian (143 sampel nombor) di peringkat seterusnya | Guna semula | 9.1.1–9.4.1 | – |
| 10 | **Misi Bajet Bulanan** | Kad Pantas (kelaskan perbelanjaan), kemudian Misi Berperingkat | Soalan kelaskan perbelanjaan tetap/tidak tetap dan langkah proses sesuai untuk kad pantas. Pelan kewangan dan aliran tunai di peringkat akhir | Guna semula | 10.1.1–10.1.2 | – |
| – | **Pertarungan Pulau** | Perlumbaan | Soalan rawak daripada semua bab | Guna semula | Semua | – |

Perubahan daripada cadangan awal: Bab 1, 5, 7, 9 dan 10 kini menggunakan soalan sedia ada sepenuhnya
(padan graf, bina laluan, lengkapkan pokok dan simulasi bajet memerlukan penjana baharu yang tidak
perlu kerana soalan sedia ada sudah meliputi SP). Kesannya, hampir semua SP kini masuk permainan.

---

## 4. Seni bina

```
Modul-Offline-Math-Tingkatan-4/
├─ index.html          modul ulang kaji. Hanya ditambah butang "Mod Permainan" (pautan ke permainan.html)
├─ permainan.html      BAHARU: satu fail HTML, dijana oleh skrip binaan, berfungsi luar talian
├─ sw.js               tambah ./permainan.html dalam senarai cache dan naikkan VERSI
├─ pengawal.js         tidak diubah, dimuat oleh permainan.html (data-bilik="matematik-t4")
├─ PROGRESS.md
└─ alat/permainan/     sumber binaan (tidak dimuat oleh murid)
   ├─ bina.mjs         Node sahaja, tiada pakej luar: baca index.html → jana permainan.html
   ├─ enjin.js         enjin dikongsi: mod Perlumbaan, Misi Berperingkat, Kad Pantas, skor, simpanan, bunyi
   ├─ shell.html       peta bab permainan, BM/EN, Tetapan
   ├─ bab/babNN.js     konfigurasi setiap bab (mod, peringkat, modul mana, tema)
   └─ uji/             skrip ujian sahaja (Playwright dipasang di luar repo, tiada package.json dikomit)
```

Cara permainan berfungsi:
1. `bina.mjs` mengambil blok bab dan modul daripada `index.html` (termasuk blok dikongsi `hx-*` dan kamus
   `hapt-src` bab itu). Fail sumber modul tidak diubah.
2. Dalam permainan, setiap modul dijalankan dalam iframe `srcdoc` dengan satu tambahan kecil: penjana yang
   diberikan kepada `U.challenge` didaftarkan supaya enjin permainan boleh memanggilnya. Paparan modul
   disembunyikan, dan enjin memaparkan satu soalan pada satu masa melalui `U.challenge` modul itu sendiri.
3. Skor diambil daripada panggilan balik modul: betul pada cubaan pertama = mata; selepas Petak Jawapan =
   "Betul (dibantu)", tiada mata. Jawapan salah mengurangkan nyawa (Misi) atau memutuskan rentetan (Perlumbaan).
4. Bahasa ikut `modulT4-lang`. Teks permainan baharu ditulis BM dan EN. Teks soalan diterjemah oleh
   penterjemah `HAPT_SRC` sedia ada.
5. Simpanan `localStorage` kunci `T4-G-B0N` (tidak menyentuh kemajuan modul).
6. Tiada rangkaian dalam `permainan.html` kecuali `pengawal.js` (semakan sesi lobi seperti modul). Tiada
   CDN, fon luar, Apps Script atau ujian diagnostik.

---

## 5. Susunan kerja dan cawangan

| # | Cawangan | Isi | Status |
|---|---|---|---|
| 1 | `permainan/t4-bab02` | PROGRESS.md + enjin + skrip binaan + ujian + shell + butang Mod Permainan + `sw.js` + Bab 2 | Digabungkan (PR #1) |
| 2 | `permainan/t4-bab03` | Mahkamah Logik (menguji Kad Pantas dan teks EN yang banyak) | Digabungkan (PR #2) |
| 3 | `permainan/t4-bab01-v2` | Pendakian Parabola | Digabungkan (PR #5; PR #3 ditutup, digantikan) |
| 4 | `permainan/t4-bab04` | Lorek Venn (soalan lorek daripada misi Lorek modul; contoh disahkan guru 22 Dis) | Digabungkan (PR #6) |
| 5 | `permainan/t4-bab05` | Peta Rangkaian | Digabungkan (PR #7) |
| 6 | `permainan/t4-bab06` | Kawal Rantau | Digabungkan (PR #8) |
| 7 | `permainan/t4-bab07` | Perlumbaan Perjalanan | Digabungkan (PR #9) |
| 8 | `permainan/t4-bab08` | Detektif Data | Digabungkan (PR #10) |
| 9 | `permainan/t4-bab09` | Pokok Peluang | Digabungkan (PR #12) |
| 10 | `permainan/t4-bab10` | Misi Bajet Bulanan | Digabungkan (PR #13) |
| 11 | `permainan/t4-campuran` | Pertarungan Pulau | Digabungkan (PR #15) |

Setiap cawangan dibuat daripada `main` selepas PR sebelumnya digabungkan oleh guru.

### Semakan sebelum bab ditanda "Selesai" (dengan bukti)
1. Main dari awal hingga akhir secara automatik (Playwright + Edge), dengan jawapan betul dan salah.
2. `pageerror` dan `console.error` = 0, dalam BM dan EN.
3. Luar talian: semua rangkaian disekat semasa ujian (kecuali `pengawal.js` disimulasi dengan sesi palsu).
4. Jawapan betul diterima, salah ditolak, jawapan Petak Jawapan diterima tanpa mata.
5. 320, 360, 390 px tanpa tatal mendatar; sasaran sentuh ≥ 44 px.
6. Tiada teks BM tertinggal dalam mod EN.
7. Blok `babN` dalam `index.html` sama bait demi bait dengan `main`; satu-satunya perubahan ialah butang Mod Permainan.
8. Laporan dalam PR: apa yang tidak dapat diuji (telefon sebenar, Safari iPhone, bunyi, getaran).

---

## 6. Kekangan teknikal

- Tiada Python. Ujian ditulis dalam Node + Playwright (Edge).
- Jika `permainan.html` tidak dimasukkan dalam `sw.js`, ia tidak tersedia luar talian selepas aplikasi dipasang.
- Saiz: `permainan.html` membawa salinan modul yang diperlukan. Anggaran T4 penuh ±3 MB (dimampatkan dengan blok dikongsi seperti `index.html`).

---

## Templat arahan bab (diselaraskan dengan keputusan Fasa 1)

```
Bab: Tingkatan 4, Bab [N] - [tajuk bab]
Cawangan: permainan/t4-bab[NN], dicipta daripada main selepas PR sebelumnya digabungkan
Jenis permainan: [jenis dalam bahagian 3 PROGRESS.md ini]
Fail sasaran: permainan.html (fail tunggal bagi seluruh T4, bab ini ditambah sebagai bahagian baharu)
```

Bahagian lain templat kekal. Satu-satunya perubahan yang dibenarkan pada `index.html` ialah butang
Mod Permainan (keputusan guru 17 Dis 2026); blok bab modul mesti kekal sama bait demi bait.

---

## 7. Senarai tugasan

### Fasa 1
- [x] Baca modul, skill dan memori projek
- [x] Senarai bab dan status
- [x] Periksa soalan setiap bab (453 penjana, 1 812 sampel, 0 ralat)
- [x] Pilih permainan bagi setiap bab
- [x] Seni bina dan susunan kerja
- [x] Keputusan guru direkodkan
- [x] Pasang GitHub CLI

### Fasa 2 dan seterusnya
- [x] PR 1 `permainan/t4-bab02`
- [x] PR 2–10: semua bab dan pembaikan EN digabungkan (PR #2, #4 hingga #10, #12, #13); pembaikan modul (PR #14)
- [x] PR 11: Cabaran Campuran (PR #15)

### Ralat diketahui
- Lihat bahagian 18 (isu modul asal yang belum selesai).

---

## 8. Status Fasa 2: T4 Bab 2 (17 Dis 2026)

Cawangan `permainan/t4-bab02`. **Siap, digabungkan ke main (PR #1, 17 Dis 2026).**

### Apa yang dibina
- `alat/permainan/bina.mjs`: jana `permainan.html` daripada `index.html` (blok bab 2, 9 daripada 31 blok `hx-*`, kamus
  `hapt-src` bab 2 + kit; kod HAPT/HAPT_SRC/HAPT_RETRY disalin melalui penanda yang mesti wujud tepat sekali), tambah butang
  dalam `index.html`, kemas kini `sw.js` (VERSI `t4-pwa-11-permainan`, `./permainan.html` dalam WAJIB).
  Arahan: `node alat/permainan/bina.mjs` (`--semak` untuk larian kering).
- `alat/permainan/jambatan.js` (dalam bingkai modul): daftar penjana (cangkuk U.challenge dan K.quiz), papar satu soalan
  dalam panel misi asalnya guna U.choice/U.num modul, jadi bantuan "Saya tersangkut", Petak Jawapan, penyemak jawapan dan
  terjemahan EN kekal sama seperti modul. Jalur "Misi anda" dan kad statistik modul disembunyikan dalam permainan.
- `alat/permainan/enjin.js`, `shell.html`, `bab/bab02.js`: peta bab, Tetapan (BM/EN, pemasa lalai mati, bunyi, padam skor),
  **Perlumbaan Penukar Asas**: 4 pusingan (satu bagi setiap SP 2.1.1 hingga 2.1.4), 3 soalan setiap pusingan.
  Mata: betul cubaan pertama 10, +5 bagi rentetan 3 ke atas, betul selepas salah 4, dibantu 0. Bintang pada 4/8/11 soalan.
  Simpanan `T4-G-B02` (berasingan daripada kemajuan modul `T4-B02-modulN`).
- Butang **🎮 Mod Permainan** dalam `index.html`: butang terapung kanan bawah peta pulau, 48 px, label pendek "🎮 Main"/"🎮 Play"
  pada skrin ≤ 420 px, disembunyikan semasa bab dibuka. Tidak diletakkan dalam bar atas kerana menolak ☰ Menu keluar skrin.
- `alat/permainan/uji/uji.mjs`: ujian automatik (Node + Playwright + Edge; Playwright di luar repo melalui `HG_PW`).

### Liputan soalan
- Semua 27 penjana Bab 2 didaftarkan dalam permainan (modul 2.1.1: 8, 2.1.2: 6, 2.1.3: 6, 2.1.4: 7).
- Penjana bergilir merentas main (kursor disimpan): **3 kali main** meliputi semua 27 penjana.
- Perbezaan dengan modul asal (kekal dalam modul sahaja):
  - Tangga langkah berpandu dalam 4 misi: 2.1.1 Misi 4 (nilai nombor dalam asas sepuluh), 2.1.2 Misi 1 (asas sepuluh kepada
    asas lain), 2.1.2 Misi 2 (asas p → asas sepuluh → asas q), 2.1.3 Misi 1 (tambah dalam bentuk lazim). Konsep yang sama
    diuji dalam permainan melalui penjana Cabaran (contoh: "Tukar 320₆ kepada asas sepuluh", "Tukar 483₁₀ kepada asas 7",
    "Tukar 330₈ kepada asas 3", soalan tambah dalam pelbagai asas), tetapi tanpa langkah berpandu.
  - Penjelajah visual nilai tempat (2.1.1 Misi 2) dan kad tip modul.
  - Lapisan rupa modul v5 (`T4_LAYER`) tidak dipakai; soalan dipaparkan dengan gaya asal modul.

### Keputusan ujian (`uji.mjs 2 3`, semua LULUS)
- `index.html` = main + satu blok butang sahaja (blok bab tidak berubah).
- 3 kali main BM + 1 kali main EN, setiap satu 12/12 soalan hingga tamat. Setiap main menguji: salah lalu betul (pilihan),
  dua kali salah lalu betul (nombor), Petak Jawapan lalu Teruskan, Petak Jawapan lalu "Cuba soalan baharu yang serupa"
  lalu betul (kekal dibantu, 0 mata), dan betul cubaan pertama. Skor sama dengan jangkaan peraturan (98).
- Jawapan daripada kunci Petak Jawapan diterima oleh penyemak modul; jawapan salah ditolak dan dikira.
- Ralat konsol 0. Semua permintaan http/https disekat; satu-satunya cubaan ialah semakan sesi `pengawal.js`, dan halaman
  tetap berfungsi tanpanya.
- EN: tiada teks BM tertinggal dalam soalan.
- 320/360/390 px: tiada tatal mendatar, butang ≥ 44 px.
- Butang Mod Permainan kelihatan (BM dan EN) dan membuka `permainan.html`.

### Ralat / perkara diketahui
- Laluan "Tunjukkan penyelesaian" tidak wujud dalam T4: lapisan bantuan menggantikannya dengan Petak Jawapan. Selepas Petak
  Jawapan, kawalan soalan ditutup (reka bentuk modul), jadi permainan papar "Teruskan" dan rekod soalan sebagai dibantu.
- Pada 320 px, ikon bunyi bar atas peta pulau bertindih dengan logo. Ini wujud sebelum perubahan ini (bukan regresi).
- Belum diuji pada telefon sebenar dan dengan Service Worker berdaftar melalui GitHub Pages (ujian guna `file://`).

### Langkah seterusnya
Selesai. Lihat bahagian 9 (Bab 3).

---

## 9. Status Fasa 2: T4 Bab 3 (17 Dis 2026)

Cawangan `permainan/t4-bab03` (daripada main selepas PR #1). **Siap, digabungkan ke main (PR #2, 17 Dis 2026).**

### Apa yang dibina
- `bab/bab03.js`: **Mahkamah Logik** (⚖️).
  - **Fasa 1 Kad Pantas**: SP 3.1.1 hingga 3.1.6, 2 kad setiap SP (12 kad). Soalan dipaparkan sebagai kad; soalan dua
    pilihan (Benar/Palsu) dipaparkan sebagai dua butang besar bersebelahan.
  - **Fasa 2 Misi Berperingkat**: SP 3.2.1 hingga 3.2.5, 5 peringkat, 3 soalan setiap peringkat. Peringkat lulus jika
    sekurang-kurangnya 2 soalan dijawab betul tanpa Petak Jawapan. Soalan dua pilihan hanya dikira jika betul pada cubaan
    pertama (jika tidak, menekan kedua-dua butang sentiasa membuka peringkat). Jika gagal: keputusan cubaan itu dibatalkan
    (mata, betul pertama, titik trek) dan peringkat dimulakan semula dengan soalan baharu, atau murid boleh ke modul.
  - Kod SP dan nama modul diambil daripada pelancar bab dalam `index.html` (tidak ditaip semula; EN ikut kamus modul).
- `enjin.js` (dikongsi): mod umum pusingan `kad` / `misi` / `pusingan` (Bab 2), bilangan soalan bagi setiap pusingan,
  teks khusus bab (`teks.mula`, `teks.tamat`), trek padat untuk banyak pusingan dengan garis sempadan fasa, baris
  "Peringkat diulang" dalam keputusan, panel tindih boleh ditatal (keputusan 11 SP pada 320 px).
- **Peraturan mata baharu (untuk semakan guru):** soalan **dua pilihan**, betul selepas salah = **0 mata** (sebelum ini +4),
  kerana selepas satu salah jawapan betul sudah pasti. Peraturan ini juga terpakai pada Bab 2 (soalan dua pilihan sahaja).
- `jambatan.js`: rupa kad (CSS sahaja), bilangan pilihan dihantar kepada enjin. Soalan tetap dipaparkan oleh U.choice/U.num modul.
- `bina.mjs`: `BAB = [2, 3]`, `sw.js` VERSI `t4-pwa-12-permainan` (telefon yang memasang PWA menerima `permainan.html` baharu).
  `index.html` tidak berubah dalam PR ini.
- `uji/uji.mjs` diumumkan untuk semua bab: kunci simpanan dan bilangan modul daripada konfigurasi, laluan gagal peringkat,
  peraturan dua pilihan, kata BM Bab 3, teks diambil nod demi nod. `uji/diketahui.json`: sisa terjemahan modul asal.
- `HG_UJI.muatModul(bab, modul)`: muat satu modul terus (untuk imbasan terjemahan setiap penjana).

### Liputan soalan
- 72 penjana (modul 1 hingga 11) didaftarkan. Kad Pantas: 7, 7, 7, 6, 6, 7 penjana, 2 setiap main: **4 kali main**
  meliputi semuanya. Misi: 7, 6, 7, 6, 6 penjana, 3 setiap main: 3 kali main (cuba semula peringkat menggunakan penjana seterusnya).
- Perbezaan dengan modul asal (kekal dalam modul sahaja):
  - **SP 3.2.6 (modul 12, Penyelesaian masalah, 6 penjana jawapan nombor)**: tidak dimasukkan, seperti dalam pelan.
  - Tangga langkah berpandu dalam 5 misi: 3.1.4 M1 (implikasi), 3.1.5 M1 (akas, songsangan, kontrapositif), 3.2.2 M1
    (sah dan munasabah), 3.2.4 M1 (hujah induktif kuat atau lemah), 3.2.5 M1 (kesimpulan daripada pola nombor).
    Konsep yang sama diuji melalui penjana Cabaran SP yang sama, tanpa langkah berpandu.
  - Kad tip modul dan penjelajah.

### Keputusan ujian (semua LULUS)
- `uji.mjs 3 3`: 3 kali main BM + 1 EN, 27/27 soalan sah (30 dijawab). Diuji: salah lalu betul, dua pilihan salah lalu
  betul (0 mata), dua kali salah (nombor), Petak Jawapan, Petak Jawapan lalu soalan serupa (kekal dibantu), **peringkat
  gagal lalu cuba semula** (mata dibatalkan), betul cubaan pertama. Satu main tambahan dengan kursor modul 7 = 1 memastikan
  soalan dua pilihan "salah lalu betul" tidak dikira untuk gerbang peringkat. Skor = jangkaan. Ralat konsol 0, internet disekat.
- 320/360/390 px: tiada tatal mendatar, butang ≥ 44 px. Tangkapan skrin disemak (kad, kad dua pilihan, fasa, gagal, keputusan).
- Regresi `uji.mjs 2 3` (Bab 2): LULUS.
- Imbasan EN setiap penjana (10 sampel setiap penjana, 720 soalan Bab 3; 162 soalan Bab 2): tiada ralat.

### Ralat / perkara diketahui
- **Sisa terjemahan EN dalam modul asal Bab 3.** Disahkan dengan membuka `index.html` sendiri dalam EN (Playwright, modul 1, 2, 5, 7, 8):
  teks yang sama dipaparkan oleh modul. Kamus `hapt-src` ada entri seperti "Akas" → "Converse", tetapi entri itu tidak
  terpakai pada teks yang dijana oleh penjana soalan:
  - "poligon" dalam "All poligon have ..." (SP 3.1.1, 3.1.2);
  - "akas / songsangan / kontrapositif" dalam "Determine the truth value of the akas below" dan pilihan "Akas / Songsangan /
    Kontrapositif" (SP 3.1.5);
  - "(deduktif)" / "(induktif)" dalam "The following sentences form an argument (deduktif)." (SP 3.2.1);
  - pilihan dan penyelesaian "Sah" (Valid) (SP 3.2.2).
  - Juga tatabahasa EN janggal (bukan BM): "Some a prime number are even numbers", "All multiples of 4 is a multiple of 8".
  Pada masa itu tidak dibaiki kerana modul siap tidak diubah tanpa arahan guru. **Kemudian dibaiki atas arahan guru (PR #4,
  bahagian 11).**
- Belum diuji pada telefon sebenar.

### Langkah seterusnya
1. Selesai: PR #2 digabungkan. Peraturan dua pilihan = 0 mata kekal (digabungkan bersama PR).
2. Selesai: sisa terjemahan modul Bab 3 dibaiki atas arahan guru (PR #4, lihat bahagian 11).

---

## 10. Status Fasa 2: T4 Bab 1 (17 Dis 2026)

Cawangan `permainan/t4-bab01-v2` (dibina semula di atas main selepas PR #4; menggantikan PR #3 yang dibuka daripada
`permainan/t4-bab01`). **Siap, digabungkan ke main (PR #5, 17 Dis 2026). PR #3 ditutup tanpa digabungkan.**

### Apa yang dibina
- `bab/bab01.js`: **Pendakian Parabola** (🧗), mod Misi Berperingkat sahaja.
  - 8 peringkat menurut tertib SP 1.1.1 hingga 1.1.8, 3 soalan setiap peringkat, lulus 2 (tanpa Petak Jawapan; soalan dua
    pilihan hanya dikira jika betul pada cubaan pertama).
  - **Bos "Cabaran Puncak"** (🚩): 4 soalan daripada 4 SP berlainan (bergilir merentas main), **penjana Cabaran modul
    sahaja**, guna bingkai modul yang sudah dimuat (tiada muatan baharu). Lulus **3 daripada 4**. Kursor bos berasingan
    (`rotBos`, `rotBosG`), jadi giliran soalan peringkat biasa tidak terjejas.
- `enjin.js`: sokongan pusingan bos (bingkai berbilang dalam satu pusingan, `P.M` ditetapkan bagi setiap soalan),
  syarat lulus bagi setiap pusingan (`lulus`), label "Fasa 2" hanya dipaparkan jika bab ada lebih daripada satu fasa,
  rentetan diputuskan apabila peringkat gagal dan rentetan terpanjang tidak mengira cubaan yang dibatalkan.
  **Kesan pada bab yang sudah digabungkan:** peraturan rentetan ini juga terpakai pada Bab 3 (Misi Berperingkat). Label
  "Fasa 2" dalam Bab 3 tidak berubah (Bab 3 ada dua fasa). Bab 2 tidak terjejas.
- `bina.mjs`: `BAB = [1, 2, 3]`, `sw.js` VERSI `t4-pwa-15-permainan` (selepas PR #4 yang menggunakan 14). `index.html` tidak berubah.
- `uji/uji.mjs`: peringkat yang sengaja digagalkan ditetapkan bagi setiap bab (modul 7 bagi Bab 1 dan Bab 3), laluan bos
  (satu salah), semakan rentetan terpanjang, kata BM Bab 1.

### Liputan soalan
- 52 penjana (modul 1 hingga 8: 6, 7, 7, 7, 7, 6, 6, 6) didaftarkan. 3 setiap main: **3 kali main** meliputi semuanya
  (cuba semula peringkat menggunakan penjana seterusnya; bos menggunakan kursor sendiri).
- Perbezaan dengan modul asal (kekal dalam modul sahaja):
  - Tangga langkah berpandu dalam 6 misi: 1.1.1 M2 (nilai a, b dan c), 1.1.3 M1 (titik maksimum/minimum dan paksi
    simetri), 1.1.4 M1 (bina fungsi kuadratik daripada situasi), 1.1.6 M1 (kaedah pemfaktoran), 1.1.7 M1 (melakar graf),
    1.1.8 M1 (penyelesaian masalah). Konsep yang sama diuji melalui penjana Cabaran SP yang sama, tanpa langkah berpandu.
  - **Kemahiran melakar graf (1.1.7 M1) tidak dilatih dalam permainan.** Permainan hanya memadankan lakaran dengan fungsi
    dan bertanya pintasan/koordinat.
  - Penjelajah interaktif (gelangsar a, b, c dalam 1.1.3; graf dalam 1.1.2 dan 1.1.5) dan kad tip modul.

### Keputusan ujian
- `uji.mjs 1 2`: 2 kali main BM + 1 EN + 1 main gerbang (kursor modul 7 = 4: soalan dua pilihan dalam peringkat yang
  digagalkan), 28/28 soalan sah setiap main. Diuji: salah lalu betul, dua pilihan (0 mata), dua kali salah (nombor),
  Petak Jawapan, Petak Jawapan lalu soalan serupa, peringkat 7 gagal lalu cuba semula, bos dengan satu salah, betul
  cubaan pertama. Skor = jangkaan; rentetan terpanjang ≤ betul cubaan pertama.
- Main khas **bos gagal**: cubaan pertama bos 2/4 (dua Petak Jawapan) → gagal → cuba semula. Disahkan: skor dan betul
  cubaan pertama kembali kepada nilai sebelum bos, cubaan bertambah, cubaan semula menggunakan SP lain, bingkai yang
  dipaparkan sentiasa bingkai soalan semasa, main tamat dengan 28 soalan sah. Ralat konsol 0, internet disekat.
- Soalan bergraf pada 320 px (rajah anak panah 1.1.2, graf 1.1.5, pilihan lakaran 1.1.7): tiada tatal ke tepi, tiada
  SVG keluar skrin; tangkapan skrin disemak.
- Imbasan EN setiap penjana Bab 1 (10 sampel, 520 soalan, termasuk label SVG): **tiada sisa BM**.
- Regresi selepas perubahan enjin: `uji.mjs 3 3` (Bab 3, termasuk main gerbang) dan `uji.mjs 2 2` (Bab 2): semua LULUS.
- Selepas dibina semula di atas main (termasuk PR #4): `uji.mjs 2 2`, `uji.mjs 3 3` dan `uji.mjs 1 2` (BM dan EN): semua LULUS.
  Bab 3 EN kini tiada sisa BM (senarai DIKETAHUI kosong).

### Ralat / perkara diketahui
- Belum diuji pada telefon sebenar.
- Saiz dan syarat bos (4 soalan, lulus 3) dipilih oleh Claude: untuk semakan guru.

### Langkah seterusnya
1. Selesai: PR #5 digabungkan.
2. Selepas digabungkan: Bab 4 (Lorek Venn). **Penjana rantau baharu**: contoh soalan dan jawapan dihantar kepada guru
   untuk disahkan SEBELUM PR (keputusan guru 10).

---

## 11. Pembaikan terjemahan EN modul Bab 3 (17 Dis 2026)

Cawangan `modul/t4-bab03-terjemahan-en` (daripada main). Atas arahan guru: "baiki perkataan BM yang tertinggal".
**Digabungkan ke main (PR #4, 17 Dis 2026).**

- Hanya kamus terjemahan `hapt-src` dalam `index.html` diubah (bab 3). Kod modul dan versi BM tidak berubah
  (tampalan hanya digunakan apabila bahasa EN).
  - Kamus: "Sah" → "Valid", "poligon" → "polygons".
  - Tampalan templat kod: `(ded ? 'deduktif' : 'induktif')` → deductive/inductive; `FNAME` (akas, songsangan,
    kontrapositif, implikasi asal) → converse, inverse, contrapositive, the original implication. Pilihan jawapan
    "Converse / Inverse / Contrapositive" terhasil daripada FNAME yang sama.
- `sw.js` VERSI `t4-pwa-14-permainan`; `permainan.html` dibina semula (kamus yang sama).
- Ujian: `uji/diketahui.json` dikosongkan; invarian membenarkan perubahan kamus `hapt-src` sahaja.
  - Imbasan EN 720 soalan Bab 3 (semua penjana): tiada sisa BM. Modul sebenar dalam `index.html` (modul 1, 2, 5,
    7, 8; 4 sampel setiap satu): tiada sisa. `uji.mjs 3 2` dan `uji.mjs 2 2`: semua LULUS.
- Bertindih dengan PR #3 (Bab 1) pada fail jana. Selepas PR #4 digabungkan, Bab 1 dibina semula di atas main dalam
  cawangan `permainan/t4-bab01-v2` (lihat bahagian 10).

---

## 12. Status semasa (17 Dis 2026, selepas PR #5)

- main = `1e9e487` (Merge PR #5). Permainan T4: Bab 1, 2 dan 3. `sw.js` VERSI `t4-pwa-15-permainan`.
- Ujian penuh pada main (BM dan EN, 320/360/390 px, internet disekat), semua LULUS, ralat konsol 0:
  - `uji.mjs 1 2`: 79 semakan (termasuk main gerbang dan bos gagal).
  - `uji.mjs 2 2`: 43 semakan.
  - `uji.mjs 3 3`: 72 semakan (EN tanpa sisa BM selepas PR #4).

### Bab 4 (Lorek Venn): menunggu pengesahan guru
- **Permainan belum dibina.** Contoh soalan dan jawapan, jenis soalan baharu (ketik rantau Venn) dan cadangan bentuk
  permainan dihantar kepada guru dalam fail berasingan `bab4_contoh_soalan.md` (di luar repo, tidak di-commit).
- Penemuan: modul Bab 4 sudah ada alat lorek interaktif sendiri (`K.vshade`, misi "Lorek ..." dalam SP 4.1.1, 4.1.2,
  4.2.1, 4.2.2, 4.3.1, 4.3.2) dengan penyemak `K.vregions`. Jenis soalan baharu dalam permainan ialah alat itu sebagai
  satu soalan permainan. Ungkapan dan jawapan diambil daripada kumpulan ungkapan modul sendiri (tiada kandungan baharu).

### Langkah seterusnya
1. Guru mengesahkan (atau membetulkan) contoh dalam `bab4_contoh_soalan.md` dan menjawab soalan dalam bahagian akhirnya.
2. Selepas disahkan: cawangan `permainan/t4-bab04` daripada main, bina, uji, PR.

---

## 13. Status Fasa 2: T4 Bab 4 (22 Dis 2026)

Cawangan `permainan/t4-bab04` (daripada main `685a5b0`). **Siap, digabungkan ke main (PR #6, 22 Dis 2026).**

### Keputusan guru (22 Dis 2026: "sah" bagi `bab4_contoh_soalan.md`)
| # | Soalan dalam bahagian 6 | Dilaksanakan |
|---|---|---|
| 1 | Jawapan nombor kawasan | Disahkan. Permainan tidak menyimpan jawapan sendiri: penyemak modul `K.vregions` digunakan |
| 2 | Tiada markah separa | Lorekan mesti tepat |
| 3 | Mesej selepas salah | **Dikekalkan seperti modul** (bilangan kawasan tertinggal/berlebihan). Pilihan tanpa perubahan; boleh ditukar |
| 4 | Semakan kosong | Tidak dikira sebagai cubaan (rentetan, petunjuk dan "Tunjukkan jawapan" tidak terjejas) |
| 5 | Ungkapan berulang SP 4.3.2 | **Dikekalkan seperti modul.** Pilihan tanpa perubahan; boleh ditukar |
| 6 | Bentuk permainan | 1 lorek + 2 Cabaran setiap peringkat; bos 2 lorek + 2 Cabaran, lulus 3 |
| 7 | "Padam" → "Delete" | **Tidak diubah.** Entri "Padam" berada dalam kamus dikongsi `kit`, juga dipakai oleh butang padam papan nombor (di situ "Delete" betul). Pembaikan perlu entri khusus Bab 4 dalam `index.html` dan arahan guru |

### Apa yang dibina
- `bab/bab04.js`: **Lorek Venn** (🖍️), Misi Berperingkat: 9 peringkat (SP 4.1.1–4.3.3), 3 soalan setiap peringkat, lulus 2.
  `lorek: 1` pada modul 1, 2, 4, 5, 7, 8 (soalan pertama peringkat ialah soalan lorek). Modul 3, 6, 9: 3 soalan Cabaran.
  Bos **Cabaran Venn** (🚩): 4 soalan daripada 4 SP berlainan (lorek, Cabaran, lorek, Cabaran), lulus 3.
- Soalan lorek = **misi "Lorek" modul itu sendiri**. Cangkuk baharu dalam `enjin.js` (CANGKUK) pada `function shadeMission(m, pick, hint) {`
  mendaftarkan `ask()` misi itu; `jambatan.js` memindahkan kad soalan (`#mNQ`) dan alat lorek (`#mNShade`) ke pentas lalu
  memanggil `ask()`. Ungkapan, rajah, penyemak, mesej salah, petunjuk (cubaan ke-2) dan "Tunjukkan jawapan" (cubaan ke-3) ialah kod
  modul yang sudah diterjemah. Cangkuk kedua pada `K.vshade = function (cfg) {` membolehkan jambatan membaca keputusan `onCheck`.
  Semakan kosong dipintas (fasa tangkap) dengan mesej modul sendiri ("Belum ada kawasan dilorek." / EN daripada sumber modul).
- Mata soalan lorek: betul semakan pertama 10 (+5 rentetan), betul selepas salah 4, "Tunjukkan jawapan" 0 (didedah, tidak dikira untuk lulus).
- `enjin.js`: `pilihSoalan` mengasingkan penjana lorek (kursor `rot` hanya bagi penjana lain, jadi Bab 1–3 tidak berubah);
  `pilihBos` menyokong `lorek` (kursor `rotBosL`, semua soalan daripada modul berlainan); teks bos khusus bab (`teks.bos`, `teks.bosD`);
  rekod soalan menanda `lorek`.
- `bina.mjs`: `BAB = [1, 2, 3, 4]`, VERSI 1.3.0, `sw.js` VERSI `t4-pwa-16-permainan`; binaan gagal jika titik cangkuk lorek tiada.
  `index.html` tidak berubah.
- `uji/uji.mjs`: jawapan soalan lorek (betul, salah lalu betul, dua kali salah dengan petunjuk, tiga kali salah lalu "Tunjukkan
  jawapan", semakan kosong sebelum setiap jawapan betul), semakan bos (SP berlainan, 2 lorek), kata BM Bab 4, saiz butang dalam soalan.

### Liputan soalan
- Penjana bukan lorek: modul 1: 7, 2: 5, 3: 6, 4: 6, 5: 5, 6: 6, 7: 5, 8: 6, 9: 6. Peringkat lorek mengambil 2 setiap main,
  peringkat masalah 3 setiap main: **4 kali main** meliputi semuanya (modul 1 perlu 4; yang lain 3 atau kurang) (cuba semula peringkat menggunakan penjana seterusnya).
- Soalan lorek: semua ungkapan dalam kumpulan ungkapan modul (rawak setiap kali, seperti modul).
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu, kad tip dan penjelajah. Soalan lorek tiada
  "💡 Saya tersangkut" kerana misi Lorek modul juga tiada; bantuan ialah petunjuk dan "Tunjukkan jawapan" modul.

### Keputusan ujian (semua LULUS)
- `uji.mjs 4 2`: 2 kali main BM + 1 EN + 1 main bos gagal, 31/31 soalan sah setiap main (8 lorek). Skor = jangkaan.
  Peringkat 7 gagal lalu cuba semula; bos gagal lalu cuba semula dengan SP lain (cubaan 1 modul 1,3,2,4; cubaan 2 modul 4,6,5,7).
  Ralat konsol 0, internet disekat, EN tiada sisa BM.
- 320/360/390 px: tiada tatal mendatar, butang ≥ 44 px (termasuk butang kawasan dan "Semak lorekan").
- Regresi selepas perubahan enjin: `uji.mjs 1 2`, `uji.mjs 2 2`, `uji.mjs 3 3`: semua LULUS.
- Bab 4 tiada soalan dua pilihan (imbasan semua penjana), jadi main gerbang dua pilihan tidak diperlukan.

### Ralat / perkara diketahui
- Butang "Padam" dalam EN dipaparkan "Delete" (soalan guru 7, tidak diubah; lihat jadual di atas).
- Belum diuji pada telefon sebenar.

### Langkah seterusnya
1. Guru menyemak dan menggabungkan PR.
2. Selepas digabungkan: Bab 5 (Peta Rangkaian) dalam `permainan/t4-bab05`.

---

## 14. Status Fasa 2: T4 Bab 5 (22 Dis 2026)

Cawangan `permainan/t4-bab05` (daripada main `6acdb9f`, selepas PR #6). **Siap, digabungkan ke main (PR #7, 22 Dis 2026).**

### Apa yang dibina
- `bab/bab05.js`: **Peta Rangkaian** (🧭), Misi Berperingkat sahaja, seperti Bab 1.
  - 5 peringkat menurut tertib SP 5.1.1 hingga 5.1.5 (graf dan rangkaian; graf terarah dan berpemberat; subgraf dan pokok;
    mewakilkan maklumat sebagai rangkaian; masalah rangkaian), 3 soalan setiap peringkat, lulus 2.
  - Bos **Hab Pusat** (🚩): 4 soalan Cabaran daripada 4 SP berlainan, lulus 3 (bentuk sama dengan Bab 1).
  - Semua soalan ialah penjana modul sedia ada. **Tiada penjana baharu**, jadi tiada contoh soalan perlu disahkan dahulu
    (keputusan guru 10 hanya untuk penjana baharu).
- `enjin.js` dan `jambatan.js` tidak diubah.
- `bina.mjs`: `BAB = [1, 2, 3, 4, 5]`, VERSI 1.4.0, `sw.js` VERSI `t4-pwa-17-permainan`. `index.html` tidak berubah.
- `uji/uji.mjs`: Bab 5 ada bos dan main gerbang dua pilihan (modul 1, kursor 4: soalan 2 ialah Benar/Palsu); kata BM Bab 5.

### Liputan soalan
- 35 penjana (modul 1 hingga 5: 8, 7, 7, 7, 6). 3 setiap main: **3 kali main** meliputi semuanya (cuba semula peringkat
  menggunakan penjana seterusnya; bos menggunakan kursor sendiri).
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu, kad tip dan penjelajah interaktif modul.

### Keputusan ujian (semua LULUS)
- `uji.mjs 5 3`: 3 kali main BM + 1 EN + main gerbang + main bos gagal, 19/19 soalan sah setiap main. Skor = jangkaan.
  Peringkat 1 gagal lalu cuba semula; soalan dua pilihan salah lalu betul = 0 mata dan tidak dikira untuk lulus; bos gagal
  lalu cuba semula dengan SP lain (cubaan 1 modul 1,2,3,4; cubaan 2 modul 5,1,2,3). Ralat konsol 0, internet disekat.
- Imbasan setiap penjana dalam EN pada 320 px (10 sampel, 350 soalan): tiada sisa BM, tiada rajah graf keluar skrin, ralat 0.
- 320/360/390 px: tiada tatal mendatar, butang ≥ 44 px.

### Ralat / perkara diketahui
- Belum diuji pada telefon sebenar.
- Bos (4 soalan, lulus 3) dipilih oleh Claude mengikut Bab 1: untuk semakan guru.

### Langkah seterusnya
1. Guru menyemak dan menggabungkan PR.
2. Selepas digabungkan: Bab 6 (Kawal Rantau) dalam `permainan/t4-bab06`.

---

## 15. Status Fasa 2: T4 Bab 6 (22 Dis 2026)

Cawangan `permainan/t4-bab06` (daripada main `cdbca2c`, selepas PR #7). **Siap, digabungkan ke main (PR #8, 22 Dis 2026).**

### Apa yang dibina
- `bab/bab06.js`: **Kawal Rantau** (🗺️), mengikut pelan bahagian 3 (Kad Pantas, kemudian Misi Berperingkat).
  - **Fasa 1 Kad Pantas**: SP 6.1.2 (titik dan rantau) dan SP 6.2.2 (titik dan rantau sistem), 3 kad setiap SP.
    Soalan "pernyataan manakah benar bagi titik P" (2–3 pilihan) sesuai untuk keputusan pantas.
  - **Fasa 2 Misi Berperingkat**: SP 6.1.1, 6.1.3, 6.2.1, 6.2.3, 6.2.4 menurut tertib, 3 soalan setiap peringkat, lulus 2.
  - Bos **Kawal Penuh** (🚩): 4 soalan Cabaran daripada SP berlainan, lulus 3 (sama dengan Bab 1, 4, 5).
  - Semua soalan ialah penjana modul sedia ada. **Tiada penjana baharu.**
  - Kesan susunan: SP 6.1.2 dan 6.2.2 dimainkan sebelum SP 6.1.1 (fasa kad dahulu, seperti Bab 3). Untuk semakan guru.
- `jambatan.js` (dikongsi): **pembaikan paparan Kad Pantas.** Pilihan jawapan panjang (cth. "P memuaskan y < −2x + 1
  (rantau bawah)") terkeluar skrin pada 320 dan 360 px kerana fon kad lebih besar dan ungkapan tidak boleh dibalut. Kini
  teks pilihan dalam kad dibalut. Kesan pada Bab 3 (Kad Pantas): pilihan panjang dibalut; regresi Bab 3 LULUS.
- `bina.mjs`: `BAB = [1, 2, 3, 4, 5, 6]`, VERSI 1.5.0, `sw.js` VERSI `t4-pwa-18-permainan`. `index.html` tidak berubah.
- `uji/uji.mjs`:
  - Bab 6: peringkat 7 digagalkan, main gerbang dua pilihan (modul 7, kursor 3), bos, kata BM Bab 6.
  - **Ujian dikukuhkan** (soalan rawak menyebabkan kegagalan palsu dalam Bab 5): jawapan yang tidak dikira (Petak Jawapan,
    salah pada soalan dua pilihan) dihadkan supaya peringkat yang tidak dirancang gagal masih boleh lulus; semakan dua pilihan
    dan bos-salah dicatat hanya apabila benar-benar diuji.
- `uji/diketahui.json`: **sisa BM dalam modul asal Bab 2** (dikesan apabila kata Bab 5 "kereta" ditambah):
  soalan peratusan EN "200 pupils were asked how they get to school: 40% kereta and 10% berbasikal ...". Modul tidak diubah.

### Liputan soalan
- 46 penjana (modul 1 hingga 7: 7, 6, 8, 6, 7, 6, 6). Kad 3 setiap main, misi 3 setiap main: **3 kali main** meliputi semuanya.
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu, kad tip dan penjelajah interaktif.

### Keputusan ujian (semua LULUS, diulang dua kali)
- `uji.mjs 6 3`: 3 kali main BM + 1 EN + main gerbang + main bos gagal, 25/25 soalan sah setiap main, skor = jangkaan,
  ralat konsol 0, internet disekat, EN tiada sisa BM.
- Imbasan setiap penjana (10 sampel, 460 soalan) dalam gaya kad pada 320/360/390 px: tiada limpahan selepas pembaikan
  (sebelum: 14 soalan SP 6.1.2 terkeluar skrin pada 320 dan 360 px). EN 320 px: tiada sisa BM.
- Regresi: `uji.mjs 1 2`, `2 2`, `3 3`, `4 2`, `5 3`: LULUS.

### Ralat / perkara diketahui
- Sisa BM Bab 2 ("kereta", "berbasikal") dalam modul asal: boleh dibaiki dalam kamus seperti PR #4 jika guru mengarahkan.
- Belum diuji pada telefon sebenar.

### Langkah seterusnya
1. Guru menyemak dan menggabungkan PR.
2. Selepas digabungkan: Bab 7 (Perlumbaan Perjalanan) dalam `permainan/t4-bab07`.

---

## 16. Status Fasa 2: T4 Bab 7 (22 Dis 2026)

Cawangan `permainan/t4-bab07` (daripada main `985fee1`, selepas PR #8). **Siap, digabungkan ke main (PR #9, 22 Dis 2026).**

### Apa yang dibina
- `bab/bab07.js`: **Perlumbaan Perjalanan** (🏎️), mod Perlumbaan seperti Bab 2 (tiada gerbang peringkat, tiada bos).
  7 pusingan menurut tertib SP 7.1.1 hingga 7.2.4 (graf jarak-masa, kemudian graf laju-masa), 3 soalan setiap pusingan
  (21 soalan). Bintang ikut nisbah yang sama dengan bab lain (4/8/11 daripada 12, diskala kepada 21).
- Semua soalan ialah penjana modul sedia ada. **Tiada penjana baharu.** `enjin.js` dan `jambatan.js` tidak diubah.
- `bina.mjs`: `BAB = [1, ..., 7]`, VERSI 1.6.0, `sw.js` VERSI `t4-pwa-19-permainan`. `index.html` tidak berubah.
- `uji/uji.mjs`: kata BM Bab 7. `uji/diketahui.json`: sisa terjemahan modul asal Bab 7 (di bawah).

### Liputan soalan
- 45 penjana (modul 1 hingga 7: 6, 7, 6, 6, 6, 8, 6). 3 setiap pusingan: **3 kali main** meliputi semuanya.
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu, kad tip, penjelajah graf interaktif dan
  aktiviti melukis graf. **Kemahiran melukis graf (SP 7.1.1, 7.2.1) tidak dilatih dalam permainan**: permainan memadankan
  graf dengan situasi/persamaan dan bertanya nilai daripada graf.

### Keputusan ujian (semua LULUS)
- `uji.mjs 7 3`: 3 kali main BM + 1 EN, 21/21 soalan, skor = jangkaan (termasuk soalan dua pilihan salah lalu betul = 0
  mata), ralat konsol 0, internet disekat.
- Imbasan setiap penjana (10 sampel, 450 soalan) EN pada 320 px dan BM pada 360 px: tiada limpahan skrin, ralat 0.
- Regresi Bab 1 hingga 6: LULUS.

### Ralat / perkara diketahui
- **Sisa terjemahan dalam modul asal Bab 7.** Kamus `hapt-src` bab 7 mempunyai entri bercorak "BM|EN" (untuk padanan
  ungkapan dalam kod), dan dua daripadanya turut terkena label soalan yang dipaparkan:
  - SP 7.1.2 (laju purata): label "Laju purata|Average speed";
  - SP 7.2.3 (pecutan): label "Pecutan|Acceleration".
  Entri lain yang serupa ("Jumlah jarak", "Jumlah masa", "Cari nilai") tidak kelihatan dalam 450 soalan yang diimbas.
  Modul tidak diubah; boleh dibaiki dalam kamus seperti PR #4 jika guru mengarahkan.
- Sisa Bab 2 ("kereta", "berbasikal") masih menunggu arahan guru (bahagian 15).
- Belum diuji pada telefon sebenar.

### Langkah seterusnya
1. Guru menyemak dan menggabungkan PR.
2. Selepas digabungkan: Bab 8 (Detektif Data) dalam `permainan/t4-bab08`.

---

## 17. Status Fasa 2: T4 Bab 8 (22 Dis 2026)

Cawangan `permainan/t4-bab08` (daripada main `d4cf84e`, selepas PR #9). **Siap, digabungkan ke main (PR #10, 22 Dis 2026).**

### Apa yang dibina
- `bab/bab08.js`: **Detektif Data** (🕵️), Misi Berperingkat (pelan bahagian 3).
  - 8 peringkat menurut tertib SP 8.1.1 hingga 8.2.6; perbandingan dua set data (SP 8.2.5) dan penyelesaian masalah
    (SP 8.2.6) di peringkat akhir. 3 soalan setiap peringkat, lulus 2.
  - Bos **Kes Terakhir** (🚩): 4 soalan Cabaran daripada SP berlainan, lulus 3 (sama dengan Bab 1, 4, 5, 6).
  - Semua soalan ialah penjana modul sedia ada. **Tiada penjana baharu.**
- `jambatan.js` (dikongsi): **pembaikan limpahan skrin.** Senarai data panjang dalam ungkapan matematik modul
  (`.m`, tidak boleh dibalut), contohnya "Arranged: 22, 29, 29, 31, ... 69", terkeluar skrin pada 320 hingga 390 px
  (27 daripada 530 soalan pada 320 px). Kini hanya ungkapan yang melepasi kad dibenarkan dibalut; ungkapan pendek kekal
  satu baris. Ungkapan yang diikuti terus oleh teks tebal tanpa ruang ("...69</span><b>Choose...") diberi titik pecah
  baris `<wbr>`. Perubahan hanya pada paparan dalam permainan; modul tidak diubah. Regresi Bab 1 hingga 7 LULUS.
- `bina.mjs`: `BAB = [1, ..., 8]`, VERSI 1.7.0, `sw.js` VERSI `t4-pwa-20-permainan`. `index.html` tidak berubah.
- `uji/uji.mjs`: Bab 8 ada bos dan main gerbang dua pilihan (modul 1, kursor 1); kata BM Bab 8.

### Liputan soalan
- 53 penjana (modul 1 hingga 8: 7, 8, 6, 7, 6, 7, 6, 6). 3 setiap main: **3 kali main** meliputi semuanya.
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu (termasuk membina plot kotak langkah demi
  langkah), kad tip dan penjelajah.

### Keputusan ujian (semua LULUS)
- `uji.mjs 8 3`: 3 kali main BM + 1 EN + main gerbang + main bos gagal, 28/28 soalan sah setiap main, skor = jangkaan,
  ralat konsol 0, internet disekat, EN tiada sisa BM.
- Imbasan setiap penjana (10 sampel, 530 soalan) BM dan EN pada 320, 360 dan 390 px: tiada limpahan selepas pembaikan, ralat 0,
  EN tiada sisa BM (aksara "|" yang dijumpai ialah kekunci plot batang-dan-daun, contohnya "3 | 0 means 30").
- Regresi Bab 1 hingga 7 dan imbasan Kad Pantas Bab 6: LULUS.

### Ralat / perkara diketahui
- **Modul asal SP 8.2.3:** tiada ruang antara senarai data tersusun dan arahan, contohnya "... 68, 69Choose the correct box
  plot" (BM: "...69Pilih plot kotak yang betul"). Kini tidak lagi terkeluar skrin, tetapi teks masih bercantum. Pembaikan
  memerlukan perubahan modul (arahan guru).
- Sisa terjemahan Bab 2 dan Bab 7 masih menunggu arahan guru (bahagian 15 dan 16).
- Belum diuji pada telefon sebenar.

### Langkah seterusnya
1. Selesai: PR #10 digabungkan (22 Dis 2026).
2. Bab 9 (Pokok Peluang): lihat bahagian 18.

---

## 18. Status selepas PR #10 (22 Dis 2026)

### Status PR
- **PR #10 (Bab 8, Detektif Data): digabungkan** ke main pada 22 Dis 2026 (main `ad0a221`).
- main kini mengandungi permainan Bab 1 hingga Bab 8. `permainan.html` VERSI 1.7.0, `sw.js` VERSI `t4-pwa-20-permainan`.
- `index.html` sama dengan modul asal kecuali butang Mod Permainan dan pembaikan kamus Bab 3 (PR #4).

| Bab | PR | Cawangan |
|---|---|---|
| 1 | #5 (digabungkan; #3 ditutup) | `permainan/t4-bab01-v2` |
| 2 | #1 (digabungkan) | `permainan/t4-bab02` |
| 3 | #2 (digabungkan), pembaikan EN #4 | `permainan/t4-bab03`, `modul/t4-bab03-terjemahan-en` |
| 4 | #6 (digabungkan) | `permainan/t4-bab04` |
| 5 | #7 (digabungkan) | `permainan/t4-bab05` |
| 6 | #8 (digabungkan) | `permainan/t4-bab06` |
| 7 | #9 (digabungkan) | `permainan/t4-bab07` |
| 8 | #10 (digabungkan) | `permainan/t4-bab08` |
| 9 | #12 (digabungkan) | `permainan/t4-bab09` |
| 10 | #13 (digabungkan) | `permainan/t4-bab10` |

### Isu modul asal (dibaiki 22 Dis 2026, lihat bahagian 21)
Jadual di bawah ialah rekod asal isu. Keempat-empatnya telah dibaiki atas arahan guru.

| # | Bab / SP | Isu | Bahasa | Punca | Cadangan pembaikan |
|---|---|---|---|---|---|
| 1 | Bab 8, SP 8.2.3 (plot kotak) | Teks bercantum: "… 68, 69Choose the correct box plot" (BM: "…69Pilih plot kotak yang betul") | BM dan EN | Penjana soalan menulis `</span><b>` tanpa ruang atau baris baharu selepas senarai data tersusun | Tambah ruang atau `<br>` dalam penjana soalan modul 5 Bab 8. Sejak PR #10, teks tidak lagi terkeluar skrin dalam permainan, tetapi masih bercantum |
| 2 | Bab 2, SP 2.1.4 (penyelesaian masalah) | Kata BM dalam soalan EN: "200 pupils were asked how they get to school: 40% **kereta** and 25% **bas** …" (juga "berbasikal") | EN | Nama kategori pengangkutan dalam penjana peratusan tidak diterjemah oleh kamus `hapt-src` bab 2 | Tambah entri kamus (kereta → car, bas → bus, berbasikal → cycling), atau tampalan templat seperti PR #4 |
| 3 | Bab 7, SP 7.1.2 dan SP 7.2.3 | Label soalan EN: "**Laju purata\|Average speed**" dan "**Pecutan\|Acceleration**" | EN | Kamus `hapt-src` bab 7 mempunyai entri corak "BM\|EN" (untuk padanan ungkapan dalam kod) yang turut terkena label yang dipaparkan | Hadkan entri itu kepada kod padanan, atau tambah entri label yang lebih khusus ("Laju purata" pada label → "Average speed") |
| 4 | Bab 9, soalan kebarangkalian (Petak Jawapan) | Petak Jawapan memaparkan jawapan dibundarkan, contohnya "P = 0.1667", tetapi penyemak hanya menerima 0.1666665 hingga 0.1666668 atau pecahan setara. Petak input ditutup selepas Petak Jawapan, tetapi murid yang meniru format itu (0.1667) pada soalan serupa akan ditolak. Soalan berkenaan meminta "pecahan (contohnya 3/8) atau perpuluhan tepat" | BM dan EN | Kunci dipaparkan dengan 4 angka bererti, sedangkan toleransi penyemak ialah ±0% | Paparkan pecahan (1/6) dalam Petak Jawapan, atau terima perpuluhan yang dibundarkan. Paparan dan julat yang diterima disahkan dalam `index.html` sendiri (SP 9.2.2); penolakan nilai bundar diuji melalui permainan |

`diketahui.json` kini kosong (bahagian 21).

### Corak permainan setiap bab (pada main)
Peraturan mata yang sama dalam semua bab:
- Betul pada cubaan pertama: 10 mata. Rentetan 3 ke atas: +5.
- Betul selepas salah: 4 mata. Bagi soalan dua pilihan: 0 mata.
- Selepas Petak Jawapan atau "Tunjukkan jawapan": 0 mata (dibantu).

Syarat lulus dalam Misi Berperingkat: betul sekurang-kurangnya 2 daripada 3 tanpa bantuan. Soalan dua pilihan hanya dikira
jika betul pada cubaan pertama. Bos: betul 3 daripada 4, daripada SP berlainan. Peringkat atau bos yang gagal boleh dicuba
semula; keputusan cubaan yang gagal dibatalkan.

| Bab | Permainan | Mod | Susunan | Soalan setiap main | Penjana | Bos |
|---|---|---|---|---|---|---|
| 1 | 🧗 Pendakian Parabola | Misi Berperingkat | 8 peringkat (SP 1.1.1–1.1.8) × 3 | 28 | 52, guna semula | Cabaran Puncak |
| 2 | 🚤 Perlumbaan Penukar Asas | Perlumbaan | 4 pusingan (SP 2.1.1–2.1.4) × 3 | 12 | 27, guna semula | – |
| 3 | ⚖️ Mahkamah Logik | Kad Pantas, kemudian Misi | Kad SP 3.1.1–3.1.6 × 2; misi SP 3.2.1–3.2.5 × 3 | 27 | 72, guna semula (SP 3.2.6 kekal dalam modul) | – |
| 4 | 🖍️ Lorek Venn | Misi Berperingkat + soalan lorek | 9 peringkat (SP 4.1.1–4.3.3) × 3; soalan pertama 6 peringkat ialah lorek | 31 | 52 + misi Lorek modul (cangkuk `shadeMission`) | Cabaran Venn (2 lorek + 2 Cabaran) |
| 5 | 🧭 Peta Rangkaian | Misi Berperingkat | 5 peringkat (SP 5.1.1–5.1.5) × 3 | 19 | 35, guna semula | Hab Pusat |
| 6 | 🗺️ Kawal Rantau | Kad Pantas, kemudian Misi | Kad SP 6.1.2, 6.2.2 × 3; misi SP 6.1.1, 6.1.3, 6.2.1, 6.2.3, 6.2.4 × 3 | 25 | 46, guna semula | Kawal Penuh |
| 7 | 🏎️ Perlumbaan Perjalanan | Perlumbaan | 7 pusingan (SP 7.1.1–7.2.4) × 3 | 21 | 45, guna semula | – |
| 8 | 🕵️ Detektif Data | Misi Berperingkat | 8 peringkat (SP 8.1.1–8.2.6) × 3 | 28 | 53, guna semula | Kes Terakhir |
| 9 | 🌳 Pokok Peluang | Kad Pantas, kemudian Misi | Kad SP 9.2.1, 9.3.1 × 3; misi SP 9.1.1, 9.2.2, 9.2.3, 9.3.2, 9.3.3, 9.4.1 × 3 | 28 | 51, guna semula | Puncak Pokok |
| 10 | 💰 Misi Bajet Bulanan | Kad Pantas, kemudian Misi | Kad SP 10.1.1 × 6; misi SP 10.1.1, 10.1.2 × 3 | 16 | 14, guna semula | Bajet Akhir (2 setiap SP) |

Penjana bergilir merentas main (kursor disimpan dalam `localStorage` `T4-G-B0N`). Dengan itu, 3 hingga 4 kali main meliputi semua
penjana setiap bab. Konfigurasi setiap bab dalam `alat/permainan/bab/babNN.js`.

Perubahan dikongsi yang terkumpul dalam `jambatan.js`:
- Bab 4: soalan lorek (cangkuk `shadeMission` dan `K.vshade`); semakan tanpa lorekan tidak dikira.
- Bab 6: pilihan panjang dalam Kad Pantas dibalut.
- Bab 8: ungkapan matematik yang lebih lebar daripada kad dibalut, dan `<wbr>` dimasukkan selepas ungkapan yang melekat
  pada teks seterusnya.
- Bab 10: jadual yang lebih lebar daripada bekasnya dirapatkan; `_uji().tepat` (nilai jawapan tepat) untuk ujian sahaja.

### Cara ujian
Semua ujian dijalankan dengan Node, Playwright dan Microsoft Edge. Playwright dipasang di luar repo; tiada `package.json`
dikomit.

1. **Binaan:** `node alat/permainan/bina.mjs` (`--semak` untuk larian kering). Binaan gagal jika penanda kod modul atau titik
   cangkuk tiada.
2. **Ujian main penuh:** `HG_PW=<folder yang ada node_modules/playwright-core> node alat/permainan/uji/uji.mjs <bab> <bilangan main>`.
   Tetapkan `HG_FOTO=<folder>` supaya tangkapan skrin tidak ditulis ke dalam repo. Ujian ini menyemak:
   - Invarian: `index.html` sama dengan main kecuali jalur butang dan kamus `hapt-src`.
   - Main hingga tamat dalam BM (N kali) dan EN (sekali), dengan:
     - jawapan salah lalu betul, dua kali salah, Petak Jawapan, dan Petak Jawapan lalu soalan serupa;
     - soalan dua pilihan (0 mata);
     - peringkat gagal lalu cuba semula;
     - main gerbang dua pilihan;
     - main bos gagal;
     - bagi Bab 4: soalan lorek (betul, salah, "Tunjukkan jawapan", dan semakan kosong yang tidak dikira).
   - Skor mesti sama dengan pengiraan bebas mengikut peraturan.
   - Semua permintaan http/https disekat. Satu-satunya cubaan sambungan ialah semakan sesi `pengawal.js`.
   - Ralat konsol mesti 0.
   - EN: tiada kata BM (senarai `BM_KATA`) kecuali yang direkod dalam `diketahui.json`.
   - 320, 360 dan 390 px: tiada tatal mendatar, dan butang ≥ 44 px (termasuk butang dalam soalan).
   - Butang Mod Permainan dalam `index.html` kelihatan dan membuka permainan.
   - Ujian dikukuhkan terhadap kegagalan palsu akibat soalan rawak (had jawapan tidak dikira bagi setiap peringkat).
3. **Imbasan setiap penjana** (sebelum PR setiap bab): setiap penjana dipanggil 10 kali dalam BM dan EN pada 320, 360 dan
   390 px (dan dalam gaya kad bagi bab yang ada Kad Pantas). Imbasan menyemak sisa BM, aksara "|" yang kelihatan, limpahan
   skrin (termasuk SVG) dan ralat. Skrip imbasan ini ialah skrip sementara di luar repo, belum dikomit. Cadangan: pindahkan ke
   `alat/permainan/uji/imbas.mjs` dalam PR akan datang.
4. **Regresi:** setiap PR yang mengubah `enjin.js` atau `jambatan.js` menjalankan semula `uji.mjs` bagi semua bab yang sudah digabungkan.
5. **Belum diuji:** telefon sebenar, Safari iPhone, Service Worker melalui GitHub Pages, bunyi dan getaran.

### Langkah seterusnya
1. Bab 9 (Pokok Peluang 🌳): siap, lihat bahagian 19.
2. Bab 10: siap, lihat bahagian 20. Cabaran Campuran: lihat bahagian 22.
3. Selesai: pembaikan modul bagi empat isu di atas (bahagian 21).
4. Ujian pada telefon sebenar selepas GitHub Pages dikemas kini.

---

## 19. Status Fasa 2: T4 Bab 9 (22 Dis 2026)

Cawangan `permainan/t4-bab09` (daripada main `c13f69c`, selepas PR #11). **Siap, digabungkan ke main (PR #12, 22 Dis 2026; main `01eb5e3`).**

### Apa yang dibina
- `bab/bab09.js`: **Pokok Peluang** (🌳), mengikut pelan bahagian 3 (Kad Pantas, kemudian Misi Berperingkat).
  - **Fasa 1 Kad Pantas**: SP 9.2.1 (bersandar atau tak bersandar) dan SP 9.3.1 (saling eksklusif atau tidak), 3 kad
    setiap SP. Satu daripada 6 penjana SP 9.2.1 meminta jawapan nombor, jadi kad itu memaparkan petak nombor.
  - **Fasa 2 Misi Berperingkat**: SP 9.1.1, 9.2.2, 9.2.3, 9.3.2, 9.3.3, 9.4.1 menurut tertib, 3 soalan setiap peringkat, lulus 2.
  - Bos **Puncak Pokok** (🚩): 4 soalan Cabaran daripada SP berlainan, lulus 3.
  - Semua soalan ialah penjana modul sedia ada. **Tiada penjana baharu.** `enjin.js` dan `jambatan.js` tidak diubah.
  - **Untuk semakan guru:** SP 9.2.1 dan 9.3.1 dimainkan sebelum SP 9.1.1 (fasa kad dahulu, seperti Bab 3 dan 6).
- `bina.mjs`: `BAB = [1, ..., 9]`, VERSI 1.8.0, `sw.js` VERSI `t4-pwa-21-permainan`. `index.html` tidak berubah.
- `uji/uji.mjs`: Bab 9 ada bos dan main gerbang dua pilihan (modul 3, kursor 4); kata BM Bab 9; fungsi `pecahan`
  menukar kunci perpuluhan yang dibundarkan kepada pecahan (isu 4, bahagian 18).

### Liputan soalan
- 51 penjana (modul 1 hingga 8: 7, 6, 6, 6, 7, 6, 7, 6). 3 setiap main: **3 kali main** meliputi semuanya.
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu, kad tip dan penjelajah interaktif.
  Permainan tidak meminta murid melukis gambar rajah pokok sendiri.

### Keputusan ujian
- `uji.mjs 9 3`: 3 kali main BM + 1 EN + main gerbang + main bos gagal, 28/28 soalan sah setiap main, skor = jangkaan,
  ralat konsol 0, internet disekat, EN tiada sisa BM.
- Imbasan setiap penjana (20 sampel, 1 020 soalan) BM dan EN pada 320, 360 dan 390 px: tiada limpahan skrin, tiada "|",
  ralat 0, EN tiada sisa BM. Pada 360 px, setiap soalan nombor juga dijawab: kunci (sebagai pecahan jika dibundarkan)
  diterima dan jawapan salah ditolak.
- Tangkapan skrin 320 px disemak: gambar rajah pokok, Venn, jadual ruang sampel dan kad dua butang.
- Regresi (uji.mjs dikongsi berubah): Bab 1 (2 main), 2 (2), 3 (3), 4 (2), 5 (3), 6 (3), 7 (3), 8 (3): semua LULUS.

### Ralat / perkara diketahui
- Isu 4 (bahagian 18): Petak Jawapan memaparkan perpuluhan bundar yang tidak diterima oleh penyemak.
- Tulisan dalam gambar rajah pokok kecil pada skrin 320 px (rajah modul diskalakan).
- Untuk semakan guru (teks modul asal, "EN tiada sisa BM" di atas hanya meliputi senarai kata ujian): huruf singkatan BM kekal
  dalam EN, contohnya "red marbles (M)", "green marbles (H)", "yellow marbles (K)"; gambar pada syiling diterjemah sebagai "picture".
- Belum diuji: telefon sebenar, Safari iPhone, Service Worker melalui GitHub Pages, bunyi dan getaran.
- Label SP bos Bab 6 memaparkan "6.1.2–6.2.4" (sepatutnya bermula 6.1.1), kerana julat diambil daripada pusingan pertama
  dan Bab 6 bermula dengan kad SP 6.1.2. Ralat permainan yang kecil, belum dibaiki. Bab 9 menetapkan julatnya sendiri.

### Langkah seterusnya
1. Selesai: PR #12 digabungkan.
2. Bab 10: lihat bahagian 20.

---

## 20. Status Fasa 2: T4 Bab 10 (22 Dis 2026)

Cawangan `permainan/t4-bab10` (daripada main `01eb5e3`, selepas PR #12). **Siap, digabungkan ke main (PR #13, 22 Dis 2026; main `041d4fe`).**

### Apa yang dibina
- `bab/bab10.js`: **Misi Bajet Bulanan** (💰), mengikut pelan bahagian 3 (Kad Pantas, kemudian Misi Berperingkat).
  - **Fasa 1 Kad Pantas**: SP 10.1.1, 6 kad daripada penjana aneka pilihan (0, 3 dan 7 modul 1).
  - **Fasa 2 Misi Berperingkat**: SP 10.1.1 (penjana 1, 2, 4, 5, 6) dan SP 10.1.2, 3 soalan setiap peringkat, lulus 2.
  - Bos **Bajet Akhir** (🚩): 4 soalan Cabaran, lulus 3. **Untuk semakan guru:** bab ini hanya ada dua SP, jadi bos mengambil
    2 soalan daripada setiap SP (bab lain: 4 SP berlainan).
  - Semua soalan ialah penjana modul sedia ada. **Tiada penjana baharu.**
- `enjin.js`: pilihan `penjana` bagi setiap pusingan (hadkan penjana; Kad Pantas yang dihadkan mempunyai kursor `rotKad`),
  dan bos mengira setiap modul sekali sahaja. Bab 1 hingga 9 tidak menggunakan `penjana` dan tidak berubah.
- `jambatan.js`: jadual yang lebih lebar daripada bekasnya dirapatkan. Sebelum ini pada 320 px lajur "Sebenar (RM)" dalam
  jadual perbelanjaan terlindung di sebelah kanan. Paparan dalam permainan sahaja; modul tidak diubah.
- `bina.mjs`: `BAB = [1, ..., 10]`, VERSI 1.9.0, `sw.js` VERSI `t4-pwa-22-permainan`. `index.html` tidak berubah.
- `uji/uji.mjs`: Bab 10 (bos, main gerbang dua pilihan modul 2 kursor 4, kata BM); cubaan semula bos dibezakan mengikut penjana.

### Liputan soalan
- 14 penjana (modul 1: 8, modul 2: 6). 16 soalan setiap main: **2 kali main** meliputi semuanya.
- Perbezaan dengan modul asal (kekal dalam modul sahaja): tangga langkah berpandu, kad tip dan penjelajah interaktif.

### Keputusan ujian
- `uji.mjs 10 3`: 3 kali main BM + 1 EN + main gerbang + main bos gagal, 16/16 soalan sah setiap main, skor = jangkaan,
  ralat konsol 0, internet disekat, EN tiada sisa BM.
- Imbasan setiap penjana (20 sampel, 280 soalan) BM dan EN pada 320, 360 dan 390 px: tiada limpahan, ralat 0. Pada 360 px,
  setiap kunci nombor diterima seperti dipaparkan (termasuk perpuluhan dan tanda tolak) dan jawapan salah ditolak.
  Diulang dengan 150 sampel setiap penjana (2 100 soalan, 1 066 jawapan nombor, BM 360 px): 0 ditolak.
- Regresi (`enjin.js` dan `jambatan.js` berubah): Bab 1 hingga 9: semua LULUS (Bab 9 tiga larian).
- Pembetulan ujian Bab 9: fungsi `pecahan` (PR #12) meneka pecahan daripada kunci yang dipaparkan dan terlepas nilai seperti
  8/21 ("0.381"), jadi ujian boleh gagal secara rawak. Kini ujian menggunakan nilai tepat daripada `_uji().tepat` (`jambatan.js`,
  untuk ujian sahaja). Disemak dengan 5 452 jawapan nombor Bab 9: semua diterima. Permainan tidak terjejas.
- Belum diuji: telefon sebenar, Safari iPhone, Service Worker melalui GitHub Pages, bunyi dan getaran.

### Langkah seterusnya
1. Selesai: PR #13 digabungkan.
2. Cabaran Campuran (Pertarungan Pulau): lihat bahagian 22.

---

## 21. Pembaikan empat isu modul asal (22 Dis 2026)

Cawangan `modul/t4-empat-isu` (daripada main `041d4fe`). **Digabungkan (PR #14).** Arahan guru: "1. buat baris baru,
2. terjemah kepada car, bus, cycling. 3. english saja. 4. paparkan pecahan sahaja".

| # | Perubahan dalam `index.html` | Meliputi |
|---|---|---|
| 1 | `hx-cc8997f5e`, `fromStep`: `<br>` sebelum arahan soalan pilihan | Bab 8, Cabaran Campuran |
| 2 | Kamus `hapt-src` bab 2 dan 11 (`raw`): bus, car, walking, cycling, motorcycle | Bab 2, Cabaran Campuran (EN) |
| 3 | Kamus `hapt-src` bab 7 (`raw`): tag soalan "Average speed" dan "Acceleration" | Bab 7 (EN) |
| 4 | `hx-cd5c23cd9`: `PH()` memberi Petak Jawapan pecahan sahaja (`help.answer`, `help.accepted`); kamus bab 9 | Bab 9 |

- Penyemak jawapan tidak diubah: perpuluhan tepat masih diterima.
- Cabaran Campuran tidak memuatkan Petak Jawapan, tetapi masalah serupa wujud di situ (dibaiki, lihat di bawah).
- `permainan.html` dibina semula (VERSI 1.9.1), `sw.js` VERSI `t4-pwa-23-permainan`.
- `uji.mjs`: invarian kekal ketat secara lalai; bagi cawangan ini jalankan dengan
  `HG_BLOK_DIUBAH=hx-cc8997f5e,hx-cd5c23cd9`. Sisa Bab 2 dan 7 dibuang daripada `diketahui.json`.

### Keputusan ujian
- 150 sampel setiap penjana, dalam `index.html` sendiri dan dalam permainan, BM dan EN, Bab 2, 7, 8, 9: isu tidak lagi
  wujud. Bab 9: setiap pecahan yang dipaparkan (termasuk langkah berpandu pertama) ditaip semula dan diterima.
- Cabaran Campuran (100 sampel setiap penjana Bab 2, 7, 8, 9): isu 1 hingga 3 tidak lagi wujud.
- `uji.mjs` Bab 1 hingga 10: semua LULUS.
- Belum diuji: telefon sebenar, Safari iPhone, Service Worker melalui GitHub Pages, bunyi dan getaran.

### Pembaikan tambahan (arahan guru: "1. baiki, 2. beri jawapan pecahan sahaja, 3. baiki")
1. Cabaran Campuran: butang "Tunjukkan penyelesaian" kini memaparkan pecahan bagi soalan Bab 9 (`hx-m14674dac` membaca
   `help.pecahan`).
2. Soalan bilangan Bab 9: Petak Jawapan memberi jawapan (nombor bulat) sahaja, tanpa julat perpuluhan. Tafsiran Claude bagi
   "pecahan sahaja" untuk soalan bilangan.
3. Label bos Bab 6 kini "6.1.1–6.2.4" (`bab06.js`).

VERSI 1.9.2, `sw.js` `t4-pwa-24-permainan`. Invarian ujian: `HG_BLOK_DIUBAH=hx-cc8997f5e,hx-cd5c23cd9,hx-m14674dac`.
Disahkan: 150 sampel setiap penjana Bab 9 (dalam `index.html`, permainan dan Cabaran Campuran, BM dan EN): tiada
perpuluhan dipaparkan sebagai jawapan.

### Bab 10 "motosikal" (arahan guru: "terjemahkan kepada BI")
Kamus `hapt-src` bab 10 dan 11 (`raw`): "motosikal" menjadi "a motorcycle" dalam EN. VERSI 1.9.3, `sw.js` `t4-pwa-25-permainan`.
Disahkan dalam `index.html`, permainan dan Cabaran Campuran; `uji.mjs 10 3` LULUS. `diketahui.json` kosong.

---

## 22. Pertarungan Pulau (Cabaran Campuran), 22 Dis 2026

Cawangan `permainan/t4-campuran` daripada main (`0173fc1`). Permainan terakhir dalam pelan.

### Reka bentuk
- Kad kesebelas dalam menu permainan (`permainan.html#bab-11`). Satu pusingan = 10 soalan, **satu daripada setiap bab**,
  tertib bab rawak. Mod Perlumbaan: peraturan mata sama seperti bab lain, tanpa nyawa dan tanpa lawan.
- Soalan datang daripada modul Bab 1 hingga 10 (bukan dokumen Cabaran Campuran modul), supaya "Saya tersangkut",
  Petak Jawapan dan penandaan "dibantu" sama seperti permainan bab. Soalan lorek Venn (Bab 4) tidak dimasukkan.
- Modul dan penjana setiap bab digilirkan antara main. Simpanan `T4-G-B11`; kemajuan permainan bab lain tidak disentuh.
- Tiada panel antara soalan. Hanya bingkai soalan semasa dan seterusnya disimpan (ingatan telefon).
- Tajuk semasa bermain hanya "Bab N" (label dengan SP terpotong pada 320 dan 360 px). SP dipaparkan dalam jadual keputusan.

### Kod
- `bab/campuran.js` (baharu), `enjin.js` (`susunCampur`, `pilihCampur`, `mulaPulau`; muatan pelancar kini beratur),
  `bina.mjs` VERSI 2.0.0, `sw.js` `t4-pwa-26-permainan`. `index.html` tidak diubah dalam PR ini.
- Pelancar bab disimpan dalam satu bingkai sahaja, jadi versi lama boleh mengguna semula pelancar yang sudah diganti.
  Kini hanya pelancar yang masih dalam bingkai diguna semula.

### Ujian
- `uji.mjs 11 2`: LULUS (satu soalan setiap bab, skor, dibantu, 69/69 modul dalam BM dan EN, tiada sisa BM, tukar
  permainan dan keluar semasa memuat, 320/360/390 px).
- `uji.mjs` Bab 1 hingga 10: semua LULUS, invarian `index.html` ketat (tanpa `HG_BLOK_DIUBAH`).
- Tidak dapat diuji: telefon sebenar, Safari iPhone, Service Worker melalui GitHub Pages, bunyi, getaran.

### Untuk keputusan guru
- Permainan ini tidak menawarkan pilihan bab (modul Cabaran Campuran menawarkannya). Boleh ditambah jika mahu.
- Panjang pusingan tetap 10 soalan.

---

## 23. Status akhir setakat 22 Dis 2026

- Semua permainan dalam pelan sudah pada main: Bab 1 hingga 10 dan Pertarungan Pulau. `sw.js` `t4-pwa-26-permainan`.
- Tiada PR permainan atau modul yang menunggu.
- **Belum diuji:** telefon sebenar, Safari iPhone, Service Worker melalui GitHub Pages, bunyi dan getaran.
- Jika guru mahu, boleh ditambah kemudian: pilihan bab atau lawan dalam Pertarungan Pulau.
- Tingkatan 5 mempunyai `PROGRESS.md` sendiri dalam repo T5.
