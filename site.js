import { basla, hopla, yazilar } from './oyun.js';
import { cal, hazirla, sesAyarla, sesli } from './ses.js';

// Oyun mağazada yayına girince buraya '6854826220' yazılır; "Yakında" yazısı kendiliğinden indirme düğmesine döner.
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
  es: {
    baslik: 'Magnetto: Bloques magnéticos', yakinda: 'Muy pronto', indir: 'Descárgalo en el App Store', oynat: 'Reproducir', dur: 'Pausar', sesAc: 'Activar sonido', sesKapat: 'Quitar sonido',
    soz1: '¡Arrastra la pieza azul al hueco y ruedo a casa!', soz2: 'Ahora hay dos piezas. ¿Cuál va en cada hueco?', soz3: 'El hueco es ancho, tengo que saltar. ¿Qué pieza rebota?', soz4: '¡En el juego hay cientos de niveles más!',
    tekrar: 'Jugar otra vez', p_kare: 'Pieza cuadrada azul', p_rampa: 'Rampa naranja', p_zipla: 'Pieza de muelle morada', slogan: 'Construye el camino y lleva al pequeño imán a casa.',
    ozet: 'Seis juegos, cientos de niveles y un espacio para crear tu propio camino. Para iPhone, iPad y Android.', izleDugme: 'Ver el juego', izleBaslik: 'Suelta la pieza y completa el camino',
    izleYazi: 'Cada pieza magnética encaja sola en su sitio. Cuando llenas el hueco, Magnetto rueda a casa y todo el camino se llena de color.', oyunlarBaslik: 'Seis juegos con las mismas piezas', yol: 'De vuelta a casa',
    yolYazi: 'Usa rampas, puentes, muelles, tubos, rayos y cañones para llegar a la casa.', sira: '¿Qué sigue?', siraYazi: 'Descubre el patrón de los vagones y añade la pieza que falta.', golge: 'Juego de sombras',
    golgeYazi: 'Mira la sombra y construye la misma forma.', ayna: 'Espejito, espejito', aynaYazi: 'Completa el otro lado del espejo.', sayi: '¿Cuántos?',
    sayiYazi: 'Cuenta el hueco, combina las piezas de la medida justa y lanza el cohete.', serbest: 'Taller de sueños', serbestYazi: 'Crea tu propio camino y haz que Magnetto lo recorra.', bedavaBaslik: 'Los primeros niveles son gratis',
    bedavaYazi: 'Los 5 primeros niveles de De vuelta a casa, los 2 primeros de los otros cuatro juegos y las piezas básicas del Taller de sueños son gratis. El resto se abre con una suscripción o con un pago único.',
    geceBaslik: 'Cuando se acaba el tiempo, Magnetto duerme', geceYazi: 'Tú decides el tiempo de juego diario. Cuando se acaba, Magnetto se duerme y despierta al día siguiente. El nivel en curso nunca se interrumpe.',
    reklam: 'Sin anuncios', reklamYazi: 'Y sin crear una cuenta. Descarga y juega.', internet: 'Funciona sin internet', internetYazi: 'De viaje, en el avión, donde no haya conexión.', kayip: 'Aquí no se pierde',
    kayipYazi: 'Si una pieza no encaja, vuelve y lo intentas otra vez. Tampoco hay cronómetro.', kilit: 'Compras protegidas', kilitYazi: 'El pago y los ajustes se abren con una pregunta.', gizlilik: 'Privacidad', destek: 'Ayuda',
    iletisim: 'Contacto',
  },
  fr: {
    baslik: 'Magnetto : Blocs magnétiques', yakinda: 'Bientôt disponible', indir: 'Télécharger dans l’App Store', oynat: 'Lire', dur: 'Pause', sesAc: 'Activer le son', sesKapat: 'Couper le son',
    soz1: 'Fais glisser la pièce bleue dans le trou et je roule à la maison !', soz2: 'Deux pièces, maintenant. Laquelle va où ?', soz3: 'Le trou est large, je dois sauter. Quelle pièce rebondit ?',
    soz4: 'Des centaines d’autres niveaux t’attendent !', tekrar: 'Rejouer', p_kare: 'Pièce carrée bleue', p_rampa: 'Rampe orange', p_zipla: 'Pièce à ressort violette', slogan: 'Construis le chemin et ramène le petit aimant chez lui.',
    ozet: 'Six jeux, des centaines de niveaux et un espace pour inventer ton propre chemin. Pour iPhone, iPad et Android.', izleDugme: 'Voir le jeu', izleBaslik: 'Pose la pièce, le chemin est complet',
    izleYazi: 'Chaque pièce magnétique se met en place toute seule. Une fois le trou comblé, Magnetto roule jusqu’à la maison et tout le chemin prend des couleurs.', oyunlarBaslik: 'Six jeux avec les mêmes pièces',
    yol: 'Retour à la maison', yolYazi: 'Utilise rampes, ponts, ressorts, tubes, rayons et canons pour atteindre la maison.', sira: 'Et après ?', siraYazi: 'Repère la suite logique sur les wagons et ajoute la pièce manquante.',
    golge: 'Jeu d’ombres', golgeYazi: 'Observe l’ombre et construis la même forme.', ayna: 'Miroir, miroir', aynaYazi: 'Complète l’autre côté du miroir.', sayi: 'Combien ?',
    sayiYazi: 'Compte l’espace vide, assemble les bonnes longueurs et lance la fusée.', serbest: 'Atelier des rêves', serbestYazi: 'Crée ton propre chemin, puis envoie Magnetto dessus.', bedavaBaslik: 'Les premiers niveaux sont gratuits',
    bedavaYazi: 'Les 5 premiers niveaux de Retour à la maison, les 2 premiers niveaux des quatre autres jeux et les pièces de base de l’Atelier des rêves sont gratuits. Le reste se débloque avec un abonnement ou un achat unique.',
    geceBaslik: 'Quand le temps est écoulé, Magnetto dort', geceYazi: 'Le temps de jeu quotidien se règle dans l’espace parents. Une fois écoulé, Magnetto s’endort et se réveille le lendemain. Un niveau en cours n’est jamais interrompu.',
    reklam: 'Pas de publicité', reklamYazi: 'Pas de compte à créer non plus. Télécharge et joue.', internet: 'Fonctionne sans internet', internetYazi: 'En voiture, en avion, partout sans connexion.', kayip: 'Pas de défaite',
    kayipYazi: 'Une pièce qui ne va pas revient, et tu réessaies. Pas de chrono non plus.', kilit: 'Achats protégés', kilitYazi: 'Le paiement et les réglages s’ouvrent avec une question.', gizlilik: 'Confidentialité', destek: 'Aide',
    iletisim: 'Contact',
  },
  it: {
    baslik: 'Magnetto: Blocchi magnetici', yakinda: 'In arrivo', indir: 'Scarica su App Store', oynat: 'Riproduci', dur: 'Pausa', sesAc: 'Attiva audio', sesKapat: 'Disattiva audio',
    soz1: 'Trascina il pezzo blu nello spazio vuoto e rotolo a casa!', soz2: 'Ora i pezzi sono due. Quale va dove?', soz3: 'Lo spazio è largo, devo saltare. Quale pezzo rimbalza?', soz4: 'Nel gioco ci sono altre centinaia di livelli!',
    tekrar: 'Gioca ancora', p_kare: 'Pezzo quadrato blu', p_rampa: 'Rampa arancione', p_zipla: 'Pezzo a molla viola', slogan: 'Costruisci la strada e porta a casa il piccolo magnete.',
    ozet: 'Sei giochi, centinaia di livelli e uno spazio per creare la tua strada. Per iPhone, iPad e Android.', izleDugme: 'Guarda il gioco', izleBaslik: 'Lascia il pezzo, la strada è completa',
    izleYazi: 'Ogni pezzo magnetico va a posto da solo. Quando lo spazio è pieno, Magnetto rotola fino a casa e tutta la strada si colora.', oyunlarBaslik: 'Sei giochi con gli stessi pezzi', yol: 'Ritorno a casa',
    yolYazi: 'Usa rampe, ponti, molle, tubi, raggi e cannoni per raggiungere la casa.', sira: 'Cosa viene dopo?', siraYazi: 'Scopri la sequenza sui vagoni e aggiungi il pezzo che manca.', golge: 'Gioco di ombre',
    golgeYazi: 'Guarda l’ombra e costruisci la stessa forma.', ayna: 'Specchio, specchio', aynaYazi: 'Completa l’altro lato dello specchio.', sayi: 'Quanti?', sayiYazi: 'Conta lo spazio vuoto, unisci le lunghezze giuste e lancia il razzo.',
    serbest: 'Officina dei sogni', serbestYazi: 'Crea il tuo percorso e fallo fare a Magnetto.', bedavaBaslik: 'I primi livelli sono gratis',
    bedavaYazi: 'I primi 5 livelli di Ritorno a casa, i primi 2 livelli degli altri quattro giochi e i pezzi base dell’Officina dei sogni sono gratuiti. Il resto si sblocca con un abbonamento o con un acquisto unico.',
    geceBaslik: 'Quando il tempo finisce, Magnetto dorme', geceYazi: 'Il tempo di gioco al giorno lo decidi tu. Quando finisce, Magnetto si addormenta e si sveglia il giorno dopo. Un livello in corso non viene mai interrotto.',
    reklam: 'Niente pubblicità', reklamYazi: 'E nessun account da creare. Scarica e gioca.', internet: 'Funziona senza internet', internetYazi: 'In viaggio, in aereo, ovunque non ci sia connessione.', kayip: 'Non si perde mai',
    kayipYazi: 'Se un pezzo non va bene torna indietro, e riprovi. E non c’è un tempo che scorre.', kilit: 'Acquisti protetti', kilitYazi: 'Pagamento e impostazioni si aprono con una domanda.', gizlilik: 'Privacy', destek: 'Assistenza',
    iletisim: 'Contatti',
  },
  pt: {
    baslik: 'Magnetto: Blocos magnéticos', yakinda: 'Em breve', indir: 'Baixar na App Store', oynat: 'Reproduzir', dur: 'Pausar', sesAc: 'Ativar som', sesKapat: 'Desativar som',
    soz1: 'Arraste a peça azul até o espaço vazio e eu rolo para casa!', soz2: 'Agora são duas peças. Qual vai em cada lugar?', soz3: 'O espaço é largo, preciso pular. Qual peça tem mola?', soz4: 'Ainda há centenas de fases no jogo!',
    tekrar: 'Jogar de novo', p_kare: 'Peça quadrada azul', p_rampa: 'Rampa laranja', p_zipla: 'Peça de mola roxa', slogan: 'Monte o caminho e leve o pequeno ímã para casa.',
    ozet: 'Seis jogos, centenas de fases e um espaço para criar seu próprio caminho. Para iPhone, iPad e Android.', izleDugme: 'Ver o jogo', izleBaslik: 'Solte a peça, complete o caminho',
    izleYazi: 'Cada peça magnética se encaixa sozinha. Quando o espaço é preenchido, Magnetto rola para casa e todo o caminho fica colorido.', oyunlarBaslik: 'Seis jogos com as mesmas peças', yol: 'De volta para casa',
    yolYazi: 'Use rampas, pontes, molas, tubos, raios e canhões para chegar à casa.', sira: 'O que vem depois?', siraYazi: 'Descubra o padrão nos vagões e coloque a peça que falta.', golge: 'Jogo de sombras',
    golgeYazi: 'Olhe a sombra e monte a mesma forma.', ayna: 'Espelho, espelho', aynaYazi: 'Complete o outro lado do espelho.', sayi: 'Quantos?', sayiYazi: 'Conte o espaço vazio, junte os tamanhos certos e lance o foguete.',
    serbest: 'Oficina dos sonhos', serbestYazi: 'Crie seu próprio caminho e faça Magnetto passar por ele.', bedavaBaslik: 'As primeiras fases são grátis',
    bedavaYazi: 'As 5 primeiras fases de De volta para casa, as 2 primeiras fases dos outros quatro jogos e as peças básicas da Oficina dos sonhos são grátis. O resto é liberado com uma assinatura ou com uma compra única.',
    geceBaslik: 'Quando o tempo acaba, Magnetto dorme', geceYazi: 'Você define o tempo de jogo por dia. Quando ele acaba, Magnetto dorme e acorda no dia seguinte. A fase em andamento nunca é interrompida.', reklam: 'Sem anúncios',
    reklamYazi: 'E sem criar conta. Baixe e jogue.', internet: 'Funciona sem internet', internetYazi: 'Na estrada, no avião, em qualquer lugar sem conexão.', kayip: 'Aqui não se perde',
    kayipYazi: 'Se a peça não encaixa, ela volta e você tenta de novo. Também não tem cronômetro.', kilit: 'Compras protegidas', kilitYazi: 'O pagamento e os ajustes são abertos com uma pergunta.', gizlilik: 'Privacidade', destek: 'Ajuda',
    iletisim: 'Contato',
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
  const secili = $(`.liste [data-dil=${d}]`);
  document.documentElement.lang = secili.lang;
  $('.diller summary span').textContent = secili.textContent;
  document.title = y.baslik;
  $('meta[name=description]').content = `${y.slogan} ${y.ozet}`;
  for (const e of $$('[data-y]')) e.textContent = y[e.dataset.y];
  for (const a of $$('[data-dil]')) a.toggleAttribute('aria-current', a === secili);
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
  b.addEventListener('click', (e) => {
    e.preventDefault();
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
