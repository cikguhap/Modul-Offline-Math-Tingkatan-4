/* Bab 10: Matematik Pengguna: Pengurusan Kewangan -> Misi Bajet Bulanan.
   Bab ini hanya ada dua modul (SP 10.1.1 dan 10.1.2), jadi modul 1 dibahagikan mengikut penjana (`penjana`):
   Fasa 1 Kad Pantas: SP 10.1.1, 6 kad daripada penjana aneka pilihan (kelaskan perkara, langkah proses, benar/palsu).
   Fasa 2 Misi Berperingkat: SP 10.1.1 (baki penjana: senario, SMART, aliran tunai), kemudian SP 10.1.2 (pelan kewangan),
   3 soalan setiap peringkat, lulus 2.
   Bos "Bajet Akhir": 4 soalan Cabaran, 2 daripada setiap SP, lulus 3.
   Semua soalan ialah penjana modul sedia ada (tiada penjana baharu). Nombor penjana mengikut tertib pendaftaran modul. */
window.HG_BAB[10] = {
  mod: 'misi',
  ikon: '💰',
  tajuk: { ms: 'Misi Bajet Bulanan', en: 'Monthly Budget Mission' },
  ringkas: {
    ms: 'Urus bajet bulanan. Fasa 1: kad pantas, keperluan atau kehendak, tetap atau tidak tetap, langkah proses kewangan. Fasa 2: matlamat SMART, aliran tunai dan pelan kewangan peribadi, peringkat demi peringkat.',
    en: 'Manage the monthly budget. Phase 1: quick cards, needs or wants, fixed or variable, steps of the financial process. Phase 2: SMART goals, cash flow and personal financial plans, level by level.'
  },
  teks: {
    mula: { ms: 'Mula mengurus ›', en: 'Start budgeting ›' },
    tamat: { ms: 'Bajet seimbang!', en: 'Budget balanced!' },
    bos: { ms: 'Bajet Akhir', en: 'Final Budget' },
    bosD: {
      ms: function (n, l) { return n + ' soalan cabaran campuran daripada kedua-dua SP. Jawab betul sekurang-kurangnya ' + l + ' untuk mengimbangkan bajet.'; },
      en: function (n, l) { return n + ' mixed challenge questions from both learning standards. Answer at least ' + l + ' correctly to balance the budget.'; }
    }
  },
  soalan: 3,
  lulus: 2,
  pusingan: [
    { jenis: 'kad', modul: 1, soalan: 6, penjana: [0, 3, 7], pulau: '🧾' },
    { jenis: 'misi', modul: 1, penjana: [1, 2, 4, 5, 6], pulau: '🎯' },
    { jenis: 'misi', modul: 2, pulau: '📒' },
    { jenis: 'misi', bos: true, soalan: 4, lulus: 3, pulau: '🚩' }
  ]
};
