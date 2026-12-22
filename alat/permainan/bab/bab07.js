/* Bab 7: Graf Gerakan -> Perlumbaan Perjalanan (mod perlumbaan, seperti Bab 2).
   Satu pusingan bagi setiap SP 7.1.1-7.2.4 (graf jarak-masa, kemudian graf laju-masa), 3 soalan setiap pusingan.
   Kebanyakan soalan ialah jawapan nombor (laju, jarak, masa, pecutan) dengan graf, sesuai untuk latihan pantas berulang.
   Soalan diambil daripada SEMUA penjana modul secara bergilir (kursor disimpan). Tiada penjana baharu.
   Kod SP dan nama modul diambil daripada pelancar bab (index.html). */
window.HG_BAB[7] = {
  mod: 'perlumbaan',
  ikon: '🏎️',
  tajuk: { ms: 'Perlumbaan Perjalanan', en: 'Journey Race' },
  ringkas: {
    ms: 'Pandu kereta lumba melalui 7 hentian. Hentian 1 hingga 3: graf jarak-masa. Hentian 4 hingga 7: graf laju-masa, luas di bawah graf, pecutan dan penyelesaian masalah.',
    en: 'Drive your race car through 7 stops. Stops 1 to 3: distance-time graphs. Stops 4 to 7: speed-time graphs, area under the graph, acceleration and problem solving.'
  },
  teks: {
    mula: { ms: 'Mula memandu ›', en: 'Start driving ›' },
    tamat: { ms: 'Garisan penamat!', en: 'Finish line!' }
  },
  soalan: 3,
  pusingan: [
    { modul: 1, pulau: '✏️' },
    { modul: 2, pulau: '🔎' },
    { modul: 3, pulau: '🚌' },
    { modul: 4, pulau: '📈' },
    { modul: 5, pulau: '📐' },
    { modul: 6, pulau: '⏱️' },
    { modul: 7, pulau: '🏁' }
  ]
};
