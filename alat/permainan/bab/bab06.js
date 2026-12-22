/* Bab 6: Ketaksamaan Linear dalam Dua Pemboleh Ubah -> Kawal Rantau.
   Fasa 1 Kad Pantas: SP 6.1.2 (titik dan rantau) dan SP 6.2.2 (titik dan rantau sistem), 3 kad setiap SP.
   Soalan "adakah titik memuaskan ketaksamaan / berada dalam rantau" banyak 2-3 pilihan, sesuai untuk keputusan pantas.
   Fasa 2 Misi Berperingkat: SP 6.1.1, 6.1.3, 6.2.1, 6.2.3, 6.2.4 menurut tertib, 3 soalan setiap peringkat, lulus 2.
   Bos "Kawal Penuh": 4 soalan Cabaran daripada SP berlainan, lulus 3 (bentuk sama dengan Bab 1, 4 dan 5).
   Semua soalan ialah penjana modul sedia ada (tiada penjana baharu). Kod SP dan nama modul diambil daripada pelancar bab. */
window.HG_BAB[6] = {
  mod: 'misi',
  ikon: '🗺️',
  tajuk: { ms: 'Kawal Rantau', en: 'Region Control' },
  ringkas: {
    ms: 'Kawal rantau pada satah Cartes. Fasa 1: kad pantas, adakah titik berada dalam rantau? Fasa 2: bentuk ketaksamaan daripada situasi, lorek rantau dan selesaikan masalah sistem ketaksamaan, peringkat demi peringkat.',
    en: 'Take control of regions on the Cartesian plane. Phase 1: quick cards, is the point in the region? Phase 2: form inequalities from situations, shade regions and solve problems on systems of inequalities, level by level.'
  },
  teks: {
    mula: { ms: 'Mula mengawal ›', en: 'Take control ›' },
    tamat: { ms: 'Semua rantau dikawal!', en: 'All regions under control!' },
    bos: { ms: 'Kawal Penuh', en: 'Full Control' },
    bosD: {
      ms: function (n, l) { return n + ' soalan cabaran campuran daripada SP yang berlainan. Jawab betul sekurang-kurangnya ' + l + ' untuk mengawal semua rantau.'; },
      en: function (n, l) { return n + ' mixed challenge questions from different learning standards. Answer at least ' + l + ' correctly to control every region.'; }
    }
  },
  soalan: 3,
  lulus: 2,
  pusingan: [
    { jenis: 'kad', modul: 2, pulau: '📍' },
    { jenis: 'kad', modul: 5, pulau: '🎯' },
    { jenis: 'misi', modul: 1, pulau: '📝' },
    { jenis: 'misi', modul: 3, pulau: '🖌️' },
    { jenis: 'misi', modul: 4, pulau: '🧾' },
    { jenis: 'misi', modul: 6, pulau: '🗺️' },
    { jenis: 'misi', modul: 7, pulau: '🏭' },
    { jenis: 'misi', bos: true, soalan: 4, lulus: 3, sp: '6.1.1–6.2.4', pulau: '🚩' }
  ]
};
