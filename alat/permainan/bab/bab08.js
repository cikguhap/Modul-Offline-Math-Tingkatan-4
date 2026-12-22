/* Bab 8: Sukatan Serakan Data Tak Terkumpul -> Detektif Data.
   Misi Berperingkat: 8 peringkat menurut tertib SP 8.1.1-8.2.6 (maksud serakan, bacaan plot, pengiraan sukatan,
   plot kotak, kesan perubahan data, hingga perbandingan dua set data dan penyelesaian masalah di peringkat akhir),
   3 soalan setiap peringkat, perlu `lulus` jawapan betul (tanpa Petak Jawapan; soalan dua pilihan hanya dikira jika
   betul pada cubaan pertama). Bos "Kes Terakhir": 4 soalan Cabaran daripada SP berlainan, lulus 3 (seperti Bab 1, 4-6).
   Semua soalan ialah penjana modul sedia ada (tiada penjana baharu). Kod SP dan nama modul diambil daripada pelancar bab. */
window.HG_BAB[8] = {
  mod: 'misi',
  ikon: '🕵️',
  tajuk: { ms: 'Detektif Data', en: 'Data Detective' },
  ringkas: {
    ms: 'Siasat data, satu kes bagi setiap SP: maksud serakan, plot batang-dan-daun dan plot titik, julat, kuartil, varians dan sisihan piawai, plot kotak, kesan perubahan data, hingga membanding dua set data. Selesaikan Kes Terakhir.',
    en: 'Investigate data, one case for each learning standard: the meaning of dispersion, stem-and-leaf plots and dot plots, range, quartiles, variance and standard deviation, box plots, the effect of changing data, up to comparing two sets of data. Solve the Final Case.'
  },
  teks: {
    mula: { ms: 'Mula menyiasat ›', en: 'Start investigating ›' },
    tamat: { ms: 'Semua kes selesai!', en: 'All cases solved!' },
    bos: { ms: 'Kes Terakhir', en: 'Final Case' },
    bosD: {
      ms: function (n, l) { return n + ' soalan cabaran campuran daripada SP yang berlainan. Jawab betul sekurang-kurangnya ' + l + ' untuk menyelesaikan kes.'; },
      en: function (n, l) { return n + ' mixed challenge questions from different learning standards. Answer at least ' + l + ' correctly to solve the case.'; }
    }
  },
  soalan: 3,
  lulus: 2,
  pusingan: [
    { jenis: 'misi', modul: 1, pulau: '🔍' },
    { jenis: 'misi', modul: 2, pulau: '🌿' },
    { jenis: 'misi', modul: 3, pulau: '🧮' },
    { jenis: 'misi', modul: 4, pulau: '⚖️' },
    { jenis: 'misi', modul: 5, pulau: '📦' },
    { jenis: 'misi', modul: 6, pulau: '🔄' },
    { jenis: 'misi', modul: 7, pulau: '📊' },
    { jenis: 'misi', modul: 8, pulau: '🗂️' },
    { jenis: 'misi', bos: true, soalan: 4, lulus: 3, pulau: '🚩' }
  ]
};
