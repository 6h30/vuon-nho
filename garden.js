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

  // vị trí từng ô đất: hàng sau (to, nhỏ hơn một chút), hàng trước
  const PLOTS = {
    move: { x: 150, y: 292, s: 0.85 },
    hard: { x: 360, y: 288, s: 0.85 },
    help: { x: 570, y: 292, s: 0.85 },
    thanks: { x: 85, y: 398, s: 1 },
    self: { x: 265, y: 404, s: 1 },
    ordinary: { x: 455, y: 404, s: 1 },
    calm: { x: 640, y: 396, s: 1 }
  };
  const ORDER = ['move', 'hard', 'help', 'thanks', 'self', 'ordinary', 'calm'];

  function plant(cat, n, recent, idx) {
    const p = PLOTS[cat], g = growth(n), r = rng(1000 + idx * 97 + Math.min(n, 400));
    const rs = rng(77 + idx);
    let body;
    if (n <= 0) body = mound();
    else if (n === 1) body = sprout();
    else body = SPECIES[cat](n, g, r);
    const soil = n > 0 ? `<ellipse cx="0" cy="1" rx="${f(26 + g * 26)}" ry="7" fill="#6e5238" opacity=".4"/>` : '';
    const glow = recent ? '<circle class="glow" cx="0" cy="-60" r="82" fill="url(#glow)"/>' : '';
    const pill = n > 0
      ? `<g transform="translate(0 17)"><rect x="-13" y="-8" width="26" height="15" rx="7.5" fill="#fffdf4" opacity=".85"/><text x="0" y="3" text-anchor="middle" font-size="10" font-weight="700" fill="#4a5a42">${n}</text></g>` : '';
    const sway = (2.6 + rs() * 2).toFixed(1), delay = (-rs() * 5).toFixed(1);
    return `<g class="plot" data-cat="${cat}" transform="translate(${p.x} ${p.y}) scale(${p.s})">` +
      glow + soil +
      `<g class="plant-in" style="animation-duration:${sway}s;animation-delay:${delay}s">${body}</g>` +
      pill +
      '<rect class="hit" x="-62" y="-215" width="124" height="235" fill="transparent"/></g>';
  }

  function wildflowers(n) {
    const cnt = Math.min(n, 16), r = rng(4242);
    const cols = ['#f2b134', '#f08aa5', '#fff', '#b79ced', '#ff9770'];
    let s = '<g data-cat="other" class="plot">';
    for (let i = 0; i < cnt; i++) {
      const x = 30 + r() * 660, y = 432 + r() * 24, c = cols[i % cols.length];
      s += `<path d="M${f(x)} ${f(y)} l0 -9" stroke="#4c8a48" stroke-width="1.6"/>`;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        s += `<circle cx="${f(x + Math.cos(a) * 2.6)}" cy="${f(y - 10 + Math.sin(a) * 2.6)}" r="2.1" fill="${c}"/>`;
      }
      s += `<circle cx="${f(x)}" cy="${f(y - 10)}" r="1.5" fill="#f5c542"/>`;
    }
    return s + '<rect class="hit" x="0" y="425" width="720" height="45" fill="transparent"/></g>';
  }

  function sky(hour, total) {
    let top, bot, phase;
    if (hour >= 5 && hour < 8) { top = '#f9cdb5'; bot = '#fdf0d6'; phase = 'dawn'; }
    else if (hour >= 8 && hour < 17) { top = '#b7defa'; bot = '#f1f6e2'; phase = 'day'; }
    else if (hour >= 17 && hour < 19) { top = '#f2a679'; bot = '#ffe6bd'; phase = 'dusk'; }
    else { top = '#1d2a4d'; bot = '#4b5f8e'; phase = 'night'; }
    let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>` +
      '<radialGradient id="glow"><stop offset="0" stop-color="#ffe8a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe8a3" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="grd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86bd72"/><stop offset="1" stop-color="#6aa25b"/></linearGradient></defs>' +
      '<rect width="720" height="470" fill="url(#sky)"/>';
    const r = rng(9);
    if (phase === 'night') {
      for (let i = 0; i < 40; i++) s += `<circle cx="${f(r() * 720)}" cy="${f(r() * 190)}" r="${f(0.6 + r() * 1.2)}" fill="#fff" opacity="${f(0.4 + r() * 0.6)}"/>`;
      s += '<circle cx="610" cy="72" r="26" fill="#fdf6d8"/><circle cx="620" cy="66" r="24" fill="#2a3a63"/>';
    } else {
      const t = phase === 'day' ? (hour - 8) / 9 : phase === 'dawn' ? (hour - 5) / 6 : 1;
      const sx = phase === 'dusk' ? 600 : 90 + t * 540;
      const sy = phase === 'day' ? 150 - Math.sin(t * Math.PI) * 100 : phase === 'dusk' ? 165 : 160;
      s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="46" fill="#fff6c9" opacity=".4"/><circle cx="${f(sx)}" cy="${f(sy)}" r="26" fill="${phase === 'dusk' ? '#ffb347' : '#ffd95c'}"/>`;
      s += '<g fill="#fff" opacity=".85"><ellipse cx="140" cy="70" rx="46" ry="12"/><ellipse cx="170" cy="60" rx="30" ry="12"/><ellipse cx="460" cy="110" rx="50" ry="12"/><ellipse cx="490" cy="100" rx="30" ry="11"/></g>';
    }
    s += '<path d="M0 230 Q120 170 260 215 T520 205 T720 215 L720 300 L0 300Z" fill="#a9cf9a" opacity=".9"/>';
    s += '<path d="M0 255 Q170 215 340 250 T720 245 L720 330 L0 330Z" fill="#94c481"/>';
    s += '<rect y="262" width="720" height="208" fill="url(#grd)"/>';
    s += '<path d="M0 262 Q180 248 360 262 T720 258 L720 275 L0 275Z" fill="#7fb069" opacity=".6"/>';
    // bướm ban ngày, đom đóm ban đêm; càng nhiều điều ghi, càng đông
    const life = Math.min(Math.floor(total / 7), 8);
    const rl = rng(31);
    for (let i = 0; i < life; i++) {
      const x = 60 + rl() * 600, y = 300 + rl() * 120, d = (-rl() * 8).toFixed(1), dur = (9 + rl() * 6).toFixed(1);
      if (phase === 'night') s += `<circle class="ff" cx="${f(x)}" cy="${f(y - 60)}" r="2.6" fill="#ffe27a" style="animation-delay:${d}s;animation-duration:${(3 + rl() * 3).toFixed(1)}s"/>`;
      else s += `<g class="bf" style="animation-delay:${d}s;animation-duration:${dur}s" transform="translate(${f(x)} ${f(y)})"><g class="bw"><path d="M0 0 q-7 -9 -9 -2 q0 6 9 2z M0 0 q7 -9 9 -2 q0 6 -9 2z" fill="${i % 2 ? '#f4a261' : '#e76f91'}"/></g></g>`;
    }
    return s;
  }

  function render(svg, o) {
    const counts = o.counts || {}, recent = o.recent || {};
    let s = sky(o.hour, o.total || 0);
    ORDER.forEach((c, i) => { s += plant(c, counts[c] || 0, !!recent[c], i); });
    s += wildflowers(counts.other || 0);
    svg.innerHTML = s;
    if (o.pop) {
      const el = svg.querySelector(`.plot[data-cat="${o.pop}"] .plant-in`) || svg.querySelector(`.plot[data-cat="${o.pop}"]`);
      if (el) { el.classList.add('pop'); el.addEventListener('animationend', (e) => { if (e.animationName === 'pop') el.classList.remove('pop'); }); }
    }
  }

  window.Garden = { render, growth };
})();
