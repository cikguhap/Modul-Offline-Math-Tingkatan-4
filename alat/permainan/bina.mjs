// Skrip binaan permainan.html (Node sahaja, tiada pakej luar).
//   node alat/permainan/bina.mjs            -> bina permainan.html, tampal butang dalam index.html, kemas kini sw.js
//   node alat/permainan/bina.mjs --semak    -> bina ke ingatan sahaja dan laporkan (tiada fail ditulis)
//
// Sumber: index.html (modul ulang kaji, TIDAK diubah kecuali jalur butang Mod Permainan).
// Kod penterjemah (HAPT, HAPT_SRC, HAPT_RETRY) disalin daripada index.html menggunakan penanda teks.
// Binaan gagal jika mana-mana penanda tidak dijumpai TEPAT sekali, supaya tiada salinan yang senyap-senyap usang.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '..', '..');
const SEMAK = process.argv.includes('--semak');
const VERSI = '2.0.0';
const BAB = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];                 // bab yang sudah ada permainan (ikut tertib PROGRESS.md)
const SW_VERSI = 't4-pwa-26-permainan';

const baca = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const gagal = (m) => { console.error('GAGAL: ' + m); process.exit(1); };

function sekali(teks, cari, nama) {
  const i = teks.indexOf(cari);
  if (i < 0) gagal(`penanda "${nama}" tiada`);
  if (teks.indexOf(cari, i + 1) >= 0) gagal(`penanda "${nama}" muncul lebih daripada sekali`);
  return i;
}
function hiris(teks, mula, tamat, nama, lepas) {
  const a = sekali(teks, mula, nama + ' (mula)');
  let b = teks.indexOf(tamat, a);
  if (b < 0) gagal(`penanda "${nama}" (tamat) tiada`);
  b += tamat.length;
  if (lepas) { const c = teks.indexOf(lepas, b); if (c < 0 || c - b > 8) gagal(`penanda "${nama}" (penutup) tiada`); b = c + lepas.length; }
  return teks.slice(a, b);
}
function blokTeks(html, id) {
  const tag = `<script type="text/plain" id="${id}">`;
  const a = sekali(html, tag, id);
  const b = html.indexOf('</script>', a);
  return html.slice(a + tag.length, b);
}
function blokJson(html, id) {
  const tag = `<script type="application/json" id="${id}">`;
  const a = sekali(html, tag, id);
  const b = html.indexOf('</script>', a);
  return JSON.parse(html.slice(a + tag.length, b));
}

// ---------- 1. Baca sumber ----------
let index = baca('index.html');
const PENANDA_BUTANG = ['<!--permainan:mula-->', '<!--permainan:tamat-->'];
const indexAsal = index.replace(new RegExp(PENANDA_BUTANG[0] + '[\\s\\S]*?' + PENANDA_BUTANG[1]), '');

// blok bab dan blok kod dikongsi (hx-*) disalin bait demi bait
const blokBab = BAB.map((n) => [n, blokTeks(indexAsal, 'bab' + n)]);
const hx = [...indexAsal.matchAll(/<script type="text\/plain" id="hx-([a-z0-9]+)">([\s\S]*?)<\/script>/g)];
if (!hx.length) gagal('tiada blok hx-*');
// hanya blok yang dirujuk (terus atau bersarang) oleh bab permainan
const hxMap = new Map(hx.map((m) => [m[1], m[2]]));
const perlu = new Set();
const imbas = (t) => {
  for (const m of t.matchAll(/[⁣⁤]([a-z0-9]+)[⁣⁤]/g)) {
    if (hxMap.has(m[1]) && !perlu.has(m[1])) { perlu.add(m[1]); imbas(hxMap.get(m[1])); }
  }
};
blokBab.forEach(([, t]) => imbas(t));

// kamus terjemahan: bab permainan + kit
const src = blokJson(indexAsal, 'hapt-src');
const srcKecil = { kit: src.kit, kitx: src.kitx };
BAB.forEach((n) => { if (!src[n]) gagal('hapt-src tiada bab ' + n); srcKecil[n] = src[n]; });
const dict = blokJson(indexAsal, 'hapt-dict');

// kod penterjemah shell (disalin, bukan ditulis semula)
const kodHAPT = hiris(indexAsal, 'var HAPT=(function(){', 'window.HAPT=HAPT;', 'HAPT');
const kodSRC = hiris(indexAsal, 'window.HAPT_SRC=function(text,chap,launcher){', '}catch(e){ return text }', 'HAPT_SRC', '};');
const kodRETRY = hiris(indexAsal, 'window.HAPT_RETRY=function(src){', '}catch(e){ return src }', 'HAPT_RETRY', '};');

// semakan titik cangkuk modul (jambatan bergantung padanya)
for (const [n, t] of blokBab) {
  const k = (t.match(/U\.challenge = function \(host, gens, n, onEnd\) \{/g) || []).length
    + [...t.matchAll(/[⁣⁤]([a-z0-9]+)[⁣⁤]/g)].reduce((s, m) => s + ((hxMap.get(m[1]) || '').match(/U\.challenge = function \(host, gens, n, onEnd\) \{/g) || []).length, 0);
  if (!k) gagal(`bab ${n}: titik cangkuk U.challenge tiada`);
}
// Bab 4: soalan lorek bergantung pada cangkuk shadeMission dan K.vshade (enjin.js: CANGKUK)
if (BAB.includes(4)) {
  const t4 = blokBab.find(([n]) => n === 4)[1];
  const semua = t4 + [...t4.matchAll(/[⁣⁤]([a-z0-9]+)[⁣⁤]/g)].map((m) => hxMap.get(m[1]) || '').join('');
  for (const c of ['function shadeMission(m, pick, hint) {', 'K.vshade = function (cfg) {', "!sel.length ? '"]) {
    if (!semua.includes(c)) gagal('bab 4: titik cangkuk lorek tiada: ' + c);
  }
}

// ---------- 2. Gabung permainan.html ----------
const shell = fs.readFileSync(path.join(DIR, 'shell.html'), 'utf8');
const enjin = fs.readFileSync(path.join(DIR, 'enjin.js'), 'utf8');
const jambatan = fs.readFileSync(path.join(DIR, 'jambatan.js'), 'utf8');
const konfigBab = BAB.map((n) => fs.readFileSync(path.join(DIR, 'bab', `bab${String(n).padStart(2, '0')}.js`), 'utf8')).join('\n') + '\n' +
  fs.readFileSync(path.join(DIR, 'bab', 'campuran.js'), 'utf8');   // Pertarungan Pulau: soalan daripada bab di atas

const tanpaTutup = (s) => s.replace(/<\/script/gi, '<\\/script');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

let out = shell
  .replace('/*@VERSI@*/', VERSI)
  .replace('<!--@BLOK@-->', () =>
    blokBab.map(([n, t]) => `<script type="text/plain" id="bab${n}">${t}</script>`).join('\n') + '\n' +
    [...perlu].map((id) => `<script type="text/plain" id="hx-${id}">${hxMap.get(id)}</script>`).join('\n') + '\n' +
    `<script type="application/json" id="hapt-dict">${json(dict)}</script>\n` +
    `<script type="application/json" id="hapt-src">${json(srcKecil)}</script>\n` +
    `<script type="text/plain" id="hg-jambatan">${tanpaTutup(jambatan)}</script>`)
  .replace('/*@PENTERJEMAH@*/', () => kodHAPT + '\n' + kodSRC + '\n' + kodRETRY)
  .replace('/*@BAB@*/', () => konfigBab)
  .replace('/*@ENJIN@*/', () => enjin);
for (const p of ['/*@VERSI@*/', '<!--@BLOK@-->', '/*@PENTERJEMAH@*/', '/*@BAB@*/', '/*@ENJIN@*/']) {
  if (out.includes(p)) gagal('pemegang tempat belum diganti: ' + p);
}

// ---------- 3. Butang Mod Permainan dalam index.html ----------
const butang = PENANDA_BUTANG[0] +
  '<a id="hgBtn" class="hg-fab" href="permainan.html" aria-label="Mod Permainan">🎮 <span class="hg-ms"><span class="hg-p">Mod Permainan</span><span class="hg-s">Main</span></span>' +
  '<span class="hg-en"><span class="hg-p">Game Mode</span><span class="hg-s">Play</span></span></a>' +
  '<style>html[lang="en"] .hg-ms{display:none}html:not([lang="en"]) .hg-en{display:none}' +
  '.hg-fab{position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:50;display:inline-flex;align-items:center;gap:6px;' +
  'min-height:48px;padding:0 18px;border-radius:999px;background:linear-gradient(135deg,#fff07b,#ffbd39);color:#4c2a00;font:700 16px/1 "Segoe UI",Roboto,Arial,sans-serif;' +
  'text-decoration:none;box-shadow:0 6px 18px #050a2c66;border:2px solid #fff1a6}.hg-fab:active{transform:translateY(2px) scale(.97)}' +
  '.hg-fab:focus-visible{outline:3px solid #fff;outline-offset:2px}html.hg-bab .hg-fab{display:none}.hg-s{display:none}' +
  '@media (max-width:420px){.hg-p{display:none}.hg-s{display:inline}}</style>' +
  /* sembunyi semasa bab dibuka (laluan #bab-N dalam shell) */
  '<script>(function(){var h=document.documentElement;var b=document.getElementById("hgBtn");function f(){h.classList.toggle("hg-bab",/^#bab-/.test(location.hash));b.setAttribute("aria-label",h.lang==="en"?"Game Mode":"Mod Permainan")}f();addEventListener("hashchange",f);new MutationObserver(f).observe(h,{attributes:true,attributeFilter:["lang"]})})()</script>' +
  PENANDA_BUTANG[1];
// butang terapung di penjuru kanan bawah peta pulau; bar atas tidak diubah
const iTitik = indexAsal.lastIndexOf('</body>');
if (iTitik < 0) gagal('</body> tiada dalam index.html');
const indexBaru = indexAsal.slice(0, iTitik) + butang + indexAsal.slice(iTitik);

// ---------- 4. sw.js ----------
let sw = baca('sw.js');
const swBaru = sw
  .replace(/var VERSI = '[^']*';/, `var VERSI = '${SW_VERSI}';`)
  .replace(/var WAJIB = \[([^\]]*)\]/, (m, isi) => isi.includes("'./permainan.html'") ? m : `var WAJIB = [${isi.replace(/'\.\/index\.html',/, "'./index.html', './permainan.html',")}]`);
if (!swBaru.includes("'./permainan.html'")) gagal('sw.js: tidak dapat menambah ./permainan.html');

// ---------- 5. Laporan / tulis ----------
const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(0) + ' KB';
console.log(`permainan.html ${kb(out)} | bab ${BAB.join(',')} | blok hx ${perlu.size}/${hx.length} | kamus bab ${Object.keys(srcKecil).join(',')}`);
console.log(`index.html: jalur butang ${index.includes(PENANDA_BUTANG[0]) ? 'dikemas kini' : 'ditambah'} (+${Buffer.byteLength(butang)} bait)`);
console.log(`sw.js: VERSI ${SW_VERSI}`);
if (SEMAK) process.exit(0);
fs.writeFileSync(path.join(ROOT, 'permainan.html'), out);
fs.writeFileSync(path.join(ROOT, 'index.html'), indexBaru);
fs.writeFileSync(path.join(ROOT, 'sw.js'), swBaru);
console.log('Siap.');
