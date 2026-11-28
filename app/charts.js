// Tiny SVG chart builder: line and bar views of a yearly series, drawn
// from the data itself so every chart on the site is real.

export function chartSvg(series, years, mode = 'line') {
  const W = 720, H = 300, padL = 64, padR = 16, padT = 18, padB = 34;
  const vals = series.values;
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || 1;
  const lo = min - span * 0.12, hi = max + span * 0.12;
  const x = (i) => padL + (i / (vals.length - 1)) * (W - padL - padR);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (H - padT - padB);

  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${series.label} chart">`;
  // gridlines + y labels (4 steps)
  for (let s = 0; s <= 4; s++) {
    const v = lo + ((hi - lo) * s) / 4;
    const yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" class="grid"/>`;
    out += `<text x="${padL - 8}" y="${yy + 4}" class="axis" text-anchor="end">${series.format(v)}</text>`;
  }
  // x labels (first, middle, last)
  [0, Math.floor((vals.length - 1) / 2), vals.length - 1].forEach((i) => {
    out += `<text x="${x(i)}" y="${H - 10}" class="axis" text-anchor="middle">${years[i]}</text>`;
  });

  if (mode === 'bar') {
    const bw = (W - padL - padR) / vals.length * 0.62;
    vals.forEach((v, i) => {
      out += `<rect x="${x(i) - bw / 2}" y="${y(v)}" width="${bw}" height="${y(lo) - y(v)}" class="bar"/>`;
    });
  } else {
    const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    out += `<polyline points="${pts}" class="line"/>`;
    vals.forEach((v, i) => {
      out += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" class="dot"><title>${years[i]}: ${series.format(v)}</title></circle>`;
    });
  }
  out += '</svg>';
  return out;
}

export function dataTable(series, years) {
  const rows = years.map((yr, i) => `<tr><td>${yr}</td><td>${series.format(series.values[i])}</td></tr>`).join('');
  return `<table class="data"><thead><tr><th>Year</th><th>${series.label} (${series.unit})</th></tr></thead><tbody>${rows}</tbody></table>`;
}
