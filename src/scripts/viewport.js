(() => {
  const desktop = window.matchMedia('(min-width: 64rem)');
  const viewport = document.querySelector('.page-viewport');
  const page = document.querySelector('.page');
  const toolbar = document.querySelector('.view-controls');
  // Narrowest logical page width the chart layout is designed for.
  const minWidth = 1500;
  let frame;

  function update() {
    document.documentElement.classList.toggle('zoom-enabled', desktop.matches);
    if (!desktop.matches) {
      viewport.style.removeProperty('width');
      viewport.style.removeProperty('height');
      viewport.style.removeProperty('margin-top');
      return;
    }

    const availableWidth = document.documentElement.clientWidth;
    const availableHeight = Math.max(1, window.innerHeight - toolbar.offsetHeight - 1);
    // The layout has a fixed height, so the height sets the scale and the width stretches to fill the window.
    let scale = 1;
    let height = 0;
    for (let pass = 0; pass < 3; pass += 1) {
      const width = Math.max(minWidth, availableWidth / scale);
      page.style.setProperty('--page-width', `${width}px`);
      height = page.offsetHeight;
      scale = Math.min(availableHeight / height, availableWidth / minWidth);
    }
    page.style.setProperty('--page-width', `${availableWidth / scale}px`);
    page.style.setProperty('--page-scale', scale);
    viewport.style.width = `${availableWidth}px`;
    viewport.style.height = `${Math.ceil(height * scale)}px`;
    viewport.style.marginTop = `${Math.max(0, (availableHeight - height * scale) / 2)}px`;
  }

  function scheduleUpdate() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }

  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  if (document.fonts) document.fonts.ready.then(scheduleUpdate);
  desktop.addEventListener('change', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(page);
  new ResizeObserver(scheduleUpdate).observe(toolbar);
  update();
})();
