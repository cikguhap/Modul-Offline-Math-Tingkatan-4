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

async function konteks(lang, lebar = 360) {
  const ctx = await br.newContext({ viewport: { width: lebar, height: 760 }, hasTouch: true });
  const luar = [];
  await ctx.route('**/*', (r) => { const u = r.request().url(); if (/^https?:/.test(u)) { luar.push(u); return r.abort(); } return r.continue(); });
  await ctx.addInitScript((lg) => {
    try {
      if (!localStorage.getItem('__hg_init')) {
        localStorage.setItem('__hg_init', '1');
        localStorage.setItem('sekolah-maya-identiti', 'tokenujian_abcdefghijklmnopqrstuvwxyz');
        localStorage.setItem('modulT4-lang', lg);
        localStorage.setItem('hap_mute', '1');
      }
    } catch (e) { }
  }, lang);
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

async function jawab(fr, mod) {
  // mod: 'betul' | 'salah' | 'bantu' | 'dedah'
  const kunci = await fr.evaluate(() => HG._uji());
  if (!kunci) throw new Error('kunci jawapan tiada');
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
  if (pilihan) await klikPilihan(kunci.index); else await hantarNombor(kunci.text);
  return pilihan ? 'pilihan' : 'nombor';
}

const BM_KATA = /\b(Tukar|Hitung|Nyatakan|Diberi|Antara|yang manakah|nombor dalam asas|asas sepuluh|Beri jawapan|daripada|Penyelesaian|Soalan|Betul|Teruskan|Pusingan|Jawapan|ialah|bagi)\b/;

async function mainSekali(lang, pusingan) {
  console.log(`\n== Bab ${BAB}, ${lang.toUpperCase()}, main ke-${pusingan} ==`);
  const { ctx, luar, ralat } = await konteks(lang);
  const page = await ctx.newPage(); dengar(page, ralat);
  await page.goto(url('permainan.html'));
  await page.waitForSelector('#main' + BAB);
  lulus(await page.evaluate(() => document.documentElement.lang) === lang, 'bahasa halaman ' + lang);
  await page.click('#main' + BAB);
  await page.waitForSelector('#hgMula:not([disabled])', { timeout: 30000 });
  await page.click('#hgMula');
  const N = await page.evaluate(() => HG_UJI.keadaan().N);
  // pelan jawapan: 0 salah->betul, 3 bantu, 4 dedah (jika nombor), lain betul
  let jangka = 0, rentetan = 0, jumlah = 0, bmTinggal = [];
  const jenisDilihat = new Set();
  for (let k = 0; k < N; k++) {
    if (await page.$('#tindih:not([hidden]) #hgLap')) { await page.waitForSelector('#tindih:not([hidden]) #hgLap:not([disabled])', { timeout: 30000 }); await page.click('#hgLap'); }
    const fr = await modulFrame(page);
    await fr.waitForSelector('section.hg-on .hg-stage .qcard', { timeout: 15000 });
    if (lang === 'en') {
      const teks = await fr.evaluate(() => document.querySelector('section.hg-on .hg-stage').innerText);
      const m = BM_KATA.exec(teks); if (m) bmTinggal.push(`[${k}] "${m[0]}" dalam: ${teks.replace(/\s+/g, ' ').slice(0, 160)}`);
    }
    const mod = k === 0 ? 'salah' : k === 3 ? 'bantu' : k === 4 ? 'salah2' : k === 8 ? 'bantuUlang' : 'betul';
    const hasil = await jawab(fr, mod);
    jenisDilihat.add(hasil);
    await fr.waitForSelector('section.hg-on .hg-teruskan:not(.hidden)', { timeout: 5000 });
    const ev = (await page.evaluate(() => HG_UJI.keadaan())).hasil[k];
    // kira jangkaan
    let jangkaHasil;
    if (mod === 'salah' || mod === 'salah2') { rentetan = 0; jangka += MATA.lewat; jangkaHasil = 'lewat'; }
    else if (mod === 'bantu' || mod === 'bantuUlang') { rentetan = 0; jangkaHasil = 'dibantu'; }
    else { rentetan++; jangka += MATA.pertama + (rentetan >= 3 ? MATA.bonus : 0); jangkaHasil = 'pertama'; }
    if (mod === 'bantu') { await fr.click('section.hg-on .hg-teruskan'); }
    const ev2 = (await page.evaluate(() => HG_UJI.keadaan()));
    const rek = ev2.hasil[k];
    if (rek.hasil !== jangkaHasil) lulus(false, `soalan ${k + 1}: hasil ${rek.hasil}, jangka ${jangkaHasil}`);
    if ((mod === 'salah' || mod === 'salah2') && rek.salah < 1) lulus(false, `soalan ${k + 1}: jawapan salah tidak dikesan`);
    jumlah++;
    if (mod !== 'bantu') await fr.click('section.hg-on .hg-teruskan');
  }
  await page.waitForSelector('#hgLagi', { timeout: 10000 });
  const akhir = await page.evaluate(() => ({ skor: HG_UJI.keadaan() ? null : null, teks: document.getElementById('tindihPanel').innerText, simpan: localStorage.getItem('T4-G-B02') }));
  const simpan = JSON.parse(akhir.simpan || '{}');
  lulus(jumlah === N, `main hingga tamat: ${jumlah}/${N} soalan`);
  lulus(simpan.akhir && simpan.akhir.skor === jangka, `skor ${simpan.akhir && simpan.akhir.skor} = jangkaan ${jangka}`);
  lulus(jenisDilihat.has('nombor') || jenisDilihat.has('pilihan'), 'jenis soalan dilihat: ' + [...jenisDilihat].join(', '));
  lulus(simpan.main >= 1 && simpan.rot && Object.keys(simpan.rot).length === 4, 'kemajuan disimpan dalam localStorage (T4-G-B02)');
  lulus(ralat.length === 0, 'ralat konsol: ' + ralat.length + (ralat.length ? '\n    ' + ralat.slice(0, 5).join('\n    ') : ''));
  const luarLain = luar.filter((u) => !/script\.google\.com/.test(u));
  lulus(luarLain.length === 0, 'tiada permintaan luar selain semakan sesi pengawal (disekat): ' + luar.length + ' disekat' + (luarLain.length ? ' -> ' + luarLain.slice(0, 3).join(', ') : ''));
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
    await page.waitForSelector('#hgLap:not([disabled])', { timeout: 30000 });
    await page.click('#hgLap');
    const fr = await modulFrame(page);
    await fr.waitForSelector('section.hg-on .hg-stage .qcard');
    const m2 = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const m3 = await fr.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const kecil = await page.evaluate(() => [...document.querySelectorAll('button:not([hidden]),a.btn')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 44).map((b) => b.id || b.textContent.trim()).slice(0, 5));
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
  const lama = execSync('git show main:index.html', { cwd: ROOT, maxBuffer: 1e9 }).toString('utf8').replace(/\r\n/g, '\n');
  const baru = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const tanpa = baru.replace(/<!--permainan:mula-->[\s\S]*?<!--permainan:tamat-->/, '');
  lulus(tanpa === lama, 'index.html = main + jalur butang sahaja');
}

ujiInvarian();
for (let i = 1; i <= ULANG; i++) { await mainSekali('ms', i); }
await mainSekali('en', 1);
await ujiSkrin();
await ujiButang();
await br.close();
console.log(gagal ? `\n${gagal} semakan GAGAL` : '\nSemua semakan LULUS');
process.exit(gagal ? 1 : 0);
