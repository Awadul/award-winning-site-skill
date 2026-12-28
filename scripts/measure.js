// Paste into the browser console. Reports type styles, button sizes and page
// structure from what is visible. Reads only; changes nothing.
(() => {
  const all = [];
  const walk = (root) => {
    for (const el of root.querySelectorAll("*")) {
      all.push(el);
      if (el.shadowRoot) walk(el.shadowRoot);
    }
  };
  walk(document.body);

  const type = new Map();
  for (const el of all) {
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    if (!hasText || !el.getBoundingClientRect().width) continue;
    const s = getComputedStyle(el);
    const key = [s.fontSize, s.fontWeight, s.lineHeight, s.fontFamily.slice(0, 24)].join(" / ");
    const row = type.get(key) ?? { count: 0, sample: el.textContent.trim().slice(0, 30) };
    row.count++;
    type.set(key, row);
  }

  const buttons = new Map();
  for (const el of all) {
    if (!/^(A|BUTTON)$/.test(el.tagName)) continue;
    if (el.offsetHeight < 28 || el.offsetHeight > 80 || el.offsetWidth < 32) continue;
    const s = getComputedStyle(el);
    const row = {
      label: el.textContent.trim().slice(0, 24),
      size: `${el.offsetWidth}x${el.offsetHeight}`,
      radius: s.borderRadius,
      fill: s.backgroundColor,
      blur: s.backdropFilter,
      motion: `${s.transitionDuration} ${s.transitionTimingFunction}`,
    };
    buttons.set(JSON.stringify(row), row);
  }

  const report = {
    viewport: `${innerWidth}x${innerHeight}`,
    pageHeight: document.documentElement.scrollHeight,
    sidewaysScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    videos: all.filter((el) => el.tagName === "VIDEO").length,
    canvases: all.filter((el) => el.tagName === "CANVAS").length,
    sticky: all.filter((el) => getComputedStyle(el).position === "sticky").length,
    type: [...type]
      .map(([style, row]) => ({ style, ...row }))
      .sort((a, b) => parseFloat(b.style) - parseFloat(a.style)),
    buttons: [...buttons.values()].slice(0, 20),
  };
  console.table(report.type);
  console.table(report.buttons);
  return report;
})();
