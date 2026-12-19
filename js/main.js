onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('I LOVE U').split('');
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.innerHTML += titles[index];
        index++;
        setTimeout(appendTitle, 300);
      }
    }

    appendTitle();
    setTimeout(petals, 3500);
    clearTimeout(c);
  }, 1000);
};

// Kelopak mawar berjatuhan
function petals() {
  const r = Math.random;
  for (let n = 0; n < 26; n++) {
    const p = document.createElement('i');
    p.className = 'pt';
    p.style.cssText = `left:${r() * 100}vw;--s:${8 + r() * 12}px;--d:${r() * 10}s;--t:${9 + r() * 8}s;--x:${(r() - .5) * 30}vw`;
    document.body.appendChild(p);
  }
}

// Ketuk layar: muncul hati. Gerakkan kursor: buket ikut miring halus.
addEventListener('pointerdown', (e) => {
  for (let n = 0; n < 6; n++) {
    const h = document.createElement('b');
    h.className = 'hv';
    h.textContent = '♥';
    h.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random() - .5) * 120}px;font-size:${14 + Math.random() * 16}px`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1900);
  }
});
addEventListener('pointermove', (e) => {
  const b = document.querySelector('.bouquet');
  b.style.setProperty('--ry', ((e.clientX / innerWidth - .5) * 16) + 'deg');
  b.style.setProperty('--rx', ((.5 - e.clientY / innerHeight) * 8) + 'deg');
});
