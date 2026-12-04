/* Phase 2: native JavaScript, independent from the approved hero controller. */
(function () {
  'use strict';
  const scene = document.getElementById('destination-scene');
  const list = document.getElementById('destination-tours');
  if (!scene || !list || typeof tours === 'undefined') return;
  const buttons = Array.from(document.querySelectorAll('.collection-button'));
  const detail = document.getElementById('collection-detail');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, visible = true, pointer = 0, currentX = 0, currentY = 0, lastTime = 0;
  function renderCollection(category) {
    const records = tours.filter(tour => tour.category === category);
    const fragment = document.createDocumentFragment();
    for (const tour of records) {
      const item = document.createElement('li');
      const heading = document.createElement('div');
      heading.className = 'tour-title';
      const name = document.createElement('span');
      name.textContent = tour.name;
      const price = document.createElement('span');
      price.textContent = 'PKR ' + tour.price.toLocaleString('en-PK') + ' / person';
      const description = document.createElement('p');
      description.textContent = tour.description;
      heading.append(name, price); item.append(heading, description); fragment.append(item);
    }
    list.replaceChildren(fragment);
    document.getElementById('collection-title').textContent = category.toUpperCase();
    document.getElementById('collection-count').textContent = records.length + ' EXPERIENCES';
    for (const button of buttons) {
      const active = button.dataset.category === category;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    detail.classList.remove('is-changing');
    void detail.offsetWidth;
    detail.classList.add('is-changing');
  }
  for (const button of buttons) button.addEventListener('click', () => renderCollection(button.dataset.category));
  renderCollection('Astronomy');
  function tick(now) {
    frame = 0;
    if (!visible || document.hidden || motion.matches) { lastTime = 0; return; }
    const rect = scene.getBoundingClientRect();
    const normalized = Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / (innerHeight / 2 + rect.height / 2)));
    const dt = lastTime ? Math.min(50, now - lastTime) : 16;
    lastTime = now;
    const ease = 1 - Math.exp(-dt / 110);
    currentY += (normalized * Math.min(64, rect.height * .075) - currentY) * ease;
    currentX += (pointer * 9 - currentX) * ease;
    scene.style.setProperty('--land-y', currentY.toFixed(2) + 'px');
    scene.style.setProperty('--land-x', currentX.toFixed(2) + 'px');
    scene.style.setProperty('--copy-y', (-currentY * .22).toFixed(2) + 'px');
    frame = requestAnimationFrame(tick);
  }
  function playback() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; lastTime = 0;
    if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(tick);
    else if (motion.matches) for (const property of ['--land-y','--land-x','--copy-y']) scene.style.setProperty(property,'0px');
  }
  scene.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const rect = scene.getBoundingClientRect();
    pointer = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
  }, {passive:true});
  scene.addEventListener('pointerleave', () => { pointer = 0; });
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
    }, {threshold: .09});
    document.body.classList.add('destination-ready');
    document.querySelectorAll('[data-reveal]').forEach(element => revealObserver.observe(element));
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; playback(); }).observe(scene);
  }
  document.addEventListener('visibilitychange', playback);
  motion.addEventListener('change', playback);
  playback();
})();
