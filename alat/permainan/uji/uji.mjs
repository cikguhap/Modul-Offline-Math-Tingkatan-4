// Ujian Mod Permainan (Node + Playwright + Microsoft Edge). Tiada pakej dipasang dalam repo.
//   HG_PW=<folder yang mengandungi node_modules/playwright-core> node alat/permainan/uji/uji.mjs [bab] [bilanganMain]
// Semakan:
//   1. Dibuka melalui file:// dan SEMUA permintaan http/https disekat (luar talian sebenar).
//   2. Main dari awal hingga akhir, BM dan EN, dengan jawapan salah, betul lewat, dibantu (Petak Jawapan),
//      didedah (Tunjukkan penyelesaian) dan betul cubaan pertama. Skor dibandingkan dengan peraturan.
//   3. Jawapan daripada kunci Petak Jawapan diterima oleh penyemak modul (setiap soalan betul dijawab begini).
//   4. Ralat konsol (pageerror, console.error) = 0 dalam semua bingkai.
//   5. Tiada tatal mendatar pada 320, 360, 390 px; sasaran sentuh utama >= 44 px.
//   6. Butang Mod Permainan dalam index.html membuka permainan.html.
//   7. index.html sama dengan main kecuali jalur butang (blok bab tidak berubah).
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '..', '..', '..');
const PW = process.env.HG_PW;
if (!PW) { console.error('Tetapkan HG_PW kepada folder yang ada node_modules/playwright-core'); process.exit(2); }
const { chromium } = createRequire(path.join(PW, 'x.js'))('playwright-core');
const EDGE = process.env.HG_EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BAB = +(process.argv[2] || 2);
const ULANG = +(process.argv[3] || 1);
const MATA = { pertama: 10, bonus: 5, lewat: 4 };

let gagal = 0;
const lulus = (ok, msg) => { console.log((ok ? '  LULUS ' : '  GAGAL ') + msg); if (!ok) gagal++; };

const br = await chromium.launch({ executablePath: EDGE, headless: true });
const url = (f, h = '') => pathToFileURL(path.join(ROOT, f)).href + h;

async function konteks(lang, lebar = 360, awal = null) {
  const ctx = await br.newContext({ viewport: { width: lebar, height: 760 }, hasTouch: true });
  const luar = [];
  await ctx.route('**/*', (r) => { const u = r.request().url(); if (/^https?:/.test(u)) { luar.push(u); return r.abort(); } return r.continue(); });
  await ctx.addInitScript((a) => {
    const lg = a.lg;
    try {
      if (!localStorage.getItem('__hg_init')) {
        localStorage.setItem('__hg_init', '1');
        localStorage.setItem('sekolah-maya-identiti', 'tokenujian_abcdefghijklmnopqrstuvwxyz');
        localStorage.setItem('modulT4-lang', lg);
        localStorage.setItem('hap_mute', '1');
        if (a.awal) localStorage.setItem(a.kunci, JSON.stringify(a.awal));
      }
    } catch (e) { }
  }, { lg: lang, awal, kunci: 'T4-G-B' + String(BAB).padStart(2, '0') });
  const ralat = [];
  return { ctx, luar, ralat };
}
function dengar(page, ralat) {
  page.on('pageerror', (e) => ralat.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|net::|Failed to load resource/.test(m.text())) ralat.push('console: ' + m.text()); });
}

async function modulFrame(page) {
  for (let i = 0; i < 100; i++) {
    const f = page.frames().find((fr) => fr !== page.mainFrame() && fr.name() !== 'pelancar' && fr.parentFrame() === page.mainFrame() && fr.url() === 'about:srcdoc');
    const h = await page.evaluate(() => { const w = window.HG_UJI && HG_UJI.modul(); return !!w; });
    if (h) {
      const handle = await page.evaluateHandle(() => HG_UJI.modul().frameElement);
      const el = handle.asElement(); const fr = el && await el.contentFrame();
      if (fr) return fr;
    }
    await page.waitForTimeout(100);
  }
  throw new Error('bingkai modul tiada');
}

/* Bab 9: kunci Petak Jawapan modul dibundarkan (cth. 1/6 -> "0.1667", 8/21 -> "0.381"), tetapi penyemak hanya menerima
   pecahan atau perpuluhan tepat (PROGRESS.md bahagian 18, isu 4). Jika kunci tidak tepat, hantar pecahan bagi nilai tepat. */
function pecahan(t, ans) {
  if (typeof ans !== 'number' || Math.abs(+t - ans) < 1e-12) return t;
  for (let d = 2; d <= 100000; d++) { const n = Math.round(ans * d); if (Math.abs(n / d - ans) < 1e-10) return n + '/' + d; }
  return t;
}

/* bab bagi soalan semasa (Bab 11: berubah setiap soalan) */
let babSoalan = BAB;
async function jawab(fr, mod) {
  // mod: 'betul' | 'salah' | 'bantu' | 'dedah'
  const kunci = await fr.evaluate(() => HG._uji());
  if (!kunci) throw new Error('kunci jawapan tiada');
  if (kunci.type === 'lorek') return jawabLorek(fr, mod, kunci);
  const pilihan = kunci.type === 'choice';
  async function hantarNombor(v) {
    await fr.evaluate((val) => {
      const s = document.querySelector('section.hg-on .hg-stage');
      const inp = s.querySelector('.answer-row input'); inp.value = val;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      const go = s.querySelector('.answer-row button'); go.click();
    }, v);
  }
  async function klikPilihan(i) { await fr.evaluate((k) => { document.querySelectorAll('section.hg-on .hg-stage .opts > button')[k].click(); }, i); }
  if (mod === 'salah') {
    if (pilihan) { const n = await fr.evaluate(() => document.querySelectorAll('section.hg-on .hg-stage .opts > button').length); await klikPilihan(kunci.index === 0 ? 1 : 0); if (n < 2) throw new Error('satu pilihan sahaja'); }
    else await hantarNombor('987654');
    return jawab(fr, 'betul');
  }
  if (mod === 'bantu') {
    for (let i = 0; i < 3; i++) await fr.evaluate(() => document.querySelector('section.hg-on .hg-stage .hapH-btn').click());
    const ada = await fr.evaluate(() => !!document.querySelector('section.hg-on .hg-stage .hapH-box'));
    if (!ada) throw new Error('Petak Jawapan tidak muncul');
    return 'bantu';
  }
  if (mod === 'bantuUlang') {
    /* Petak Jawapan, kemudian "Cuba soalan baharu yang serupa", kemudian jawab betul: mesti kekal dibantu */
    await jawab(fr, 'bantu');
    await fr.evaluate(() => document.querySelector('section.hg-on .hg-stage .hapH-retry').click());
    await fr.waitForSelector('section.hg-on .hg-stage .qcard');
    await jawab(fr, 'betul');
    return 'bantuUlang';
  }
  if (mod === 'salah2') {
    if (pilihan) return jawab(fr, 'salah');
    await hantarNombor('987654'); await hantarNombor('987653');
    /* lapisan bantuan menggantikan "Tunjukkan penyelesaian" dengan Petak Jawapan */
    const dedah = await fr.evaluate(() => [...document.querySelectorAll('section.hg-on .hg-stage .actions button.secondary')].some((x) => !x.classList.contains('hidden')));
    if (dedah) throw new Error('butang Tunjukkan penyelesaian masih ada');
    return jawab(fr, 'betul');
  }
  if (pilihan) await klikPilihan(kunci.index); else await hantarNombor(babSoalan === 9 ? pecahan(kunci.text, kunci.tepat) : kunci.text);
  return pilihan ? 'pilihan' : 'nombor';
}

/* Soalan lorek rajah Venn (Bab 4): kunci = kod kawasan jawapan (data-ans modul).
   betul: semak tanpa lorekan dahulu (mesti TIDAK dikira sebagai cubaan), kemudian lorek tepat.
   salah / salah2: lorekan berlebihan 1 / 2 kali, kemudian tepat (betul lewat, +4).
   bantu / bantuUlang: 3 lorekan salah, kemudian "Tunjukkan jawapan" (didedah, 0 mata). */
async function jawabLorek(fr, mod, kunci) {
  const lorek = (kod) => fr.evaluate((kod) => {
    const h = document.querySelector('section.hg-on .hg-stage .vshade');
    const [semak, padam] = h.querySelectorAll('.actions > button');
    padam.click();
    kod.forEach((c) => h.querySelector('.vchips button[data-code="' + c + '"]').click());
    h.querySelector('.actions > button').click();
  }, kod);
  const salahKod = await fr.evaluate((ans) => {
    const x = [...document.querySelectorAll('section.hg-on .hg-stage .vchips button')].map((b) => b.dataset.code).find((c) => !ans.includes(c));
    return ans.concat([x]);
  }, kunci.ans);
  const bilSalah = mod === 'salah' ? 1 : mod === 'salah2' ? 2 : (mod === 'bantu' || mod === 'bantuUlang') ? 3 : 0;
  if (mod === 'betul') {
    const sebelum = await fr.evaluate(() => document.querySelector('section.hg-on .hg-stage .vshade .status').textContent);
    await lorek([]);
    const st = await fr.evaluate(() => ({ t: document.querySelector('section.hg-on .hg-stage .vshade .status').textContent, show: !!document.querySelector('section.hg-on .hg-stage .vshow') }));
    if (!st.t || st.t === sebelum) throw new Error('semakan kosong: tiada mesej');
    semakKosong++;
  }
  for (let i = 0; i < bilSalah; i++) await lorek(salahKod);
  if (bilSalah === 3) {
    const ada = await fr.evaluate(() => { const b = document.querySelector('section.hg-on .hg-stage .vshow'); if (b) b.click(); return !!b; });
    if (!ada) throw new Error('butang Tunjukkan jawapan tidak muncul selepas 3 cubaan');
    return 'lorekDedah';
  }
  if (bilSalah) {
    const hint = await fr.evaluate(() => document.querySelector('section.hg-on .hg-stage .vshade .status').textContent);
    if (bilSalah === 2 && hint.length < 40) throw new Error('petunjuk tidak dipaparkan pada cubaan ke-2');
  }
  await lorek(kunci.ans);
  return 'lorek';
}
let semakKosong = 0;

/* kata BM yang tidak sepatutnya tinggal dalam versi EN (Bab 2 dan Bab 3) */
const BM_KATA = new RegExp('\\b(' + [
  'Tukar', 'Hitung', 'Nyatakan', 'Diberi', 'Antara', 'yang manakah', 'nombor dalam asas', 'asas sepuluh', 'Beri jawapan', 'daripada',
  'Penyelesaian', 'Soalan', 'Betul', 'Teruskan', 'Pusingan', 'Jawapan', 'ialah', 'bagi',
  'Pernyataan', 'pernyataan', 'benar', 'palsu', 'Benar', 'Palsu', 'Premis', 'Kesimpulan', 'hujah', 'Hujah', 'Jika', 'maka',
  'Semua', 'penafian', 'Penafian', 'akas', 'songsangan', 'kontrapositif', 'penyangkal', 'munasabah', 'Tentukan', 'Pilih',
  'Lengkapkan', 'Teliti', 'Nilai hujah', 'gandaan', 'faktor', 'nombor perdana', 'Bukan', 'Kenal pasti', 'Bentuk', 'Pola nombor',
  'deduktif', 'induktif', 'Sah', 'Akas', 'Songsangan', 'Kontrapositif', 'poligon', 'Tidak sah', 'kuat', 'lemah',
  'Objek', 'Imej', 'Rajah', 'Graf', 'graf', 'paksi simetri', 'punca', 'Punca', 'ungkapan kuadratik', 'pintasan', 'Selesaikan',
  'Lakaran', 'lakaran', 'persamaan', 'fungsi', 'berbentuk', 'kolam', 'dawai', 'laluan', 'titik', 'lengkok', 'sempit', 'lebar', 'Cari', 'nombor',
  'Lorek', 'lorek', 'lorekan', 'dilorek', 'berlorek', 'kawasan', 'mewakili', 'Semak', 'Tunjukkan', 'Senaraikan', 'unsur', 'bilangan', 'sahaja',
  'murid', 'orang', 'Tekan', 'butang', 'bulatan', 'pelengkap', 'persilangan', 'kesatuan', 'manakah', 'Hitung', 'dan',
  'bucu', 'Bucu', 'tepi', 'Tepi', 'darjah', 'Darjah', 'terarah', 'berpemberat', 'subgraf', 'pokok', 'rangkaian', 'Rangkaian', 'jarak', 'terpendek', 'jalan', 'stesen', 'kereta', 'Nama',
  'rantau', 'Rantau', 'ketaksamaan', 'Ketaksamaan', 'memuaskan', 'sempadan', 'garis', 'Garis', 'putus', 'lurus', 'sistem', 'atas', 'bawah', 'kiri', 'kanan', 'paling', 'sekurang', 'selebih', 'tidak melebihi', 'kurang', 'lebih',
  'laju', 'Laju', 'jarak', 'Jarak', 'masa', 'Masa', 'pecutan', 'nyahpecutan', 'pegun', 'purata', 'perjalanan', 'Perjalanan', 'minit', 'jam', 'saat', 'luas', 'Luas', 'kecerunan', 'seragam', 'tempoh', 'bergerak', 'Pecutan',
  'serakan', 'Serakan', 'julat', 'Julat', 'kuartil', 'Kuartil', 'varians', 'Varians', 'sisihan piawai', 'Sisihan', 'plot kotak', 'batang', 'daun', 'pencilan', 'konsisten', 'markah', 'set data', 'cerapan',
  'kebarangkalian', 'Kebarangkalian', 'peristiwa', 'bergabung', 'bersandar', 'Bersandar', 'saling eksklusif', 'kesudahan', 'ruang sampel', 'Ruang sampel', 'guli', 'dadu', 'syiling', 'dilambung', 'diputar', 'pemutar', 'rawak', 'pemulangan', 'Pemulangan', 'Konjektur', 'Pendaraban', 'Rumus', 'keping', 'kad', 'merah', 'biru', 'hijau', 'kuning', 'gambar', 'angka', 'gol', 'sepakan', 'lulus', 'hujan', 'ganjil', 'genap', 'bernombor',
  'simpanan', 'Simpanan', 'menyimpan', 'perbelanjaan', 'Perbelanjaan', 'pendapatan', 'Pendapatan', 'gaji', 'Keperluan', 'keperluan', 'Kehendak', 'kehendak', 'matlamat', 'Matlamat', 'kewangan', 'Kewangan', 'sebulan', 'bulanan', 'tetap', 'Tetap', 'Kelaskan', 'harga', 'berharga', 'sewa', 'bil', 'wang', 'tabung', 'Langkah', 'langkah', 'pelan', 'Pelan', 'Aliran tunai', 'bas', 'berbasikal', 'motosikal', 'berjalan'
].join('|') + ')\\b');
const kunciSimpan = 'T4-G-B' + String(BAB).padStart(2, '0');
/* sisa terjemahan yang sudah wujud dalam modul asal (bukan ralat permainan) */
const DIKETAHUI = (JSON.parse(fs.readFileSync(path.join(DIR, 'diketahui.json'), 'utf8'))[BAB]) || {};

async function kiraPilihan(fr) { return fr.evaluate(() => document.querySelectorAll('section.hg-on .hg-stage .opts > button').length); }

/* bos: Bab 10 hanya ada dua SP, jadi cubaan semula dibezakan mengikut penjana, bukan modul sahaja */
const cap = (x) => BAB === 10 ? x.modul + ':' + x.penjana : x.modul;

async function mainSekali(lang, pusingan, awal = null, wajibDuaGerbang = false, gagalBos = false) {
  semakKosong = 0;
  console.log(`\n== Bab ${BAB}, ${lang.toUpperCase()}, main ke-${pusingan}${awal ? ' (kursor awal ' + JSON.stringify(awal.rot) + ')' : ''} ==`);
  const { ctx, luar, ralat } = await konteks(lang, 360, awal);
  const page = await ctx.newPage(); dengar(page, ralat);
  await page.goto(url('permainan.html'));
  await page.waitForSelector('#main' + BAB);
  lulus(await page.evaluate(() => document.documentElement.lang) === lang, 'bahasa halaman ' + lang);
  await page.click('#main' + BAB);
  await page.waitForSelector('#hgMula:not([disabled])', { timeout: 30000 });
  await page.click('#hgMula');
  const { N, ps } = await page.evaluate(() => HG_UJI.keadaan());
  const misiPertama = ps.findIndex((p) => p.jenis === 'misi');
  /* peringkat yang sengaja digagalkan (cubaan pertama): modul ditetapkan bagi setiap bab, jika tiada guna misi pertama */
  const GAGAL_MODUL = { 1: 7, 3: 7, 4: 7, 6: 7, 9: 3, 10: 2 };
  const lapGagal = GAGAL_MODUL[BAB] ? ps.findIndex((p) => p.modul === GAGAL_MODUL[BAB] && !p.bos) : misiPertama;
  const lapBos = ps.findIndex((p) => p.bos);
  let bosDilihat = false, bosSalah = false, bosGagalSelesai = false, sebelumBos = null, bosUlang = null;
  /* pelan jawapan (c = bilangan soalan dijawab, termasuk cubaan semula):
     0 salah->betul, 3 Petak Jawapan, 4 dua kali salah (nombor), 8 Petak Jawapan -> soalan serupa -> betul, lain betul.
     Peringkat misi pertama, cubaan pertama: bantu, bantu, betul -> mesti GAGAL dan dimulakan semula. */
  let jangka = 0, rentetan = 0, c = 0, bmTinggal = [], bmDiketahui = new Set(), gagalDiuji = false, duaDiuji = false, duaDilihat = false, duaGerbang = false;
  const log = [];                       // {lap, mata}
  const jenisDilihat = new Set();
  let takK = null;
  for (let guard = 0; guard < 200; guard++) {
    if (await page.$('#tindih:not([hidden]) #hgLagi')) break;
    if (await page.$('#tindih:not([hidden]) #hgUlang')) {
      const st = await page.evaluate(() => HG_UJI.keadaan());
      lulus(st.lap === lapGagal || (gagalBos && st.lap === lapBos), `peringkat ${st.lap + 1} gagal seperti dirancang`);
      if (gagalBos && st.lap === lapBos && !bosGagalSelesai) {
        const modulCubaan1 = st.semua.filter((x) => x.lap === lapBos).map(cap);
        await page.click('#hgUlang'); gagalDiuji = true; bosGagalSelesai = true; rentetan = 0;
        log.filter((x) => x.lap === st.lap && x.sah).forEach((x) => { x.sah = false; jangka -= x.mata; });
        await page.waitForSelector('#tindih:not([hidden]) #hgLap:not([disabled])', { timeout: 30000 });
        const st2 = await page.evaluate(() => HG_UJI.keadaan());
        lulus(st2.skor === sebelumBos.skor && st2.pertama === sebelumBos.pertama && st2.cubaan === sebelumBos.cubaan + 1,
          `bos gagal: skor ${st2.skor} = ${sebelumBos.skor}, betul pertama ${st2.pertama} = ${sebelumBos.pertama}, cubaan ${st2.cubaan}`);
        bosUlang = { modulCubaan1 };
        continue;
      }
      log.filter((x) => x.lap === st.lap && x.sah).forEach((x) => { x.sah = false; jangka -= x.mata; });
      rentetan = 0;                     // gagal peringkat memutuskan rentetan
      await page.click('#hgUlang'); gagalDiuji = true; continue;
    }
    if (await page.$('#tindih:not([hidden]) #hgLap')) { await page.waitForSelector('#tindih:not([hidden]) #hgLap:not([disabled])', { timeout: 30000 }); await page.click('#hgLap'); }
    const fr = await modulFrame(page);
    await fr.waitForSelector('section.hg-on .hg-stage .qcard', { timeout: 15000 });
    const st = await page.evaluate(() => HG_UJI.keadaan());
    const k = st.hasil.length - 1;      // rekod soalan aktif (enjin merekod semasa soalan dipaparkan)
    if (lang === 'en') {
      const teks = await fr.evaluate(() => { const w = document.createTreeWalker(document.querySelector('section.hg-on .hg-stage'), NodeFilter.SHOW_TEXT); const a = []; while (w.nextNode()) { const p = w.currentNode.parentElement; if (p && p.closest('.hidden,[hidden]')) continue; a.push(w.currentNode.nodeValue); } return a.join(' '); });
      const semua = teks.match(new RegExp(BM_KATA.source, 'g')) || [];
      semua.forEach((w) => { if (DIKETAHUI[w]) bmDiketahui.add(w); });
      const baharu = semua.filter((w) => !DIKETAHUI[w]);
      if (baharu.length) bmTinggal.push(`[${c}] "${baharu.join(', ')}" dalam: ${teks.replace(/\s+/g, ' ').slice(0, 160)}`);
    }
    const q = st.q, dalamGagal = st.lap === lapGagal && st.cubaan === 0 && !gagalBos;
    if (st.lap === lapBos) {
      /* bingkai yang dipaparkan mesti bingkai soalan semasa */
      const ok = await page.evaluate(() => { const w = HG_UJI.modul(); return !!w && !w.frameElement.hidden && [...document.querySelectorAll('#pentas iframe')].filter((f) => !f.hidden).length === 1; });
      if (!ok) lulus(false, `bos soalan ${q + 1}: bingkai dipaparkan tidak sepadan`);
      if (q === 0 && !sebelumBos && gagalBos) sebelumBos = { skor: st.skor, pertama: st.pertama, cubaan: st.cubaan };
    }
    const bosGagalKini = gagalBos && st.lap === lapBos && !bosGagalSelesai;
    let mod = c === 0 ? 'salah' : c === 3 ? 'bantu' : c === 4 ? 'salah2' : c === 8 ? 'bantuUlang' : 'betul';
    const nPilihan = await kiraPilihan(fr);
    /* peringkat gagal: soalan 1 dan 2 tidak dikira (Petak Jawapan, atau salah lalu betul bagi soalan dua pilihan), soalan 3 betul */
    if (dalamGagal) { mod = q === 2 ? 'betul' : (q === 1 && nPilihan === 2 ? 'salah' : 'bantu'); if (mod === 'salah') duaGerbang = true; }
    /* soalan dua pilihan: salah kemudian betul mesti 0 mata (sekali bagi setiap main) */
    /* hanya soalan yang layak diuji (bukan dalam peringkat yang sengaja digagalkan, belum ditetapkan mod lain) */
    const calonDua = nPilihan === 2 && !dalamGagal && mod === 'betul';
    let duaKini = false;
    if (nPilihan === 2 && !duaDiuji && mod === 'betul' && !dalamGagal) { mod = 'salah'; duaKini = true; }
    /* bos: soalan pertama salah lalu betul; main gagalBos: cubaan pertama q0 dan q1 Petak Jawapan (2/4 < 3) */
    let bosKini = false;
    if (st.lap === lapBos) {
      bosDilihat = true;
      if (bosGagalKini) mod = q < 2 ? 'bantu' : 'betul';
      else if (q === 0 && (mod === 'betul' || duaKini)) { mod = 'salah'; bosKini = true; }
    }
    /* peringkat yang TIDAK dirancang gagal mesti masih boleh lulus: jawapan yang tidak dikira (Petak Jawapan, atau salah
       pada soalan dua pilihan) dihadkan kepada (soalan - lulus) bagi setiap cubaan peringkat */
    if (!dalamGagal && !bosGagalKini) {
      if (!takK || takK.lap !== st.lap || takK.cubaan !== st.cubaan) takK = { lap: st.lap, cubaan: st.cubaan, n: 0 };
      const lpK = ps[st.lap], had = lpK.n - lpK.lulus;
      const tak = mod === 'bantu' || mod === 'bantuUlang' || ((mod === 'salah' || mod === 'salah2') && nPilihan === 2);
      if (tak && takK.n + 1 > had) { mod = 'betul'; duaKini = false; bosKini = false; }
      else if (tak) takK.n++;
    }
    if (duaKini) duaDiuji = true;
    /* soalan dua pilihan yang layak dan tidak ditukar oleh had di atas */
    if (calonDua && duaDiuji) duaDilihat = true;
    if (bosKini) bosSalah = true;
    const hasil = await jawab(fr, mod);
    jenisDilihat.add(hasil);
    await fr.waitForSelector('section.hg-on .hg-teruskan:not(.hidden)', { timeout: 5000 });
    let jangkaHasil, mata = 0;
    if (hasil === 'lorekDedah') { rentetan = 0; jangkaHasil = 'didedah'; }
    else if (mod === 'salah' || mod === 'salah2') { rentetan = 0; mata = (hasil === 'pilihan' && nPilihan <= 2) ? 0 : MATA.lewat; jangkaHasil = 'lewat'; }
    else if (mod === 'bantu' || mod === 'bantuUlang') { rentetan = 0; jangkaHasil = 'dibantu'; }
    else { rentetan++; mata = MATA.pertama + (rentetan >= 3 ? MATA.bonus : 0); jangkaHasil = 'pertama'; }
    jangka += mata; log.push({ lap: st.lap, mata, sah: true });
    if (mod === 'bantu') await fr.click('section.hg-on .hg-teruskan');
    const rek = (await page.evaluate(() => HG_UJI.keadaan())).hasil[k];
    if (!rek || rek.hasil !== jangkaHasil) lulus(false, `soalan ${c + 1}: hasil ${rek && rek.hasil}, jangka ${jangkaHasil}`);
    if ((mod === 'salah' || mod === 'salah2') && rek && rek.salah < 1) lulus(false, `soalan ${c + 1}: jawapan salah tidak dikesan`);
    c++;
    if (mod !== 'bantu') await fr.click('section.hg-on .hg-teruskan');
  }
  await page.waitForSelector('#hgLagi', { timeout: 10000 });
  const akhir = await page.evaluate((kk) => ({ st: HG_UJI.keadaan(), simpan: localStorage.getItem(kk) }), kunciSimpan);
  const simpan = JSON.parse(akhir.simpan || '{}');
  const modulUnik = new Set(ps.filter((p) => !p.bos).map((p) => p.modul)).size;
  if (lapBos >= 0) lulus(bosDilihat && bosSalah, 'bos dicapai, satu jawapan salah, kemudian tamat');
  if (gagalBos) {
    const modulCubaan2 = akhir.st.hasil.filter((x) => x.lap === lapBos).map(cap);
    if (BAB === 10) lulus(akhir.st.hasil.filter((x) => x.lap === lapBos).map((x) => x.modul).sort().join() === '1,1,2,2', 'bos: 2 soalan daripada setiap SP');
    const beza = !bosUlang || modulCubaan2.join() !== bosUlang.modulCubaan1.join();
    lulus(bosGagalSelesai && beza, `bos gagal lalu cuba semula dengan SP lain: cubaan 1 modul ${bosUlang && bosUlang.modulCubaan1.join(',')}, cubaan 2 modul ${modulCubaan2.join(',')}`);
  }
  lulus(akhir.st.hasil.length === N, `main hingga tamat: ${akhir.st.hasil.length}/${N} soalan sah (${c} dijawab)`);
  if (wajibDuaGerbang) lulus(duaGerbang, 'gerbang: soalan dua pilihan salah lalu betul tidak dikira untuk lulus peringkat');
  if (lapGagal >= 0) lulus(gagalDiuji, 'gerbang peringkat: gagal, kemudian cuba semula dengan soalan baharu' + (duaGerbang ? ' (termasuk dua pilihan salah lalu betul: tidak dikira)' : ''));
  const sah = akhir.st.hasil, betulPertama = sah.filter((x) => x.hasil === 'pertama').length;
  lulus(akhir.st.rentetanMaks <= betulPertama, `rentetan terpanjang ${akhir.st.rentetanMaks} <= betul cubaan pertama yang sah ${betulPertama}`);
  lulus(simpan.akhir && simpan.akhir.skor === jangka, `skor ${simpan.akhir && simpan.akhir.skor} = jangkaan ${jangka}`);
  if (duaDilihat) lulus(duaDiuji, 'soalan dua pilihan: salah lalu betul diberi 0 mata');
  lulus(jenisDilihat.has('nombor') || jenisDilihat.has('pilihan'), 'jenis soalan dilihat: ' + [...jenisDilihat].join(', '));
  if (BAB === 4) {
    const nLorek = ps.reduce((a, p) => a + (p.lorek || 0), 0);
    const lorekSah = akhir.st.hasil.filter((x) => x.lorek).length;
    lulus(jenisDilihat.has('lorek') && jenisDilihat.has('lorekDedah') && semakKosong > 0,
      `soalan lorek: ${lorekSah} sah (jangka ${nLorek}), betul, salah lalu betul, Tunjukkan jawapan dan ${semakKosong} semakan kosong (tidak dikira) diuji`);
    lulus(lorekSah === nLorek, `bilangan soalan lorek sah ${lorekSah} = ${nLorek}`);
    const bosRek = akhir.st.hasil.filter((x) => x.lap === lapBos);
    lulus(new Set(bosRek.map((x) => x.modul)).size === bosRek.length && bosRek.filter((x) => x.lorek).length === 2,
      'bos: 4 soalan daripada SP berlainan (modul ' + bosRek.map((x) => x.modul + (x.lorek ? 'L' : '')).join(',') + '), 2 lorek');
  }
  lulus(simpan.main >= 1 && simpan.rot && Object.keys(simpan.rot).length === modulUnik, `kemajuan disimpan dalam localStorage (${kunciSimpan}, ${modulUnik} modul)`);
  lulus(ralat.length === 0, 'ralat konsol: ' + ralat.length + (ralat.length ? '\n    ' + ralat.slice(0, 5).join('\n    ') : ''));
  const luarLain = luar.filter((u) => !/script\.google\.com/.test(u));
  lulus(luarLain.length === 0, 'tiada permintaan luar selain semakan sesi pengawal (disekat): ' + luar.length + ' disekat' + (luarLain.length ? ' -> ' + luarLain.slice(0, 3).join(', ') : ''));
  if (lang === 'en' && bmDiketahui.size) console.log('  DIKETAHUI (modul asal, lihat uji/diketahui.json): ' + [...bmDiketahui].join(', '));
  if (lang === 'en') lulus(bmTinggal.length === 0, 'teks BM tertinggal dalam EN: ' + bmTinggal.length + (bmTinggal.length ? '\n    ' + bmTinggal.slice(0, 6).join('\n    ') : ''));
  await ctx.close();
  return { N, jangka };
}

async function ujiSkrin() {
  console.log('\n== Paparan telefon ==');
  for (const w of [320, 360, 390]) {
    const { ctx, ralat } = await konteks('ms', w);
    const page = await ctx.newPage(); dengar(page, ralat);
    await page.goto(url('permainan.html'));
    await page.waitForSelector('#main' + BAB);
    const m1 = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await page.click('#main' + BAB);
    await page.waitForSelector('#hgMula:not([disabled])', { timeout: 30000 });
    await page.click('#hgMula');
    if (BAB === 11) {
      await page.waitForFunction(() => HG_UJI.keadaan().hasil.length === 1);
      const potong = await page.evaluate(() => { const t = document.getElementById('hudTajuk'), asal = t.textContent; const o = ['Bab 10', 'Chapter 10'].map((x) => { document.getElementById('hudSkor').textContent = '⭐ 125'; document.getElementById('hudRentetan').textContent = '🔥 10'; t.textContent = x; return t.scrollWidth - t.clientWidth; }); t.textContent = asal; return Math.max(...o); });
      lulus(potong <= 0, w + 'px: tajuk "Chapter 10" tidak terpotong (' + potong + ')');
    }
    if (BAB !== 11) { await page.waitForSelector('#hgLap:not([disabled])', { timeout: 30000 }); await page.click('#hgLap'); }
    const fr = await modulFrame(page);
    await fr.waitForSelector('section.hg-on .hg-stage .qcard');
    const m2 = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const m3 = await fr.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const kecil = await page.evaluate(() => [...document.querySelectorAll('button:not([hidden]),a.btn')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 44).map((b) => b.id || b.textContent.trim()).slice(0, 5));
    /* butang di dalam soalan (alat lorek Bab 4, pilihan jawapan) */
    kecil.push(...await fr.evaluate(() => [...document.querySelectorAll('section.hg-on .hg-stage .vshade button, section.hg-on .hg-stage .opts > button')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 44).map((b) => 'soalan:' + b.textContent.trim()).slice(0, 5)));
    await page.screenshot({ path: path.join(process.env.HG_FOTO || DIR, `foto-${w}.png`) });
    lulus(m1 <= 0 && m2 <= 0 && m3 <= 0, `${w}px: tiada tatal mendatar (menu ${m1}, permainan ${m2}, soalan ${m3})`);
    lulus(kecil.length === 0, `${w}px: butang >= 44 px ${kecil.length ? '(kecil: ' + kecil.join(', ') + ')' : ''}`);
    lulus(ralat.length === 0, `${w}px: ralat konsol ${ralat.length}`);
    await ctx.close();
  }
}

async function ujiButang() {
  console.log('\n== Butang Mod Permainan dalam index.html ==');
  for (const lang of ['ms', 'en']) {
    const { ctx, ralat } = await konteks(lang, 390);
    const page = await ctx.newPage(); dengar(page, ralat);
    await page.goto(url('index.html'));
    await page.waitForSelector('#hgBtn', { state: 'attached', timeout: 30000 });
    await page.waitForTimeout(1500);
    /* dialog "Daftar murid" modul asal: murid menekan "Kemudian" */
    await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    const info = await page.evaluate(() => { const b = document.getElementById('hgBtn'); const r = b.getBoundingClientRect(); return { teks: b.innerText.trim(), h: r.height, href: b.getAttribute('href'), nampak: b.getClientRects().length > 0 && getComputedStyle(b).visibility !== 'hidden' }; });
    lulus(info.nampak && info.href === 'permainan.html' && info.h >= 44, `${lang}: butang "${info.teks}" kelihatan, tinggi ${Math.round(info.h)} px`);
    if (lang === 'ms') {
      await page.locator('#hgBtn').scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(process.env.HG_FOTO || DIR, 'foto-butang.png') });
      await page.click('#hgBtn');
      await page.waitForSelector('#main' + BAB, { timeout: 15000 });
      lulus(/permainan\.html$/.test(page.url()), 'klik butang membuka permainan.html');
    }
    lulus(ralat.length === 0, `${lang}: ralat konsol halaman modul ${ralat.length}` + (ralat.length ? '\n    ' + ralat.slice(0, 3).join('\n    ') : ''));
    await ctx.close();
  }
}

function ujiInvarian() {
  console.log('\n== Invarian index.html ==');
  const jalur = /<!--permainan:mula-->[\s\S]*?<!--permainan:tamat-->/;
  const lama = execSync('git show main:index.html', { cwd: ROOT, maxBuffer: 1e9 }).toString('utf8').replace(/\r\n/g, '\n').replace(jalur, '');
  const baru = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const tanpa = baru.replace(jalur, '');
  /* kamus terjemahan (hapt-src) boleh dibaiki atas arahan guru; selain itu index.html mesti sama dengan main */
  const kamus = /<script type="application\/json" id="hapt-src">[\s\S]*?<\/script>/;
  const kamusBerubah = (tanpa.match(kamus) || [''])[0] !== (lama.match(kamus) || [''])[0];
  /* pembaikan modul yang diarahkan guru: senaraikan id blok dalam HG_BLOK_DIUBAH (dipisah koma); lalai: tiada */
  const dikecualikan = (process.env.HG_BLOK_DIUBAH || '').split(',').filter(Boolean);
  const tanpaBlok = (s) => dikecualikan.reduce((t, id) => t.replace(new RegExp('<script type="text/plain" id="' + id + '">[\\s\\S]*?</script>'), ''), s.replace(kamus, ''));
  if (dikecualikan.length) console.log('  NOTA: blok dikecualikan daripada invarian: ' + dikecualikan.join(', '));
  lulus(tanpaBlok(tanpa) === tanpaBlok(lama), 'index.html = main kecuali jalur butang dan kamus hapt-src (blok bab tidak berubah)');
  if (kamusBerubah) console.log('  NOTA: kamus hapt-src berbeza daripada main (pembaikan terjemahan)');
}

/* ---------- Bab 11: Pertarungan Pulau ---------- */
async function soalanCampur(page, k) {
  await page.waitForFunction((n) => { const s = HG_UJI.keadaan(); return s && s.lap === n && s.semua.length === n + 1 && !!HG_UJI.modul() && document.getElementById('tindih').hidden; }, k, { timeout: 30000 });
  const fr = await modulFrame(page);
  await fr.waitForSelector('section.hg-on .hg-stage .qcard', { timeout: 15000 });
  const info = await page.evaluate(() => { const s = HG_UJI.keadaan(); return { rek: s.hasil[s.hasil.length - 1], cur: window.cur, bingkai: document.querySelectorAll('#pentas iframe').length, nampak: [...document.querySelectorAll('#pentas iframe')].filter((f) => !f.hidden).length, tajuk: document.getElementById('hudTajuk').textContent }; });
  babSoalan = info.rek.bab;
  return { fr, ...info };
}
/* main satu pusingan Pertarungan Pulau; pelan(k) memberi cara menjawab */
async function pusinganCampur(page, lang, pelan, bm) {
  await page.waitForSelector('#hgMula:not([disabled])', { timeout: 30000 });
  await page.click('#hgMula');
  let jangka = 0, rentetan = 0, betulPertama = 0; const bab = [], modul = [], salahan = [], jenis = new Set();
  for (let k = 0; k < 10; k++) {
    const q = await soalanCampur(page, k);
    bab.push(q.rek.bab); modul.push(q.rek.bab + '-' + q.rek.modul);
    if (q.cur !== q.rek.bab - 1) salahan.push(`soalan ${k + 1}: cur ${q.cur} bagi bab ${q.rek.bab}`);
    if (q.bingkai > 2 || q.nampak !== 1) salahan.push(`soalan ${k + 1}: bingkai ${q.bingkai}, nampak ${q.nampak}`);
    if (q.tajuk !== (lang === 'en' ? 'Chapter ' : 'Bab ') + q.rek.bab) salahan.push(`soalan ${k + 1}: tajuk "${q.tajuk}"`);
    if (lang === 'en') {
      const teks = await q.fr.evaluate(() => { const w = document.createTreeWalker(document.querySelector('section.hg-on .hg-stage'), NodeFilter.SHOW_TEXT); const a = []; while (w.nextNode()) { const p = w.currentNode.parentElement; if (p && p.closest('.hidden,[hidden]')) continue; a.push(w.currentNode.nodeValue); } return a.join(' '); });
      const semua = teks.match(new RegExp(BM_KATA.source, 'g')) || [];
      if (semua.length) bm.push(`bab ${q.rek.bab} "${semua.join(', ')}" dalam: ${teks.replace(/\s+/g, ' ').slice(0, 160)}`);
    }
    const mod = pelan(k), nPilihan = await kiraPilihan(q.fr), hasil = await jawab(q.fr, mod);
    jenis.add(hasil);
    await q.fr.waitForSelector('section.hg-on .hg-teruskan:not(.hidden)', { timeout: 5000 });
    let mata = 0, jh;
    if (mod === 'salah' || mod === 'salah2') { rentetan = 0; mata = hasil === 'pilihan' && nPilihan <= 2 ? 0 : MATA.lewat; jh = 'lewat'; }
    else if (mod === 'bantu' || mod === 'bantuUlang') { rentetan = 0; jh = 'dibantu'; }
    else { rentetan++; betulPertama++; mata = MATA.pertama + (rentetan >= 3 ? MATA.bonus : 0); jh = 'pertama'; }
    jangka += mata;
    if (mod === 'bantu') await q.fr.click('section.hg-on .hg-teruskan');
    const rek = await page.evaluate((i) => HG_UJI.keadaan().hasil[i], k);
    if (rek.hasil !== jh) salahan.push(`soalan ${k + 1} (bab ${q.rek.bab}): hasil ${rek.hasil}, jangka ${jh}`);
    if (mod !== 'bantu') await q.fr.click('section.hg-on .hg-teruskan');
  }
  await page.waitForSelector('#hgLagi', { timeout: 10000 });
  const simpan = JSON.parse(await page.evaluate(() => localStorage.getItem('T4-G-B11')) || '{}');
  return { jangka, betulPertama, bab, modul, salahan, jenis, simpan };
}
const PELAN = ['salah', 'betul', 'betul', 'bantu', 'salah2', 'betul', 'betul', 'betul', 'bantuUlang', 'betul'];
async function mainCampur(lang, ke) {
  console.log(`\n== Pertarungan Pulau, ${lang.toUpperCase()}, main ke-${ke} ==`);
  const { ctx, luar, ralat } = await konteks(lang, 360);
  const page = await ctx.newPage(); dengar(page, ralat);
  await page.goto(url('permainan.html'));
  await page.click('#main11');
  const bm = [], r = await pusinganCampur(page, lang, (k) => PELAN[k], bm);
  lulus(r.bab.slice().sort((a, b) => a - b).join() === '1,2,3,4,5,6,7,8,9,10', 'satu soalan daripada setiap bab: ' + r.bab.join(','));
  lulus(r.salahan.length === 0, 'bab, tajuk, bingkai dan hasil setiap soalan' + r.salahan.map((x) => '\n    ' + x).join(''));
  lulus(r.simpan.akhir && r.simpan.akhir.skor === r.jangka, `skor ${r.simpan.akhir && r.simpan.akhir.skor} = jangkaan ${r.jangka}`);
  lulus(r.simpan.akhir && r.simpan.akhir.pertama === r.betulPertama && r.simpan.akhir.N === 10, 'betul cubaan pertama ' + r.betulPertama + ' / 10');
  const lain = await page.evaluate(() => Object.keys(localStorage).filter((k) => /^T4/.test(k) && !/^T4-G-B11(-|$)/.test(k)));
  lulus(lain.length === 0, 'kemajuan bab lain dan modul tidak disentuh' + (lain.length ? ': ' + lain.join(', ') : ''));
  lulus(ralat.length === 0, 'ralat konsol: ' + ralat.length + (ralat.length ? '\n    ' + ralat.slice(0, 5).join('\n    ') : ''));
  lulus(luar.every((u) => /script\.google\.com/.test(u)), 'tiada permintaan luar selain semakan sesi pengawal (disekat)');
  if (lang === 'en') lulus(bm.length === 0, 'teks BM tertinggal dalam EN: ' + bm.length + bm.slice(0, 6).map((x) => '\n    ' + x).join(''));
  await ctx.close();
}
/* main berturut-turut sehingga setiap modul dalam konfigurasi Bab 1-10 pernah muncul */
async function liputanCampur(lang) {
  console.log(`\n== Pertarungan Pulau, ${lang.toUpperCase()}: setiap modul setiap bab ==`);
  const { ctx, ralat } = await konteks(lang, 360);
  const page = await ctx.newPage(); dengar(page, ralat);
  await page.goto(url('permainan.html'));
  const perlu = await page.evaluate(() => { const o = []; for (let b = 1; b <= 10; b++) { const m = [...new Set(HG_BAB[b].pusingan.filter((p) => !p.bos).map((p) => p.modul))]; m.forEach((x) => o.push(b + '-' + x)); } return o; });
  const bil = Math.max(...Array.from({ length: 10 }, (_, i) => perlu.filter((x) => x.startsWith((i + 1) + '-')).length));
  const dilihat = new Set(), bm = [], salahan = [], urutan = new Set();
  await page.click('#main11');
  for (let i = 0; i < bil; i++) {
    const r = await pusinganCampur(page, lang, () => 'betul', bm);
    r.modul.forEach((x) => dilihat.add(x)); salahan.push(...r.salahan); urutan.add(r.bab.join());
    if (i < bil - 1) await page.click('#hgLagi');
  }
  const tiada = perlu.filter((x) => !dilihat.has(x));
  lulus(tiada.length === 0, `${bil} pusingan: ${dilihat.size}/${perlu.length} modul muncul` + (tiada.length ? ', tiada: ' + tiada.join(' ') : ''));
  lulus(urutan.size > 1, 'tertib bab berbeza antara pusingan (' + urutan.size + ' tertib)');
  lulus(salahan.length === 0, `${bil * 10} soalan dijawab betul` + salahan.slice(0, 6).map((x) => '\n    ' + x).join(''));
  if (lang === 'en') lulus(bm.length === 0, 'teks BM tertinggal dalam EN: ' + bm.length + bm.slice(0, 6).map((x) => '\n    ' + x).join(''));
  lulus(ralat.length === 0, 'ralat konsol: ' + ralat.length + (ralat.length ? '\n    ' + ralat.slice(0, 5).join('\n    ') : ''));
  await ctx.close();
}
/* keluar semasa memuat, kemudian tukar antara permainan bab dan Pertarungan Pulau dalam halaman yang sama */
async function tukarPermainan() {
  console.log('\n== Tukar permainan dalam halaman yang sama ==');
  const { ctx, ralat } = await konteks('ms', 360);
  const page = await ctx.newPage(); dengar(page, ralat);
  await page.goto(url('permainan.html'));
  async function mula(n) {
    await page.click('#main' + n);
    await page.waitForSelector('#hgMula:not([disabled])', { timeout: 30000 });
    await page.click('#hgMula');
    if (n !== 11) { await page.waitForSelector('#hgLap:not([disabled])', { timeout: 30000 }); await page.click('#hgLap'); }
    const fr = await modulFrame(page);
    await fr.waitForSelector('section.hg-on .hg-stage .qcard', { timeout: 15000 });
    await page.click('#keluar');
  }
  let ok = true, di = '';
  try {
    for (const n of [2, 3, 2, 11, 2, 11]) { di = 'permainan ' + n; await mula(n); }
    for (const tunggu of [0, 100, 400]) {
      di = 'keluar selepas ' + tunggu + ' ms';
      await page.click('#main11'); await page.waitForTimeout(tunggu);
      await page.evaluate(() => HG_UJI.keMenu());
      await mula(11); await mula(7);
    }
    await page.waitForTimeout(21000);       /* masa tamat muatan lama tidak boleh memaparkan ralat pada permainan baharu */
    di = 'menu';
    /* keluar sebaik soalan 1 muncul (pramuat soalan 2 sedang berjalan) dan kekal di menu */
    await mula(11);
    await page.waitForTimeout(21000);
    di = 'menu selepas pramuat ditinggalkan';
    if (await page.evaluate(() => !document.getElementById('tindih').hidden || document.getElementById('menu').hidden)) throw new Error('panel muncul di menu');
  } catch (e) { ok = false; di += ': ' + e.message.split('\n')[0]; }
  lulus(ok, 'bab 2, 3, 2, Pulau, 2, Pulau, dan keluar semasa memuat' + (ok ? '' : ' (' + di + ')'));
  lulus(ralat.length === 0, 'ralat konsol: ' + ralat.length + (ralat.length ? '\n    ' + ralat.slice(0, 5).join('\n    ') : ''));
  await ctx.close();
}

ujiInvarian();
if (BAB === 11) {
  for (let i = 1; i <= ULANG; i++) { await mainCampur('ms', i); await mainCampur('en', i); }
  await liputanCampur('ms');
  await liputanCampur('en');
  await tukarPermainan();
  await ujiSkrin();
  await ujiButang();
  await br.close();
  console.log(gagal ? `\n${gagal} semakan GAGAL` : '\nSemua semakan LULUS');
  process.exit(gagal ? 1 : 0);
}
for (let i = 1; i <= ULANG; i++) { await mainSekali('ms', i); }
await mainSekali('en', 1);
/* bab dengan Misi Berperingkat: pastikan soalan ke-2 peringkat pertama ialah penjana dua pilihan (kursor 1 bagi Bab 3, modul 7) */
const HG_BAB_ADA_BOS = { 1: true, 4: true, 5: true, 6: true, 8: true, 9: true, 10: true };
const GERBANG_DUA = { 3: { 7: 1 }, 1: { 7: 4 }, 5: { 1: 4 }, 6: { 7: 3 }, 8: { 1: 1 }, 9: { 3: 4 }, 10: { 2: 4 } };
if (GERBANG_DUA[BAB]) await mainSekali('ms', 'gerbang', { rot: GERBANG_DUA[BAB] }, true);
/* bab dengan bos: bos gagal pada cubaan pertama, kemudian cuba semula */
if (HG_BAB_ADA_BOS[BAB]) await mainSekali('ms', 'bos-gagal', null, false, true);
await ujiSkrin();
await ujiButang();
await br.close();
console.log(gagal ? `\n${gagal} semakan GAGAL` : '\nSemua semakan LULUS');
process.exit(gagal ? 1 : 0);
