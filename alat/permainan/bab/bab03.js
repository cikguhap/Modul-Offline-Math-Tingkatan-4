/* Bab 3: Penaakulan Logik -> Mahkamah Logik.
   Fasa 1 Kad Pantas: SP 3.1.1-3.1.6 (pernyataan, penafian, majmuk, implikasi, akas/songsangan/kontrapositif,
   contoh penyangkal). Banyak soalan 2-3 pilihan (Benar/Palsu), sesuai untuk keputusan pantas.
   Fasa 2 Misi Berperingkat: SP 3.2.1-3.2.5 (hujah deduktif/induktif, kesahan, membentuk hujah, pola nombor).
   Peringkat dibuka mengikut tertib; perlu `lulus` jawapan betul (tanpa Petak Jawapan) daripada `soalan`.
   SP 3.2.6 (modul 12, penyelesaian masalah) kekal dalam modul sahaja.
   Kod SP dan nama modul diambil daripada pelancar bab (index.html), jadi tidak ditulis di sini. */
window.HG_BAB[3] = {
  mod: 'mahkamah',
  ikon: '⚖️',
  tajuk: { ms: 'Mahkamah Logik', en: 'Logic Court' },
  ringkas: {
    ms: 'Jadilah hakim logik. Fasa 1: kad pantas tentang pernyataan, penafian dan implikasi. Fasa 2: nilai dan bina hujah, peringkat demi peringkat.',
    en: 'Be a logic judge. Phase 1: quick cards on statements, negations and implications. Phase 2: evaluate and build arguments, level by level.'
  },
  teks: {
    mula: { ms: 'Masuk mahkamah ›', en: 'Enter the court ›' },
    tamat: { ms: 'Perbicaraan tamat!', en: 'Court adjourned!' }
  },
  soalan: 2,
  lulus: 2,
  pusingan: [
    { jenis: 'kad', modul: 1, pulau: '📜' },
    { jenis: 'kad', modul: 2, pulau: '🚫' },
    { jenis: 'kad', modul: 3, pulau: '🔗' },
    { jenis: 'kad', modul: 4, pulau: '➡️' },
    { jenis: 'kad', modul: 5, pulau: '🔄' },
    { jenis: 'kad', modul: 6, pulau: '🎯' },
    { jenis: 'misi', modul: 7, soalan: 3, pulau: '🧭' },
    { jenis: 'misi', modul: 8, soalan: 3, pulau: '⚖️' },
    { jenis: 'misi', modul: 9, soalan: 3, pulau: '🏛️' },
    { jenis: 'misi', modul: 10, soalan: 3, pulau: '📈' },
    { jenis: 'misi', modul: 11, soalan: 3, pulau: '🔢' }
  ]
};
