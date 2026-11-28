(() => {
  const svg = document.querySelector('.routes');
  const heading = document.querySelector('h1');
  const colors = ['#ed5559', '#ef9a34', '#08a9cd', '#079d7d'];
  function draw() {
    const width = document.documentElement.clientWidth;
    const title = heading.getBoundingClientRect();
    const base = title.bottom + window.scrollY + 12;
    const start = title.right + 45;
    const summit = start + 54;
    const summitEnd = summit + 176;
    const end = summitEnd + 54;
    const rise = Math.max(end + 120, width - 430);
    const raised = rise + 40;
    const hasBranches = raised + 180 < width;
    const parts = [];
    const stop = (x, y, color) => parts.push(`<circle cx="${x}" cy="${y}" r="3.2" fill="#f6f8fa" stroke="${color}" stroke-width="1.8"/>`);
    colors.forEach((color, service) => {
      const y = base + service * 9;
      const last = service === 2 ? width - 90 : width - 108;
      let route = `M-20 ${y}H${start}L${summit} ${y - 54}H${summitEnd}L${end} ${y}H${rise}L${raised} ${y - 40}`;
      route += service < 2 || !hasBranches
        ? `H${Math.max(width + 20, raised + 20)}`
        : `H${last}L${last + 65} ${y + 25}V100000`;
      parts.push(`<path stroke="${color}" d="${route}"/>`);
      const spacing = [60, 120, 180, 240][service];
      for (let x = title.left + 15; x < start - 60; x += spacing) stop(x, y, color);
      for (let x = summit + 30; x < summitEnd - 15; x += spacing) stop(x, y - 54, color);
      for (let x = end + 90; x < rise - 20; x += spacing) stop(x, y, color);
      if (hasBranches) {
        for (let x = raised + 60; x < (service < 2 ? width - 25 : last - 20); x += spacing) stop(x, y - 40, color);
      }
    });
    const branchX = Math.max(18, title.left - 48);
    parts.push(`<path stroke="${colors[0]}" d="M${branchX} -20V${base - 34}L${branchX + 34} ${base}"/>`);
    const interchange = (x, y) => parts.push(`<rect x="${x - 5}" y="${y - 7}" width="10" height="41" rx="5" fill="#f6f8fa" stroke="#344e55" stroke-width="1.8"/>`);
    interchange(start - 45, base);
    interchange(end + 45, base);
    if (hasBranches) interchange(raised + 120, base - 40);
    // A viewBox unit always equals one CSS pixel on both axes.
    svg.setAttribute('viewBox', `0 0 ${width} 180`);
    svg.setAttribute('preserveAspectRatio', 'xMinYMin meet');
    svg.innerHTML = `<g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${parts.join('')}</g>`;
  }
  draw();
  window.addEventListener('resize', draw);
  new ResizeObserver(draw).observe(heading);
  document.fonts.ready.then(draw);
})();
