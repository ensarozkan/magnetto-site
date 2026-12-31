// Tek dilde gösterir: adresteki #tr / #en / #es..., yoksa tarayıcının dili.
const bolumler = [...document.querySelectorAll('section[lang]')];
const adlar = {
  tr: ['Gizlilik', 'Destek'], en: ['Privacy', 'Support'], de: ['Datenschutz', 'Hilfe'], es: ['Privacidad', 'Ayuda'],
  fr: ['Confidentialité', 'Aide'], it: ['Privacy', 'Assistenza'], pt: ['Privacidade', 'Ajuda'],
};
function sec() {
  const istenen = [location.hash.slice(1), ...navigator.languages.map((l) => l.slice(0, 2)), 'en'];
  const dil = istenen.find((d) => bolumler.some((b) => b.id === d));
  for (const b of bolumler) b.hidden = b.id !== dil;
  for (const a of document.querySelectorAll('.liste a')) {
    a.toggleAttribute('aria-current', a.hash === `#${dil}`);
    if (a.hash === `#${dil}`) document.querySelector('.diller summary span').textContent = a.textContent;
  }
  for (const a of document.querySelectorAll('[data-dil-link]')) a.href = a.dataset.dilLink.replace('*', dil);
  const bolum = bolumler.find((b) => b.id === dil);
  document.documentElement.lang = bolum.lang;
  document.title = `Magnetto: ${bolum.querySelector('h1').textContent}`;
  for (const [i, ad] of ['gizlilik', 'destek'].entries()) for (const a of document.querySelectorAll(`.${ad}`)) a.textContent = adlar[dil][i];
  scrollTo(0, 0);
}
addEventListener('hashchange', sec);
sec();
