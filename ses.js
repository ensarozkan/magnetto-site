// Sesler ilk dokunuşta yüklenir; iPhone sesi ancak bir dokunuştan sonra açar.
const ADLAR = ['cit', 'al', 'geri', 'zip', 'dus', 'pat', 'boing', 'gul', 'eve', 'tok', ...Array.from({ length: 8 }, (_, i) => [`nota${i}`, `adim${i}`]).flat()];
const kaynak = {};
let k = null, acik = true;
export function hazirla() {
  if (k) { if (k.state !== 'running') k.resume(); return; }
  const C = window.AudioContext ?? window.webkitAudioContext;
  if (!C) return;
  k = new C();
  k.resume();
  for (const ad of ADLAR) kaynak[ad] = fetch(`ses/${ad}.m4a`).then((r) => r.arrayBuffer()).then((b) => new Promise((f, h) => k.decodeAudioData(b, f, h))).catch(() => null);
}
export async function cal(ad, siddet = .7) {
  if (!k || !acik) return;
  const an = k.currentTime, b = await kaynak[ad];
  // Yeni yüklenen ses geç kaldıysa hiç çalmasın.
  if (!b || !acik || k.currentTime - an > .5) return;
  const s = k.createBufferSource(), g = k.createGain();
  s.buffer = b; g.gain.value = siddet;
  s.connect(g).connect(k.destination);
  s.start();
}
export const sesli = () => acik;
export function sesAyarla(v) { acik = v; }
