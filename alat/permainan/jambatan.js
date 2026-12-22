/* Jambatan permainan: dijalankan DI DALAM modul (iframe), selepas skrip modul.
   - Penjana soalan didaftarkan oleh cangkuk pada U.challenge dan K.quiz (lihat enjin.js: CANGKUK).
   - Soalan dipaparkan dengan komponen modul sendiri (U.choice, U.num), di dalam panel misi asalnya,
     supaya "Saya tersangkut", Petak Jawapan, penyemak jawapan dan terjemahan kekal sama seperti modul.
   - Hasil dihantar kepada enjin melalui panggilan balik: salah, dibantu, betul{pertama, dibantu, didedah}. */
(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('hg');
  var gaya = doc.createElement('style');
  gaya.id = 'hg-gaya';
  gaya.textContent =
    'html.hg header.mod-head,html.hg footer,html.hg .hap-mbar,html.hg .hap-mnav,html.hg .hap-hero,html.hg .hap-tipbtn,html.hg .game-intro,html.hg .game-strip{display:none!important}' +
    'html.hg main>section.panel:not(.hg-on){display:none!important}' +
    'html.hg section.hg-on>*:not(.hg-stage){display:none!important}' +
    'html.hg section.hg-on{display:block!important;margin:0!important}' +
    'html.hg body{padding-bottom:260px}' +
    '.hg-teruskan{width:100%;min-height:52px;margin-top:14px;font-size:18px}' +
    '.hg-stage .qcard{margin-top:0}' +
    /* Kad Pantas (html.hg-kad): rupa kad keputusan; soalan tetap dipaparkan oleh U.choice modul */
    'html.hg-kad .hg-stage .qcard{border:3px solid #c9a227;box-shadow:0 8px 0 #e9d9a0,0 14px 24px #0002}' +
    'html.hg-kad .hg-stage .opts>button{min-height:60px;font-size:1.08em}' +
    /* pilihan panjang (cth. Bab 6: P memuaskan y < -2x + 1 (rantau bawah)) mesti dibalut, bukan terkeluar skrin */
    'html.hg-kad .hg-stage .opts>button{max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere}html.hg-kad .hg-stage .opts>button .m{white-space:normal}' +
    'html.hg-kad .hg-stage .opts:has(>button:nth-child(2):last-child){display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    'html.hg-kad .hg-stage .opts:has(>button:nth-child(2):last-child)>button{margin:0;text-align:center;justify-content:center}' +
    '.hg-stage .hg-rapat table{min-width:0!important;width:100%;font-size:.8rem}.hg-stage .hg-rapat th,.hg-stage .hg-rapat td{padding:5px 4px!important;white-space:normal!important;overflow-wrap:normal}' +
    /* soalan lorek: sasaran sentuh >= 44 px */
    '.hg-stage .hg-lorek .vchips button,.hg-stage .hg-lorek .actions button{min-height:44px;min-width:44px}';
  (doc.head || doc.documentElement).appendChild(gaya);

  var KOLAM = window.__HG || [];
  var semasa = null;          // keadaan soalan aktif
  var Uref = window.U;

  /* Senarai rata penjana: [{panel, sumber, gi, gens}] */
  var SENARAI = [];
  KOLAM.forEach(function (k) {
    var panel = '';
    try {
      var el = k.host && k.host.nodeType ? k.host : (k.hostId ? doc.getElementById(k.hostId) : null);
      while (el && !(el.tagName === 'SECTION' && /\bpanel\b/.test(el.className))) el = el.parentNode;
      panel = (el && el.id) || k.panel || '';
    } catch (e) { panel = k.panel || ''; }
    k.gens.forEach(function (g, gi) { SENARAI.push({ panel: panel, sumber: k.sumber, gi: gi, gen: g, hostId: k.hostId }); });
  });

  /* Isyarat bunyi modul menandakan betul/salah (dipanggil oleh U.choice dan U.num) */
  var okAsal = Uref.sfx.ok, badAsal = Uref.sfx.bad;
  Uref.sfx.ok = function () { if (semasa && !semasa.selesai) semasa.okDipanggil = true; return okAsal.apply(this, arguments); };
  Uref.sfx.bad = function () {
    if (semasa && !semasa.selesai) { semasa.salah++; semasa.cb({ jenis: 'salah' }); }
    return badAsal.apply(this, arguments);
  };

  function pentas(panelId) {
    var on = doc.querySelectorAll('section.hg-on');
    for (var i = 0; i < on.length; i++) on[i].classList.remove('hg-on');
    var p = panelId ? doc.getElementById(panelId) : null;
    if (!p) p = doc.querySelector('main>section.panel') || doc.body;
    p.classList.add('hg-on');
    var s = p.querySelector(':scope>.hg-stage');
    if (!s) { s = doc.createElement('div'); s.className = 'hg-stage'; p.appendChild(s); }
    s.innerHTML = '';
    return s;
  }

  /* ---------- Soalan lorek rajah Venn (Bab 4) ----------
     Cangkuk pada shadeMission modul mendaftarkan fungsi ask() misi "Lorek" itu sendiri. Permainan memindahkan kad
     soalan (#mNQ) dan alat lorek (#mNShade) ke pentas, kemudian memanggil ask(): ungkapan, rajah, penyemak
     (K.vshade + K.vregions), mesej salah, petunjuk dan "Tunjukkan jawapan" ialah kod modul yang sudah diterjemah.
     Keputusan guru 22 Dis 2026: semakan tanpa lorekan tidak dikira sebagai cubaan. */
  var MESEJ_KOSONG = (function () {
    var sk = doc.scripts;
    for (var i = 0; i < sk.length; i++) { var m = /!sel\.length \? '([^']*)'/.exec(sk[i].textContent); if (m) return m[1]; }
    return 'Belum ada kawasan dilorek.';
  })();
  function tanyaLorek(e, cb, label) {
    var m = e.hostId.replace(/Shade$/, '');
    if (!e.q) { e.q = doc.getElementById(m + 'Q'); e.host = doc.getElementById(e.hostId); }
    var s = pentas(e.panel);
    var st = { salah: 0, dibantu: false, selesai: false, okDipanggil: false, cb: cb };
    semasa = st;
    s.appendChild(e.q); s.appendChild(e.host);
    e.host.classList.add('hg-lorek');
    if (!e.host.__hgKosong) {
      e.host.__hgKosong = true;
      /* fasa tangkap: berjalan sebelum pendengar butang "Semak lorekan" modul, jadi cubaan tidak dikira */
      e.host.addEventListener('click', function (ev) {
        var b = ev.target && ev.target.closest ? ev.target.closest('button') : null, acts = e.host.querySelector('.actions');
        if (!b || !acts || b !== acts.firstElementChild || e.host.querySelector('.vchips button.on')) return;
        if (semasa && semasa.selesai) return;
        ev.stopPropagation(); ev.preventDefault();
        var stEl = e.host.querySelector('.status');
        if (stEl) Uref.say(stEl, 'bad', '❌ ' + MESEJ_KOSONG);
      }, true);
    }
    var teruskan = Uref.btn('gold hidden hg-teruskan', label.teruskan || 'Teruskan ›');
    s.appendChild(teruskan);
    teruskan.addEventListener('click', function () { if (st.selesai) cb({ jenis: 'teruskan' }); });
    function habis(ev) {
      if (st.selesai || semasa !== st) return;
      st.selesai = true;
      teruskan.classList.remove('hidden');
      cb(ev);
      setTimeout(function () { try { teruskan.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) { } }, 80);
    }
    window.__HGL = function (cfg) {
      var asal = cfg.onCheck;
      cfg.onCheck = function (ok, first) {
        try { if (asal) asal.apply(this, arguments); } catch (x) { }
        if (ok) habis({ jenis: 'betul', pertama: !!first && st.salah === 0, dibantu: false, didedah: false, pilihan: 0 });
        else habis({ jenis: 'betul', pertama: false, dibantu: false, didedah: true, pilihan: 0 });   /* "Tunjukkan jawapan" */
      };
    };
    try { e.gen(); } finally { window.__HGL = null; }
    try { window.scrollTo(0, 0); } catch (x) { }
    return { jenis: 'lorek', panel: e.panel, sumber: e.sumber };
  }

  /* Ungkapan matematik (.m, white-space:nowrap dalam modul) yang lebih lebar daripada kad, contohnya senarai data panjang
     Bab 8 "21, 22, 23, 34, ...", dibenarkan dibalut supaya tidak terkeluar skrin telefon. Ungkapan pendek kekal satu baris. */
  function balutPanjang() {
    var s = doc.querySelector('section.hg-on .hg-stage');
    if (!s) return;
    /* jadual yang lebih lebar daripada bekasnya (Bab 10 pada 320-360 px: lajur "Sebenar" terlindung) dirapatkan */
    var tb = s.querySelectorAll('.tblwrap');
    for (var j = 0; j < tb.length; j++) if (tb[j].scrollWidth > tb[j].clientWidth + 2) tb[j].classList.add('hg-rapat');
    var m = s.querySelectorAll('.m'), had = doc.documentElement.clientWidth;
    for (var i = 0; i < m.length; i++) {
      var e = m[i];
      /* ungkapan diikuti terus oleh elemen tanpa ruang (cth. Bab 8: '... 79</span><b>Choose'): beri titik pecah baris */
      var nx = e.nextSibling;
      if (nx && nx.nodeType === 1 && nx.tagName !== 'WBR' && nx.tagName !== 'BR') e.parentNode.insertBefore(doc.createElement('wbr'), nx);
      if (e.style.whiteSpace === 'normal') continue;
      /* hujung kanan ungkapan melepasi pentas (ungkapan panjang, atau bermula di tengah baris dan tidak muat) */
      var bekas = e.parentElement && e.parentElement.closest('.q,.qcard,.hg-stage') || s;
      var kanan = Math.min(bekas.getBoundingClientRect().right, had);
      if (e.getBoundingClientRect().right > kanan + 1) {
        e.style.whiteSpace = 'normal';
        /* ungkapan inline-block yang panjang: baris sendiri, supaya teks yang melekat selepasnya (tanpa ruang) boleh turun */
        if (getComputedStyle(e).display === 'inline-block') e.style.display = 'block';
      }
    }
  }
  window.addEventListener('resize', balutPanjang);

  function tanya(i, cb, label, warisan) {
    label = label || {};
    doc.documentElement.classList.toggle('hg-kad', label.gaya === 'kad');
    var e = SENARAI[i];
    if (!e) throw new Error('penjana tiada: ' + i);
    if (e.sumber === 'lorek') return tanyaLorek(e, cb, label);
    var Q = e.gen();
    var s = pentas(e.panel);
    /* warisan: soalan serupa selepas Petak Jawapan kekal dibantu (tiada mata penuh), seperti modul */
    var st = { salah: warisan ? warisan.salah : 0, dibantu: !!(warisan && warisan.dibantu), selesai: false, okDipanggil: false, cb: cb };
    semasa = st;
    var spec, jenis;
    if (e.sumber === 'kuiz') {
      if (Q.num) { jenis = 'num'; spec = {}; for (var k in Q.num) if (Object.prototype.hasOwnProperty.call(Q.num, k)) spec[k] = Q.num[k]; }
      else { jenis = 'choice'; spec = { opts: Q.opts, keep: Q.keep }; }
    } else if (Q.type === 'choice') { jenis = 'choice'; spec = { opts: Q.opts, sol: Q.sol, help: Q.help }; }
    else { jenis = 'num'; spec = { label: Q.label, ans: Q.ans, unit: Q.unit, errs: Q.errs, hint: Q.hint, rel: Q.rel, sol: Q.sol, help: Q.help, revealText: label.tunjuk || 'Tunjukkan penyelesaian' }; }

    var kad = Uref.h('div', 'qcard', (Q.tag ? '<span class="tag">' + Q.tag + '</span>' : '') + (Q.q ? '<div class="q">' + Q.q + '</div>' : ''));
    kad.setAttribute('data-hap-gen', String(e.gi));
    st.ans = spec.ans;          /* untuk ujian automatik sahaja (_uji) */
    s.appendChild(kad);
    var pegang = Uref.h('div', '');
    kad.appendChild(pegang);
    var solHtml = spec.sol || '';
    var sol = solHtml ? Uref.h('div', 'work hidden', '<b>' + (label.penyelesaian || 'Penyelesaian') + '</b>' + solHtml) : null;
    if (sol) kad.appendChild(sol);
    var teruskan = Uref.btn('gold hidden hg-teruskan', label.teruskan || 'Teruskan ›');
    s.appendChild(teruskan);
    teruskan.addEventListener('click', function () {
      /* Petak Jawapan menutup kawalan soalan (reka bentuk modul T4): soalan direkod sebagai dibantu */
      if (!st.selesai) { st.selesai = true; cb({ jenis: 'betul', pertama: false, dibantu: true, didedah: false }); }
      cb({ jenis: 'teruskan' });
    });

    spec.retry = function () { if (!st.selesai) tanya(i, cb, label, { salah: st.salah, dibantu: st.dibantu }); };
    if (st.dibantu) teruskan.classList.remove('hidden');
    spec.onHelped = function () {
      if (st.dibantu) return;
      st.dibantu = true;
      teruskan.classList.remove('hidden');
      cb({ jenis: 'dibantu' });
    };
    function betul(pertama) {
      if (st.selesai) return;
      st.selesai = true;
      if (sol) sol.classList.remove('hidden');
      teruskan.classList.remove('hidden');
      var didedah = !st.okDipanggil;          // "Tunjukkan penyelesaian" tanpa menjawab
      cb({ jenis: 'betul', pertama: !!pertama && !st.dibantu && st.salah === 0 && !didedah, dibantu: st.dibantu, didedah: didedah,
        pilihan: jenis === 'choice' ? (spec.opts || []).length : 0 });
      setTimeout(function () { try { teruskan.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (x) { } }, 80);
    }
    if (jenis === 'choice') { spec.onRight = betul; Uref.choice(pegang, spec); }
    else Uref.num(pegang, spec, betul);
    balutPanjang();
    try { window.scrollTo(0, 0); } catch (x) { }
    return { jenis: jenis, panel: e.panel, sumber: e.sumber };
  }

  window.HG = {
    senarai: function () { return SENARAI.map(function (e) { return { panel: e.panel, sumber: e.sumber, gi: e.gi }; }); },
    tanya: tanya,
    balut: balutPanjang,
    /* untuk ujian automatik sahaja: jawapan soalan aktif */
    _uji: function () {
      var s = doc.querySelector('section.hg-on .hg-stage');
      if (!s) return null;
      var vs = s.querySelector('.vshade[data-ans]');
      if (vs) return { type: 'lorek', ans: vs.getAttribute('data-ans').split(',').filter(Boolean) };
      var hh = window.HAP_HELP && window.HAP_HELP.handles || [];
      for (var i = hh.length - 1; i >= 0; i--) { var h = hh[i]; if (h.el && s.contains(h.el) && h.key) { var k = h.key(); if (k && k.type === 'num' && semasa) k.tepat = semasa.ans; return k; } }
      return null;
    }
  };
  try { if (window.parent && window.parent.HG_SEDIA) window.parent.HG_SEDIA(window); } catch (e) { }
})();
