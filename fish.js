(() => {
  const pond = document.getElementById('pond');
  const fish = document.getElementById('bass-target');
  const count = document.getElementById('catch-count');
  const fact = document.getElementById('fish-fact');
  const pause = document.getElementById('pause-fish');
  const reset = document.getElementById('reset-fish');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const facts = [
    'Largemouth bass are ambush predators that often use cover to surprise prey.',
    'Water clarity can influence how fish detect prey.',
    'Water temperature influences fish metabolism and feeding activity.',
    'Largemouth bass can learn to avoid fishing gear after experience.',
    'Young bass often feed on small invertebrates before shifting toward larger prey.',
    'Diet overlap alone does not prove that two fish species are competing for food.'
  ];
  let caught = 0, stopped = reduced.matches, lastDodge = 0, previousX = 40;
  function move() {
    const margin = Math.min(35, 100 * (fish.offsetWidth / 2 + 12) / Math.max(1, pond.clientWidth));
    const x = margin + Math.random() * (100 - margin * 2);
    const y = 22 + Math.random() * 56;
    fish.classList.toggle('facing-left', x < previousX);
    previousX = x;
    fish.style.left = x + '%'; fish.style.top = y + '%';
  }
  function syncPause() {
    pause.textContent = stopped ? 'Resume swimming' : 'Pause swimming';
    pause.setAttribute('aria-pressed', String(stopped));
  }
  syncPause();
  setInterval(() => { if (!stopped && !document.hidden && document.activeElement !== fish) move(); }, 2100);
  pond.addEventListener('pointermove', e => {
    if (stopped || e.pointerType !== 'mouse' || Date.now() - lastDodge < 1600) return;
    const r = fish.getBoundingClientRect();
    const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
    if (d < r.width * .72 && d > r.width * .30 && Math.random() < .16) { lastDodge = Date.now(); move(); }
  });
  fish.addEventListener('click', () => {
    const r = fish.getBoundingClientRect(), p = pond.getBoundingClientRect();
    if (!reduced.matches) {
      const ripple = document.createElement('span'); ripple.className = 'ripple';
      ripple.style.left = r.left + r.width / 2 - p.left + 'px'; ripple.style.top = r.top + r.height / 2 - p.top + 'px';
      pond.append(ripple); setTimeout(() => ripple.remove(), 750);
    }
    caught++; count.textContent = 'Released: ' + caught;
    fact.textContent = 'Nice catch! Released safely. ' + facts[(caught - 1) % facts.length];
    if (!stopped) move();
  });
  pause.addEventListener('click', () => { stopped = !stopped; syncPause(); });
  reset.addEventListener('click', () => { caught = 0; count.textContent = 'Released: 0'; fact.textContent = 'Tip: the bass may dart away when your pointer approaches.'; if (!stopped) move(); });
})();
