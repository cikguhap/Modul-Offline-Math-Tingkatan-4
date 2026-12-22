/* Bab 5: Rangkaian dalam Teori Graf -> Peta Rangkaian.
   Misi Berperingkat: 5 peringkat menurut tertib SP 5.1.1-5.1.5 (graf dan rangkaian, graf terarah dan berpemberat,
   subgraf dan pokok, mewakilkan maklumat sebagai rangkaian, masalah rangkaian),
   3 soalan setiap peringkat, perlu `lulus` jawapan betul (tanpa Petak Jawapan). Semua soalan ialah penjana modul
   sedia ada (tiada penjana baharu). Bos "Hab Pusat": soalan Cabaran daripada SP berlainan, lulus 3 daripada 4.
   Kod SP dan nama modul diambil daripada pelancar bab (index.html). */
window.HG_BAB[5] = {
  mod: 'misi',
  ikon: '🧭',
  tajuk: { ms: 'Peta Rangkaian', en: 'Network Map' },
  ringkas: {
    ms: 'Jelajah peta rangkaian, satu stesen bagi setiap SP: graf dan rangkaian, graf terarah dan berpemberat, subgraf dan pokok, mewakilkan maklumat sebagai rangkaian, dan masalah rangkaian. Sampai ke Hab Pusat untuk cabaran akhir.',
    en: 'Explore the network map, one station for each learning standard: graphs and networks, directed and weighted graphs, subgraphs and trees, representing information as networks, and network problems. Reach the Central Hub for the final challenge.'
  },
  teks: {
    mula: { ms: 'Mula menjelajah ›', en: 'Start exploring ›' },
    tamat: { ms: 'Hab Pusat dicapai!', en: 'Central Hub reached!' },
    bos: { ms: 'Hab Pusat', en: 'Central Hub' },
    bosD: {
      ms: function (n, l) { return n + ' soalan cabaran campuran daripada SP yang berlainan. Jawab betul sekurang-kurangnya ' + l + ' untuk sampai ke Hab Pusat.'; },
      en: function (n, l) { return n + ' mixed challenge questions from different learning standards. Answer at least ' + l + ' correctly to reach the Central Hub.'; }
    }
  },
  soalan: 3,
  lulus: 2,
  pusingan: [
    { jenis: 'misi', modul: 1, pulau: '🔵' },
    { jenis: 'misi', modul: 2, pulau: '➡️' },
    { jenis: 'misi', modul: 3, pulau: '🌳' },
    { jenis: 'misi', modul: 4, pulau: '🏫' },
    { jenis: 'misi', modul: 5, pulau: '🚆' },
    { jenis: 'misi', bos: true, soalan: 4, lulus: 3, pulau: '🚩' }
  ]
};
