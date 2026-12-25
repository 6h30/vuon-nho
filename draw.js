// Bộ vẽ "vẽ sáng tạo": mảng màu sáp + nét mực run tay. Không phụ thuộc thư viện nào.
// Dùng trong trình duyệt (window.VE) hoặc Node (require). Mọi thuộc tính ghi thẳng vào
// từng phần tử SVG (không dùng CSS) nên tệp SVG mang đi đâu cũng hiện đúng.
(function (root) {
  const COLORS = {
    cam: '#ff8c1a', tim: '#d3b3e8', la: '#1b7f40', oliu: '#a9b83c', hong: '#f59fd3', man: '#d62f8d',
    san: '#ff6f61', do: '#e2463c', vang: '#ffc93c', ngoc: '#56c0b8', xanh: '#4a82d6', nau: '#a06b41',
    be: '#f1d3a6', kem: '#fff3da', trang: '#ffffff', xam: '#b9c0c2', den: '#26302f',
  };

  // Một lệnh vẽ → {tag, attrs, shade, guide, fill}. fill là TÊN màu (đổi bảng màu lúc dựng).
  function parseCmd(raw) {
    let s = raw.trim();
    let shade = false, guide = false, fill = null;
    while (s[0] === '~' || s[0] === '-' || s[0] === '=') {
      if (s[0] === '=') {
        const m = /^=([a-z]+)\s+/.exec(s);
        if (!m || !COLORS[m[1]]) throw new Error('Màu lạ: ' + raw);
        fill = m[1];
        s = s.slice(m[0].length).trim();
        continue;
      }
      if (s[0] === '~') shade = true; else guide = true;
      s = s.slice(1).trim();
    }
    let tag, attrs;
    if (s[0] === 'M') {
      if (!/^[MLCQTAZ0-9 ,.\-]+$/.test(s)) throw new Error('Path chỉ dùng M L C Q T A Z viết hoa: ' + s);
      tag = 'path'; attrs = { d: s };
    } else {
      const [k, ...rest] = s.split(/\s+/);
      const n = rest.map(Number);
      if (n.some(v => !Number.isFinite(v))) throw new Error('Số sai: ' + raw);
      const need = (lo, hi) => { if (n.length < lo || n.length > hi) throw new Error('Thiếu hoặc thừa số: ' + raw); };
      if (k === 'c') { need(3, 3); tag = 'circle'; attrs = { cx: n[0], cy: n[1], r: n[2] }; }
      else if (k === 'e') {
        need(4, 5); tag = 'ellipse'; attrs = { cx: n[0], cy: n[1], rx: n[2], ry: n[3] };
        if (n[4]) attrs.transform = `rotate(${n[4]} ${n[0]} ${n[1]})`;
      }
      else if (k === 'l') { need(4, 4); tag = 'line'; attrs = { x1: n[0], y1: n[1], x2: n[2], y2: n[3] }; }
      else if (k === 'r') { need(4, 5); tag = 'rect'; attrs = { x: n[0], y: n[1], width: n[2], height: n[3] }; if (n[4]) attrs.rx = n[4]; }
      else if (k === 'd') { need(2, 3); tag = 'circle'; attrs = { cx: n[0], cy: n[1], r: n[2] || 1.4, class: 'dot' }; }
      else throw new Error('Lệnh lạ: ' + raw);
    }
    return { tag, attrs, shade, guide, fill };
  }

  // Một bước "nhãn@lệnh;lệnh" (nhãn có thể bỏ trống, bỏ cả @)
  function parseStep(step) {
    const at = step.indexOf('@');
    return { label: at < 0 ? '' : step.slice(0, at), cmds: step.slice(at + 1).split(';').filter(c => c.trim()).map(parseCmd) };
  }

  /* ----- Làm nét run như vẽ tay: đổi mỗi hình thành chuỗi điểm rồi xê dịch nhẹ ----- */
  // Trả về danh sách các nét, mỗi nét là một mảng điểm
  function toLines(c) {
    const a = c.attrs, out = [];
    const oval = (cx, cy, rx, ry, rot) => {
      const n = Math.max(16, Math.ceil((rx + ry) * 2));
      const co = Math.cos(rot), si = Math.sin(rot), pts = [];
      // vẽ quá một vòng một chút, như tay người khép hình tròn
      for (let i = 0; i <= n + 2; i++) {
        const t = i / n * 6.2832 - 1.9, x = rx * Math.cos(t), y = ry * Math.sin(t);
        pts.push([cx + x * co - y * si, cy + x * si + y * co]);
      }
      return pts;
    };
    const seg = (pts, f, len) => {
      const n = Math.max(1, Math.ceil(len / 1.6));
      for (let i = 1; i <= n; i++) pts.push(f(i / n));
    };
    const dist = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
    const line = (pts, p, q) => seg(pts, t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], dist(p, q));
    if (c.tag === 'circle') out.push(oval(a.cx, a.cy, a.r, a.r, 0));
    else if (c.tag === 'ellipse') {
      const m = /rotate\((-?[\d.]+)/.exec(a.transform || '');
      out.push(oval(a.cx, a.cy, a.rx, a.ry, m ? m[1] * Math.PI / 180 : 0));
    } else if (c.tag === 'line') {
      const pts = [[a.x1, a.y1]];
      line(pts, pts[0], [a.x2, a.y2]);
      out.push(pts);
    } else if (c.tag === 'rect') {
      const { x, y, width: w, height: h } = a;
      const r = Math.min(a.rx || 0, w / 2, h / 2);
      // mảng màu cần một đường khép kín, không tách bốn cạnh
      if (r || c.fill) return toLines({ tag: 'path', attrs: { d:
        `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z` } });
      // bốn cạnh vẽ riêng, hơi lấn qua góc
      [[[x - .6, y], [x + w + .5, y]], [[x + w, y - .5], [x + w, y + h + .6]],
        [[x + w + .6, y + h], [x - .5, y + h]], [[x, y + h + .5], [x, y - .6]]].forEach(([p, q]) => {
        const pts = [p]; line(pts, p, q); out.push(pts);
      });
    } else {
      let pts = null, cur = [0, 0], start = cur, ctrl = null;
      const parts = a.d.match(/[MLCQTAZ]|-?\d*\.?\d+/g);
      let k = 0, cmd = '';
      const num = () => Number(parts[k++]);
      const pt = () => [num(), num()];
      while (k < parts.length) {
        if (/[A-Z]/.test(parts[k])) cmd = parts[k++];
        const p0 = cur;
        if (cmd === 'Z') { if (pts) line(pts, p0, start); cur = start; ctrl = null; cmd = ''; continue; }
        if (cmd === 'M') { cur = start = pt(); pts = [cur]; out.push(pts); cmd = 'L'; ctrl = null; continue; }
        if (cmd === 'L') { cur = pt(); line(pts, p0, cur); ctrl = null; }
        else if (cmd === 'C') {
          const p1 = pt(), p2 = pt(); cur = pt();
          seg(pts, t => { const u = 1 - t; return [0, 1].map(i => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * cur[i]); },
            dist(p0, p1) + dist(p1, p2) + dist(p2, cur));
          ctrl = null;
        } else if (cmd === 'Q' || cmd === 'T') {
          const p1 = cmd === 'Q' ? pt() : ctrl ? [2 * p0[0] - ctrl[0], 2 * p0[1] - ctrl[1]] : p0;
          cur = pt();
          seg(pts, t => { const u = 1 - t; return [0, 1].map(i => u * u * p0[i] + 2 * u * t * p1[i] + t * t * cur[i]); },
            dist(p0, p1) + dist(p1, cur));
          ctrl = p1;
        } else if (cmd === 'A') {
          let rx = Math.abs(num()), ry = Math.abs(num());
          const phi = num() * Math.PI / 180, large = num(), sweep = num();
          cur = pt(); ctrl = null;
          if (!rx || !ry) { line(pts, p0, cur); continue; }
          // đổi cung từ hai đầu mút sang tâm (theo đặc tả SVG)
          const co = Math.cos(phi), si = Math.sin(phi);
          const dx = (p0[0] - cur[0]) / 2, dy = (p0[1] - cur[1]) / 2;
          const x1 = co * dx + si * dy, y1 = -si * dx + co * dy;
          const big = x1 * x1 / (rx * rx) + y1 * y1 / (ry * ry);
          if (big > 1) { rx *= Math.sqrt(big); ry *= Math.sqrt(big); }
          const top = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
          const f = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, top / (rx * rx * y1 * y1 + ry * ry * x1 * x1)));
          const cx1 = f * rx * y1 / ry, cy1 = -f * ry * x1 / rx;
          const cx = co * cx1 - si * cy1 + (p0[0] + cur[0]) / 2, cy = si * cx1 + co * cy1 + (p0[1] + cur[1]) / 2;
          const a1 = Math.atan2((y1 - cy1) / ry, (x1 - cx1) / rx);
          let da = Math.atan2((-y1 - cy1) / ry, (-x1 - cx1) / rx) - a1;
          if (!sweep && da > 0) da -= 6.2832; else if (sweep && da < 0) da += 6.2832;
          seg(pts, t => { const g = a1 + da * t; return [cx + rx * Math.cos(g) * co - ry * Math.sin(g) * si, cy + rx * Math.cos(g) * si + ry * Math.sin(g) * co]; },
            Math.abs(da) * Math.max(rx, ry));
        } else break;
      }
    }
    return out;
  }

  // Độ run phụ thuộc vị trí trên nét, cố định theo seed nên mỗi lần vẽ lại vẫn y nguyên
  function wobble(pts, seed, amp) {
    let len = 0;
    return pts.map((p, i) => {
      const q = pts[i + 1] || p, o = pts[i - 1] || p;
      len += Math.hypot(p[0] - o[0], p[1] - o[1]);
      const tx = q[0] - o[0], ty = q[1] - o[1], d = Math.hypot(tx, ty) || 1;
      const w = amp * (Math.sin(len * .1 + seed * 1.7) + .4 * Math.sin(len * .33 + seed * 3.1));
      return [p[0] - ty / d * w, p[1] + tx / d * w];
    });
  }
  const toD = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');



  let seq = 0;
  const grainDef = id => `<defs><pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">` +
    '<path d="M0 1.2h4M3 3.1h3.4M.6 5.4h2.8" stroke="#fff" stroke-width=".55" opacity=".34" fill="none"/>' +
    '<path d="M2 2.2h2M4.4 6.3h2" stroke="#000" stroke-width=".4" opacity=".07" fill="none"/></pattern></defs>';

  function cmdSVG(c, seed, now, o, grainId) {
    const lines = () => toLines(c);
    const d = (s, amp) => lines().map((l, i) => toD(wobble(l, s + i, amp * o.wobble))).join('');
    if (c.fill) {
      const shape = lines().map((l, i) => toD(wobble(l, seed + i, .35 * o.wobble)) + 'Z').join('');
      const colour = o.colors[c.fill];
      const edge = now ? `stroke="${o.accent}" stroke-width="1.2" stroke-dasharray="2.4 2"` : `stroke="${colour}" stroke-width=".5"`;
      return `<path d="${shape}" fill="${colour}" ${edge}/>` + (grainId ? `<path d="${shape}" fill="url(#${grainId})"/>` : '');
    }
    const ink = now ? o.accent : o.ink;
    if (c.shade) return `<path d="${d(seed, 0)}Z" fill="${ink}" opacity=".18"/>`;
    if (c.attrs.class === 'dot') return `<circle cx="${c.attrs.cx}" cy="${c.attrs.cy}" r="${c.attrs.r}" fill="${ink}"/>`;
    if (c.guide) return `<path d="${d(seed, 0)}" fill="none" stroke="${now ? o.accent : o.guide}" stroke-width=".7" stroke-dasharray="2 2.4"/>`;
    const w = (now ? 1.8 : 1.3) * o.stroke;
    const pen = (dd, width, more) => `<path d="${dd}" fill="none" stroke="${ink}" stroke-width="${width.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
    return pen(d(seed, .3), w, '') + (o.wobble ? pen(d(seed + 4.3, .48), w * .46, ' opacity=".5"') : '');
  }

  /**
   * drawing: { steps: [...] } hoặc { cmds: [...] }, thêm box: [rộng, cao] nếu không phải khung 100×100.
   * opts: upto (số bước hiện), highlight (tô nổi bước cuối), ink, accent, guide, background,
   *       colors (ghi đè bảng màu theo tên), grain (vân sáp), wobble (0 = nét thẳng), stroke (hệ số độ dày),
   *       size (px, ghi width/height), id (tiền tố cho vân sáp khi nhúng nhiều hình)
   */
  function toSVG(drawing, opts = {}) {
    const o = Object.assign({ ink: '#23302f', accent: '#ff6f61', guide: '#8aa0ad', grain: true, wobble: 1, stroke: 1 }, opts);
    o.colors = Object.assign({}, COLORS, opts.colors);
    const steps = (drawing.steps || [drawing.cmds.join(';')]).map(parseStep);
    const n = o.upto == null ? steps.length : o.upto;
    const [w, h] = drawing.box || [100, 100];
    const id = (o.id || 'sap') + (seq++);
    const grainId = o.grain && steps.some(s => s.cmds.some(c => c.fill)) ? id : null;
    let body = grainId ? grainDef(grainId) : '';
    if (o.background) body += `<rect x="-2" y="-2" width="${w + 4}" height="${h + 4}" fill="${o.background}"/>`;
    steps.slice(0, n).forEach((st, i) => {
      const now = o.highlight && i === n - 1;
      body += st.cmds.map((c, j) => cmdSVG(c, i * 7 + j * 3, now, o, grainId)).join('');
    });
    const size = o.size ? ` width="${o.size}" height="${Math.round(o.size * h / w)}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${w + 4} ${h + 4}"${size}>${body}</svg>`;
  }

  const api = { COLORS, parseCmd, parseStep, toLines, toSVG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VE = api;
})(typeof window !== 'undefined' ? window : globalThis);
