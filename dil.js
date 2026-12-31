// Tek dilde gösterir: adresteki #tr / #en / #de, yoksa tarayıcının dili.
const bolumler = [...document.querySelectorAll('section[lang]')];
function sec() {
  const istenen = [location.hash.slice(1), ...navigator.languages.map((l) => l.slice(0, 2)), 'en'];
  const dil = istenen.find((d) => bolumler.some((b) => b.id === d));
  for (const b of bolumler) b.hidden = b.id !== dil;
  for (const a of document.querySelectorAll('nav a')) a.toggleAttribute('aria-current', a.hash === `#${dil}`);
  for (const a of document.querySelectorAll('[data-dil-link]')) a.href = a.dataset.dilLink.replace('*', dil);
  document.documentElement.lang = dil;
  document.title = `Magnetto: ${bolumler.find((b) => b.id === dil).querySelector('h1').textContent}`;
  const adlar = { gizlilik: ['Gizlilik', 'Privacy', 'Datenschutz'], destek: ['Destek', 'Support', 'Hilfe'] };
  for (const [ad, y] of Object.entries(adlar)) for (const a of document.querySelectorAll(`.${ad}`)) a.textContent = y[['tr', 'en', 'de'].indexOf(dil)];
  scrollTo(0, 0);
}
addEventListener('hashchange', sec);
sec();
