/* Bab 4: Operasi Set -> Lorek Venn.
   Misi Berperingkat: 9 peringkat menurut tertib SP 4.1.1-4.3.3, 3 soalan setiap peringkat, lulus 2.
   `lorek: 1`: soalan pertama peringkat ialah soalan lorek rajah Venn, iaitu misi "Lorek" modul itu sendiri
   (ungkapan, rajah dan penyemak K.vshade/K.vregions modul; tiada ungkapan baharu). Dua soalan lagi ialah soalan
   Cabaran modul. SP 4.1.3, 4.2.3 dan 4.3.3 (penyelesaian masalah) tiada misi Lorek: 3 soalan Cabaran.
   Bos: 4 soalan daripada SP berlainan, 2 lorek + 2 Cabaran, lulus 3.
   Disahkan guru 22 Dis 2026 (bab4_contoh_soalan.md). Kod SP dan nama modul diambil daripada pelancar bab. */
window.HG_BAB[4] = {
  mod: 'misi',
  ikon: '🖍️',
  tajuk: { ms: 'Lorek Venn', en: 'Venn Shading' },
  ringkas: {
    ms: 'Lorek sendiri kawasan rajah Venn: persilangan, kesatuan, pelengkap dan gabungan operasi set. Selesaikan masalah bilangan unsur, kemudian tewaskan Cabaran Venn.',
    en: 'Shade the regions of Venn diagrams yourself: intersection, union, complement and combined set operations. Solve problems on the number of elements, then beat the Venn Challenge.'
  },
  teks: {
    mula: { ms: 'Mula melorek ›', en: 'Start shading ›' },
    tamat: { ms: 'Semua rajah Venn ditakluki!', en: 'All Venn diagrams conquered!' },
    bos: { ms: 'Cabaran Venn', en: 'Venn Challenge' },
    bosD: {
      ms: function (n, l) { return n + ' soalan daripada SP yang berlainan: 2 soalan lorek dan 2 soalan cabaran. Jawab betul sekurang-kurangnya ' + l + ' untuk menamatkan permainan.'; },
      en: function (n, l) { return n + ' questions from different learning standards: 2 shading questions and 2 challenge questions. Answer at least ' + l + ' correctly to finish the game.'; }
    }
  },
  soalan: 3,
  lulus: 2,
  pusingan: [
    { jenis: 'misi', modul: 1, lorek: 1, pulau: '🔗' },
    { jenis: 'misi', modul: 2, lorek: 1, pulau: '🌓' },
    { jenis: 'misi', modul: 3, pulau: '🧮' },
    { jenis: 'misi', modul: 4, lorek: 1, pulau: '🫧' },
    { jenis: 'misi', modul: 5, lorek: 1, pulau: '🌗' },
    { jenis: 'misi', modul: 6, pulau: '📊' },
    { jenis: 'misi', modul: 7, lorek: 1, pulau: '🧩' },
    { jenis: 'misi', modul: 8, lorek: 1, pulau: '🌀' },
    { jenis: 'misi', modul: 9, pulau: '🏅' },
    { jenis: 'misi', bos: true, soalan: 4, lulus: 3, lorek: 2, pulau: '🚩' }
  ]
};
