// Dil listesi: seçince, dışına dokununca ya da Esc ile kapanır.
const dilMenusu = document.querySelector('.diller');
addEventListener('click', (e) => { if (!dilMenusu.contains(e.target) || e.target.closest('.liste a')) dilMenusu.open = false; });
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !dilMenusu.open) return;
  dilMenusu.open = false;
  dilMenusu.querySelector('summary').focus();
});
