# PROGRESS: Permainan Interaktif Matematik Tingkatan 4

Fail ini untuk Tingkatan 4 sahaja. Tingkatan 5 mempunyai `PROGRESS.md` sendiri dalam repo T5
(murid dan modul berbeza).

- Dikemas kini: 17 Dis 2026
- Status: **Fasa 2: Bab 2 siap, menunggu semakan PR.** Bab seterusnya (Bab 3) bermula selepas PR Bab 2 digabungkan. Lihat bahagian 8.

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
| 1 | Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah | 8 (1.1.1–1.1.8) | 24 | 52 | Siap | Belum |
| 2 | Asas Nombor | 4 (2.1.1–2.1.4) | 15 | 27 | Siap | Siap, PR menunggu semakan |
| 3 | Penaakulan Logik | 12 (3.1.1–3.2.6) | 36 | 78 | Siap | Belum |
| 4 | Operasi Set | 9 (4.1.1–4.3.3) | 28 | 52 | Siap | Belum |
| 5 | Rangkaian dalam Teori Graf | 5 (5.1.1–5.1.5) | 19 | 35 | Siap | Belum |
| 6 | Ketaksamaan Linear dalam Dua Pemboleh Ubah | 7 (6.1.1–6.2.4) | 22 | 46 | Siap | Belum |
| 7 | Graf Gerakan | 7 (7.1.1–7.2.4) | 23 | 45 | Siap | Belum |
| 8 | Sukatan Serakan Data Tak Terkumpul | 8 (8.1.1–8.2.6) | 26 | 53 | Siap | Belum |
| 9 | Kebarangkalian Peristiwa Bergabung | 8 (9.1.1–9.4.1) | 24 | 51 | Siap | Belum |
| 10 | Matematik Pengguna: Pengurusan Kewangan | 2 (10.1.1–10.1.2) | 9 | 14 | Siap | Belum |
| – | Cabaran Campuran | – | – | – | Siap | Belum |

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
| 1 | `permainan/t4-bab02` | PROGRESS.md + enjin + skrip binaan + ujian + shell + butang Mod Permainan + `sw.js` + Bab 2 | PR menunggu semakan |
| 2 | `permainan/t4-bab03` | Mahkamah Logik (menguji Kad Pantas dan teks EN yang banyak) | Belum |
| 3 | `permainan/t4-bab01` | Pendakian Parabola | Belum |
| 4 | `permainan/t4-bab04` | Lorek Venn (penjana baharu, contoh kepada guru dahulu) | Belum |
| 5 | `permainan/t4-bab05` | Peta Rangkaian | Belum |
| 6 | `permainan/t4-bab06` | Kawal Rantau | Belum |
| 7 | `permainan/t4-bab07` | Perlumbaan Perjalanan | Belum |
| 8 | `permainan/t4-bab08` | Detektif Data | Belum |
| 9 | `permainan/t4-bab09` | Pokok Peluang | Belum |
| 10 | `permainan/t4-bab10` | Misi Bajet Bulanan | Belum |
| 11 | `permainan/t4-campuran` | Pertarungan Pulau | Belum |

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
- [ ] PR 1 `permainan/t4-bab02`
- [ ] PR 2–10: Bab 3, 1, 4, 5, 6, 7, 8, 9, 10
- [ ] PR 11: Cabaran Campuran

### Ralat diketahui
- Tiada lagi (belum ada kod permainan).

---

## 8. Status Fasa 2: T4 Bab 2 (17 Dis 2026)

Cawangan `permainan/t4-bab02`. **Siap, PR ke main menunggu semakan guru.**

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
1. Guru menyemak PR Bab 2 (main di telefon) dan menggabungkannya.
2. Selepas digabungkan: cawangan baharu `permainan/t4-bab03` daripada main (Mahkamah Logik), tambah `3` dalam `BAB`
   dalam `bina.mjs` dan fail `bab/bab03.js`, mod Kad Pantas + Misi.
