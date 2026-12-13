// Wireframe illustrations for the builder catalogue.
// A tiny layout language describes each element's composition; it renders to a neutral SVG.
// These are ILLUSTRATIONS of the specified design, not screenshots of implemented features.
//
// Primitives (strings):  H heading · h small heading · E eyebrow · T / T2 / T4 text lines · I image (I1:1, I16:9, I3:4)
//   V video · A audio bar · ~ waveform · B button · b outline button · L link · C avatar circle · ic icon
//   X input · XA textarea · K checkbox row · chip badge · N big number · ★ rating · - divider · _ spacer
//   M map · Q quote · menu nav bar · logo · dots carousel dots · arrows carousel arrows · prog progress bar
//   ring progress ring · bars bar chart · line line chart · pie pie chart · tbl table · code code block · tl timeline line
// Containers (arrays):  ['row', ...], ['row:2:1', ...] weighted, ['col', ...], ['grid:3', ...], ['card', ...],
//   ['ov', image, ...children] overlay on media, ['bg', ...] tinted band, ['pad', ...] padded box, ['abs', a, b] layered,
//   ['x', n, node] repeat a node n times inside the parent flow, ['frame', ...] device/scroll frame, ['scroll', ...] horizontal overflow

export const r = (...c) => ['row', ...c];
export const rw = (w, ...c) => [`row:${w}`, ...c];
export const c = (...ch) => ['col', ...ch];
export const g = (n, ...ch) => [`grid:${n}`, ...ch];
export const cd = (...ch) => ['card', ...ch];
export const ov = (m, ...ch) => ['ov', m, ...ch];
export const bg = (...ch) => ['bg', ...ch];
export const pad = (...ch) => ['pad', ...ch];
export const ab = (a, b) => ['abs', a, b];
export const x = (n, node) => ['x', n, node];
export const sc = (...ch) => ['scroll', ...ch];
export const fr = (...ch) => ['frame', ...ch];

const INK = '#1f2430', MID = '#9aa3b2', SOFT = '#e6e9ef', ACC = '#6c4cff', PAPER = '#ffffff';
const GAP = 4;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function expand(list) {
  const out = [];
  for (const n of list) {
    if (Array.isArray(n) && n[0] === 'x') for (let i = 0; i < n[1]; i++) out.push(n[2]);
    else out.push(n);
  }
  return out;
}

function prim(p, X, Y, W) {
  const s = [];
  const rect = (x, y, w, h, f, rx = 2, st = '') => s.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(w, 1).toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" rx="${rx}" fill="${f}"${st}/>`);
  const line = (y, w, f = MID, hh = 3) => rect(X, y, w, hh, f, 1.5);
  let h = 0;
  const m = /^([A-Za-z~★_\-]+)(\d+)?(?::(\d+))?$/.exec(p) || [];
  const key = m[1] || p, n = m[2] ? +m[2] : null, n2 = m[3] ? +m[3] : null;
  switch (key) {
    case 'H': line(Y, W * 0.72, INK, 7); h = 9; break;
    case 'h': line(Y, W * 0.5, INK, 5); h = 7; break;
    case 'E': line(Y, Math.min(W * 0.3, 40), ACC, 3); h = 5; break;
    case 'T': { const k = n || 3; for (let i = 0; i < k; i++) line(Y + i * 6, i === k - 1 ? W * 0.6 : W * 0.95); h = k * 6 - 1; break; }
    case 'I': { const ratio = n && n2 ? n2 / n : 0.66; h = Math.min(W * ratio, 140); rect(X, Y, W, h, SOFT, 3); s.push(`<path d="M${X + W * 0.2} ${Y + h * 0.75} l${W * 0.18} ${-h * 0.3} l${W * 0.14} ${h * 0.18} l${W * 0.12} ${-h * 0.12} l${W * 0.16} ${h * 0.24}z" fill="${MID}"/>`); s.push(`<circle cx="${X + W * 0.72}" cy="${Y + h * 0.3}" r="${Math.min(W, h) * 0.07}" fill="${MID}"/>`); break; }
    case 'V': { h = Math.min(W * 0.56, 140); rect(X, Y, W, h, INK, 3); const cx = X + W / 2, cy = Y + h / 2, r0 = Math.min(W, h) * 0.12; s.push(`<circle cx="${cx}" cy="${cy}" r="${r0}" fill="${PAPER}" opacity=".9"/><path d="M${cx - r0 * 0.35} ${cy - r0 * 0.5} l${r0 * 0.9} ${r0 * 0.5} l${-r0 * 0.9} ${r0 * 0.5}z" fill="${INK}"/>`); break; }
    case 'A': { h = 16; rect(X, Y, W, h, SOFT, 8); s.push(`<circle cx="${X + 8}" cy="${Y + 8}" r="5" fill="${ACC}"/>`); rect(X + 18, Y + 7, W - 26, 2, MID, 1); break; }
    case '~': { h = 18; let d = `M${X} ${Y + 9}`; for (let i = 0; i < W; i += 3) d += ` L${X + i} ${Y + 9 + Math.sin(i * 0.7) * (3 + (i * 7) % 6)}`; s.push(`<path d="${d}" stroke="${ACC}" fill="none" stroke-width="1.5"/>`); break; }
    case 'B': { const w = Math.min(W, 70); rect(X, Y, w, 13, ACC, 6.5); line(Y + 5, w * 0.5 + X - X, PAPER); s[s.length - 1] = s[s.length - 1].replace(`x="${X.toFixed(1)}"`, `x="${(X + w * 0.25).toFixed(1)}"`); h = 13; break; }
    case 'b': { const w = Math.min(W, 64); rect(X, Y, w, 13, 'none', 6.5, ` stroke="${ACC}" stroke-width="1.2"`); rect(X + w * 0.25, Y + 5, w * 0.5, 3, ACC, 1.5); h = 13; break; }
    case 'L': line(Y, Math.min(W * 0.4, 60), ACC, 3); rect(X, Y + 4, Math.min(W * 0.4, 60), 1, ACC, 0); h = 6; break;
    case 'C': { const d = Math.min(W, n ? n : 34); s.push(`<circle cx="${X + d / 2}" cy="${Y + d / 2}" r="${d / 2}" fill="${SOFT}"/><circle cx="${X + d / 2}" cy="${Y + d * 0.4}" r="${d * 0.16}" fill="${MID}"/><path d="M${X + d * 0.22} ${Y + d * 0.82} q${d * 0.28} ${-d * 0.36} ${d * 0.56} 0" fill="${MID}"/>`); h = d; break; }
    case 'ic': s.push(`<circle cx="${X + 6}" cy="${Y + 6}" r="6" fill="${ACC}" opacity=".85"/>`); h = 12; break;
    case 'X': rect(X, Y, W, 12, PAPER, 2, ` stroke="${MID}" stroke-width="1"`); h = 12; break;
    case 'XA': rect(X, Y, W, 28, PAPER, 2, ` stroke="${MID}" stroke-width="1"`); h = 28; break;
    case 'K': rect(X, Y, 8, 8, PAPER, 1.5, ` stroke="${MID}" stroke-width="1"`); line(Y + 3, W * 0.6 - 12 + 12, MID); s[s.length - 1] = s[s.length - 1].replace(`x="${X.toFixed(1)}"`, `x="${(X + 12).toFixed(1)}"`); h = 8; break;
    case 'chip': rect(X, Y, Math.min(W, 30), 9, ACC, 4.5); h = 9; break;
    case 'N': line(Y, Math.min(W * 0.5, 50), INK, 13); h = 15; break;
    case '★': for (let i = 0; i < 5; i++) s.push(`<path d="M${X + i * 11 + 5} ${Y} l1.5 3.4 3.7.3 -2.8 2.4.9 3.6 -3.3 -2 -3.3 2 .9 -3.6 -2.8 -2.4 3.7 -.3z" fill="${i < 4 ? ACC : MID}"/>`), h = 10; break;
    case '-': rect(X, Y + 1, W, 1, MID, 0); h = 3; break;
    case '_': h = n || 10; s.push(`<rect x="${X}" y="${Y}" width="${W}" height="${h}" fill="none" stroke="${MID}" stroke-dasharray="2 2" stroke-width=".7"/>`); break;
    case 'M': h = Math.min(W * 0.55, 110); rect(X, Y, W, h, '#e9f1e4', 3); s.push(`<path d="M${X} ${Y + h * 0.6} L${X + W} ${Y + h * 0.4} M${X + W * 0.3} ${Y} L${X + W * 0.45} ${Y + h}" stroke="#c9d6c0" stroke-width="3"/><circle cx="${X + W * 0.5}" cy="${Y + h * 0.45}" r="5" fill="${ACC}"/>`); break;
    case 'Q': s.push(`<text x="${X}" y="${Y + 14}" font-size="18" fill="${ACC}" font-family="Georgia">“</text>`); for (let i = 0; i < 3; i++) line(Y + 4 + i * 6, (i === 2 ? 0.5 : 0.9) * (W - 14)); s.splice(-3, 3, ...[0, 1, 2].map((i) => `<rect x="${(X + 14).toFixed(1)}" y="${(Y + 4 + i * 6).toFixed(1)}" width="${((i === 2 ? 0.5 : 0.9) * (W - 14)).toFixed(1)}" height="3" rx="1.5" fill="${MID}"/>`)); h = 20; break;
    case 'menu': rect(X, Y, 18, 8, INK, 2); for (let i = 0; i < 4; i++) rect(X + W - 4 - (i + 1) * Math.min(26, W / 6), Y + 3, Math.min(20, W / 8), 3, MID, 1.5); h = 8; break;
    case 'logo': rect(X, Y, 22, 10, INK, 3); h = 10; break;
    case 'dots': for (let i = 0; i < 4; i++) s.push(`<circle cx="${X + W / 2 - 12 + i * 8}" cy="${Y + 3}" r="2.2" fill="${i ? MID : ACC}"/>`); h = 6; break;
    case 'arrows': s.push(`<circle cx="${X + 6}" cy="${Y + 6}" r="6" fill="${SOFT}"/><circle cx="${X + W - 6}" cy="${Y + 6}" r="6" fill="${SOFT}"/><path d="M${X + 7.5} ${Y + 3} l-3 3 3 3 M${X + W - 7.5} ${Y + 3} l3 3 -3 3" stroke="${INK}" fill="none"/>`); h = 12; break;
    case 'prog': rect(X, Y, W, 6, SOFT, 3); rect(X, Y, W * 0.64, 6, ACC, 3); h = 6; break;
    case 'ring': { const r0 = Math.min(W, 44) / 2 - 3; s.push(`<circle cx="${X + r0 + 3}" cy="${Y + r0 + 3}" r="${r0}" stroke="${SOFT}" stroke-width="5" fill="none"/><circle cx="${X + r0 + 3}" cy="${Y + r0 + 3}" r="${r0}" stroke="${ACC}" stroke-width="5" fill="none" stroke-dasharray="${(2 * Math.PI * r0 * 0.7).toFixed(1)} 999" transform="rotate(-90 ${X + r0 + 3} ${Y + r0 + 3})"/>`); h = r0 * 2 + 6; break; }
    case 'bars': h = 50; for (let i = 0; i < 6; i++) { const bh = 12 + ((i * 37) % 34); rect(X + i * (W / 6) + 2, Y + h - bh, W / 6 - 4, bh, i === 3 ? ACC : MID, 1); } break;
    case 'line': { h = 50; let d = ''; for (let i = 0; i <= 8; i++) d += `${i ? 'L' : 'M'}${X + (i * W) / 8} ${Y + h - 6 - ((i * 23) % 32) - i * 1.2}`; s.push(`<path d="${d}" stroke="${ACC}" stroke-width="2" fill="none"/>`); rect(X, Y + h - 1, W, 1, MID, 0); break; }
    case 'pie': { const r0 = Math.min(W, 60) / 2; s.push(`<circle cx="${X + r0}" cy="${Y + r0}" r="${r0}" fill="${SOFT}"/><path d="M${X + r0} ${Y + r0} L${X + r0} ${Y} A${r0} ${r0} 0 0 1 ${X + r0 * 1.95} ${Y + r0 * 1.3}z" fill="${ACC}"/>`); h = r0 * 2; break; }
    case 'tbl': { const rows = n || 4; for (let i = 0; i < rows; i++) { rect(X, Y + i * 10, W, 10, i ? (i % 2 ? PAPER : '#f6f7fa') : SOFT, 0); for (let j = 1; j < 3; j++) rect(X + (W * j) / 3, Y + i * 10, 0.6, 10, MID, 0); } h = rows * 10; break; }
    case 'code': rect(X, Y, W, 30, '#20232b', 3); for (let i = 0; i < 3; i++) rect(X + 6 + (i % 2) * 8, Y + 6 + i * 7, W * (0.3 + 0.15 * i), 3, i === 1 ? ACC : '#7b8494', 1.5); h = 30; break;
    case 'tl': h = 40; rect(X + 6, Y, 2, h, MID, 0); for (let i = 0; i < 3; i++) { s.push(`<circle cx="${X + 7}" cy="${Y + 6 + i * 14}" r="4" fill="${ACC}"/>`); rect(X + 16, Y + 4 + i * 14, W * 0.6, 3, MID, 1.5); } break;
    case 'play': s.push(`<circle cx="${X + 10}" cy="${Y + 10}" r="10" fill="${ACC}"/><path d="M${X + 7} ${Y + 5} l8 5 -8 5z" fill="${PAPER}"/>`); h = 20; break;
    case 'sw': rect(X, Y, 22, 12, ACC, 6); s.push(`<circle cx="${X + 16}" cy="${Y + 6}" r="4.5" fill="${PAPER}"/>`); h = 12; break;
    case 'sel': rect(X, Y, W, 12, PAPER, 2, ` stroke="${MID}" stroke-width="1"`); s.push(`<path d="M${X + W - 10} ${Y + 4} l3 3 3 -3" stroke="${INK}" fill="none"/>`); h = 12; break;
    case 'range': rect(X, Y + 4, W, 2, MID, 1); s.push(`<circle cx="${X + W * 0.35}" cy="${Y + 5}" r="4" fill="${ACC}"/>`); h = 10; break;
    case 'tabs': for (let i = 0; i < 3; i++) rect(X + i * (W / 3), Y, W / 3 - 3, 10, i ? SOFT : ACC, 2); h = 10; break;
    case 'acc': for (let i = 0; i < 3; i++) { rect(X, Y + i * 13, W, 11, SOFT, 2); s.push(`<path d="M${X + W - 10} ${Y + 4 + i * 13} l3 3 3 -3" stroke="${INK}" fill="none"/>`); } h = 37; break;
    case 'svg': s.push(`<path d="M${X + 4} ${Y + 26} Q${X + W * 0.3} ${Y} ${X + W * 0.5} ${Y + 14} T${X + W - 4} ${Y + 6}" stroke="${ACC}" stroke-width="2.5" fill="none"/>`); h = 28; break;
    case 'grad': h = 30; s.push(`<defs><linearGradient id="gr${Math.round(X)}${Math.round(Y)}" x1="0" x2="1"><stop offset="0" stop-color="${ACC}"/><stop offset="1" stop-color="#ff5c8a"/></linearGradient></defs><rect x="${X}" y="${Y}" width="${W}" height="${h}" rx="3" fill="url(#gr${Math.round(X)}${Math.round(Y)})"/>`); break;
    case 'cursor': s.push(`<path d="M${X + 4} ${Y} l0 14 4 -4 3 6 2 -1 -3 -6 5 0z" fill="${INK}"/>`); h = 18; break;
    case 'pin': s.push(`<circle cx="${X + W * 0.4}" cy="${Y + 4}" r="4" fill="${ACC}"/><circle cx="${X + W * 0.4}" cy="${Y + 4}" r="7" fill="none" stroke="${ACC}" opacity=".5"/>`); h = 0; break;
    default: line(Y, W * 0.6, MID); h = 4;
  }
  return { h, svg: s.join('') };
}

export function layout(node, X, Y, W) {
  if (typeof node === 'string') return prim(node, X, Y, W);
  const [tag, ...rest] = node;
  const kind = tag.split(':')[0];
  const out = [];
  if (kind === 'col' || kind === 'pad' || kind === 'card' || kind === 'bg' || kind === 'frame') {
    const inset = kind === 'col' ? 0 : 6;
    let y = Y + inset;
    for (const ch of expand(rest)) { const r = layout(ch, X + inset, y, W - inset * 2); out.push(r.svg); y += r.h + GAP; }
    const h = y - Y - GAP + inset;
    const box = kind === 'card' ? `<rect x="${X}" y="${Y}" width="${W}" height="${h}" rx="5" fill="${PAPER}" stroke="#d5d9e2"/>` : kind === 'bg' ? `<rect x="${X}" y="${Y}" width="${W}" height="${h}" rx="3" fill="#f1eefe"/>` : kind === 'frame' ? `<rect x="${X}" y="${Y}" width="${W}" height="${h}" rx="6" fill="none" stroke="${INK}" stroke-width="1.5"/>` : '';
    return { h, svg: box + out.join('') };
  }
  if (kind === 'row' || kind === 'grid' || kind === 'scroll') {
    const kids = expand(rest);
    let cols = kind === 'grid' ? +tag.split(':')[1] : kids.length;
    const weights = kind === 'row' && tag.includes(':') ? tag.split(':').slice(1).map(Number) : null;
    if (kind === 'scroll') cols = Math.max(kids.length - 0.6, 1);
    let y = Y, maxAll = 0;
    for (let i = 0; i < kids.length; i += Math.ceil(cols)) {
      const slice = kids.slice(i, i + Math.ceil(cols));
      const total = weights ? weights.reduce((a, b) => a + b, 0) : cols;
      let x = X, rowH = 0;
      slice.forEach((ch, j) => {
        const w = ((weights ? weights[j] || 1 : 1) / total) * (W - GAP * (Math.ceil(cols) - 1));
        const r = layout(ch, x, y, w); out.push(r.svg); rowH = Math.max(rowH, r.h); x += w + GAP;
      });
      y += rowH + GAP; maxAll = y;
    }
    const h = maxAll - Y - GAP;
    const clip = kind === 'scroll' ? `<rect x="${X + W - 14}" y="${Y}" width="14" height="${h}" fill="url(#fade)"/>` : '';
    return { h, svg: out.join('') + clip };
  }
  if (kind === 'ov') {
    const base = layout(rest[0], X, Y, W);
    out.push(base.svg, `<rect x="${X}" y="${Y}" width="${W}" height="${base.h}" rx="3" fill="${INK}" opacity=".35"/>`);
    const kids = rest.slice(1);
    let hh = 0; const parts = kids.map((k) => { const r = layout(k, X + 10, 0, W - 20); hh += r.h + GAP; return k; });
    let y = Y + Math.max((base.h - hh) / 2, 6);
    for (const k of parts) { const r = layout(k, X + 10, y, W - 20); out.push(r.svg.replace(new RegExp(MID, 'g'), '#eef0f4').replace(new RegExp(INK, 'g'), PAPER)); y += r.h + GAP; }
    return { h: base.h, svg: out.join('') };
  }
  if (kind === 'abs') {
    const a = layout(rest[0], X, Y, W * 0.75);
    const b = layout(rest[1], X + W * 0.4, Y + a.h * 0.35, W * 0.6);
    return { h: Math.max(a.h, a.h * 0.35 + b.h), svg: a.svg + `<g>${b.svg.replace(/<rect /, `<rect stroke="${PAPER}" stroke-width="2" `)}</g>` };
  }
  return { h: 0, svg: '' };
}

export function svg(node, title, width = 260) {
  const W = width - 16;
  const r = layout(node, 8, 8, W);
  const H = Math.max(r.h + 16, 40);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${H.toFixed(0)}" width="${width}" height="${H.toFixed(0)}" role="img" aria-label="${esc(title)} — wireframe illustration"><defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="100%" height="100%" fill="#fafbfc"/>${r.svg}</svg>`;
}
