// Small SVG chart builders. No library: each chart is a string of SVG
// the page renderers drop into the document. Every point or bar is
// labelled, so the figure reads without hovering.

const NS = 'http://www.w3.org/2000/svg';

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="${NS}">`;
}

// Line chart with a dot and a value label on every year.
export function lineChart({ years, values, unit, fmt, color = '#16213a', h = 260, ymin = null, ymax = null }) {
  const W = 760, H = h, L = 56, R = 14, T = 26, B = 30;
  const lo = ymin !== null ? ymin : Math.min(...values) * 0.92;
  const hi = ymax !== null ? ymax : Math.max(...values) * 1.06;
  const x = (i) => L + (i * (W - L - R)) / (years.length - 1);
  const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  let s = svgOpen(W, H, 'Line chart');
  const ticks = 4;
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const yy = y(v);
    s += `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="#e8e2d4" stroke-width="1"/>`;
    s += `<text x="${L - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#5b6472">${fmt(v)}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    const last = i === values.length - 1;
    const first = i === 0;
    const anchor = first ? 'start' : last ? 'end' : 'middle';
    const lx = first ? x(i) + 9 : last ? x(i) - 9 : x(i);
    s += `<text x="${lx}" y="${y(v) - 11}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${last ? '#b3261e' : '#16213a'}">${fmt(v)}</text>`;
    s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5b6472" font-weight="${last ? 700 : 400}">${years[i]}</text>`;
  });
  s += `<text x="${L}" y="14" font-size="11" fill="#5b6472">${unit}</text></svg>`;
  return s;
}

// Vertical bar chart with a value label on every bar.
export function barChart({ years, values, unit, fmt, color = '#0b6b4a', neg = '#b3261e', h = 260 }) {
  const W = 760, H = h, L = 56, R = 14, T = 26, B = 30;
  const lo = Math.min(0, ...values);
  const hi = Math.max(...values) * 1.12;
  const slot = (W - L - R) / years.length;
  const bw = Math.min(64, slot * 0.55);
  const y = (v) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
  const y0 = y(0);
  let s = svgOpen(W, H, 'Bar chart');
  s += `<line x1="${L}" y1="${y0}" x2="${W - R}" y2="${y0}" stroke="#16213a" stroke-width="1.5"/>`;
  values.forEach((v, i) => {
    const cx = L + slot * i + slot / 2;
    const top = Math.min(y(v), y0);
    const ht = Math.abs(y0 - y(v));
    const c = v < 0 ? neg : color;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(ht, 2).toFixed(1)}" fill="${c}" rx="2"/>`;
    const ly = v < 0 ? y(v) + 16 : y(v) - 8;
    s += `<text x="${cx}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${v < 0 ? neg : '#16213a'}">${fmt(v)}</text>`;
    s += `<text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#5b6472">${years[i]}</text>`;
  });
  s += `<text x="${L}" y="14" font-size="11" fill="#5b6472">${unit}</text></svg>`;
  return s;
}

// Horizontal bars for a ranked list (label, bar, value).
export function hbars({ rows, fmt, color = '#16213a', h = 260 }) {
  const W = 760, H = h, L = 150, R = 74, T = 8, B = 8;
  const max = Math.max(...rows.map((r) => r.val));
  const rowH = (H - T - B) / rows.length;
  const bh = Math.min(26, rowH * 0.55);
  let s = svgOpen(W, H, 'Horizontal bar chart');
  rows.forEach((r, i) => {
    const cy = T + rowH * i + rowH / 2;
    const w = ((W - L - R) * r.val) / max;
    s += `<text x="${L - 10}" y="${cy + 4}" text-anchor="end" font-size="13" fill="#16213a">${r.name}</text>`;
    s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${bh}" fill="${i === 0 ? '#b3261e' : color}" rx="2"/>`;
    s += `<text x="${L + w + 8}" y="${cy + 4}" font-size="12" font-weight="700" fill="#16213a">${fmt(r.val)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Age-structure bars: one wide bar per group, % of population.
export function ageBars({ groups, mode }) {
  const W = 760, H = 190, L = 120, R = 90, T = 10, B = 10;
  const max = Math.max(...groups.map((g) => (mode === 'mil' ? g.mil : g.pct)));
  const rowH = (H - T - B) / groups.length;
  const bh = Math.min(30, rowH * 0.55);
  const cols = ['#16213a', '#b3261e', '#c89b00'];
  let s = svgOpen(W, H, 'Age structure bars');
  groups.forEach((g, i) => {
    const v = mode === 'mil' ? g.mil : g.pct;
    const cy = T + rowH * i + rowH / 2;
    const w = ((W - L - R) * v) / max;
    s += `<text x="${L - 10}" y="${cy + 4}" text-anchor="end" font-size="13" fill="#16213a">${g.label}</text>`;
    s += `<rect x="${L}" y="${(cy - bh / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${bh}" fill="${cols[i]}" rx="2"/>`;
    const txt = mode === 'mil' ? `${g.mil.toFixed(1)} million` : `${g.pct.toFixed(1)}%`;
    s += `<text x="${L + w + 8}" y="${cy + 4}" font-size="13" font-weight="700" fill="#16213a">${txt}</text>`;
  });
  s += '</svg>';
  return s;
}
