// Açılıştaki küçük oyun. Kurallar uygulamadakiyle aynıdır:
// S başlangıç, H ev, # hazır yol, ? boşluk, . hava. Bütün boşluklar dolunca Magnetto yola çıkar.
import { cal, hazirla } from './ses.js';

const BOLUMLER = [
  { harita: ['S......H', '###?####'], kutu: ['kare'], cozum: { '1,3': 'kare' }, soz: 'soz1' },
  { harita: ['S.......', '##?#?..H', '########'], kutu: ['rampa', 'kare'], cozum: { '1,2': 'kare', '1,4': 'rampa' }, soz: 'soz2' },
  { harita: ['S......H', '##?..###'], kutu: ['kare', 'zipla'], cozum: { '1,2': 'zipla' }, soz: 'soz3' },
];
const RESIM = { kare: 'o_kare_mavi', rampa: 'o_rampa', zipla: 'o_zipla' };
const HARF = { kare: '#', rampa: '\\', zipla: 'Z' };
const RENKLER = ['mavi', 'sari', 'mercan', 'yesil', 'mor'];
const SUTUN = 8, SATIR = 3, R = .35;
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, u) => a + (b - a) * u;

// ---------------------------------------------------------------- kurallar

function yuru(bak, r, c) {
  let d = 1;
  const adimlar = [], gorulen = new Set();
  const ekle = (tur, s = c) => adimlar.push({ tur, r, c: s, d });
  const basar = (h) => h === '#' || h === 'Z';
  const acik = (k) => {
    for (let i = 0; i <= k; i++) if (![null, '.'].includes(bak(r - 1, c + i * d)) || (i > 0 && bak(r, c + i * d) === 'H')) return false;
    return bak(r, c + k * d) === '.';
  };
  for (;;) {
    const iz = `${r},${c},${d}`;
    if (gorulen.has(iz) || bak(r, c) === (d === 1 ? '/' : '\\')) { ekle('sikis'); return adimlar; }
    gorulen.add(iz);
    const on = bak(r, c + d);
    if (on === 'H') { ekle('ev', c + d); return adimlar; }
    if (on === null) { ekle('dus', c + d); return adimlar; }
    if (on !== '.') { ekle('carp'); d = -d; continue; }
    const alt = bak(r + 1, c + d);
    if (alt === (d === 1 ? '\\' : '/')) { r++; c += d; ekle('in'); continue; }
    if (!basar(alt)) { ekle('dus', c + d); return adimlar; }
    c += d; ekle('duz');
    while (bak(r + 1, c) === 'Z') {
      const k = [3, 2, 1].find(acik);
      if (!k) break;
      c += k * d; ekle('zipla');
      if (!basar(bak(r + 1, c))) { ekle('dus'); return adimlar; }
    }
  }
}

// Topun zamana göre yeri, dönüşü ve o sırada çalacak sesler.
function rotaKur(adimlar, bak, satir, r0, c0) {
  const n = [{ t: 0, x: c0 + .5, y: r0 + 1 - R, a: 0 }], olay = [], hiz = 3.7, k = R * .4142;
  const son = () => n[n.length - 1];
  const ekle = (x, y, dt, d) => { const p = son(); if (dt > 0) n.push({ t: p.t + dt, x, y, a: p.a + Math.hypot(x - p.x, y - p.y) * d / R }); };
  const git = (x, y, v, d) => ekle(x, y, Math.hypot(x - son().x, y - son().y) / v, d);
  const ol = (f) => olay.push([son().t, f]);
  let sira = 0, egimde = 0;
  const nota = () => { const i = sira++ % 8; ol(() => cal(`adim${i}`)); };
  adimlar.forEach((a, i) => {
    const { d } = a, sonraki = adimlar[i + 1]?.tur, kenar = d === 1 ? a.c : a.c + 1, zem = a.r + 1 - R;
    if (a.tur === 'duz') {
      egimde = 0;
      if (sonraki !== 'ev') { git(a.c + .5, zem, n.length === 1 ? 2.6 : hiz, d); nota(); }
    } else if (a.tur === 'in') {
      egimde = d;
      git(kenar + d * k, a.r - R, hiz, d); nota();
      const u = sonraki === 'carp' ? 1 - R - k : 1;
      git(kenar + d * (k + u), a.r - R + u, 4.8, d);
    } else if (a.tur === 'zipla') {
      egimde = 0;
      const p = son(), boy = .7;
      ol(() => { cal('boing'); yaylan(a.r + 1, Math.floor(p.x)); });
      for (let j = 1; j <= 22; j++) { const u = j / 22; ekle(lerp(p.x, a.c + .5, u), zem - 4 * boy * u * (1 - u), .72 / 22, d * .7); }
      if (sonraki !== 'dus') nota();
    } else if (a.tur === 'carp') {
      if (!egimde) git(d === 1 ? a.c + 1 - R : a.c + R, son().y, hiz, d);
      ol(() => cal('tok'));
    } else if (a.tur === 'sikis') {
      const p = son();
      if (egimde === -d) { ekle(p.x + d * .22, p.y - .22, .16, d); ekle(p.x, p.y, .2, -d); }
      ekle(p.x, p.y + .001, .25, 0);
    } else if (a.tur === 'dus') {
      if (Math.abs(son().x - a.c - .5) >= .3) git(kenar, zem, hiz, d);
      ol(() => cal('dus'));
      let r = a.r + 1;
      while (r < satir && [null, '.'].includes(bak(r, a.c))) r++;
      const p = son(), y = r - R, sure = Math.sqrt(2 * Math.max(.2, y - p.y) / 24);
      for (let j = 1; j <= 14; j++) { const u = j / 14; ekle(lerp(p.x, a.c + .5, u), lerp(p.y, y, u * u), sure / 14, d * .5); }
      ol(() => cal('pat'));
    } else if (a.tur === 'ev') {
      const p = son(), hedef = Math.max(p.x * d, (kenar - d * .64) * d) * d, sure = Math.abs(hedef - p.x) / hiz * 1.25 + .01;
      for (let j = 1; j <= 20; j++) { const u = j / 20, e = u < .6 ? u * 1.25 : 1 - (1 - u) ** 2 * 1.5625; ekle(lerp(p.x, hedef, e), p.y, sure / 20, d); }
    }
  });
  return { n, olay, vardi: adimlar[adimlar.length - 1].tur === 'ev' };
}

// ---------------------------------------------------------------- sahne

const saha = document.querySelector('.saha'), adam = saha.querySelector('.magnetto'), top_ = saha.querySelector('.top');
const soz = saha.querySelector('.soz'), kutu = saha.querySelector('.kutu'), tekrar = saha.querySelector('.tekrar'), el = saha.querySelector('.el');
let no = 0, bolum, konan, taslar, sabit, evImg, mesgul = true, oynadi = false, tur = 0, sozAdi = 'soz1', yaziOku = (k) => k;

const bekle = (sn) => new Promise((f) => setTimeout(f, sn * 1000));
const yerlestir = (e, x, y) => { e.style.setProperty('--x', x); e.style.setProperty('--y', y); };
const ust = () => SATIR - bolum.harita.length;
const anahtar = (r, c) => `${r},${c}`;
function bak(r, c) {
  if (r < 0 || r >= bolum.harita.length || c < 0 || c >= SUTUN) return null;
  const h = bolum.harita[r][c];
  if (h === 'S') return '.';
  return h === '?' ? (konan[anahtar(r, c)] ? HARF[konan[anahtar(r, c)].ad] : '.') : h;
}
function resim(ad, sinif, x, y) {
  const e = new Image();
  e.src = `resim/${ad}.webp`; e.alt = ''; e.className = sinif; e.draggable = false;
  yerlestir(e, x, y);
  saha.append(e);
  return e;
}
const sek = (e, z = .13) => !sakin && e.animate([{ scale: 1 }, { scale: 1 + z }, { scale: 1 - z / 3 }, { scale: 1 }], { duration: 340, easing: 'ease-out' });
function yaylan(r, c) {
  const e = konan[anahtar(r, c)]?.e;
  e?.animate([{ transform: 'none' }, { transform: 'translateY(14%) scaleY(.72)' }, { transform: 'translateY(-6%) scaleY(1.12)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
}
function konus(ad) {
  sozAdi = ad;
  soz.textContent = yaziOku(ad);
  soz.classList.toggle('sagda', ad === 'soz4');
  soz.classList.toggle('iki', bolum.harita.length === 2);
  soz.classList.add('acik');
  sigdir();
}
// Balon, iki satıra bölünen yazıya göre daralır.
function sigdir() {
  soz.style.width = '';
  if (!soz.firstChild) return;
  const a = document.createRange(), oran = soz.getBoundingClientRect().width / soz.offsetWidth, s = getComputedStyle(soz);
  a.selectNodeContents(soz);
  soz.style.width = `${Math.ceil(a.getBoundingClientRect().width / oran + parseFloat(s.paddingLeft) * 2) + 2}px`;
}
addEventListener('resize', sigdir);
document.fonts?.ready.then(sigdir);
export function yazilar(oku) {
  yaziOku = oku;
  soz.textContent = oku(sozAdi);
  sigdir();
  tekrar.textContent = oku('tekrar');
  for (const t of taslar ?? []) t.e.setAttribute('aria-label', oku(`p_${t.ad}`));
}

function kur(i) {
  no = i; bolum = BOLUMLER[i]; konan = {}; sabit = [];
  const bu = ++tur;
  saha.querySelectorAll('.tas, .parca, .yuva, .ev').forEach((e) => e.remove());
  saha.classList.remove('bitti');
  const girisler = [];
  bolum.harita.forEach((s, r) => [...s].forEach((h, c) => {
    const x = c, y = r + ust();
    if (h === '#') sabit.push({ r, c, e: resim('o_cam', 'tas', x, y) });
    if (h === '?') { const e = document.createElement('i'); e.className = 'yuva'; yerlestir(e, x, y); e.dataset.yer = anahtar(r, c); saha.append(e); sabit.push({ r, c, e, yuva: true }); }
    if (h === 'H') evImg = resim('o_ev', 'ev', x, y);
  }));
  const say = bolum.kutu.length;
  kutu.style.setProperty('--n', say);
  taslar = bolum.kutu.map((ad, j) => {
    const e = document.createElement('button');
    e.type = 'button'; e.className = 'parca';
    e.style.backgroundImage = `url(resim/${RESIM[ad]}.webp)`;
    e.setAttribute('aria-label', yaziOku(`p_${ad}`));
    const t = { ad, e, x: SUTUN / 2 - .5 + (j - (say - 1) / 2) * 1.35, y: SATIR + .48, yer: null };
    yerlestir(e, t.x, t.y);
    saha.append(e);
    surukle(t);
    return t;
  });
  yerlestir(adam, .5, ust() + 1);
  adam.classList.remove('sevincli', 'yok');
  top_.classList.remove('acik');
  if (!sakin) {
    const ilk = i === 0 && !oynadi ? 900 : 0;
    for (const { c, r, e } of sabit) girisler.push([e, ilk + c * 45 + (bolum.harita.length - r) * 40]);
    girisler.push([evImg, ilk + 420], [adam, ilk + 480]);
    taslar.forEach((t, j) => girisler.push([t.e, ilk + 620 + j * 90]));
    for (const [e, delay] of girisler) e.animate([{ opacity: 0, translate: '0 -60%' }, { opacity: 1, translate: '0 4%', offset: .7 }, { opacity: 1, translate: '0 0' }], { duration: 420, delay, easing: 'cubic-bezier(.3, .7, .3, 1)', fill: 'backwards' });
  }
  setTimeout(() => { if (bu === tur) { konus(bolum.soz); mesgul = false; } }, sakin ? 0 : 1150);
  ipucu(bu, i === 0 ? 2600 : 9000);
}

// Dokunulmazsa el doğru parçayı gösterir.
function ipucu(bu, sure) {
  setTimeout(() => {
    if (bu !== tur || mesgul || oynadi === tur || sakin) return;
    const bos = Object.entries(bolum.cozum).find(([y]) => !konan[y]);
    const t = bos && taslar.find((q) => q.ad === bos[1] && !q.yer);
    if (!t) return;
    const [r, c] = bos[0].split(',').map(Number), a = `translate(calc(${t.x + .45} * var(--h)), calc(${t.y + .45} * var(--h)))`, b = `translate(calc(${c + .45} * var(--h)), calc(${r + ust() + .45} * var(--h)))`;
    el.animate([{ transform: a, opacity: 0 }, { transform: `${a} scale(.9)`, opacity: 1, offset: .18 }, { transform: `${a} scale(.9)`, opacity: 1, offset: .28 }, { transform: `${b} scale(.9)`, opacity: 1, offset: .72 }, { transform: b, opacity: 0 }], { duration: 2200, easing: 'ease-in-out' }).onfinish = () => ipucu(bu, 1700);
  }, sure);
}

function yuvaBul(x, y) {
  let en = null, uz = .85;
  for (const s of sabit) {
    if (!s.yuva || konan[anahtar(s.r, s.c)]) continue;
    const m = Math.hypot(s.c - x, s.r + ust() - y);
    if (m < uz) { uz = m; en = s; }
  }
  return en;
}
function tasi(t, x, y, sure) {
  const once = [t.sx ?? t.x, t.sy ?? t.y];
  t.sx = x; t.sy = y;
  yerlestir(t.e, x, y);
  if (sakin || !sure) return;
  t.e.animate([{ translate: `calc(${once[0] - x} * var(--h)) calc(${once[1] - y} * var(--h))` }, { translate: '0 0' }], { duration: sure, easing: 'cubic-bezier(.5, 0, .8, .6)' });
}
function bosalt(t) {
  if (!t.yer) return;
  delete konan[t.yer];
  sabit.find((q) => anahtar(q.r, q.c) === t.yer).e.classList.remove('dolu');
  t.yer = null;
}
function geri(t, sure = 260) {
  bosalt(t);
  t.e.classList.remove('oturdu');
  tasi(t, t.x, t.y, sure);
}
function otur(t, s, sure) {
  t.yer = anahtar(s.r, s.c);
  konan[t.yer] = t;
  s.e.classList.add('dolu');
  t.e.classList.add('oturdu');
  tasi(t, s.c, s.r + ust(), sure);
  setTimeout(() => {
    cal('cit', .9);
    sek(t.e);
    // Komşular mıknatısla ona doğru çekilir.
    for (const q of sabit) {
      const dx = s.c - q.c, dy = s.r - q.r;
      if (!q.yuva && !sakin && Math.abs(dx) + Math.abs(dy) === 1) q.e.animate([{ translate: '0 0' }, { translate: `${dx * 5}% ${dy * 5}%` }, { translate: '0 0' }], { duration: 220 });
    }
  }, sure);
  if (sabit.every((q) => !q.yuva || konan[anahtar(q.r, q.c)])) { mesgul = true; setTimeout(yolaCik, sure + 420); }
}

function surukle(t) {
  let bas = null, oynattim = false, h = 1;
  t.e.addEventListener('pointerdown', (e) => {
    if (mesgul || e.button > 0) return;
    hazirla(); oynadi = tur;
    el.getAnimations().forEach((a) => a.cancel());
    h = saha.clientWidth / SUTUN;
    bas = [e.clientX, e.clientY, t.sx ?? t.x, t.sy ?? t.y]; oynattim = false;
    t.e.setPointerCapture(e.pointerId);
    t.e.classList.add('elde');
    cal('al', .8);
  });
  t.e.addEventListener('pointermove', (e) => {
    if (!bas) return;
    const dx = (e.clientX - bas[0]) / h, dy = (e.clientY - bas[1]) / h;
    if (!oynattim && Math.hypot(dx, dy) < .1) return;
    if (!oynattim && t.yer) { bosalt(t); t.e.classList.remove('oturdu'); }
    oynattim = true;
    t.sx = bas[2] + dx; t.sy = bas[3] + dy;
    yerlestir(t.e, t.sx, t.sy);
    const s = yuvaBul(t.sx, t.sy);
    for (const q of sabit) if (q.yuva) q.e.classList.toggle('yakin', q === s);
  });
  const birak = (iptal) => {
    if (!bas) return;
    bas = null;
    t.e.classList.remove('elde');
    for (const q of sabit) if (q.yuva) q.e.classList.remove('yakin');
    if (!oynattim) return;
    const s = !iptal && yuvaBul(t.sx, t.sy);
    if (s) otur(t, s, 90); else { cal('geri', .7); geri(t); }
  };
  t.e.addEventListener('pointerup', () => birak(false));
  t.e.addEventListener('pointercancel', () => birak(true));
  // Dokununca ya da klavyeyle: ilk boş yere gider, yerindeyse geri döner.
  t.e.addEventListener('click', () => {
    if (mesgul || oynattim) { oynattim = false; return; }
    hazirla(); oynadi = tur;
    const s = sabit.find((q) => q.yuva && !konan[anahtar(q.r, q.c)]);
    if (t.yer) geri(t); else if (s) otur(t, s, 260);
  });
}

async function yolaCik() {
  const bu = tur, { n, olay, vardi } = rotaKur(yuru(bak, 0, 0), bak, bolum.harita.length, 0, 0), y0 = ust();
  soz.classList.remove('acik');
  cal('zip');
  if (!sakin) await adam.animate([{ transform: 'none' }, { transform: 'scale(1.16, .74)' }, { transform: 'scale(.72, .7)' }], { duration: 300, easing: 'ease-in' }).finished;
  adam.classList.add('yok'); top_.classList.add('acik');
  await new Promise((bitti) => {
    let ilk = null, i = 0;
    const kare = (an) => {
      ilk ??= an;
      const t = (an - ilk) / 1000;
      while (olay.length && t >= olay[0][0]) olay.shift()[1]();
      while (i < n.length - 2 && n[i + 1].t < t) i++;
      const a = n[i], b = n[i + 1], u = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
      yerlestir(top_, lerp(a.x, b.x, u), lerp(a.y, b.y, u) + y0);
      const f = ((Math.round(lerp(a.a, b.a, u) / (Math.PI / 18)) % 36) + 36) % 36;
      top_.style.backgroundPositionX = `${f / 35 * 100}%`;
      if (t < n[n.length - 1].t) requestAnimationFrame(kare); else bitti();
    };
    requestAnimationFrame(kare);
  });
  if (bu !== tur) return;
  const son = n[n.length - 1];
  yerlestir(adam, son.x, son.y + R + y0);
  top_.classList.remove('acik'); adam.classList.remove('yok');
  vardi ? kazandi(bu) : olmadi(bu, son.x, son.y + R + y0);
}

async function olmadi(bu, x, y) {
  adam.animate(sakin ? [] : [{ rotate: '0deg' }, { rotate: '-7deg' }, { rotate: '7deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], { duration: 700, delay: 250 });
  await bekle(.3); cal('gul');
  await bekle(.8);
  if (bu !== tur) return;
  cal('zip');
  const y1 = ust() + 1, tepe = Math.min(y, y1) - 1, f = (u) => [lerp(x, .5, u), (1 - u) ** 2 * y + 2 * u * (1 - u) * (2 * tepe - (y + y1) / 2) + u * u * y1];
  yerlestir(adam, .5, y1);
  if (!sakin) adam.animate(Array.from({ length: 13 }, (_, i) => { const [a, b] = f(i / 12); return { translate: `calc(${a - .5} * var(--h)) calc(${b - y1} * var(--h))` }; }), { duration: 650 });
  for (const t of taslar) if (t.yer) geri(t, 420);
  await bekle(.7);
  if (bu !== tur) return;
  mesgul = false;
  konus(bolum.soz);
  ipucu(bu, 5000);
}

async function kazandi(bu) {
  adam.classList.add('sevincli');
  evImg.src = 'resim/o_ev_acik.webp';
  sek(evImg, .06);
  cal('eve');
  konfeti();
  if (!sakin) adam.animate([{ transform: 'none' }, { transform: 'translateY(-22%) scale(.97, 1.04)' }, { transform: 'scale(1.08, .9)' }, { transform: 'none' }], { duration: 560, delay: 120, iterations: 2, easing: 'ease-out' });
  // Yol soldan sağa renklenir.
  for (const { r, c, e, yuva } of sabit) {
    if (yuva) continue;
    setTimeout(() => { e.src = `resim/o_kare_${RENKLER[(c + 2 * r) % 5]}.webp`; sek(e); }, 500 + c * 85 + (bolum.harita.length - 1 - r) * 50);
  }
  for (let c = 0; c < 8; c++) setTimeout(() => cal(`nota${c}`, .5), 500 + c * 85);
  await bekle(2.7);
  if (bu !== tur) return;
  if (no + 1 < BOLUMLER.length) { mesgul = true; kur(no + 1); return; }
  saha.classList.add('bitti');
  taslar.forEach((t) => { if (!t.yer) t.e.remove(); });
  konus('soz4');
}

function konfeti() {
  if (sakin) return;
  for (let i = 0; i < 26; i++) {
    const e = document.createElement('i'), a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 1.4 + Math.random() * 2;
    e.className = 'konfeti';
    e.style.background = ['#2b7de1', '#f5791f', '#1fa463', '#8450d0', '#fa5f55', '#ffbe2e'][i % 6];
    yerlestir(e, 7.2, ust() + bolum.harita.findIndex((s) => s.includes('H')) + .2);
    saha.append(e);
    const x = Math.cos(a) * v, y = Math.sin(a) * v, don = (Math.random() - .5) * 900;
    e.animate([{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: `calc(${x} * var(--h)) calc(${y} * var(--h))`, rotate: `${don / 2}deg`, opacity: 1, offset: .4, easing: 'cubic-bezier(.4, 0, .9, .6)' }, { translate: `calc(${x * 1.4} * var(--h)) calc(${y + 3.2} * var(--h))`, rotate: `${don}deg`, opacity: 0 }], { duration: 1500 + Math.random() * 600, easing: 'cubic-bezier(.1, .7, .4, 1)' }).onfinish = () => e.remove();
  }
}

export function hopla() {
  if (sakin || adam.classList.contains('yok')) return;
  adam.animate([{ transform: 'scale(1.1, .84)' }, { transform: 'translateY(-24%) scale(.97, 1.04)', offset: .42 }, { transform: 'scale(1.1, .87)', offset: .75 }, { transform: 'none' }], { duration: 760, easing: 'ease-out' });
}
adam.addEventListener('click', () => { hazirla(); cal('gul', .6); hopla(); });
tekrar.addEventListener('click', () => { hazirla(); cal('zip'); mesgul = true; oynadi = -1; kur(0); });
for (const ad of [...RENKLER.map((r) => `o_kare_${r}`), 'o_ev_acik', 'o_zipla', 'o_rampa', 'o_top', 'magnetto_sevinen']) new Image().src = `resim/${ad}.webp`;
export const basla = () => kur(0);
