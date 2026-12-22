/* Enjin Mod Permainan T4.
   Soalan TIDAK ditulis di sini: setiap modul dijalankan seperti dalam index.html (pelancar bab yang sama,
   penterjemah yang sama), kemudian jambatan.js memaparkan satu soalan pada satu masa daripada penjana modul.
   Enjin hanya mengurus permainan: pusingan, skor, rentetan, pemasa pilihan, trek dan simpanan. */
(function () {
  'use strict';
  var TINGKATAN = 'T4';
  var MATA = { pertama: 10, bonus: 5, lewat: 4 };   /* bonus apabila rentetan >= 3 */
  var BINTANG = [4, 8, 11];                        /* betul cubaan pertama (daripada 12) untuk 1, 2, 3 bintang */

  var TAJUK_BAB = {
    ms: ['Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah', 'Asas Nombor', 'Penaakulan Logik', 'Operasi Set', 'Rangkaian dalam Teori Graf', 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', 'Graf Gerakan', 'Sukatan Serakan Data Tak Terkumpul', 'Kebarangkalian Peristiwa Bergabung', 'Matematik Pengguna: Pengurusan Kewangan', 'Cabaran semua bab'],
    en: ['Quadratic Functions and Equations in One Variable', 'Number Bases', 'Logical Reasoning', 'Operations on Sets', 'Network in Graph Theory', 'Linear Inequalities in Two Variables', 'Graphs of Motion', 'Measures of Dispersion for Ungrouped Data', 'Probability of Combined Events', 'Consumer Mathematics: Financial Management', 'All-chapter challenge']
  };
  var TEKS = {
    ms: {
      tajuk: 'Mod Permainan · Matematik Tingkatan 4', modul: '← Modul ulang kaji', tetapan: '⚙️ Tetapan',
      tajukMenu: '🎮 Mod Permainan', pengenalan: 'Pilih bab untuk bermain. Soalan diambil terus daripada modul ulang kaji, jadi butang “💡 Saya tersangkut” dan Petak Jawapan tetap ada.',
      nota: 'Skor permainan disimpan dalam peranti ini sahaja, berasingan daripada bintang modul. Jawapan betul pada cubaan pertama memberi mata penuh. Jawapan selepas Petak Jawapan dicatat sebagai “dibantu” tanpa mata.',
      bab: 'Bab', akanDatang: 'Akan datang', main: 'Main ›', mainLagi: 'Main lagi ›', belum: 'Belum dimainkan',
      terbaik: function (s, b) { return 'Skor terbaik: ' + s + ' · ' + bintangTeks(b); },
      perlumbaan: 'Perlumbaan', keluar: '✕ Keluar', keluarAria: 'Keluar ke senarai bab',
      pusingan: function (a, b) { return 'Pusingan ' + a + ' / ' + b; },
      soalan: function (a, b) { return 'Soalan ' + a + ' / ' + b; },
      mula: 'Mula ›', mulaPerlumbaan: 'Mula perlumbaan ›', memuat: 'Memuatkan soalan…',
      introPusingan: function (n) { return n + ' soalan. Jawab dengan betul pada cubaan pertama untuk mata penuh dan rentetan 🔥.'; },
      peraturan: 'Peraturan: betul pada cubaan pertama +10 mata. Rentetan 3 atau lebih: bonus +5. Betul selepas cubaan salah: +4 (soalan dua pilihan: 0). Selepas Petak Jawapan: tiada mata.',
      tamatUmum: 'Permainan tamat!', mulaUmum: 'Mula ›',
      kadPantas: function (a, b) { return 'Kad Pantas ' + a + ' / ' + b; },
      peringkat: function (a, b) { return 'Peringkat ' + a + ' / ' + b; },
      jalurSP: function (sp, nama) { return 'SP ' + sp + ': ' + nama; },
      fasaKad: 'Fasa 1 · Kad Pantas', fasaKadD: function (n) { return n + ' kad untuk setiap SP. Buat keputusan dengan cepat dan tepat.'; },
      fasaMisi: 'Fasa 2 · Misi Berperingkat',
      fasaMisiD: function (n, l) { return 'Setiap peringkat ada ' + n + ' soalan. Jawab betul sekurang-kurangnya ' + l + ' soalan tanpa Petak Jawapan untuk membuka peringkat seterusnya. Soalan dua pilihan hanya dikira jika betul pada cubaan pertama.'; },
      gagal: 'Peringkat belum lulus', gagalD: function (a, n, l) { return 'Betul ' + a + ' daripada ' + n + '. Perlu ' + l + '. Cuba soalan baharu bagi peringkat ini, atau ulang kaji modulnya dahulu.'; },
      cubaSemula: 'Cuba semula peringkat ›', diulang: 'Peringkat diulang',
      misiBerperingkat: 'Misi Berperingkat', bos: 'Cabaran Puncak', semuaSP: 'Semua SP',
      bosD: function (n, l) { return n + ' soalan cabaran campuran daripada SP yang berlainan. Jawab betul sekurang-kurangnya ' + l + ' untuk menawan puncak.'; }, lulusP: '🔓 Peringkat lulus!', peringkatLulus: 'Peringkat lulus',
      rLewat0: '✅ Betul (soalan dua pilihan: tiada mata selepas salah)',
      teruskan: 'Teruskan ›', penyelesaian: 'Penyelesaian', tunjuk: 'Tunjukkan penyelesaian',
      rBetul: function (m) { return '✅ Betul! +' + m; }, rBonus: function (m, r) { return '🔥 Rentetan ' + r + '! +' + m; },
      rLewat: function (m) { return '✅ Betul +' + m; }, rSalah: '❌ Cuba lagi. Rentetan terputus.',
      rBantu: '🛟 Dibantu: soalan ini tiada mata', rDedah: '👀 Jawapan ditunjukkan: tiada mata',
      tamat: 'Perlumbaan tamat!', skor: 'Skor', pertama: 'Betul cubaan pertama', rentetanMaks: 'Rentetan terpanjang',
      masa: 'Masa', rekodBaharu: '🏅 Skor terbaik baharu!', petaBab: 'Senarai bab', ulangModul: '📘 Ulang kaji modul Bab ',
      ralat: 'Maaf, soalan tidak dapat dimuatkan. Kembali ke senarai bab dan cuba lagi.',
      tTajuk: 'Tetapan', tBahasa: 'Bahasa', tBahasaD: 'Halaman dimuat semula.', tPemasa: 'Pemasa', tPemasaD: 'Paparkan masa perlumbaan. Lalai: mati.',
      tBunyi: 'Kesan bunyi', tBunyiD: 'Bunyi jawapan betul dan salah.', tPadam: 'Padam skor permainan', tPadamD: 'Kemajuan modul tidak terjejas.',
      padam: 'Padam', padamQ: 'Padam semua skor permainan dalam peranti ini?', dipadam: 'Skor permainan dipadam.', tutup: 'Tutup', hidup: 'Hidup', mati: 'Mati',
      semuaBab: 'Semua bab', pulauBab: function (n, sp) { return 'Bab ' + n + ' · SP ' + sp; }, cabaranModul: '📘 Cabaran Campuran dalam modul',
      jalur: function (lap, sp, nama) { return 'Pulau ' + lap + ' · SP ' + sp + ': ' + nama; }
    },
    en: {
      tajuk: 'Game Mode · Form 4 Mathematics', modul: '← Revision module', tetapan: '⚙️ Settings',
      tajukMenu: '🎮 Game Mode', pengenalan: 'Choose a chapter to play. Questions come straight from the revision module, so the “💡 I’m stuck” button and the Answer Box are still there.',
      nota: 'Game scores are saved on this device only, separately from module stars. A correct answer on the first try earns full points. Answers after the Answer Box count as “assisted” with no points.',
      bab: 'Chapter', akanDatang: 'Coming soon', main: 'Play ›', mainLagi: 'Play again ›', belum: 'Not played yet',
      terbaik: function (s, b) { return 'Best score: ' + s + ' · ' + bintangTeks(b); },
      perlumbaan: 'Race', keluar: '✕ Exit', keluarAria: 'Exit to the chapter list',
      pusingan: function (a, b) { return 'Round ' + a + ' / ' + b; },
      soalan: function (a, b) { return 'Question ' + a + ' / ' + b; },
      mula: 'Start ›', mulaPerlumbaan: 'Start the race ›', memuat: 'Loading questions…',
      introPusingan: function (n) { return n + ' questions. Answer correctly on the first try for full points and a 🔥 streak.'; },
      peraturan: 'Rules: correct on the first try +10 points. Streak of 3 or more: +5 bonus. Correct after a wrong try: +4 (two-option questions: 0). After the Answer Box: no points.',
      tamatUmum: 'Game finished!', mulaUmum: 'Start ›',
      kadPantas: function (a, b) { return 'Quick Cards ' + a + ' / ' + b; },
      peringkat: function (a, b) { return 'Level ' + a + ' / ' + b; },
      jalurSP: function (sp, nama) { return 'LS ' + sp + ': ' + nama; },
      fasaKad: 'Phase 1 · Quick Cards', fasaKadD: function (n) { return n + ' cards for each learning standard. Decide quickly and accurately.'; },
      fasaMisi: 'Phase 2 · Level Missions',
      fasaMisiD: function (n, l) { return 'Each level has ' + n + ' questions. Answer at least ' + l + ' correctly without the Answer Box to unlock the next level. Two-option questions count only if correct on the first try.'; },
      gagal: 'Level not passed yet', gagalD: function (a, n, l) { return a + ' of ' + n + ' correct. You need ' + l + '. Try new questions for this level, or revise its module first.'; },
      cubaSemula: 'Retry the level ›', diulang: 'Levels retried',
      misiBerperingkat: 'Level Missions', bos: 'Summit Challenge', semuaSP: 'All learning standards',
      bosD: function (n, l) { return n + ' mixed challenge questions from different learning standards. Answer at least ' + l + ' correctly to conquer the summit.'; }, lulusP: '🔓 Level passed!', peringkatLulus: 'Level passed',
      rLewat0: '✅ Correct (two-option question: no points after a wrong try)',
      teruskan: 'Continue ›', penyelesaian: 'Solution', tunjuk: 'Show the solution',
      rBetul: function (m) { return '✅ Correct! +' + m; }, rBonus: function (m, r) { return '🔥 Streak ' + r + '! +' + m; },
      rLewat: function (m) { return '✅ Correct +' + m; }, rSalah: '❌ Try again. Streak broken.',
      rBantu: '🛟 Assisted: no points for this question', rDedah: '👀 Answer shown: no points',
      tamat: 'Race finished!', skor: 'Score', pertama: 'Correct on first try', rentetanMaks: 'Longest streak',
      masa: 'Time', rekodBaharu: '🏅 New best score!', petaBab: 'Chapter list', ulangModul: '📘 Revise module Chapter ',
      ralat: 'Sorry, the questions could not be loaded. Go back to the chapter list and try again.',
      tTajuk: 'Settings', tBahasa: 'Language', tBahasaD: 'The page reloads.', tPemasa: 'Timer', tPemasaD: 'Show the race time. Default: off.',
      tBunyi: 'Sound effects', tBunyiD: 'Sounds for correct and wrong answers.', tPadam: 'Erase game scores', tPadamD: 'Module progress is not affected.',
      padam: 'Erase', padamQ: 'Erase all game scores on this device?', dipadam: 'Game scores erased.', tutup: 'Close', hidup: 'On', mati: 'Off',
      semuaBab: 'All chapters', pulauBab: function (n, sp) { return 'Chapter ' + n + ' · LS ' + sp; }, cabaranModul: '📘 Mixed Challenge in the module',
      jalur: function (lap, sp, nama) { return 'Island ' + lap + ' · LS ' + sp + ': ' + nama; }
    }
  };
  function t(k) { return TEKS[lang][k]; }
  /* teks khusus bab (cfg.teks.kunci = {ms, en}), jika tiada guna lalai */
  function tb(cfg, k, lalai) { return cfg && cfg.teks && cfg.teks[k] ? cfg.teks[k][lang] : lalai; }
  function bil(lp, cfg) { return lp.soalan || cfg.soalan; }
  function bintangTeks(b) { var s = ''; for (var i = 0; i < 3; i++) s += i < b ? '⭐' : '☆'; return s; }
  function sGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sSet(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  function kunci(n) { return TINGKATAN + '-G-B' + (n < 10 ? '0' : '') + n; }
  function simpanan(n) { try { return JSON.parse(sGet(kunci(n)) || 'null') || {}; } catch (e) { return {}; } }
  function simpan(n, d) { sSet(kunci(n), JSON.stringify(d)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pemasaHidup() { return sGet(TINGKATAN + '-G-pemasa') === '1'; }
  function bunyiHidup() { return sGet('hap_mute') !== '1'; }

  /* ---------- Peta (menu) ---------- */
  function lukisMenu() {
    document.documentElement.lang = lang;
    document.title = t('tajuk');
    $('keModul').textContent = t('modul');
    $('bukaTetapan').textContent = t('tetapan');
    $('tajukMenu').textContent = t('tajukMenu');
    $('pengenalan').textContent = t('pengenalan');
    $('nota').textContent = t('nota');
    var g = $('grid'); g.innerHTML = '';
    for (var n = 1; n <= 11; n++) {
      var cfg = window.HG_BAB[n], d = simpanan(n);
      var kad = document.createElement('div');
      kad.className = 'kad' + (cfg ? ' aktif' : ' tutup');
      kad.innerHTML = '<div class="no">' + (cfg && cfg.campur ? t('semuaBab') : t('bab') + ' ' + n) + '</div><h2>' + esc(TAJUK_BAB[lang][n - 1]) + '</h2>' +
        (cfg ? '<div class="jenis">' + cfg.ikon + ' ' + esc(cfg.tajuk[lang]) + '</div><div class="status">' +
          (d.terbaik != null ? esc(t('terbaik')(d.terbaik, d.bintang || 0)) : t('belum')) + '</div>'
          : '<div class="status">' + t('akanDatang') + '</div>');
      if (cfg) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'btn-emas'; b.id = 'main' + n;
        b.textContent = d.terbaik != null ? t('mainLagi') : t('main');
        b.addEventListener('click', (function (k) { return function () { mulaBab(k); }; })(n));
        kad.appendChild(b);
      }
      g.appendChild(kad);
    }
  }

  /* ---------- Tetapan ---------- */
  function lukisTetapan() {
    ['tTajuk', 'tBahasa', 'tBahasaD', 'tPemasa', 'tPemasaD', 'tBunyi', 'tBunyiD', 'tPadam', 'tPadamD'].forEach(function (k) { $(k).textContent = t(k); });
    $('sPadam').textContent = t('padam'); $('tTutup').textContent = t('tutup');
    var p = pemasaHidup(), b = bunyiHidup();
    $('sPemasa').textContent = p ? t('hidup') : t('mati'); $('sPemasa').setAttribute('aria-pressed', String(p));
    $('sBunyi').textContent = b ? t('hidup') : t('mati'); $('sBunyi').setAttribute('aria-pressed', String(b));
    document.querySelectorAll('[data-lang]').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-lang') === lang)); });
  }
  function bukaDialog(d) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); }
  function tutupDialog(d) { if (d.close) d.close(); else d.removeAttribute('open'); }
  $('bukaTetapan').addEventListener('click', function () { lukisTetapan(); bukaDialog($('dTetapan')); });
  $('tTutup').addEventListener('click', function () { tutupDialog($('dTetapan')); });
  $('sPemasa').addEventListener('click', function () { sSet(TINGKATAN + '-G-pemasa', pemasaHidup() ? '0' : '1'); lukisTetapan(); });
  $('sBunyi').addEventListener('click', function () { sSet('hap_mute', bunyiHidup() ? '1' : '0'); lukisTetapan(); });
  $('sPadam').addEventListener('click', function () {
    if (!window.confirm(t('padamQ'))) return;
    for (var n = 1; n <= 11; n++) sSet(kunci(n), null);
    lukisMenu(); roti(t('dipadam'), '');
  });
  document.querySelectorAll('[data-lang]').forEach(function (x) {
    x.addEventListener('click', function () {
      var l = x.getAttribute('data-lang');
      if (l === lang) return;
      sSet('modulT4-lang', l); location.reload();
    });
  });

  /* ---------- Roti (mesej ringkas) ---------- */
  var rotiT = null;
  function roti(teks, jenis) {
    var r = $('roti'); r.textContent = teks; r.className = 'on ' + (jenis || '');
    $('hudSr').textContent = teks;
    clearTimeout(rotiT); rotiT = setTimeout(function () { r.className = ''; }, 1600);
  }

  /* ---------- Tindih (panel tengah) ---------- */
  function tindih(html, butang) {
    var p = $('tindihPanel'); p.innerHTML = html;
    var baris = document.createElement('div'); baris.className = 'baris';
    butang.forEach(function (b) {
      var el = document.createElement(b.href ? 'a' : 'button');
      if (b.href) { el.href = b.href; el.className = 'btn ' + (b.kelas || 'btn-emas'); }
      else { el.type = 'button'; el.className = b.kelas || 'btn-emas'; el.addEventListener('click', b.klik); }
      if (b.id) el.id = b.id;
      el.textContent = b.teks; baris.appendChild(el);
    });
    p.appendChild(baris);
    $('tindih').hidden = false;
    var f = baris.querySelector('button,a'); if (f) f.focus();
  }
  function tutupTindih() { $('tindih').hidden = true; }

  /* ---------- Memuat pelancar dan modul (sama seperti index.html) ---------- */
  var CANGKUK = [
    ['U.challenge = function (host, gens, n, onEnd) {', '(window.__HG=window.__HG||[]).push({sumber:"cabaran",host:host,gens:gens});'],
    ['K.quiz = function (cfg) {', '(window.__HG=window.__HG||[]).push({sumber:"kuiz",hostId:cfg.host,panel:cfg.panel,gens:[cfg.gen]});'],
    /* Bab 4: misi "Lorek" modul (ask() diisytihar dalam shadeMission, jadi boleh dirujuk dari awal fungsi) */
    ['function shadeMission(m, pick, hint) {', '(window.__HG=window.__HG||[]).push({sumber:"lorek",hostId:m+"Shade",gens:[function(){ask();}]});'],
    ['K.vshade = function (cfg) {', 'if(window.__HGL)window.__HGL(cfg);']
  ];
  function pasangCangkuk(src) {
    var ada = 0;
    CANGKUK.forEach(function (c) { if (src.indexOf(c[0]) > -1) { ada++; src = src.split(c[0]).join(c[0] + c[1]); } });
    if (!ada) throw new Error('cangkuk tiada');
    var jb = $('hg-jambatan').textContent;
    var i = src.lastIndexOf('</body>');
    var skrip = '<scr' + 'ipt>' + jb + '</scr' + 'ipt>';
    return i > -1 ? src.slice(0, i) + skrip + src.slice(i) : src + skrip;
  }
  function decodeBab(n) {
    return unesc($('bab' + n).textContent).replace(/⁤([a-z0-9]+)⁤/g, function (a, id) { return shared(id); });
  }
  /* Satu bingkai pelancar sahaja: muatan beratur, dan hanya pelancar yang masih berada dalam bingkai itu diguna semula. */
  var pelancarKini = null, antre = Promise.resolve();
  function muatPelancar(n) {
    var p = antre.then(function () {
      if (pelancarKini && pelancarKini.n === n) return pelancarKini.L;
      return new Promise(function (ok, tolak) {
        var f = $('pelancar');
        var src = HAPT_SRC(decodeBab(n), n, true);
        var eksport = '<scr' + 'ipt>window.__LANC={modules:modules,decodeModule:decodeModule,decorateModule:decorateModule,SITE:SITE};</scr' + 'ipt>';
        var i = src.lastIndexOf('</body>');
        src = i > -1 ? src.slice(0, i) + eksport + src.slice(i) : src + eksport;
        var had = setTimeout(function () { tolak(new Error('masa tamat pelancar ' + n)); }, 20000);
        f.onload = function () {
          var L = null; try { L = f.contentWindow.__LANC; } catch (e) { }
          if (!L || !L.modules) return;
          clearTimeout(had); pelancarKini = { n: n, L: L }; ok(L);
        };
        pelancarKini = null;
        f.srcdoc = src;
      });
    });
    antre = p.catch(function () { });
    return p;
  }
  var menunggu = [];
  window.HG_SEDIA = function (win) {
    menunggu = menunggu.filter(function (m) { if (m.win() === win) { m.ok(win); return false; } return true; });
  };
  function muatModul(L, n, i, simpanKunci) {
    return new Promise(function (ok, tolak) {
      var m = L.modules[i - 1];
      if (!m) { tolak(new Error('modul ' + i)); return; }
      var src = L.decorateModule(L.decodeModule(m.b64), { key: simpanKunci || kunci(n) + '-modul' + i });
      src = pasangCangkuk(src);
      var f = document.createElement('iframe');
      f.title = P && P.cfg ? P.cfg.tajuk[lang] : t('perlumbaan');
      f.hidden = true;
      $('pentas').appendChild(f);
      menunggu.push({ win: function () { return f.contentWindow; }, ok: function (w) {
        try { if (window.HAPT) HAPT.attach(w); } catch (e) { }
        ok({ frame: f, win: w });
      } });
      setTimeout(function () { tolak(new Error('masa tamat modul ' + i)); }, 20000);
      f.srcdoc = src;
    });
  }

  /* ---------- Trek ---------- */
  function lukisTrek() {
    var ps = P.ps, N = P.N, tr = $('trek'), h = '<div class="laut"></div>', k = 0;
    tr.classList.toggle('padat', ps.length > 6);
    ps.forEach(function (p, j) {
      if (j > 0 && p.jenis !== ps[j - 1].jenis) h += '<span class="fasa" style="left:' + xTrek(k + 0.5, N) + '%"></span>';
      for (var q = 0; q < p.n; q++, k++) h += '<span class="titik" id="titik' + k + '" style="left:' + xTrek(k + 1, N) + '%"></span>';
      h += '<span class="pulau" style="left:' + xTrek(k, N) + '%">' + p.pulau + '<small>' + esc(p.sp) + '</small></span>';
    });
    h += '<span class="bot" id="bot" style="left:' + xTrek(P.k, N) + '%">' + P.cfg.ikon + '</span>';
    tr.innerHTML = h;
  }
  function xTrek(k, N) { return (3 + k / N * 92).toFixed(2); }

  /* ---------- Perlumbaan ---------- */
  var P = null;   /* keadaan permainan aktif */
  function hud() {
    $('hudSkor').textContent = '⭐ ' + P.skor;
    $('hudRentetan').textContent = '🔥 ' + P.rentetan;
    $('hudRentetan').classList.toggle('panas', P.rentetan >= 3);
    if (P.pemasa) $('hudMasa').textContent = '⏱ ' + masaTeks(Date.now() - P.mulaMasa);
  }
  function masaTeks(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  function mulaBab(n) {
    var cfg = window.HG_BAB[n];
    cur = n - 1;
    P = { n: n, cfg: cfg, skor: 0, rentetan: 0, rentetanMaks: 0, pertama: 0, k: 0,
      lap: 0, hasil: [], pemasa: pemasaHidup(), mulaMasa: 0, frames: [], d: simpanan(n), sah: true };
    /* pusingan: sp dan nama diambil daripada pelancar bab jika tidak ditulis dalam konfigurasi */
    P.ps = cfg.pusingan.map(function (lp) { return { modul: lp.modul || 0, jenis: lp.jenis || 'pusingan', bos: !!lp.bos, lorek: lp.lorek || 0, penjana: lp.penjana || null, lulus: lp.lulus || cfg.lulus || 2, pulau: lp.pulau, sp: lp.sp || '', nama: lp.nama || null, n: bil(lp, cfg) }; });
    if (cfg.campur) P.ps = susunCampur();
    P.berfasa = P.ps.some(function (p) { return p.jenis !== P.ps[0].jenis; });
    P.N = P.ps.reduce(function (a, p) { return a + p.n; }, 0);
    $('menu').hidden = true; $('main').hidden = false;
    $('keluar').textContent = t('keluar'); $('keluar').setAttribute('aria-label', t('keluarAria'));
    $('hudTajuk').textContent = cfg.ikon + ' ' + cfg.tajuk[lang];
    $('hudMasa').hidden = !P.pemasa;
    lukisTrek(); hud();
    tindih('<div class="besar">' + cfg.ikon + '</div><h2>' + esc(cfg.tajuk[lang]) + '</h2><p>' + esc(cfg.ringkas[lang]) + '</p><p><small>' + esc(t('peraturan')) + '</small></p>',
      [{ teks: t('memuat'), id: 'hgMula', klik: function () { } }]);
    var btn = $('hgMula'); btn.disabled = true;
    var sesi = P;
    function sedia() {
      if (P !== sesi) return;
      btn.disabled = false; btn.textContent = tb(cfg, 'mula', cfg.mod === 'perlumbaan' ? t('mulaPerlumbaan') : t('mulaUmum'));
      btn.onclick = function () { P.mulaMasa = Date.now(); if (P.pemasa) P.jam = setInterval(hud, 1000); mulaPusingan(0); };
      btn.focus();
    }
    function gagal(e) { if (P === sesi) gagalMuat(e); }
    if (cfg.campur) { sediaPusingan(0).then(sedia).catch(gagal); return; }
    muatPelancar(n).then(function (L) {
      if (P !== sesi) return;
      P.L = L;
      var biasa = P.ps.filter(function (p) { return !p.bos; });
      P.ps.forEach(function (p) {
        if (p.bos) return;
        var m = L.modules[p.modul - 1] || {};
        if (!p.sp) p.sp = String(m.sp || '').replace(/^SP\s*/i, '');
        if (!p.nama) p.nama = { ms: m.title || '', en: m.title || '' };
      });
      P.ps.forEach(function (p) {
        if (!p.bos) return;
        if (!p.sp) p.sp = biasa[0].sp + '–' + biasa[biasa.length - 1].sp;
        if (!p.nama) p.nama = { ms: TEKS.ms.semuaSP, en: TEKS.en.semuaSP };
      });
      lukisTrek();
      return sediaPusingan(0).then(sedia);
    }).catch(gagal);
  }
  /* Pertarungan Pulau: satu pulau bagi setiap bab (tertib rawak). Modul digilirkan antara main (kursor d.gm), dan
     penjana dalam modul itu juga digilirkan (d.gg). Kemajuan permainan bab tidak disentuh. */
  function susunCampur() {
    var bab = [];
    for (var b = 1; b <= 10; b++) if (window.HG_BAB[b]) bab.push(b);
    for (var i = bab.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = bab[i]; bab[i] = bab[j]; bab[j] = x; }
    var gm = P.d.gm || (P.d.gm = {});
    var ps = bab.map(function (b) {
      var lps = window.HG_BAB[b].pusingan.filter(function (p) { return !p.bos; }), modul = [];
      lps.forEach(function (p) { if (modul.indexOf(p.modul) < 0) modul.push(p.modul); });
      var c = gm[b] == null ? Math.floor(Math.random() * modul.length) : gm[b], m = modul[c % modul.length];
      gm[b] = (c + 1) % modul.length;
      /* had penjana (Bab 10): gabungan semua pusingan modul itu */
      var sama = lps.filter(function (p) { return p.modul === m; }), had = null;
      if (sama.every(function (p) { return p.penjana; })) had = sama.reduce(function (a, p) { return a.concat(p.penjana); }, []);
      return { bab: b, modul: m, jenis: 'pusingan', bos: false, lorek: 0, penjana: had, lulus: 0, pulau: '🏝️', sp: '', nama: null, n: 1 };
    });
    simpan(P.n, P.d);
    return ps;
  }
  function pilihCampur(M, lp) {
    var biasa = kumpulan(M).biasa.filter(function (i) { return !lp.penjana || lp.penjana.indexOf(i) > -1; });
    var gg = P.d.gg || (P.d.gg = {}), k = lp.bab + '-' + lp.modul, c = gg[k] == null ? Math.floor(Math.random() * biasa.length) : gg[k];
    gg[k] = (c + 1) % biasa.length;
    simpan(P.n, P.d);
    return [biasa[c % biasa.length]];
  }
  function mulaPulau(j) {
    var lp = P.ps[j], sesi = P, siap = false;
    P.lap = j;
    function buka(M) {
      if (P !== sesi) return;
      siap = true;
      tutupTindih();
      cur = lp.bab - 1;   /* pembetulan perkataan EN mengikut bab soalan */
      /* hanya bingkai soalan semasa dan seterusnya disimpan (ingatan telefon) */
      P.frames.forEach(function (pr, i) { if (i < j) pr.then(function (x) { x.frame.remove(); }); });
      P.q = 0; P.M = M; M.pilih = pilihCampur(M, lp);
      $('hudTajuk').textContent = t('bab') + ' ' + lp.bab;   /* pendek: muat pada 320 px; SP ada dalam jadual keputusan */
      tunjukModul(M); tanya();
      sediaPusingan(j + 1).catch(function () { delete sesi.frames[j + 1]; });   /* pramuat; jika gagal, cuba semula apabila sampai */
    }
    sediaPusingan(j).then(buka).catch(function (e) { if (P === sesi) gagalMuat(e); });
    setTimeout(function () { if (P === sesi && P.lap === j && !siap) tindih('<div class="besar">' + lp.pulau + '</div><p>' + esc(t('memuat')) + '</p>', []); }, 150);
  }
  function gagalMuat(e) {
    if (window.console) console.warn('[permainan]', e && e.message);
    tindih('<div class="besar">⚠️</div><p>' + esc(t('ralat')) + '</p>', [{ teks: t('petaBab'), klik: keMenu }]);
  }
  /* muat modul pusingan j (dan simpan dalam P.frames) */
  function sediaPusingan(j) {
    var lp = P.ps[j];
    if (!lp) return Promise.resolve(null);
    if (P.frames[j]) return P.frames[j];
    if (lp.bab) {
      var sesi = P;
      P.frames[j] = muatPelancar(lp.bab).then(function (L) {
        if (P !== sesi) throw new Error('sesi lama');
        var m = L.modules[lp.modul - 1] || {};
        lp.sp = String(m.sp || '').replace(/^SP\s*/i, '');
        return muatModul(L, lp.bab, lp.modul, kunci(P.n) + '-B' + lp.bab + '-modul' + lp.modul);
      });
      return P.frames[j];
    }
    if (lp.bos) {
      /* bos: guna bingkai modul peringkat biasa yang sudah dimuat (tiada muatan baharu) */
      var sumber = [];
      P.ps.forEach(function (p, i) { if (!p.bos) sumber.push(sediaPusingan(i)); });
      P.frames[j] = Promise.all(sumber).then(function (Ms) { return { bos: true, Ms: Ms }; });
      return P.frames[j];
    }
    P.frames[j] = muatModul(P.L, P.n, lp.modul).then(function (M) {
      M.jumlahPenjana = M.win.HG.senarai().length;
      return M;
    });
    return P.frames[j];
  }
  /* asingkan penjana lorek (Bab 4) daripada penjana soalan lain */
  function kumpulan(M) {
    var L = [], B = [];
    M.win.HG.senarai().forEach(function (x, i) { (x.sumber === 'lorek' ? L : B).push(i); });
    return { lorek: L, biasa: B };
  }
  /* pilih soalan: `lp.lorek` soalan lorek dahulu, kemudian bergilir merentas penjana lain modul (kursor disimpan antara main) */
  function pilihSoalan(M, lp) {
    var k = kumpulan(M), nL = Math.min(lp.lorek || 0, k.lorek.length ? lp.n : 0), pilih = [];
    for (var a = 0; a < nL; a++) pilih.push(k.lorek[a % k.lorek.length]);
    /* lp.penjana (Bab 10): hadkan pusingan kepada penjana tertentu. Kad Pantas yang dihadkan mempunyai kursor sendiri (rotKad),
       supaya tidak berkongsi kursor dengan peringkat misi modul yang sama. */
    var biasa = lp.penjana ? k.biasa.filter(function (i) { return lp.penjana.indexOf(i) > -1; }) : k.biasa;
    var stor = lp.penjana && lp.jenis === 'kad' ? 'rotKad' : 'rot';
    var nn = biasa.length, rot = P.d[stor] || (P.d[stor] = {}), c = rot[lp.modul] || 0, baki = lp.n - nL;
    for (var q = 0; q < baki; q++) pilih.push(biasa[(c + q) % nn]);
    rot[lp.modul] = (c + baki) % nn;
    simpan(P.n, P.d);
    return pilih;
  }
  /* bos: setiap soalan daripada modul berlainan (kursor modul rotBos), penjana Cabaran sahaja (kursor rotBosG, berasingan daripada rot) */
  /* lp.lorek (Bab 4): soalan lorek daripada modul yang ada misi Lorek (kursor rotBosL), berselang dengan soalan Cabaran
     daripada modul lain; keempat-empat soalan daripada SP berlainan */
  function pilihBos(B, lp) {
    var d = P.d, c = d.rotBos || 0, g = d.rotBosG || (d.rotBosG = {}), out = [], guna = {};
    var biasa = P.ps.filter(function (p) { return !p.bos; });
    /* modul yang muncul dalam lebih daripada satu pusingan (Bab 10) dikira sekali sahaja */
    var unik = biasa.map(function (p, i) { return i; }).filter(function (i) { return biasa.map(function (p) { return p.modul; }).indexOf(biasa[i].modul) === i; });
    B = { Ms: unik.map(function (i) { return B.Ms[i]; }) };
    biasa = unik.map(function (i) { return biasa[i]; });
    var Lm = [];
    if (lp.lorek) B.Ms.forEach(function (M, mi) { if (kumpulan(M).lorek.length) Lm.push(mi); });
    var nL = Math.min(lp.lorek || 0, Lm.length), lorek = [], cL = d.rotBosL || 0;
    for (var a = 0; a < nL; a++) { var li = Lm[(cL + a) % Lm.length]; lorek.push(li); guna[li] = 1; }
    if (nL) d.rotBosL = (cL + nL) % Lm.length;
    var cab = [], langkah = 0;
    while (cab.length < lp.n - nL && langkah < B.Ms.length * 2) {
      var mi = (c + langkah) % B.Ms.length; langkah++;
      if (guna[mi] && langkah <= B.Ms.length) continue;
      cab.push(mi); guna[mi] = 1;
    }
    d.rotBos = (c + langkah) % B.Ms.length;
    for (var q = 0; q < lp.n; q++) {
      var jenisL = nL && q % 2 === 0 && lorek.length, mj = jenisL ? lorek.shift() : cab.shift();
      if (mj == null) mj = lorek.length ? lorek.shift() : 0;
      var M = B.Ms[mj], senarai = M.win.HG.senarai(), calon = [], kunciM = String(biasa[mj].modul);
      if (jenisL) { senarai.forEach(function (x, i) { if (x.sumber === 'lorek') calon.push(i); }); out.push({ M: M, idx: calon[0], modul: biasa[mj].modul }); continue; }
      senarai.forEach(function (x, i) { if (x.sumber === 'cabaran') calon.push(i); });
      if (!calon.length) senarai.forEach(function (x, i) { if (x.sumber !== 'lorek') calon.push(i); });
      var k = g[kunciM] || 0;
      out.push({ M: M, idx: calon[k % calon.length], modul: biasa[mj].modul });
      g[kunciM] = (k + 1) % calon.length;
    }
    simpan(P.n, d);
    return out;
  }
  function tajukPusingan(lp, j) {
    if (lp.bos) return tb(P.cfg, 'bos', t('bos'));
    var sama = P.ps.filter(function (x) { return x.jenis === lp.jenis && !x.bos; }), ke = sama.indexOf(lp) + 1;
    if (lp.jenis === 'kad') return t('kadPantas')(ke, sama.length);
    if (lp.jenis === 'misi') return t('peringkat')(ke, sama.length);
    return t('pusingan')(j + 1, P.ps.length);
  }
  function mulaPusingan(j) {
    var lp = P.ps[j], sesi = P, cfg = P.cfg;
    if (cfg.campur) { mulaPulau(j); return; }
    P.lap = j;
    var fasaBaru = j === 0 || P.ps[j - 1].jenis !== lp.jenis, fasa = '';
    if (fasaBaru && lp.jenis === 'kad') fasa = '<p class="fasa-t"><b>' + esc(t('fasaKad')) + '</b><br>' + esc(t('fasaKadD')(lp.n)) + '</p>';
    if (fasaBaru && lp.jenis === 'misi') fasa = '<p class="fasa-t"><b>' + esc(P.berfasa ? t('fasaMisi') : t('misiBerperingkat')) + '</b><br>' + esc(t('fasaMisiD')(lp.n, lp.lulus)) + '</p>';
    if (lp.bos) fasa = '<p class="fasa-t">' + esc((cfg.teks && cfg.teks.bosD ? cfg.teks.bosD[lang] : t('bosD'))(lp.n, lp.lulus)) + '</p>';
    var jalur = lp.jenis === 'pusingan' ? t('jalur')(j + 1, lp.sp, lp.nama[lang]) : t('jalurSP')(lp.sp, lp.nama[lang]);
    tindih('<div class="besar">' + lp.pulau + '</div>' + fasa + '<h2>' + esc(tajukPusingan(lp, j)) + '</h2><p><b>' +
      esc(jalur) + '</b></p><p>' + esc(t('introPusingan')(lp.n)) + '</p>',
      [{ teks: t('memuat'), id: 'hgLap', klik: function () { } }]);
    var b = $('hgLap'); b.disabled = true;
    sediaPusingan(j).then(function (M) {
      if (P !== sesi) return;
      sediaPusingan(j + 1);                  /* pramuat pusingan seterusnya */
      b.disabled = false; b.textContent = t('mula'); b.focus();
      b.onclick = function () {
        tutupTindih(); P.q = 0; P.mulaK = P.k; P.maksSebelum = P.rentetanMaks;
        if (lp.bos) { P.bosPilih = pilihBos(M, lp); P.M = P.bosPilih[0].M; }
        else { P.M = M; M.pilih = pilihSoalan(M, lp); }
        tunjukModul(P.M); tanya();
      };
    }).catch(gagalMuat);
  }
  function tunjukModul(M) {
    P.frames.forEach(function (pr) { pr.then(function (x) { if (x && x.frame) x.frame.hidden = x !== M; }); });
    M.frame.hidden = false;
  }
  function tanya() {
    var lp = P.ps[P.lap], M, idx, sesi = P;
    var e = lp.bos ? P.bosPilih[P.q] : null;
    if (e) { M = e.M; idx = e.idx; P.M = M; tunjukModul(M); }
    else { M = P.M; idx = M.pilih[P.q]; }
    var rek = { lap: P.lap, bab: lp.bab || P.n, penjana: idx, salah: 0, hasil: null, sah: true, modul: e ? e.modul : lp.modul };
    P.hasil.push(rek);
    $('hudSr').textContent = t('soalan')(P.k + 1, P.N);
    var dipapar = M.win.HG.tanya(idx, function (ev) {
      if (P !== sesi) return;
      if (ev.jenis === 'salah') { rek.salah++; P.rentetan = 0; hud(); roti(t('rSalah'), 'buruk'); }
      else if (ev.jenis === 'dibantu') { P.rentetan = 0; hud(); }
      else if (ev.jenis === 'betul') selesaiSoalan(rek, ev);
      else if (ev.jenis === 'teruskan') seterusnya();
    }, { teruskan: t('teruskan'), penyelesaian: t('penyelesaian'), tunjuk: t('tunjuk'), gaya: P.ps[P.lap].jenis });
    rek.lorek = !!dipapar && dipapar.jenis === 'lorek';
  }
  function selesaiSoalan(rek, ev) {
    var m = 0, kelas;
    rek.pilihan = ev.pilihan || 0;
    if (ev.pertama) {
      P.rentetan++; P.pertama++;
      m = MATA.pertama + (P.rentetan >= 3 ? MATA.bonus : 0);
      rek.hasil = 'pertama'; kelas = 'ok';
      roti(P.rentetan >= 3 ? t('rBonus')(m, P.rentetan) : t('rBetul')(m), 'baik');
    } else if (ev.dibantu) { P.rentetan = 0; rek.hasil = 'dibantu'; kelas = 'bantu'; roti(t('rBantu'), 'bantu'); }
    else if (ev.didedah) { P.rentetan = 0; rek.hasil = 'didedah'; kelas = 'bantu'; roti(t('rDedah'), 'bantu'); }
    else if (ev.pilihan && ev.pilihan <= 2) { P.rentetan = 0; rek.hasil = 'lewat'; kelas = 'lewat'; roti(t('rLewat0'), 'baik'); }
    else { P.rentetan = 0; m = MATA.lewat; rek.hasil = 'lewat'; kelas = 'lewat'; roti(t('rLewat')(m), 'baik'); }
    P.skor += m; rek.mata = m;
    P.rentetanMaks = Math.max(P.rentetanMaks, P.rentetan);
    var d = $('titik' + P.k); if (d) d.classList.add(kelas);
    P.k++;
    var bot = $('bot'); if (bot) bot.style.left = xTrek(P.k, P.N) + '%';
    hud();
  }
  function seterusnya() {
    P.q++;
    var lp = P.ps[P.lap];
    if (P.q < lp.n) { tanya(); return; }
    if (lp.jenis === 'misi') {
      var j = P.lap, rek = P.hasil.filter(function (x) { return x.lap === j && x.sah; });
      /* dikira: betul cubaan pertama, atau betul selepas salah kecuali soalan dua pilihan (jawapan sudah pasti) */
      var ok = rek.filter(function (x) { return x.hasil === 'pertama' || (x.hasil === 'lewat' && !(x.pilihan && x.pilihan <= 2)); }).length, perlu = P.ps[j].lulus;
      if (ok < perlu) { gagalPeringkat(j, ok, perlu); return; }
      roti(t('lulusP'), 'baik');
    }
    if (P.lap + 1 < P.ps.length) { mulaPusingan(P.lap + 1); return; }
    tamat();
  }
  /* peringkat gagal: keputusan cubaan itu dibatalkan (mata, betul pertama, titik) dan peringkat dimulakan semula dengan soalan baharu */
  function gagalPeringkat(j, ok, perlu) {
    var lp = P.ps[j], n = P.N;
    tindih('<div class="besar">🔒</div><h2>' + esc(t('gagal')) + '</h2><p>' + esc(t('gagalD')(ok, lp.n, perlu)) + '</p>',
      [{ teks: t('cubaSemula'), id: 'hgUlang', klik: function () {
        P.hasil.forEach(function (x) {
          if (x.lap !== j || !x.sah) return;
          x.sah = false; P.skor -= x.mata || 0; if (x.hasil === 'pertama') P.pertama--;
        });
        P.cubaan = (P.cubaan || 0) + 1;
        /* cubaan yang dibatalkan tidak dikira dalam rentetan; gagal peringkat memutuskan rentetan */
        P.rentetan = 0; P.rentetanMaks = P.maksSebelum || 0;
        for (var k = P.mulaK; k < P.k; k++) { var d = $('titik' + k); if (d) d.className = 'titik'; }
        P.k = P.mulaK;
        var bot = $('bot'); if (bot) bot.style.left = xTrek(P.k, n) + '%';
        hud(); mulaPusingan(j);
      } },
       { teks: t('ulangModul') + P.n, kelas: 'btn-hantu', href: 'index.html#bab-' + P.n }]);
    $('tindihPanel').querySelectorAll('.btn-hantu').forEach(function (x) { x.style.color = '#14213d'; x.style.borderColor = '#cbd5e1'; });
  }
  function tamat() {
    if (P.jam) clearInterval(P.jam);
    var masa = Date.now() - P.mulaMasa;
    var b = 0; for (var i = 0; i < BINTANG.length; i++) if (P.pertama >= Math.round(BINTANG[i] * P.N / 12)) b = i + 1;
    var sahSahaja = P.hasil.filter(function (x) { return x.sah; });
    var d = P.d, rekod = d.terbaik == null || P.skor > d.terbaik;
    d.main = (d.main || 0) + 1;
    if (rekod) d.terbaik = P.skor;
    d.bintang = Math.max(d.bintang || 0, b);
    d.akhir = { skor: P.skor, pertama: P.pertama, N: P.N, t: Date.now() };
    if (P.pemasa) { d.akhir.masa = masa; if (!d.masaTerbaik || masa < d.masaTerbaik) d.masaTerbaik = masa; }
    simpan(P.n, d);
    bunyiMenang();
    var baris = '<tr><td>' + esc(t('pertama')) + '</td><td>' + P.pertama + ' / ' + P.N + '</td></tr>' +
      '<tr><td>' + esc(t('rentetanMaks')) + '</td><td>🔥 ' + P.rentetanMaks + '</td></tr>' +
      (P.pemasa ? '<tr><td>' + esc(t('masa')) + '</td><td>⏱ ' + masaTeks(masa) + '</td></tr>' : '') +
      (P.cubaan ? '<tr><td>' + esc(t('diulang')) + '</td><td>🔁 ' + P.cubaan + '</td></tr>' : '');
    P.ps.forEach(function (lp, j) {
      var r = sahSahaja.filter(function (x) { return x.lap === j; }), ok = r.filter(function (x) { return x.hasil === 'pertama'; }).length;
      baris += '<tr><td>' + lp.pulau + ' ' + esc(lp.bab ? t('pulauBab')(lp.bab, lp.sp) : 'SP ' + lp.sp) + '</td><td>' + ok + ' / ' + r.length + '</td></tr>';
    });
    var n = P.n;
    tindih('<div class="besar">🏆</div><h2>' + esc(tb(P.cfg, 'tamat', P.cfg.mod === 'perlumbaan' ? t('tamat') : t('tamatUmum'))) + '</h2><div class="bintang" aria-label="' + b + ' / 3">' + bintangTeks(b) + '</div>' +
      '<p><b>' + esc(t('skor')) + ': ' + P.skor + '</b></p>' + (rekod ? '<p>' + esc(t('rekodBaharu')) + '</p>' : '') +
      '<table>' + baris + '</table>',
      [{ teks: t('mainLagi'), id: 'hgLagi', klik: function () { keMenu(); mulaBab(n); } },
       { teks: t('petaBab'), kelas: 'btn-hantu', klik: keMenu },
       { teks: P.cfg.campur ? t('cabaranModul') : t('ulangModul') + n, kelas: 'btn-hantu', href: 'index.html#bab-' + n }]);
    $('tindihPanel').querySelectorAll('.btn-hantu').forEach(function (x) { x.style.color = '#14213d'; x.style.borderColor = '#cbd5e1'; });
  }
  function bunyiMenang() {
    if (!bunyiHidup()) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = new AC(), n0 = c.currentTime;
      [523, 659, 784, 1047].forEach(function (f, i) {
        var o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = 'triangle';
        g.gain.setValueAtTime(0.0001, n0 + i * 0.12); g.gain.exponentialRampToValueAtTime(0.12, n0 + i * 0.12 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, n0 + i * 0.12 + 0.3);
        o.connect(g); g.connect(c.destination); o.start(n0 + i * 0.12); o.stop(n0 + i * 0.12 + 0.32);
      });
      setTimeout(function () { try { c.close(); } catch (e) { } }, 1200);
    } catch (e) { }
  }
  function keMenu() {
    if (P && P.jam) clearInterval(P.jam);
    P = null; cur = -1;
    tutupTindih();
    $('pentas').innerHTML = '';
    $('main').hidden = true; $('menu').hidden = false;
    try { if (window.HAPT) HAPT.forget(); } catch (e) { }
    lukisMenu();
  }
  $('keluar').addEventListener('click', keMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('main').hidden && $('tindih').hidden) keMenu(); });

  /* ---------- Untuk ujian automatik ---------- */
  window.HG_UJI = {
    keadaan: function () { return P ? { skor: P.skor, rentetan: P.rentetan, rentetanMaks: P.rentetanMaks, k: P.k, N: P.N, lap: P.lap, q: P.q, pertama: P.pertama, hasil: P.hasil.filter(function (x) { return x.sah; }), semua: P.hasil.slice(), cubaan: P.cubaan || 0, ps: P.ps } : null; },
    modul: function () { return P && P.M ? P.M.win : null; },
    mulaBab: mulaBab, keMenu: keMenu,
    /* muat satu modul terus (imbasan terjemahan setiap penjana); bingkai dalam HG_UJI._m.frame */
    muatModul: function (n, i) {
      return muatPelancar(n).then(function (L) { return muatModul(L, n, i); }).then(function (M) { window.HG_UJI._m = M; return M.win.HG.senarai().length; });
    }
  };

  lukisMenu();
  /* pautan terus: permainan.html#bab-2 */
  var m = /^#bab-(\d+)$/.exec(location.hash);
  if (m && window.HG_BAB[+m[1]]) mulaBab(+m[1]);
})();
