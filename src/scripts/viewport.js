(() => {
  const desktop = window.matchMedia('(min-width: 64rem)');
  const viewport = document.querySelector('.page-viewport');
  const page = document.querySelector('.page');
  const controls = document.querySelector('.zoom-controls');
  const toolbar = document.querySelector('.view-controls');
  const zoomOut = controls.querySelector('[data-zoom="out"]');
  const zoomIn = controls.querySelector('[data-zoom="in"]');
  const fit = controls.querySelector('[data-zoom="fit"]');
  const output = controls.querySelector('output');
  let scale = 1;
  let fitting = true;
  let frame;

  function update() {
    controls.hidden = !desktop.matches;
    document.documentElement.classList.toggle('zoom-enabled', desktop.matches);
    if (!desktop.matches) {
      viewport.style.removeProperty('width');
      viewport.style.removeProperty('height');
      fitting = true;
      return;
    }

    const width = Math.max(1440, document.documentElement.clientWidth);
    page.style.setProperty('--page-width', `${width}px`);
    const height = page.offsetHeight;
    if (fitting) {
      scale = Math.min(1, document.documentElement.clientWidth / width,
        Math.max(1, window.innerHeight - toolbar.offsetHeight - 1) / height);
    }
    page.style.setProperty('--page-scale', scale);
    viewport.style.width = `${width * scale}px`;
    viewport.style.height = `${Math.ceil(height * scale)}px`;
    output.value = `${Math.round(scale * 100)}%`;
    zoomOut.disabled = scale <= 0.1;
    zoomIn.disabled = scale >= 2;
    fit.setAttribute('aria-pressed', String(fitting));
  }

  function scheduleUpdate() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }

  controls.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    fitting = button === fit;
    if (!fitting) {
      scale = Math.max(0.1, Math.min(2, scale + (button === zoomIn ? 0.1 : -0.1)));
    }
    update();
    if (fitting) window.scrollTo(0, 0);
  });

  window.addEventListener('resize', scheduleUpdate);
  desktop.addEventListener('change', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(page);
  new ResizeObserver(scheduleUpdate).observe(toolbar);
  update();
})();
