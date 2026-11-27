// NusaData — small SVG chart builders. Pure functions, no dependencies,
// no network. Every chart is drawn from the numbers passed in.

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Vertical bar chart. items: [{label, value, note}]. Values are plain numbers.
export function barChart(items, opts) {
  const o = Object.assign({ width: 640, height: 260, unit: "", decimals: 1, color: "#0e4f52" }, opts || {});
  const max = Math.max.apply(null, items.map((i) => i.value)) * 1.12;
  const padL = 8, padB = 34, padT = 30;
  const plotH = o.height - padB - padT;
  const slot = o.width / items.length;
  const barW = Math.min(64, slot * 0.52);
  let bars = "";
  items.forEach((item, i) => {
    const h = Math.max(2, (item.value / max) * plotH);
    const x = slot * i + (slot - barW) / 2;
    const y = padT + (plotH - h);
    bars += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) +
      '" height="' + h.toFixed(1) + '" rx="5" fill="' + o.color + '"/>';
    bars += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 8).toFixed(1) +
      '" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2b2d">' +
      item.value.toFixed(o.decimals).replace(".", ",") + o.unit + "</text>";
    bars += '<text x="' + (slot * i + slot / 2).toFixed(1) + '" y="' + (o.height - 12) +
      '" text-anchor="middle" font-size="13" fill="#5a6b6d">' + esc(item.label) + "</text>";
  });
  return '<svg viewBox="0 0 ' + o.width + " " + o.height + '" role="img" aria-label="Bar chart" ' +
    'width="100%" style="display:block">' + bars + "</svg>";
}

// Horizontal bar chart. items: [{label, value, display}]. display is the text shown.
export function hbarChart(items, opts) {
  const o = Object.assign({ width: 640, rowH: 44, maxValue: 0, color: "#0e4f52", track: "#e7e2d4" }, opts || {});
  const max = (o.maxValue || Math.max.apply(null, items.map((i) => i.value))) * 1.05;
  const labelW = 150;
  const valW = 86;
  const plotW = o.width - labelW - valW - 16;
  const height = items.length * o.rowH + 8;
  let rows = "";
  items.forEach((item, i) => {
    const y = 8 + i * o.rowH;
    const w = Math.max(3, (item.value / max) * plotW);
    rows += '<text x="0" y="' + (y + 21) + '" font-size="14" font-weight="600" fill="#1c2b2d">' + esc(item.label) + "</text>";
    rows += '<rect x="' + labelW + '" y="' + (y + 6) + '" width="' + plotW + '" height="18" rx="9" fill="' + o.track + '"/>';
    rows += '<rect x="' + labelW + '" y="' + (y + 6) + '" width="' + w.toFixed(1) + '" height="18" rx="9" fill="' + o.color + '"/>';
    rows += '<text x="' + (labelW + plotW + 10) + '" y="' + (y + 21) + '" font-size="14" font-weight="700" fill="#1c2b2d">' +
      esc(item.display) + "</text>";
  });
  return '<svg viewBox="0 0 ' + o.width + " " + height + '" role="img" aria-label="Horizontal bar chart" ' +
    'width="100%" style="display:block">' + rows + "</svg>";
}

// Simple gauge: a value from 0..max drawn as a filled arc-less bar with a marker.
export function gauge(value, max, opts) {
  const o = Object.assign({ width: 320, color: "#e8722a" }, opts || {});
  const pct = Math.max(0, Math.min(1, value / max));
  const w = Math.round(pct * o.width);
  return '<svg viewBox="0 0 ' + o.width + ' 14" width="100%" style="display:block" role="img" aria-label="Gauge">' +
    '<rect x="0" y="0" width="' + o.width + '" height="14" rx="7" fill="#e7e2d4"/>' +
    '<rect x="0" y="0" width="' + w + '" height="14" rx="7" fill="' + o.color + '"/></svg>';
}
