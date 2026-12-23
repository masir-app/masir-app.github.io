// remembers the language that was chosen
for (const a of document.querySelectorAll('[data-lang]')) a.addEventListener('click', () => { try { localStorage.setItem('masir-lang', a.dataset.lang); } catch {} });
