// Remembers the chosen language. On the way to the other language the typed word, the opened parts and the reading place go along;
// they wait in this tab only (sessionStorage) and are taken out again as soon as the other page is there.
{
  const KEY = 'masir-go', word = document.getElementById('word'), folds = () => [...document.querySelectorAll('details')];
  const marks = () => [...document.querySelectorAll('main h2,main h3,main p,main li,main figure,main label,main input,main audio,main img,.hero h1,.hero p,.hero .ph,footer p')];
  const seen = e => e.getClientRects().length > 0, top = e => e.getBoundingClientRect().top;
  for (const a of document.querySelectorAll('[data-lang]')) a.addEventListener('click', () => {
    try {
      localStorage.setItem('masir-lang', a.dataset.lang); if (!word) return;
      const all = marks(), at = scrollY < 40 ? -1 : all.findIndex(e => seen(e) && e.getBoundingClientRect().bottom > 90);
      sessionStorage.setItem(KEY, JSON.stringify({ word: word.value, open: folds().map(d => d.open), at, y: at < 0 ? 0 : top(all[at]) }));
    } catch {}
  });
  let go = null; try { go = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY); } catch {}
  if (go && word) {
    if (go.word) { word.value = go.word; word.dispatchEvent(new Event('input')); }
    folds().forEach((d, i) => { d.open = !!go.open[i]; });
    let free = false; for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, () => { free = true; }, { once: true, passive: true });
    const place = () => { const e = marks()[go.at]; if (!free && e) scrollBy({ top: top(e) - go.y, behavior: 'instant' }); };
    place(); document.fonts?.ready.then(place); addEventListener('load', place);
  }
  const nav = document.querySelector('.lang');
  if (nav) { let last = scrollY; const look = () => { const y = scrollY, far = y > 420; nav.classList.toggle('far', far); if (Math.abs(y - last) > 6 || !far) { nav.classList.toggle('away', far && y > last); last = y; } }; addEventListener('scroll', look, { passive: true }); look(); }
}
