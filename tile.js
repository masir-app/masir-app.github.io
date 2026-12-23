// The same tile as in the app: the word alone decides colour and pattern (Scene.kt, Tile).
const COLOURS = [['#14594f', '#e6b766'], ['#7e3a57', '#f2b093'], ['#234f86', '#9ccbf2'], ['#4a4073', '#b8a9de'], ['#9a4d31', '#ebbd80'], ['#176b78', '#9edacf'], ['#59632c', '#e4d284'], ['#a84862', '#f8c9b6']];
function tile(word) {
  let h = 2166136261; for (let i = 0; i < word.length; i++) h = Math.imul(h ^ word.charCodeAt(i), 16777619) >>> 0;
  const [a, b] = COLOURS[h % 8], n = [6, 8, 10, 12][(h >>> 9) % 4], turn = (h >>> 14) % 2 ? 180 / n : 0, kind = (h >>> 18) % 4, far = kind === 1 ? 10.2 : 11.8;
  const x = 12 / n + (kind === 2 ? .9 : 1.35), w = x * (kind === 3 ? 1.9 : 1.2), top = 20 - far, mid = 20 - far * .82, low = 18.4;
  const petal = `M20 ${low}C${20 + x * 1.5} 14.5 ${20 + w} ${mid} 20 ${top}C${20 - w} ${mid} ${20 - x * 1.5} 14.5 20 ${low}Z`;
  const petals = Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n + turn} 20 20)"><path fill="#fff6dc" d="${petal}"/>${kind === 1 ? `<circle cx="20" cy="8.7" r=".62" fill="${b}"/>` : ''}</g>`).join('');
  const heart = kind === 2 ? `<circle cx="20" cy="20" r="4.4" fill="${b}"/><circle cx="20" cy="20" r="2.2" fill="${a}"/>` : n > 6 ? `<circle cx="20" cy="20" r="1.5" fill="${a}"/>` : '';
  const square = `<rect x="6.6" y="6.6" width="26.8" height="26.8" fill="${b}"/>`;
  return `<rect width="40" height="40" fill="${a}"/>${square}<g transform="rotate(45 20 20)">${square}</g><circle cx="20" cy="20" r="12.4" fill="${a}"/>${petals}${heart}`;
}
function tileSvg(word) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 40 40'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', word); s.innerHTML = tile(word); return s;
}
{
  for (const e of document.querySelectorAll('[data-tile]')) e.append(tileSvg(e.dataset.tile));
  const wall = document.getElementById('wall'); if (wall) for (const w of wall.dataset.words.split(' ')) { const i = document.createElement('i'); i.title = w; i.append(tileSvg(w)); wall.append(i); }
  const word = document.getElementById('word'), out = document.getElementById('made');
  if (word) { const draw = () => { const w = (word.value.trim() || word.placeholder).slice(0, 24); out.replaceChildren(...(w ? [tileSvg(w)] : [])); }; word.addEventListener('input', draw); draw(); }
}
