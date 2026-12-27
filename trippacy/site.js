// 切手をタップすると消印が押される、アプリと同じ動き
(() => {
  document.documentElement.classList.add('js');
  const hero = document.querySelector('.hero .stamp-holder');
  if (hero) setTimeout(() => hero.classList.add('hit'), 500);

  const stamps = [...document.querySelectorAll('.sheet button')];
  const title = document.querySelector('[data-count-title]');
  const again = document.querySelector('.again');
  const before = title.innerHTML;
  const update = () => {
    const left = stamps.filter(s => !s.classList.contains('done')).length;
    if (left) {
      title.innerHTML = before;
      title.querySelector('.count').textContent = left;
      const unit = title.querySelector('[data-one]');
      if (unit && left === 1) unit.textContent = unit.dataset.one;
    } else title.textContent = title.dataset.finished;
    again.classList.toggle('show', left === 0);
  };
  stamps.forEach(s => {
    s.setAttribute('aria-pressed', 'false');
    s.addEventListener('click', () => {
      if (s.classList.contains('done')) return;
      s.classList.add('done', 'hit');
      s.setAttribute('aria-pressed', 'true');
      update();
    });
  });
  again.addEventListener('click', () => {
    stamps.forEach(s => { s.classList.remove('done', 'hit'); s.setAttribute('aria-pressed', 'false'); });
    update();
    stamps[0].focus({ preventScroll: true });
  });

  const route = document.querySelector('.route');
  if (!('IntersectionObserver' in window)) { route.classList.add('go'); return; }
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) { route.classList.add('go'); o.disconnect(); }
  }), { threshold: .35 }).observe(route);
})();
