/* Vẽ khu vườn bằng SVG. Mỗi loại việc là một loài cây, lớn lên theo số lần ghi nhận. */
(function () {
  'use strict';

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const f = (x) => Math.round(x * 10) / 10;

  // 0..1, tăng nhanh lúc đầu rồi chậm dần. n=1 ≈ 0.15, n=10 ≈ 0.52, n=100 = 1
  function growth(n) {
    return n <= 0 ? 0 : Math.min(1, Math.log2(1 + n) / Math.log2(101));
  }

  const GREENS = ['#4f8a4b', '#5f9d55', '#3f7a47', '#6aa95d'];
  const DARK = ['#3e7a45', '#2f6a3c', '#4a8a4c', '#356f40'];

  /* ---------- từng loài ---------- */

  function sprout() {
    return '<path d="M0 0 Q1 -8 0 -15" stroke="#4c8a48" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-5" cy="-14" rx="6" ry="3" fill="#6aa95d" transform="rotate(-30 -5 -14)"/>' +
      '<ellipse cx="5" cy="-17" rx="6" ry="3" fill="#7fbf6a" transform="rotate(30 5 -17)"/>';
  }

  function mound() {
    return '<ellipse cx="0" cy="-2" rx="26" ry="7" fill="#8b6b4a" opacity=".55"/>' +
      '<ellipse cx="0" cy="-3" rx="19" ry="4.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-dasharray="3 4"/>' +
      '<circle cx="-9" cy="-1" r="2" fill="#6e5238" opacity=".7"/><circle cx="11" cy="-2" r="1.6" fill="#6e5238" opacity=".7"/>';
  }

  function flowers(n, g, r) {
    const cnt = Math.min(n, 14), spread = 12 + g * 44;
    const cols = ['#f08aa5', '#f4a261', '#fbd46d', '#e76f91', '#f7b7c8'];
    let s = '';
    for (let i = 0; i < cnt; i++) {
      const x = (cnt === 1 ? 0 : -spread + (i / (cnt - 1)) * 2 * spread) + (r() - 0.5) * 8;
      const h = 22 + g * 56 + r() * 24, lean = (r() - 0.5) * 10;
      const hx = x + lean, c = cols[i % cols.length], pr = 4 + g * 1.8, pd = 5 + g * 2;
      s += `<path d="M${f(x)} 0 Q${f(x + lean)} ${f(-h / 2)} ${f(hx)} ${f(-h)}" stroke="#4c8a48" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      s += `<ellipse cx="${f(x + lean / 2 - 5)}" cy="${f(-h * 0.38)}" rx="6" ry="2.6" fill="#5f9d55" transform="rotate(-25 ${f(x + lean / 2 - 5)} ${f(-h * 0.38)})"/>`;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + i;
        s += `<circle cx="${f(hx + Math.cos(a) * pd)}" cy="${f(-h + Math.sin(a) * pd)}" r="${f(pr)}" fill="${c}"/>`;
      }
      s += `<circle cx="${f(hx)}" cy="${f(-h)}" r="${f(pr * 0.7)}" fill="#fff3b0"/>`;
    }
    return s;
  }

  function fruitTree(n, g, r) {
    const th = 30 + g * 66, tw = 6 + g * 14, R = 22 + g * 38, cy = -th - 6;
    let s = `<path d="M${f(-tw / 2)} 0 L${f(-tw / 2 + 1)} ${-th} L${f(tw / 2 - 1)} ${-th} L${f(tw / 2)} 0Z" fill="#8a5a3b"/>`;
    const k = 3 + Math.floor(g * 5);
    s += `<circle cx="0" cy="${f(cy)}" r="${f(R)}" fill="${GREENS[0]}"/>`;
    for (let i = 0; i < k; i++) {
      const a = (i / k) * Math.PI * 2 + 0.4;
      s += `<circle cx="${f(Math.cos(a) * R * 0.72)}" cy="${f(cy + Math.sin(a) * R * 0.55)}" r="${f(R * 0.66)}" fill="${GREENS[(i + 1) % 4]}"/>`;
    }
    const fr = Math.min(Math.floor(n / 2), 18);
    for (let i = 0; i < fr; i++) {
      const a = r() * Math.PI * 2, d = r() * R * 0.95;
      s += `<circle cx="${f(Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d * 0.8)}" r="3.2" fill="${i % 3 ? '#e4572e' : '#f29e4c'}"/>`;
    }
    return s;
  }

  function bamboo(n, g, r) {
    const stalks = 1 + Math.min(Math.floor(n / 3), 6);
    let s = '';
    for (let i = 0; i < stalks; i++) {
      const x = (i - (stalks - 1) / 2) * 13 + (r() - 0.5) * 4;
      const h = (46 + g * 120) * (0.75 + r() * 0.35), w = 5.5;
      s += `<rect x="${f(x - w / 2)}" y="${f(-h)}" width="${w}" height="${f(h)}" rx="2.5" fill="#7fb069"/>`;
      for (let y = 22; y < h; y += 24) s += `<rect x="${f(x - w / 2 - 0.6)}" y="${f(-y)}" width="${w + 1.2}" height="2" rx="1" fill="#4f7942"/>`;
      for (let j = 0; j < 3 && h > 70; j++) {
        const ly = -h + 6 + j * 22, side = j % 2 ? 1 : -1;
        s += `<ellipse cx="${f(x + side * 9)}" cy="${f(ly)}" rx="10" ry="3" fill="#6aa95d" transform="rotate(${side * -25} ${f(x + side * 9)} ${f(ly)})"/>`;
      }
    }
    return s;
  }

  function oak(n, g, r) {
    const th = 28 + g * 56, tw = 10 + g * 20, R = 26 + g * 36, cy = -th - 4;
    let s = `<path d="M${f(-tw / 2 - 3)} 0 Q${f(-tw / 2)} ${f(-th / 2)} ${f(-tw / 2 + 2)} ${-th} L${f(tw / 2 - 2)} ${-th} Q${f(tw / 2)} ${f(-th / 2)} ${f(tw / 2 + 3)} 0Z" fill="#7a5233"/>`;
    if (g > 0.3) s += `<path d="M0 ${f(-th * 0.6)} L${f(-tw * 1.4)} ${f(-th * 0.9)}" stroke="#7a5233" stroke-width="${f(tw / 4)}" stroke-linecap="round"/>`;
    const k = 4 + Math.floor(g * 5);
    s += `<circle cx="0" cy="${f(cy)}" r="${f(R)}" fill="${DARK[0]}"/>`;
    for (let i = 0; i < k; i++) {
      const a = (i / k) * Math.PI * 2;
      s += `<circle cx="${f(Math.cos(a) * R * 0.8)}" cy="${f(cy + Math.sin(a) * R * 0.5)}" r="${f(R * 0.62)}" fill="${DARK[(i + 1) % 4]}"/>`;
    }
    for (let i = 0; i < 5; i++) {
      s += `<circle cx="${f((r() - 0.5) * R * 1.4)}" cy="${f(cy + (r() - 0.6) * R)}" r="${f(3 + r() * 4)}" fill="#8fc27a" opacity=".35"/>`;
    }
    return s;
  }

  function pine(n, g) {
    const layers = 1 + Math.min(Math.floor(n / 3), 8), th = 12 + g * 10;
    let s = `<rect x="-4" y="${-th}" width="8" height="${th}" fill="#7a5233"/>`;
    const step = 17 + g * 5, base = 50 + g * 22;
    let topY = -th;
    for (let i = 0; i < layers; i++) {
      const y = -th - i * step, w = base * (1 - (i / (layers + 1)) * 0.72);
      s += `<path d="M${f(-w)} ${f(y)} L${f(w)} ${f(y)} L0 ${f(y - 36 - g * 8)}Z" fill="${i % 2 ? '#2f6a3c' : '#3e7a45'}"/>`;
      topY = y - 36 - g * 8;
    }
    if (n >= 50) s += `<path d="M0 ${f(topY - 9)} l2.6 5.4 5.8 .8 -4.2 4 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.2 -4 5.8 -.8z" fill="#ffd166"/>`;
    return s;
  }

  function lavender(n, g, r) {
    const cnt = Math.min(n, 18), spread = 8 + g * 28;
    let s = '';
    for (let i = 0; i < cnt; i++) {
      const x = (cnt === 1 ? 0 : -spread + (i / (cnt - 1)) * 2 * spread) + (r() - 0.5) * 6;
      const L = 28 + g * 44 + r() * 14, lean = (x / spread || 0) * 10;
      s += `<path d="M${f(x)} 0 Q${f(x + lean / 2)} ${f(-L / 2)} ${f(x + lean)} ${f(-L)}" stroke="#6b9a5b" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
      for (let j = 0; j < 5; j++) {
        const t = 1 - j * 0.07, bx = x + lean * t, by = -L * t;
        s += `<ellipse cx="${f(bx)}" cy="${f(by)}" rx="2.8" ry="3.6" fill="${j % 2 ? '#8e6bbf' : '#a68ad6'}"/>`;
      }
    }
    return s;
  }

  function grass(n, g, r) {
    const blades = 8 + Math.min(n * 2, 56), spread = 16 + g * 54;
    let s = '';
    for (let i = 0; i < blades; i++) {
      const x = (r() * 2 - 1) * spread, h = 12 + g * 24 + r() * 14, lean = (r() - 0.5) * 12;
      s += `<path d="M${f(x)} 0 Q${f(x + lean * 0.4)} ${f(-h / 2)} ${f(x + lean)} ${f(-h)}" stroke="${GREENS[i % 4]}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    }
    const d = n >= 10 ? Math.min(Math.floor(n / 5), 8) : 0;
    for (let i = 0; i < d; i++) {
      const x = (r() * 2 - 1) * spread, y = -(8 + r() * 18);
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="3.2" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="1.4" fill="#f5c542"/>`;
    }
    return s;
  }

  const SPECIES = { thanks: flowers, help: fruitTree, calm: bamboo, move: oak, hard: pine, self: lavender, ordinary: grass };

  /* ---------- bố cục dọc: 4 hàng cây, rộng 400, cao theo màn hình ---------- */
  const W = 400;
  const ORDER = ['move', 'help', 'hard', 'thanks', 'calm', 'self', 'ordinary'];

  function layout(H) {
    const gy = Math.round(H * 0.34), top = gy + 46, bot = H - 128;
    const row = (i) => Math.round(top + ((bot - top) * i) / 3);
    return {
      gy,
      move: { x: 100, y: row(0), s: 0.66 }, help: { x: 300, y: row(0), s: 0.66 },
      hard: { x: 200, y: row(1), s: 0.8 },
      thanks: { x: 80, y: row(2), s: 0.92 }, calm: { x: 322, y: row(2), s: 0.92 },
      self: { x: 140, y: row(3), s: 1 }, ordinary: { x: 288, y: row(3), s: 1 }
    };
  }

  function plant(cat, n, recent, idx, p) {
    const g = growth(n), r = rng(1000 + idx * 97 + Math.min(n, 400)), rs = rng(77 + idx);
    let body;
    if (n <= 0) body = mound();
    else if (n === 1) body = sprout();
    else body = SPECIES[cat](n, g, r);
    const soil = n > 0 ? `<ellipse class="soil" cx="0" cy="1" rx="${f(26 + g * 26)}" ry="7" fill="#6e5238" opacity=".4"/>` : '';
    const glow = recent ? '<circle class="glow" cx="0" cy="-60" r="82" fill="url(#glow)"/>' : '';
    const pill = n > 0
      ? `<g transform="translate(0 17)"><rect x="-13" y="-8" width="26" height="15" rx="7.5" fill="#fffdf4" opacity=".88"/><text x="0" y="3" text-anchor="middle" font-size="10" font-weight="700" fill="#4a5a42">${n}</text></g>` : '';
    const sway = (2.6 + rs() * 2).toFixed(1), delay = (-rs() * 5).toFixed(1);
    return `<g class="plot" data-cat="${cat}" transform="translate(${p.x} ${p.y}) scale(${p.s})">` +
      glow + soil +
      `<g class="plant-in" style="animation-duration:${sway}s;animation-delay:${delay}s">${body}</g>` +
      pill +
      '<rect class="hit" fill="transparent"/></g>';
  }

  // Vùng chạm ôm theo hình đã vẽ: cỏ thấp thì ô thấp, để không che mất cây ở hàng phía trên.
  function fitHits(svg) {
    svg.querySelectorAll('.plot').forEach((plot) => {
      const b = plot.querySelector('.plant-in').getBBox();
      const half = Math.max(38, -b.x + 4, b.x + b.width + 4), top = Math.min(-50, b.y - 4);
      const hit = plot.querySelector('.hit');
      hit.setAttribute('x', f(-half)); hit.setAttribute('width', f(half * 2));
      hit.setAttribute('y', f(top)); hit.setAttribute('height', f(24 - top));
    });
  }

  function wildflowers(n, gy, H) {
    const cnt = Math.min(n, 18), r = rng(4242);
    const cols = ['#f2b134', '#f08aa5', '#fff', '#b79ced', '#ff9770'];
    let s = '';
    for (let i = 0; i < cnt; i++) {
      const x = 16 + r() * (W - 32), y = gy + 24 + r() * (H - 150 - gy), c = cols[i % cols.length];
      s += `<path d="M${f(x)} ${f(y)} l0 -9" stroke="#4c8a48" stroke-width="1.6"/>`;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        s += `<circle cx="${f(x + Math.cos(a) * 2.6)}" cy="${f(y - 10 + Math.sin(a) * 2.6)}" r="2.1" fill="${c}"/>`;
      }
      s += `<circle cx="${f(x)}" cy="${f(y - 10)}" r="1.5" fill="#f5c542"/>`;
    }
    return s;
  }

  function sky(H, gy, hour, total) {
    let top, bot, phase;
    if (hour >= 5 && hour < 8) { top = '#f9cdb5'; bot = '#fdf0d6'; phase = 'dawn'; }
    else if (hour >= 8 && hour < 17) { top = '#b7defa'; bot = '#f1f6e2'; phase = 'day'; }
    else if (hour >= 17 && hour < 19) { top = '#f2a679'; bot = '#ffe6bd'; phase = 'dusk'; }
    else { top = '#1d2a4d'; bot = '#4b5f8e'; phase = 'night'; }
    let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>` +
      '<radialGradient id="glow"><stop offset="0" stop-color="#ffe8a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe8a3" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="grd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc278"/><stop offset="1" stop-color="#5f9a52"/></linearGradient>' +
      '<radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#1b2610" stop-opacity="0"/><stop offset="1" stop-color="#1b2610" stop-opacity=".34"/></radialGradient>' +
      '<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .12  0 0 0 1.6 -.55"/></filter></defs>' +
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
    const r = rng(9);
    if (phase === 'night') {
      for (let i = 0; i < 46; i++) s += `<circle cx="${f(r() * W)}" cy="${f(r() * (gy - 20))}" r="${f(0.6 + r() * 1.2)}" fill="#fff" opacity="${f(0.4 + r() * 0.6)}"/>`;
      s += `<circle cx="${W - 76}" cy="${gy - 70}" r="24" fill="#fdf6d8"/><circle cx="${W - 67}" cy="${gy - 76}" r="22" fill="#2a3a63"/>`;
    } else {
      const t = phase === 'day' ? (hour - 8) / 9 : phase === 'dawn' ? (hour - 5) / 6 : 1;
      const sx = phase === 'dusk' ? W - 80 : 60 + t * (W - 120);
      const sy = phase === 'day' ? gy - 40 - Math.sin(t * Math.PI) * (gy - 130) : gy - 36;
      s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="40" fill="#fff6c9" opacity=".4"/><circle cx="${f(sx)}" cy="${f(sy)}" r="23" fill="${phase === 'dusk' ? '#ffb347' : '#ffd95c'}"/>`;
      s += `<g fill="#fff" opacity=".85"><ellipse cx="80" cy="${gy - 95}" rx="40" ry="11"/><ellipse cx="106" cy="${gy - 104}" rx="26" ry="11"/><ellipse cx="300" cy="${gy - 70}" rx="44" ry="11"/><ellipse cx="326" cy="${gy - 79}" rx="26" ry="10"/></g>`;
    }
    s += `<path d="M0 ${gy - 30} Q${W * 0.17} ${gy - 82} ${W * 0.36} ${gy - 40} T${W * 0.72} ${gy - 50} T${W} ${gy - 40} L${W} ${gy + 30} L0 ${gy + 30}Z" fill="#a9cf9a" opacity=".92"/>`;
    s += `<path d="M0 ${gy - 8} Q${W * 0.24} ${gy - 46} ${W * 0.47} ${gy - 12} T${W} ${gy - 16} L${W} ${gy + 40} L0 ${gy + 40}Z" fill="#94c481"/>`;
    s += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="url(#grd)"/>`;
    s += `<path d="M0 ${gy} Q${W * 0.25} ${gy - 12} ${W * 0.5} ${gy} T${W} ${gy - 3} L${W} ${gy + 12} L0 ${gy + 12}Z" fill="#7fb069" opacity=".6"/>`;
    // bướm ban ngày, đom đóm ban đêm; càng nhiều điều ghi, càng đông
    const life = Math.min(Math.floor(total / 7), 8), rl = rng(31);
    for (let i = 0; i < life; i++) {
      const x = 30 + rl() * (W - 120), y = gy + 30 + rl() * (H - 190 - gy), d = (-rl() * 8).toFixed(1), dur = (9 + rl() * 6).toFixed(1);
      if (phase === 'night') s += `<circle class="ff" cx="${f(x)}" cy="${f(y - 40)}" r="2.6" fill="#ffe27a" style="animation-delay:${d}s;animation-duration:${(3 + rl() * 3).toFixed(1)}s"/>`;
      else s += `<g transform="translate(${f(x)} ${f(y)})"><g class="bf" style="animation-delay:${d}s;animation-duration:${dur}s"><g class="bw"><path d="M0 0 q-7 -9 -9 -2 q0 6 9 2z M0 0 q7 -9 9 -2 q0 6 -9 2z" fill="${i % 2 ? '#f4a261' : '#e76f91'}"/></g></g></g>`;
    }
    return s;
  }

  // o: { H, counts, recent, hour, total, pop }
  function render(svg, o) {
    const H = o.H, L = layout(H), counts = o.counts || {}, recent = o.recent || {};
    let s = sky(H, L.gy, o.hour, o.total || 0);
    s += wildflowers(counts.other || 0, L.gy, H);
    ORDER.forEach((c, i) => { s += plant(c, counts[c] || 0, !!recent[c], i, L[c]); });
    s += `<rect width="${W}" height="${H}" fill="url(#vg)" pointer-events="none"/>`;
    s += `<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".16" style="mix-blend-mode:multiply" pointer-events="none"/>`;
    svg.innerHTML = s;
    fitHits(svg);
    if (o.pop) {
      const el = svg.querySelector(`.plot[data-cat="${o.pop}"] .plant-in`);
      if (el) { el.classList.add('pop'); el.addEventListener('animationend', (e) => { if (e.animationName === 'pop') el.classList.remove('pop'); }); }
    }
  }

  window.Garden = { render, growth, W };
})();
