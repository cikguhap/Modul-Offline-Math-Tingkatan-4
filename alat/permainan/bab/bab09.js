/* Bab 9: Kebarangkalian Peristiwa Bergabung -> Pokok Peluang.
   Fasa 1 Kad Pantas: SP 9.2.1 (bersandar atau tak bersandar) dan SP 9.3.1 (saling eksklusif atau tidak), 3 kad setiap SP.
   Soalan klasifikasi ini dua pilihan, sesuai untuk keputusan pantas (satu penjana SP 9.2.1 meminta jawapan nombor).
   Fasa 2 Misi Berperingkat: SP 9.1.1, 9.2.2, 9.2.3, 9.3.2, 9.3.3, 9.4.1 menurut tertib, 3 soalan setiap peringkat, lulus 2.
   Bos "Puncak Pokok": 4 soalan Cabaran daripada SP berlainan, lulus 3 (bentuk sama dengan Bab 1, 4-6 dan 8).
   Semua soalan ialah penjana modul sedia ada (tiada penjana baharu). Kod SP dan nama modul diambil daripada pelancar bab,
   kecuali julat SP bos (ditulis di sini kerana fasa kad bermula pada SP 9.2.1, bukan 9.1.1). */
window.HG_BAB[9] = {
  mod: 'misi',
  ikon: '🌳',
  tajuk: { ms: 'Pokok Peluang', en: 'Probability Tree' },
  ringkas: {
    ms: 'Panjat pokok peluang. Fasa 1: kad pantas, bersandar atau tak bersandar? Saling eksklusif atau tidak? Fasa 2: ruang sampel, rumus pendaraban, gambar rajah pokok dan Venn, hingga penyelesaian masalah, peringkat demi peringkat.',
    en: 'Climb the probability tree. Phase 1: quick cards, dependent or independent? Mutually exclusive or not? Phase 2: sample spaces, the multiplication rule, tree and Venn diagrams, up to problem solving, level by level.'
  },
  teks: {
    mula: { ms: 'Mula memanjat ›', en: 'Start climbing ›' },
    tamat: { ms: 'Puncak pokok ditawan!', en: 'You reached the treetop!' },
    bos: { ms: 'Puncak Pokok', en: 'Treetop Challenge' },
    bosD: {
      ms: function (n, l) { return n + ' soalan cabaran campuran daripada SP yang berlainan. Jawab betul sekurang-kurangnya ' + l + ' untuk menawan puncak pokok.'; },
      en: function (n, l) { return n + ' mixed challenge questions from different learning standards. Answer at least ' + l + ' correctly to reach the treetop.'; }
    }
  },
  soalan: 3,
  lulus: 2,
  pusingan: [
    { jenis: 'kad', modul: 2, pulau: '🔗' },
    { jenis: 'kad', modul: 5, pulau: '🚦' },
    { jenis: 'misi', modul: 1, pulau: '🎲' },
    { jenis: 'misi', modul: 3, pulau: '✖️' },
    { jenis: 'misi', modul: 4, pulau: '🌿' },
    { jenis: 'misi', modul: 6, pulau: '⭕' },
    { jenis: 'misi', modul: 7, pulau: '➕' },
    { jenis: 'misi', modul: 8, pulau: '🧩' },
    { jenis: 'misi', bos: true, soalan: 4, lulus: 3, sp: '9.1.1–9.4.1', pulau: '🚩' }
  ]
};
