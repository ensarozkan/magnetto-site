import { basla, hopla, yazilar } from './oyun.js';
import { cal, hazirla, sesAyarla, sesli } from './ses.js';

// Oyun çıkınca App Store numarası buraya yazılır; "Yakında" yazısı kendiliğinden indirme düğmesine döner.
const MAGAZA_NO = '';

const YAZI = {
  tr: { baslik: 'Magnetto: Mıknatıslı Bloklar', yakinda: 'Çok yakında', indir: 'App Store’dan indir', oynat: 'Oynat', dur: 'Durdur', sesAc: 'Sesi aç', sesKapat: 'Sesi kapat',
    soz1: 'Mavi parçayı boşluğa sürükle, eve gideyim!', soz2: 'Şimdi iki parça var. Hangisi nereye?', soz3: 'Boşluk büyük, atlamam lazım. Hangi parça zıplatır?', soz4: 'Oyunda yüzlerce bölüm daha var!', tekrar: 'Baştan oyna',
    p_kare: 'Mavi kare parça', p_rampa: 'Turuncu rampa', p_zipla: 'Mor zıplatan parça',
  },
  en: {
    baslik: 'Magnetto: Magnetic Blocks', yakinda: 'Coming soon', indir: 'Download on the App Store', oynat: 'Play', dur: 'Pause', sesAc: 'Sound on', sesKapat: 'Sound off',
    soz1: 'Drag the blue piece into the gap and I’ll roll home!', soz2: 'Two pieces now. Which one goes where?', soz3: 'That gap is wide, I have to jump. Which piece bounces?', soz4: 'The game has hundreds more levels!', tekrar: 'Play again',
    p_kare: 'Blue square piece', p_rampa: 'Orange ramp', p_zipla: 'Purple spring piece',
    slogan: 'Build the way and roll the little magnet home.', ozet: 'Six games, hundreds of levels and a space to build a path of your own. For iPhone, iPad and Android.', izleDugme: 'Watch the game',
    izleBaslik: 'Drop the piece, complete the path', izleYazi: 'Each magnetic piece clicks into place by itself. Fill the gap and Magnetto rolls home while the whole path turns colourful.',
    oyunlarBaslik: 'Six games, one set of pieces',
    yol: 'Way Home', yolYazi: 'Use ramps, bridges, springs, tubes, beams and cannons to reach the house.',
    sira: 'What’s Next?', siraYazi: 'Spot the pattern on the wagons and add the missing piece.',
    golge: 'Shadow Play', golgeYazi: 'Look at the shadow and build the same shape.',
    ayna: 'Mirror, Mirror', aynaYazi: 'Complete the other side of the mirror.',
    sayi: 'How Many?', sayiYazi: 'Count the gap, combine the right lengths and launch the rocket.',
    serbest: 'Dream Workshop', serbestYazi: 'Make your own path, then send Magnetto along it.',
    bedavaBaslik: 'The first levels are free', bedavaYazi: 'The first 5 levels of Way Home, the first 2 levels of the other four games and the basic Dream Workshop pieces are free. A subscription or a one-time purchase opens the rest.',
    geceBaslik: 'When time is up, Magnetto sleeps', geceYazi: 'You set the daily play time. When it runs out Magnetto falls asleep and wakes up the next day. A level in progress is never cut off.',
    reklam: 'No ads', reklamYazi: 'No account either. Download and play.', internet: 'Plays offline', internetYazi: 'On the road, on a plane, anywhere without a connection.',
    kayip: 'No losing', kayipYazi: 'A piece that doesn’t fit comes back and you try again. No timer pressure either.', kilit: 'Purchases are locked', kilitYazi: 'Payment and settings sit behind a question.',
    gizlilik: 'Privacy', destek: 'Support', iletisim: 'Contact',
  },
  de: {
    baslik: 'Magnetto: Magnetblock-Puzzle', yakinda: 'Bald verfügbar', indir: 'Im App Store laden', oynat: 'Abspielen', dur: 'Pause', sesAc: 'Ton an', sesKapat: 'Ton aus',
    soz1: 'Zieh das blaue Teil in die Lücke, dann rolle ich heim!', soz2: 'Jetzt sind es zwei Teile. Welches kommt wohin?', soz3: 'Die Lücke ist breit, ich muss springen. Welches Teil federt?', soz4: 'Im Spiel warten noch Hunderte Level!', tekrar: 'Noch einmal',
    p_kare: 'Blaues Quadrat', p_rampa: 'Orange Rampe', p_zipla: 'Lila Federteil',
    slogan: 'Bau den Weg und bring den kleinen Magneten nach Hause.', ozet: 'Sechs Spiele, Hunderte Level und eine freie Baufläche für eigene Wege. Für iPhone, iPad und Android.', izleDugme: 'Spiel ansehen',
    izleBaslik: 'Teil loslassen, Weg fertig', izleYazi: 'Jedes Magnetteil rastet von selbst ein. Ist die Lücke gefüllt, rollt Magnetto nach Hause und der ganze Weg wird bunt.',
    oyunlarBaslik: 'Sechs Spiele mit denselben Teilen',
    yol: 'Ab nach Hause', yolYazi: 'Mit Rampen, Brücken, Federn, Röhren, Strahlen und Kanonen geht es nach Hause.',
    sira: 'Was kommt dann?', siraYazi: 'Erkenne das Muster auf den Wagen und ergänze das fehlende Teil.',
    golge: 'Schattenspiel', golgeYazi: 'Sieh dir den Schatten an und bau die gleiche Form.',
    ayna: 'Spiegelbild', aynaYazi: 'Vervollständige die andere Seite des Spiegels.',
    sayi: 'Wie viele?', sayiYazi: 'Zähl die Lücke, füge die passenden Längen zusammen und starte die Rakete.',
    serbest: 'Traumwerkstatt', serbestYazi: 'Bau deinen eigenen Weg und schick Magnetto los.',
    bedavaBaslik: 'Die ersten Level sind gratis', bedavaYazi: 'Die ersten 5 Level von „Ab nach Hause“, die ersten 2 Level der anderen vier Spiele und die Grundteile der „Traumwerkstatt“ sind kostenlos. Der Rest öffnet sich mit einem Abo oder einem einmaligen Kauf.',
    geceBaslik: 'Ist die Zeit um, schläft Magnetto', geceYazi: 'Du legst die tägliche Spielzeit fest. Ist sie vorbei, schläft Magnetto ein und wacht am nächsten Tag wieder auf. Ein laufendes Level wird nie abgebrochen.',
    reklam: 'Keine Werbung', reklamYazi: 'Auch kein Konto. Laden und losspielen.', internet: 'Läuft ohne Internet', internetYazi: 'Unterwegs, im Flugzeug, überall ohne Verbindung.',
    kayip: 'Kein Verlieren', kayipYazi: 'Passt ein Teil nicht, kommt es zurück und du versuchst es noch einmal. Auch kein Zeitdruck.', kilit: 'Käufe sind gesperrt', kilitYazi: 'Bezahlung und Einstellungen liegen hinter einer Frage.',
    gizlilik: 'Datenschutz', destek: 'Hilfe', iletisim: 'Kontakt',
  },
};

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
for (const e of $$('[data-y]')) YAZI.tr[e.dataset.y] = e.textContent;

// Dil: adresteki ?dil=, yoksa tarayıcının dili.
let dil = 'tr';
const video = $('video'), oynat = $('.oynat'), ses = $('.ses'), sessiz = $('.sessiz');
function dugmeler() {
  const y = YAZI[dil];
  oynat.setAttribute('aria-pressed', !video.paused);
  oynat.querySelector('span').textContent = video.paused ? y.oynat : y.dur;
  ses.setAttribute('aria-pressed', !video.muted);
  ses.querySelector('span').textContent = video.muted ? y.sesAc : y.sesKapat;
  sessiz.setAttribute('aria-pressed', sesli());
  sessiz.setAttribute('aria-label', sesli() ? y.sesKapat : y.sesAc);
}
function dilSec(d) {
  dil = d;
  const y = YAZI[d];
  document.documentElement.lang = d;
  document.title = y.baslik;
  $('meta[name=description]').content = `${y.slogan} ${y.ozet}`;
  for (const e of $$('[data-y]')) e.textContent = y[e.dataset.y];
  for (const b of $$('[data-dil]')) b.setAttribute('aria-pressed', b.dataset.dil === d);
  for (const m of $$('.magaza')) {
    const e = document.createElement(MAGAZA_NO ? 'a' : 'b');
    if (MAGAZA_NO) e.href = `https://apps.apple.com/app/id${MAGAZA_NO}`;
    e.textContent = MAGAZA_NO ? y.indir : y.yakinda;
    m.replaceChildren(e);
  }
  $('.gizlilik').href = `gizlilik/index.html#${d}`;
  $('.destek').href = `destek/index.html#${d}`;
  yazilar((k) => y[k]);
  dugmeler();
}
for (const b of $$('[data-dil]')) {
  b.addEventListener('click', () => {
    dilSec(b.dataset.dil);
    try { history.replaceState(null, '', `?dil=${dil}${location.hash}`); } catch { /* dosyadan açılınca adres değişmez */ }
  });
}
const istenen = [new URLSearchParams(location.search).get('dil'), ...navigator.languages.map((l) => l.slice(0, 2))];
dilSec(istenen.find((l) => YAZI[l]) ?? 'en');

// Video görününce sessiz başlar; elle durdurulursa kendiliğinden yeniden başlamaz.
let elleDurdu = sakin;
new IntersectionObserver(([g]) => {
  if (!g.isIntersecting) video.pause();
  else if (!elleDurdu) video.play().catch(() => {});
}, { threshold: .35 }).observe(video);
video.addEventListener('play', dugmeler);
video.addEventListener('pause', dugmeler);
oynat.addEventListener('click', () => { elleDurdu = !video.paused; video.paused ? video.play() : video.pause(); });
ses.addEventListener('click', () => { video.muted = !video.muted; if (!video.muted && video.paused) { elleDurdu = false; video.play(); } dugmeler(); });

sessiz.addEventListener('click', () => { sesAyarla(!sesli()); hazirla(); cal('cit'); dugmeler(); });

// Harfler: düşüp yapışır; tutulunca nota çalar, bırakınca mıknatıs gibi yerine döner.
const egim = [-4, 3, -2, 4, -3, 3, -3, 4], gelis = [[-60, -200], [30, 160], [-20, -120], [50, 220], [-40, -180], [60, 140], [-10, -240], [70, 190]];
[...'MAGNETTO'].forEach((h, i) => {
  const tas = document.createElement('span'), r = new Image(259, 259);
  r.src = `resim/harf_${i}.webp`; r.alt = ''; r.draggable = false;
  for (const [a, v] of [['--i', i], ['--e', `${egim[i]}deg`], ['--k', i % 2 ? '6%' : '0%'], ['--dx', `${gelis[i][0]}%`], ['--d', `${gelis[i][1]}deg`]]) r.style.setProperty(a, v);
  tas.append(r);
  $('.ad').append(tas);
  let x = 0, y = 0, bas = null;
  const yer = () => `translate(${x}px, ${y}px)`;
  tas.addEventListener('pointerdown', (e) => {
    tas.getAnimations().forEach((a) => a.cancel());
    x = y = 0; bas = [e.clientX, e.clientY];
    tas.setPointerCapture(e.pointerId);
    tas.classList.add('tutuldu');
    tas.style.transform = 'scale(1.06)';
    hazirla();
    cal(`nota${i}`, .6);
  });
  tas.addEventListener('pointermove', (e) => {
    if (!bas) return;
    x = e.clientX - bas[0]; y = e.clientY - bas[1];
    tas.style.transform = `${yer()} scale(1.06)`;
  });
  const birak = () => {
    if (!bas) return;
    bas = null;
    const uzak = Math.hypot(x, y), sure = sakin ? 0 : Math.min(420, 150 + uzak * .5), eski = yer();
    tas.style.transform = '';
    if (uzak < 6) { tas.classList.remove('tutuldu'); return; }
    tas.animate([{ transform: `${eski} scale(1.06)`, easing: 'cubic-bezier(.55, 0, .9, .45)' }, { transform: 'scale(1.1, .88)', offset: .7, easing: 'cubic-bezier(.16, 1, .3, 1)' }, { transform: 'none' }], sure / .7).onfinish = () => tas.classList.remove('tutuldu');
    setTimeout(() => cal('cit', .7), sure);
    if (uzak > 60) setTimeout(hopla, sure + 60);
  };
  tas.addEventListener('pointerup', birak);
  tas.addEventListener('pointercancel', birak);
});

basla();
