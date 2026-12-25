/* Vẽ khu vườn. Mỗi loại việc là một "nhân vật" cây, lớn lên theo số lần ghi nhận. */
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

  /* ---------- nét vẽ dùng chung ---------- */
  // đám mây tán lá: k múi phồng quanh một bầu dục
  function blob(cx, cy, rx, ry, k, puff) {
    const at = (i, m) => { const a = (i / k) * Math.PI * 2 - Math.PI / 2; return f(cx + Math.cos(a) * rx * m) + ' ' + f(cy + Math.sin(a) * ry * m); };
    let d = 'M ' + at(0, 1);
    for (let i = 0; i < k; i++) d += ' Q ' + at(i + 0.5, 1 + puff) + ' ' + at(i + 1, 1);
    return d + ' Z';
  }
  // chiếc lá nhọn từ gốc (x, y), dài len, bề ngang w, hướng theo góc độ
  function leaf(x, y, len, w, deg) {
    const a = deg * Math.PI / 180, tx = x + Math.cos(a) * len, ty = y + Math.sin(a) * len;
    const mx = (x + tx) / 2, my = (y + ty) / 2, nx = -Math.sin(a) * w, ny = Math.cos(a) * w;
    return `M ${f(x)} ${f(y)} Q ${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)} Q ${f(mx - nx)} ${f(my - ny)} ${f(x)} ${f(y)} Z`;
  }
  // gương mặt nhắm mắt cười
  function face(x, y, s, cheeks) {
    const eye = (ex) => `M ${f(ex - s * .42)} ${f(y)} Q ${f(ex)} ${f(y + s * .6)} ${f(ex + s * .42)} ${f(y)}`;
    const out = [eye(x - s), eye(x + s), `M ${f(x - s * .36)} ${f(y + s * .82)} Q ${f(x)} ${f(y + s * 1.34)} ${f(x + s * .36)} ${f(y + s * .82)}`];
    if (cheeks) out.unshift(`=hong c ${f(x - s * 1.7)} ${f(y + s * .75)} ${f(s * .46)}`, `=hong c ${f(x + s * 1.7)} ${f(y + s * .75)} ${f(s * .46)}`);
    return out;
  }
  const draw = (cmds, seed) => window.ART.frag(cmds, { grain: true, stroke: 1.3, id: 'p' + (seed || 0) });

  /* ---------- từng loài ---------- */

  const TINT = { thanks: 'san', help: 'do', calm: 'oliu', move: 'ngoc', hard: 'la', self: 'tim', ordinary: 'be' };

  // hạt vừa nảy: hai lá non và một cái đầu hạt mang màu của loại việc
  function sprout(cat) {
    return ['=la M -2 -2 L 2 -2 L 2 -26 L -2 -26 Z', '=la ' + leaf(0, -24, 19, 9, -155), '=oliu ' + leaf(0, -27, 23, 10, -32),
      `=${TINT[cat]} e 0 -9 13 11`, ...face(0, -11, 4.6)];
  }

  // ô đất trống: tấm biển gỗ cho biết cây gì sẽ mọc ở đây
  function mound(cat) {
    return draw(['=nau M -30 3 Q -14 -13 0 -12 Q 18 -13 30 3 Z', '=nau r -2.5 -36 5 30 1', '=kem r -19 -62 38 34 8', 'r -19 -62 38 34 8'], 1) +
      `<g transform="translate(-14 -59) scale(.28)">${window.ART.frag(window.ART.ICONS[cat], { stroke: 3, wobble: .6 })}</g>`;
  }

  // hoa cảm ơn: nhiều bông, bông giữa to nhất và biết cười
  function flowers(n, g, r) {
    const cnt = Math.min(n, 9), spread = 14 + g * 40, cols = ['san', 'hong', 'vang', 'man', 'cam', 'tim'];
    const mid = Math.floor(cnt / 2), back = [];
    let front = [];
    for (let i = 0; i < cnt; i++) {
      const main = i === mid;
      const x = (cnt === 1 ? 0 : -spread + (i / (cnt - 1)) * 2 * spread) + (r() - 0.5) * 7;
      const h = main ? 52 + g * 66 : 22 + g * 48 + r() * 22, lean = (r() - 0.5) * 12, hx = x + lean;
      const pr = (6 + g * 2.6) * (main ? 1.75 : 1), col = main ? 'san' : cols[(i + 1) % cols.length];
      const one = [
        `=la M ${f(x - 2)} 0 Q ${f(x + lean - 2)} ${f(-h / 2)} ${f(hx - 1.3)} ${f(-h)} L ${f(hx + 1.3)} ${f(-h)} Q ${f(x + lean + 2)} ${f(-h / 2)} ${f(x + 2)} 0 Z`,
        '=oliu ' + leaf(x + lean * .5, -h * .34, 13 + g * 4, 6, i % 2 ? -35 : -148),
        ...window.ART.petals(hx, -h, pr * 1.02, f(pr * .76), [col], 6, i),
        `=${col === 'vang' ? 'kem' : 'vang'} c ${f(hx)} ${f(-h)} ${f(pr * .9)}`,
      ];
      if (main) front = one.concat(face(hx, -h - pr * .12, pr * .34)); else back.push(...one);
    }
    return back.concat(front);
  }

  // cây quả tử tế: chìa một quả ra mời, có chim đến làm quen
  function fruitTree(n, g, r) {
    const th = 24 + g * 46, tw = 7 + g * 8, rx = 24 + g * 32, ry = rx * .86, cy = -th - ry * .62;
    const out = [
      `=nau M ${f(-tw)} 0 Q ${f(-tw * .5)} ${f(-th * .5)} ${f(-tw * .6)} ${f(-th)} L ${f(tw * .6)} ${f(-th)} Q ${f(tw * .5)} ${f(-th * .5)} ${f(tw)} 0 Z`,
      '=oliu ' + blob(0, cy, rx, ry, 10, .17),
    ];
    const fr = Math.min(Math.floor(n / 2) + 1, 14), ar = 4 + g * 1.4;
    for (let i = 0; i < fr; i++) {
      const a = (i / fr) * Math.PI * 2 + r() * .5, d = .3 + r() * .55;
      const x = Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
      out.push(`=san c ${f(x)} ${f(y)} ${f(ar)}`, `l ${f(x)} ${f(y - ar)} ${f(x + 1.5)} ${f(y - ar - 3.5)}`);
    }
    // cành tay chìa quả
    const ax = rx + 9, ay = -th * .5, big = 10 + g * 2.5;
    out.push(`=nau M ${f(tw * .4)} ${f(-th * .7)} Q ${f(ax * .6)} ${f(-th * .42)} ${f(ax)} ${f(ay - 2)} L ${f(ax)} ${f(ay + 3)} Q ${f(ax * .5)} ${f(-th * .22)} ${f(tw * .4)} ${f(-th * .44)} Z`,
      `=san c ${f(ax + 3)} ${f(ay + big - 1)} ${f(big)}`, '=la ' + leaf(ax + 3, ay - 1, 13, 6, -30), ...face(ax + 3, ay + big - 3, big * .36));
    if (n >= 6) {
      const bx = -rx * .35, by = cy - ry - 7;
      out.push(`=vang ${leaf(bx - 4, by + 1, 14, 6, 195)}`, `=vang e ${f(bx)} ${f(by)} 9 8`, `=cam M ${f(bx + 8)} ${f(by - 3)} L ${f(bx + 16)} ${f(by)} L ${f(bx + 8)} ${f(by + 2)} Z`,
        `d ${f(bx + 3)} ${f(by - 2.5)} 1.6`, `l ${f(bx - 2)} ${f(by + 7)} ${f(bx - 3)} ${f(by + 13)}`, `l ${f(bx + 3)} ${f(by + 7)} ${f(bx + 4)} ${f(by + 13)}`);
    }
    return out;
  }

  // bụi tre thiền, từ lần thứ 6 có gấu trúc đến ngồi cùng
  function bamboo(n, g, r) {
    const stalks = 1 + Math.min(Math.floor(n / 3), 5), seg = 25, out = [];
    for (let i = 0; i < stalks; i++) {
      const x = (i - (stalks - 1) / 2) * 15 + (r() - 0.5) * 4;
      const h = (52 + g * 105) * (0.75 + r() * 0.3), w = 8, col = i % 2 ? 'la' : 'oliu';
      for (let y = 0; y < h; y += seg) {
        const len = Math.min(seg, h - y);
        out.push(`=${col} r ${f(x - w / 2)} ${f(-y - len)} ${w} ${f(Math.max(3, len - 2.6))} 3`);
      }
      out.push('=la ' + leaf(x, -h + 3, 22, 7, i % 2 ? -28 : -152), '=ngoc ' + leaf(x, -h + 7, 17, 6, i % 2 ? -160 : -20));
      if (h > 90) out.push('=la ' + leaf(x + (i % 2 ? 4 : -4), -h * .55, 19, 6, i % 2 ? -18 : -162));
    }
    if (n >= 6) {
      const s = 15 + g * 4, px = 6, py = -s + 1;
      out.push(`=den c ${f(px - s * .72)} ${f(py - s * .72)} ${f(s * .42)}`, `=den c ${f(px + s * .72)} ${f(py - s * .72)} ${f(s * .42)}`,
        `=kem e ${f(px)} ${f(py)} ${f(s * 1.12)} ${f(s)}`,
        `=den e ${f(px - s * .46)} ${f(py - s * .08)} ${f(s * .3)} ${f(s * .38)} 30`, `=den e ${f(px + s * .46)} ${f(py - s * .08)} ${f(s * .3)} ${f(s * .38)} -30`);
      [-.46, .46].forEach((k) => out.push(`=kem M ${f(px + s * (k - .18))} ${f(py - s * .1)} Q ${f(px + s * k)} ${f(py + s * .2)} ${f(px + s * (k + .18))} ${f(py - s * .1)} Q ${f(px + s * k)} ${f(py + s * .04)} ${f(px + s * (k - .18))} ${f(py - s * .1)} Z`));
      out.push(`=den e ${f(px)} ${f(py + s * .34)} ${f(s * .17)} ${f(s * .12)}`,
        `M ${f(px - s * .28)} ${f(py + s * .58)} Q ${f(px - s * .1)} ${f(py + s * .74)} ${f(px)} ${f(py + s * .52)} Q ${f(px + s * .1)} ${f(py + s * .74)} ${f(px + s * .28)} ${f(py + s * .58)}`);
    } else {
      out.push(...face(((stalks - 1) / -2) * 15, -30 - g * 14, 3.2));
    }
    return out;
  }

  // cây đi bộ: hai chân xỏ giày, tán càng lâu càng rộng, đeo băng trán khi đã quen chân
  function walker(n, g) {
    const th = 19 + g * 28, rx = 23 + g * 34, ry = rx * .84, cy = -th - ry * .8, hip = -th - 6;
    const out = [
      `=nau M -10 ${f(hip)} L -2 ${f(hip)} L -9 -5 L -17 -7 Z`, `=nau M 2 ${f(hip)} L 10 ${f(hip)} L 20 -6 L 12 -4 Z`,
      '=san M -23 -9 Q -19 -15 -11 -11 L -5 -6 Q -4 1 -12 1 L -23 1 Q -28 -3 -23 -9 Z',
      '=san M 10 -9 Q 15 -15 23 -10 L 29 -6 Q 33 1 23 1 L 13 1 Q 6 -3 10 -9 Z', 'l -24 -2.5 -8 -2.5', 'l 12 -2.5 29 -2.5',
    ];
    if (g > .65) out.push('=la ' + blob(rx * .12, cy - ry * .82, rx * .5, ry * .42, 7, .2));
    if (g > .45) out.push('=xanh ' + blob(-rx * .82, cy + ry * .18, rx * .5, ry * .48, 7, .2), '=xanh ' + blob(rx * .84, cy + ry * .06, rx * .48, ry * .5, 7, .2));
    out.push('=ngoc ' + blob(0, cy, rx, ry, 9, .17));
    if (n >= 4) {
      out.push(`=vang M ${f(-rx * .88)} ${f(cy - ry * .42)} Q 0 ${f(cy - ry * .84)} ${f(rx * .88)} ${f(cy - ry * .42)} L ${f(rx * .97)} ${f(cy - ry * .2)} Q 0 ${f(cy - ry * .58)} ${f(-rx * .97)} ${f(cy - ry * .2)} Z`,
        '=vang ' + leaf(rx * .9, cy - ry * .32, rx * .42, rx * .12, -12), '=vang ' + leaf(rx * .9, cy - ry * .3, rx * .36, rx * .11, 32));
    }
    return out.concat(face(0, cy + ry * .08, rx * .19, true));
  }

  // cây thông chinh phục: ốc sên leo dần lên tới lá cờ
  function climber(n, g) {
    const layers = 1 + Math.min(Math.floor(n / 3), 6), th = 11 + g * 8, step = 17 + g * 6, base = 33 + g * 24, hl = 34 + g * 12;
    const out = [`=nau r -6 ${f(-th - 3)} 12 ${f(th + 3)} 2`];
    for (let i = 0; i < layers; i++) {
      const y = -th - i * step, w = base * (1 - (i / (layers + 1)) * .68);
      out.push(`=${i % 2 ? 'xanh' : 'la'} M ${f(-w)} ${f(y)} Q 0 ${f(y + 11)} ${f(w)} ${f(y)} Q ${f(w * .34)} ${f(y - hl * .42)} 0 ${f(y - hl)} Q ${f(-w * .34)} ${f(y - hl * .42)} ${f(-w)} ${f(y)} Z`);
    }
    const top = -th - (layers - 1) * step - hl;
    if (n >= 50) {
      const pts = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, d = i % 2 ? 5.5 : 12; return f(Math.cos(a) * d) + ' ' + f(top - 7 + Math.sin(a) * d); });
      out.push('=vang M ' + pts.join(' L ') + ' Z');
    } else out.push(`l 0 ${f(top + 3)} 0 ${f(top - 20)}`, `=san M 0 ${f(top - 20)} L 20 ${f(top - 13)} L 0 ${f(top - 6)} Z`);
    // mặt quyết tâm ở tầng dưới cùng
    const fy = -th - hl * .27;
    out.push('=trang c -7 ' + f(fy) + ' 4.4', '=trang c 7 ' + f(fy) + ' 4.4', `d -6 ${f(fy + .6)} 2.2`, `d 6 ${f(fy + .6)} 2.2`,
      `l -13 ${f(fy - 8)} -4 ${f(fy - 5)}`, `l 13 ${f(fy - 8)} 4 ${f(fy - 5)}`, `M -4 ${f(fy + 8)} Q 0 ${f(fy + 11)} 4 ${f(fy + 8)}`);
    // ốc sên
    const t = Math.max(0, Math.min(1, (g - .2) / .7)), sy = -5 + t * (top + 24), sx = base * (1 - t * .72) + 7;
    out.push(`=be M ${f(sx - 9)} ${f(sy + 6)} Q ${f(sx - 9)} ${f(sy)} ${f(sx - 4)} ${f(sy)} L ${f(sx + 13)} ${f(sy + 1)} Q ${f(sx + 20)} ${f(sy + 6)} ${f(sx + 12)} ${f(sy + 7)} Z`,
      `=cam c ${f(sx)} ${f(sy - 5)} 9.5`, `M ${f(sx)} ${f(sy - 5)} Q ${f(sx + 4)} ${f(sy - 5)} ${f(sx + 3)} ${f(sy - 2)} Q ${f(sx - 1)} ${f(sy + 1)} ${f(sx - 4)} ${f(sy - 3)} Q ${f(sx - 5)} ${f(sy - 10)} ${f(sx + 2)} ${f(sy - 11)}`,
      `l ${f(sx + 13)} ${f(sy + 1)} ${f(sx + 12)} ${f(sy - 8)}`, `l ${f(sx + 16)} ${f(sy + 2)} ${f(sx + 19)} ${f(sy - 6)}`, `d ${f(sx + 12)} ${f(sy - 9)} 1.9`, `d ${f(sx + 19.4)} ${f(sy - 7)} 1.9`);
    return out;
  }

  // luống oải hương: từ lần thứ 3 có chú mèo đến cuộn tròn ngủ
  function lavender(n, g, r) {
    const cnt = Math.min(n + 2, 13), spread = 14 + g * 32, out = [];
    for (let i = 0; i < cnt; i++) {
      const x = -spread + (i / (cnt - 1)) * 2 * spread + (r() - 0.5) * 5;
      const len = 30 + g * 46 + r() * 16, lean = (x / spread) * 9, tx = x + lean;
      out.push(`=la M ${f(x - 1.3)} 0 Q ${f(x + lean / 2 - 1.3)} ${f(-len / 2)} ${f(tx - .8)} ${f(-len)} L ${f(tx + .8)} ${f(-len)} Q ${f(x + lean / 2 + 1.3)} ${f(-len / 2)} ${f(x + 1.3)} 0 Z`);
      const col = i % 3 === 1 ? 'man' : 'tim';
      for (let j = 0; j < 4; j++) {
        const t = 1 - j * 0.085, bx = x + lean * t, by = -len * t;
        out.push(`=${col} e ${f(bx + (j % 2 ? 2 : -2))} ${f(by)} 3.4 4.6 ${j % 2 ? 24 : -24}`);
      }
      out.push(`=${col} e ${f(tx)} ${f(-len - 4)} 3 4.2`);
    }
    if (n >= 3) {
      const s = .82 + g * .38, x = 4, y = -11 * s;
      const X = (v) => f(x + v * s), Y = (v) => f(y + v * s);
      out.push(`=cam e ${X(6)} ${Y(0)} ${f(23 * s)} ${f(13 * s)}`,
        `=cam M ${X(-24)} ${Y(-8)} L ${X(-23)} ${Y(-24)} L ${X(-12)} ${Y(-14)} Z`, `=cam M ${X(-8)} ${Y(-15)} L ${X(2)} ${Y(-23)} L ${X(3)} ${Y(-6)} Z`,
        `=cam e ${X(-11)} ${Y(-3)} ${f(16 * s)} ${f(13 * s)}`, `=vang M ${X(30)} ${Y(-2)} C ${X(38)} ${Y(14)} ${X(12)} ${Y(16)} ${X(-4)} ${Y(11)} C ${X(-6)} ${Y(6)} ${X(4)} ${Y(6)} ${X(10)} ${Y(7)} C ${X(20)} ${Y(9)} ${X(27)} ${Y(6)} ${X(24)} ${Y(-4)} Z`,
        ...face(x - 11 * s, y - 6 * s, 4.6 * s), `=den M ${X(-13)} ${Y(-1.5)} L ${X(-9)} ${Y(-1.5)} L ${X(-11)} ${Y(1)} Z`,
        `M ${X(10)} ${Y(-30)} L ${X(18)} ${Y(-30)} L ${X(10)} ${Y(-22)} L ${X(18)} ${Y(-22)}`, `M ${X(22)} ${Y(-40)} L ${X(27)} ${Y(-40)} L ${X(22)} ${Y(-35)} L ${X(27)} ${Y(-35)}`);
    }
    return out;
  }

  // thảm cỏ: càng có mặt nhiều ngày càng dày, có bọ rùa, hoa cúc rồi nấm
  function meadow(n, g, r) {
    const blades = 9 + Math.min(Math.floor(n * 1.4), 24), spread = 18 + g * 50, cols = ['la', 'ngoc', 'oliu'], out = [];
    for (let i = 0; i < blades; i++) {
      const x = -spread + (i / (blades - 1)) * 2 * spread + (r() - .5) * 9, h = 16 + g * 24 + r() * 18, lean = (r() - .5) * 18;
      out.push(`=${cols[i % 3]} M ${f(x - 3.6)} 1 Q ${f(x - 2 + lean * .3)} ${f(-h * .6)} ${f(x + lean)} ${f(-h)} Q ${f(x + 2 + lean * .3)} ${f(-h * .5)} ${f(x + 3.6)} 1 Z`);
    }
    const daisies = n >= 5 ? Math.min(Math.floor(n / 5), 6) : 0;
    for (let i = 0; i < daisies; i++) {
      const x = (r() * 2 - 1) * spread * .9, y = -(16 + r() * (14 + g * 18));
      out.push(`l ${f(x)} 0 ${f(x)} ${f(y)}`, ...window.ART.petals(x, y, 4.6, 3.6, ['trang'], 6, i), `=vang c ${f(x)} ${f(y)} 3.2`);
    }
    if (n >= 3) {
      const x = spread * .45, y = -10;
      out.push(`=den c ${f(x + 11)} ${f(y - 2)} 6`, `=do M ${f(x - 12)} ${f(y + 5)} A 12 13 0 0 1 ${f(x + 12)} ${f(y + 5)} Z`, `l ${f(x)} ${f(y - 8)} ${f(x)} ${f(y + 5)}`,
        `d ${f(x - 6)} ${f(y)} 2.2`, `d ${f(x + 6)} ${f(y - 2)} 2.2`, `d ${f(x - 4)} ${f(y - 5)} 1.6`, `=trang c ${f(x + 13)} ${f(y - 3)} 1.6`);
    }
    if (n >= 15) {
      const x = -spread * .55;
      out.push(`=kem M ${f(x - 5)} 1 Q ${f(x - 3)} -14 ${f(x - 4)} -16 L ${f(x + 4)} -16 Q ${f(x + 3)} -14 ${f(x + 5)} 1 Z`,
        `=san M ${f(x - 17)} -15 Q ${f(x - 14)} -36 ${f(x)} -36 Q ${f(x + 14)} -36 ${f(x + 17)} -15 Q ${f(x)} -10 ${f(x - 17)} -15 Z`,
        `=kem c ${f(x - 6)} -26 3.2`, `=kem c ${f(x + 6)} -29 2.6`, `=kem c ${f(x + 8)} -20 2.2`);
    }
    return out;
  }

  const SPECIES = { thanks: flowers, help: fruitTree, calm: bamboo, move: walker, hard: climber, self: lavender, ordinary: meadow };

  /* ---------- bố cục dọc: 4 hàng cây, rộng 400, cao theo màn hình ---------- */
  const W = 400;
  const ORDER = ['move', 'help', 'hard', 'thanks', 'calm', 'self', 'ordinary'];

  function layout(H) {
    const gy = Math.round(H * 0.34), top = gy + 56, bot = H - 128;
    const row = (i) => Math.round(top + ((bot - top) * i) / 3);
    // Màn thấp và rộng (máy tính bảng): bốn hàng sẽ chồng lên nhau, nên xếp thành hai hàng so le.
    if (bot - top < 240) {
      const sau = top + 34, truoc = bot + 4;
      return {
        gy,
        move: { x: 58, y: sau, s: 0.66 }, hard: { x: 154, y: sau + 8, s: 0.66 }, help: { x: 248, y: sau, s: 0.66 }, calm: { x: 352, y: sau + 6, s: 0.66 },
        thanks: { x: 74, y: truoc, s: 0.76 }, self: { x: 200, y: truoc + 6, s: 0.8 }, ordinary: { x: 322, y: truoc, s: 0.8 }
      };
    }
    const k = Math.min(1, Math.max(.82, (bot - top) / 360));
    return {
      gy,
      move: { x: 98, y: row(0), s: 0.76 * k }, help: { x: 290, y: row(0), s: 0.76 * k },
      hard: { x: 196, y: row(1), s: 0.86 * k },
      thanks: { x: 80, y: row(2), s: 0.98 * k }, calm: { x: 320, y: row(2), s: 0.92 * k },
      self: { x: 130, y: row(3), s: 1.02 * k }, ordinary: { x: 290, y: row(3), s: 1.02 * k }
    };
  }

  function plant(cat, n, recent, idx, p) {
    const g = growth(n), r = rng(1000 + idx * 97 + Math.min(n, 400)), rs = rng(77 + idx);
    let body;
    if (n <= 0) body = mound(cat);
    else if (n === 1) body = `<g transform="scale(1.4)">${draw(sprout(cat), idx)}</g>`;
    else body = draw(SPECIES[cat](n, g, r), idx);
    const soil = n > 0 ? `<g class="soil"><ellipse cx="0" cy="2" rx="${f(28 + g * 28)}" ry="7.5" fill="#e0a52e" opacity=".55"/></g>` : '';
    const glow = recent ? '<circle class="glow" cx="0" cy="-60" r="86" fill="url(#glow)"/>' : '';
    const pill = n > 0
      ? `<g transform="translate(0 18)"><rect x="-15" y="-9" width="30" height="18" rx="9" fill="#fff6dd" stroke="#163a38" stroke-width="1.4"/><text x="0" y="4.2" text-anchor="middle" font-size="12" font-weight="700" fill="#163a38">${n}</text></g>` : '';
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

  // "điều khác": hoa dại mọc rải rác; mỗi lời thương đã gửi là một bông hoa hình trái tim
  function wildflowers(n, love, gy, H) {
    const cnt = Math.min(n, 18), r = rng(4242), cols = ['san', 'trang', 'tim', 'cam', 'hong'], out = [];
    for (let i = 0; i < cnt; i++) {
      const x = 16 + r() * (W - 32), y = gy + 24 + r() * (H - 150 - gy);
      out.push(`l ${f(x)} ${f(y)} ${f(x)} ${f(y - 10)}`, ...window.ART.petals(x, y - 12, 3.8, 3, [cols[i % cols.length]], 5, i), `=vang c ${f(x)} ${f(y - 12)} 2.6`);
    }
    const rl = rng(1402);
    for (let i = 0; i < Math.min(love, 16); i++) {
      const x = 24 + rl() * (W - 48), y = gy + 56 + rl() * (H - 180 - gy), c = f(y - 22);
      out.push(`l ${f(x)} ${f(y)} ${f(x)} ${c}`, '=oliu ' + leaf(x, y - 5, 9, 4, i % 2 ? -30 : -150),
        `=${['san', 'man', 'do'][i % 3]} M ${f(x)} ${f(y - 14)} C ${f(x - 17)} ${f(y - 25)} ${f(x - 9)} ${f(y - 39)} ${f(x)} ${f(y - 29)} C ${f(x + 9)} ${f(y - 39)} ${f(x + 17)} ${f(y - 25)} ${f(x)} ${f(y - 14)} Z`);
    }
    return out.length ? window.ART.frag(out, { stroke: .9 }) : '';
  }

  const SKY = {
    dawn: { top: '#ffbfae', bot: '#ffeccb', hill: '#72c9bb', hill2: '#35a596', ground: '#ffe485', tuft: '#e3b33a' },
    day: { top: '#93dcd4', bot: '#fdf4d2', hill: '#6fcbbd', hill2: '#2fa394', ground: '#ffe27a', tuft: '#dfb432' },
    dusk: { top: '#ff977a', bot: '#ffdc8f', hill: '#4ea79d', hill2: '#21877d', ground: '#ffd86a', tuft: '#d99a2b' },
    night: { top: '#0b2f3a', bot: '#27646c', hill: '#23626a', hill2: '#164a50', ground: '#2f7a62', tuft: '#1f5a48' },
  };

  function cloud(x, y, s) {
    return `M ${f(x - 40 * s)} ${f(y)} Q ${f(x - 46 * s)} ${f(y - 18 * s)} ${f(x - 20 * s)} ${f(y - 16 * s)} Q ${f(x - 12 * s)} ${f(y - 34 * s)} ${f(x + 8 * s)} ${f(y - 22 * s)} Q ${f(x + 34 * s)} ${f(y - 30 * s)} ${f(x + 32 * s)} ${f(y - 10 * s)} Q ${f(x + 50 * s)} ${f(y - 6 * s)} ${f(x + 40 * s)} ${f(y)} Z`;
  }

  function sky(H, gy, hour, total) {
    const phase = hour >= 5 && hour < 8 ? 'dawn' : hour >= 8 && hour < 17 ? 'day' : hour >= 17 && hour < 19 ? 'dusk' : 'night';
    const c = SKY[phase], A = window.ART;
    let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.top}"/><stop offset="1" stop-color="${c.bot}"/></linearGradient>` +
      '<radialGradient id="glow"><stop offset="0" stop-color="#fffbe0" stop-opacity=".6"/><stop offset="1" stop-color="#fffbe0" stop-opacity="0"/></radialGradient></defs>' +
      `<rect width="${W}" height="${gy + 40}" fill="url(#sky)"/>`;
    const r = rng(9);
    if (phase === 'night') {
      for (let i = 0; i < 40; i++) s += `<circle cx="${f(r() * W)}" cy="${f(r() * (gy - 20))}" r="${f(0.8 + r() * 1.4)}" fill="#fff6dd" opacity="${f(0.4 + r() * 0.6)}"/>`;
      // trăng lưỡi liềm đội mũ ngủ
      const x = W - 76, y = Math.max(96, gy - 92);
      s += A.frag([
        `=kem M ${x + 4} ${y - 26} C ${x - 40} ${y - 26} ${x - 40} ${y + 30} ${x + 6} ${y + 28} C ${x + 20} ${y + 28} ${x + 28} ${y + 20} ${x + 30} ${y + 12} C ${x - 4} ${y + 20} ${x - 10} ${y - 18} ${x + 4} ${y - 26} Z`,
        `=san M ${x - 24} ${y - 16} Q ${x - 6} ${y - 44} ${x + 24} ${y - 30} L ${x + 4} ${y - 22} Z`, `=vang c ${x + 27} ${y - 29} 6`,
        `M ${x - 19} ${y - 2} Q ${x - 14} ${y + 3} ${x - 9} ${y - 2}`, `M ${x - 18} ${y + 11} Q ${x - 14} ${y + 15} ${x - 10} ${y + 12}`, `=hong c ${x - 23} ${y + 8} 3.4`,
      ], { stroke: 1.4, grain: true, id: 'moon' });
    } else {
      const t = phase === 'day' ? (hour - 8) / 9 : phase === 'dawn' ? (hour - 5) / 6 : 1;
      const x = f(phase === 'dusk' ? W - 84 : 70 + t * (W - 140));
      const cao = phase === 'day' ? gy - 56 - Math.sin(t * Math.PI) * Math.max(0, gy - 190) : phase === 'dusk' ? gy - 134 : gy - 82;
      const y = f(Math.min(gy - 88, Math.max(176, cao)));
      const col = phase === 'dusk' ? 'cam' : 'vang';
      const rays = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 360; return `=${col} ` + leaf(x + Math.cos(a * Math.PI / 180) * 30, y + Math.sin(a * Math.PI / 180) * 30, 13, 5, a); });
      // mây vẽ trước để không bao giờ che mặt ông mặt trời
      s += A.frag(['=trang ' + cloud(72, gy - 84, .95), '=trang ' + cloud(322, gy - 62, 1.1)], { grain: true, id: 'cl' });
      s += A.frag(rays.concat([`=${col} c ${x} ${y} 26`], face(x, y - 4, 7.4, true)), { stroke: 1.3, grain: true, id: 'sun' });
    }
    s += A.frag([`=ngoc M -6 ${gy - 30} Q ${W * .17} ${gy - 86} ${W * .38} ${gy - 40} Q ${W * .55} ${gy - 4} ${W * .72} ${gy - 46} Q ${W * .88} ${gy - 76} ${W + 6} ${gy - 36} L ${W + 6} ${gy + 34} L -6 ${gy + 34} Z`], { colors: { ngoc: c.hill }, grain: true, id: 'h1' });
    s += A.frag([`=ngoc M -6 ${gy - 6} Q ${W * .22} ${gy - 46} ${W * .47} ${gy - 8} Q ${W * .72} ${gy + 18} ${W + 6} ${gy - 20} L ${W + 6} ${gy + 40} L -6 ${gy + 40} Z`], { colors: { ngoc: c.hill2 }, grain: true, id: 'h2' });
    s += A.frag([`=be M -6 ${gy + 6} Q ${W * .25} ${gy - 12} ${W * .5} ${gy + 6} Q ${W * .75} ${gy + 22} ${W + 6} ${gy} L ${W + 6} ${H + 6} L -6 ${H + 6} Z`], { colors: { be: c.ground }, grain: true, id: 'g' });
    // vài cụm cỏ lấm tấm cho mặt đất
    const tufts = [], rt = rng(17);
    for (let i = 0; i < 34; i++) {
      const x = f(rt() * W), y = f(gy + 24 + rt() * (H - gy - 40));
      tufts.push(`=be M ${f(x - 7)} ${y} L ${f(x - 5)} ${f(y - 7)} L ${f(x - 2)} ${f(y - 2)} L ${x} ${f(y - 10)} L ${f(x + 3)} ${f(y - 2)} L ${f(x + 6)} ${f(y - 7)} L ${f(x + 7)} ${y} Z`);
    }
    s += A.frag(tufts, { colors: { be: c.tuft }, wobble: 0 });
    // bướm ban ngày, đom đóm ban đêm; càng nhiều điều ghi, càng đông
    const life = Math.min(Math.floor(total / 7), 8), rl = rng(31);
    for (let i = 0; i < life; i++) {
      const x = 30 + rl() * (W - 120), y = gy + 30 + rl() * (H - 190 - gy), d = (-rl() * 8).toFixed(1), dur = (9 + rl() * 6).toFixed(1);
      if (phase === 'night') s += `<circle class="ff" cx="${f(x)}" cy="${f(y - 40)}" r="3" fill="#ffcb33" style="animation-delay:${d}s;animation-duration:${(3 + rl() * 3).toFixed(1)}s"/>`;
      else {
        const col = ['san', 'tim', 'man'][i % 3];
        s += `<g transform="translate(${f(x)} ${f(y)})"><g class="bf" style="animation-delay:${d}s;animation-duration:${dur}s"><g class="bw">` +
          A.frag([`=${col} M 0 0 Q -10 -13 -12 -4 Q -10 6 0 1 Z`, `=${col} M 0 0 Q 10 -13 12 -4 Q 10 6 0 1 Z`, 'l 0 -5 0 4'], { stroke: 1.2 }) + '</g></g></g>';
      }
    }
    return s;
  }

  // o: { H, counts, recent, hour, total, pop }
  function render(svg, o) {
    const H = o.H, L = layout(H), counts = o.counts || {}, recent = o.recent || {};
    let s = sky(H, L.gy, o.hour, o.total || 0);
    const love = counts.love || 0;
    s += wildflowers(Math.max(0, (counts.other || 0) - love), love, L.gy, H);
    ORDER.forEach((c, i) => { s += plant(c, counts[c] || 0, !!recent[c], i, L[c]); });
    svg.innerHTML = s;
    fitHits(svg);
    if (o.pop) {
      const el = svg.querySelector(`.plot[data-cat="${o.pop}"] .plant-in`);
      if (el) { el.classList.add('pop'); el.addEventListener('animationend', (e) => { if (e.animationName === 'pop') el.classList.remove('pop'); }); }
    }
  }

  window.Garden = { render, growth, W };
})();
