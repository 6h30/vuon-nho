/* Hình vẽ tay của Vườn Nhỏ: bảng màu, biểu tượng và vài tranh nhỏ. Dựng bằng draw.js (window.VE). */
(function () {
  'use strict';

  // Một bảng màu duy nhất: nước hồ xanh đậm và vàng chanh, điểm san hô.
  const PAL = {
    ngoc: '#35b7a8', xanh: '#12756f', la: '#3f9e58', oliu: '#a6c23a', vang: '#ffcb33', cam: '#ff9130',
    san: '#ff6a57', do: '#e2473c', hong: '#ff9ebd', tim: '#b39ae6', man: '#d4477e', nau: '#9a6340',
    be: '#f3d09c', kem: '#fff6dd', trang: '#ffffff', xam: '#c4d2d1', den: '#163a38',
  };
  const INK = '#163a38';

  // Trả về phần ruột SVG (không có thẻ <svg>) để ghép thẳng vào khu vườn.
  function frag(cmds, o) {
    o = o || {};
    const s = window.VE.toSVG({ cmds: cmds }, {
      colors: o.colors ? Object.assign({}, PAL, o.colors) : PAL, ink: o.ink || INK, grain: !!o.grain, id: o.id || 'vn',
      wobble: o.wobble == null ? 1 : o.wobble, stroke: o.stroke || 1,
    });
    return s.slice(s.indexOf('>') + 1, -6);
  }
  const svg = (cmds, cls, box, o) =>
    `<svg class="${cls}" viewBox="${box || '-2 -2 104 104'}" aria-hidden="true">${frag(cmds, o)}</svg>`;

  /* ---------- biểu tượng tám loại việc (khung 100×100) ---------- */
  const petals = (cx, cy, d, r, colors, n, turn) => Array.from({ length: n }, (_, i) => {
    const a = (turn || 0) + (i / n) * Math.PI * 2;
    return `=${colors[i % colors.length]} c ${(cx + Math.cos(a) * d).toFixed(1)} ${(cy + Math.sin(a) * d).toFixed(1)} ${r}`;
  });

  const ICONS = {
    // bông hoa mỉm cười
    thanks: [...petals(50, 50, 27, 18, ['san'], 6, 0.5), '=vang c 50 50 23',
      'M 38 48 Q 42 53 46 48', 'M 55 48 Q 59 53 63 48', 'M 44 58 Q 50 65 57 58'],
    // quả táo ngủ ngon, có lá
    help: ['=san M 50 30 C 68 16 93 30 90 56 C 87 82 68 96 50 86 C 32 96 13 82 10 56 C 7 30 32 16 50 30 Z',
      '=nau M 47 30 Q 46 18 52 8 L 58 11 Q 53 20 54 30 Z', '=la M 56 18 Q 68 2 84 10 Q 74 28 56 18 Z',
      'M 28 55 Q 34 61 40 55', 'M 60 55 Q 66 61 72 55', 'M 43 69 Q 50 75 57 69', '=hong c 24 66 6', '=hong c 76 66 6'],
    // gấu trúc nhắm mắt thở
    calm: ['=den c 24 26 15', '=den c 76 26 15', '=kem e 50 55 40 36', 'e 50 55 40 36',
      '=den e 33 50 11 13 30', '=den e 67 50 11 13 -30',
      '=kem M 27 49 Q 33 57 40 49 Q 33 53 27 49 Z', '=kem M 60 49 Q 67 57 73 49 Q 67 53 60 49 Z',
      '=den e 50 67 7 5', 'M 42 76 Q 46 80 50 75 Q 54 80 58 76'],
    // cây xỏ giày đi bộ
    move: ['=nau M 40 56 L 48 56 L 40 82 L 33 80 Z', '=nau M 53 56 L 61 56 L 69 80 L 62 83 Z',
      '=san M 22 80 Q 26 74 36 78 L 42 82 Q 41 90 32 90 L 22 90 Q 17 86 22 80 Z',
      '=san M 62 80 Q 68 75 74 78 L 84 81 Q 88 90 80 90 L 66 90 Q 59 86 62 80 Z',
      '=xanh M 20 40 Q 10 24 30 20 Q 34 4 52 10 Q 74 4 76 22 Q 94 28 82 44 Q 90 62 66 60 Q 50 72 36 60 Q 12 62 20 40 Z',
      '=vang M 22 25 Q 50 12 78 25 L 80 32 Q 50 20 20 32 Z',
      'M 36 42 Q 40 47 44 42', 'M 58 42 Q 62 47 66 42', 'M 45 51 Q 51 57 57 51'],
    // cây thông cắm cờ
    hard: ['=nau r 44 82 12 14 2', '=xanh M 12 84 Q 30 74 50 44 Q 70 74 88 84 Q 50 94 12 84 Z',
      '=la M 20 62 Q 36 52 50 24 Q 64 52 80 62 Q 50 72 20 62 Z', 'l 50 25 50 4', '=san M 50 4 L 74 11 L 50 19 Z',
      'd 43 76 2.4', 'd 57 76 2.4', 'l 38 70 46 73', 'l 62 70 54 73'],
    // mèo cuộn tròn
    self: ['=tim e 50 66 40 26', '=tim M 18 58 L 15 28 L 36 44 Z', '=tim M 44 42 L 62 27 L 63 52 Z',
      '=tim e 39 55 27 22', 'M 24 54 Q 29 59 34 54', 'M 44 54 Q 49 59 54 54', '=den M 36 62 L 42 62 L 39 66 Z',
      'M 33 68 Q 36 72 39 67 Q 42 72 45 68', '=man M 90 66 C 98 90 66 100 44 90 C 40 84 48 80 56 82 C 72 86 84 80 80 68 Z',
      'M 72 14 L 82 14 L 72 24 L 82 24', 'M 87 28 L 93 28 L 87 34 L 93 34'],
    // mầm non vừa thức dậy
    ordinary: ['=nau M 12 90 Q 50 70 88 90 Z', '=la M 50 52 Q 28 58 12 34 Q 40 24 50 52 Z', '=oliu M 50 48 Q 58 16 90 16 Q 88 46 50 48 Z',
      '=la M 47 46 L 53 46 L 53 80 L 47 80 Z', '=be e 50 76 19 15', 'M 40 74 Q 43 78 46 74', 'M 54 74 Q 57 78 60 74', 'M 46 82 Q 50 85 54 82'],
    // ngôi sao nhỏ nháy mắt
    other: ['=vang M 50 6 L 63 34 L 94 38 L 71 59 L 78 91 L 50 75 L 22 91 L 29 59 L 6 38 L 37 34 Z',
      'M 36 52 Q 40 57 44 52', 'd 60 52 3.4', 'M 41 63 Q 50 72 59 63', '=san c 30 62 5', '=san c 70 62 5'],
  };

  const cache = {};
  function icon(name) {
    return cache[name] || (cache[name] = svg(ICONS[name], 'art', '-2 -2 104 104', { stroke: 2.2, wobble: .7 }));
  }

  /* ---------- tranh nhỏ ---------- */
  const PICS = {
    // hạt giống có mặt: dùng cho nút gieo và hạt đang kéo
    seed: ['=oliu M 50 24 Q 36 26 24 8 Q 46 -1 50 24 Z', '=la M 50 24 Q 56 2 78 6 Q 74 28 50 24 Z',
      '=kem M 50 20 C 74 34 88 54 82 72 C 74 96 26 96 18 72 C 12 54 26 34 50 20 Z',
      'M 33 62 Q 39 69 45 62', 'M 55 62 Q 61 69 67 62', 'M 43 75 Q 50 82 57 75', '=hong c 29 73 6', '=hong c 71 73 6'],
    // sổ mở có mầm mọc ra
    journal: ['=xanh M 4 56 L 50 66 L 96 56 L 96 90 L 50 99 L 4 90 Z', '=kem M 9 52 Q 30 46 50 60 L 50 93 Q 30 80 9 84 Z',
      '=kem M 91 52 Q 70 46 50 60 L 50 93 Q 70 80 91 84 Z', 'l 17 62 41 69', 'l 17 70 36 75', 'l 59 69 83 62',
      '=la M 48 60 L 48 28 L 52 28 L 52 60 Z', '=la M 50 34 Q 28 38 22 16 Q 46 12 50 34 Z', '=oliu M 50 28 Q 54 4 80 6 Q 76 30 50 28 Z'],
    // ốc sên che lá trong mưa
    rain: ['=ngoc M 14 14 Q 18 22 14 25 Q 10 22 14 14 Z', '=ngoc M 88 20 Q 92 28 88 31 Q 84 28 88 20 Z', '=ngoc M 78 2 Q 82 10 78 13 Q 74 10 78 2 Z',
      '=ngoc M 30 2 Q 34 10 30 13 Q 26 10 30 2 Z', '=ngoc M 93 56 Q 97 64 93 67 Q 89 64 93 56 Z', '=ngoc M 8 48 Q 12 56 8 59 Q 4 56 8 48 Z',
      '=la M 12 38 Q 40 2 86 28 Q 70 30 66 40 Q 46 28 12 38 Z', 'M 14 37 Q 46 20 84 28',
      '=be M 16 86 Q 16 74 28 72 Q 30 56 40 56 Q 48 58 44 72 L 84 82 Q 90 92 76 92 L 24 92 Q 16 92 16 86 Z',
      '=cam c 62 70 19', 'M 62 70 Q 70 68 68 76 Q 62 84 54 76 Q 48 64 60 58 Q 74 54 78 68',
      'l 40 56 52 36', 'M 26 68 Q 30 73 34 68', 'M 28 82 Q 33 85 38 81', 'l 6 93 94 93'],
    // lọ đom đóm: những điều được giữ lại
    jar: ['=xam M 26 28 Q 14 40 16 62 Q 16 92 34 92 L 66 92 Q 84 92 84 62 Q 86 40 74 28 Z', '=nau r 26 14 48 15 4',
      '=vang c 34 74 7', '=vang c 61 80 6', '=vang c 56 54 8', '=vang c 70 66 4', '=vang c 37 46 4.5',
      'M 30 74 Q 33 77 36 74', 'M 52 54 Q 55 57 58 54', 'M 60 54 Q 62 56 63 53', 'M 25 44 Q 21 56 23 68',
      'l 8 20 14 26', 'l 92 20 86 26', 'l 50 2 50 8'],
  };
  Object.assign(PICS, {
    // trái tim biết cười: lời yêu thương
    love: ['=san M 50 90 C 4 60 2 22 28 14 C 40 10 48 18 50 28 C 52 18 60 10 72 14 C 98 22 96 60 50 90 Z',
      'M 30 44 Q 35 50 40 44', 'M 60 44 Q 65 50 70 44', 'M 42 57 Q 50 66 58 57', '=hong c 23 56 6', '=hong c 77 56 6',
      '=vang M 82 2 Q 85 9 92 12 Q 85 15 82 22 Q 79 15 72 12 Q 79 9 82 2 Z'],
    // phong thư bay đi: chia sẻ
    send: ['=vang M 26 30 L 92 26 L 94 72 L 29 76 Z', '=kem M 26 30 L 61 56 L 92 26 Z', 'l 26 30 61 56', 'l 92 26 61 56',
      '=san M 61 64 C 50 56 50 46 56 45 C 59 45 61 47 61 49 C 61 47 64 44 67 45 C 72 47 71 56 61 64 Z', 'l 6 44 19 43', 'l 3 57 20 56', 'l 10 70 21 69'],
  });
  const picCache = {};
  function pic(name, cls) {
    const k = name + (cls || '');
    return picCache[k] || (picCache[k] = svg(PICS[name], cls || 'art', '-2 -2 104 104', { stroke: 1.8, wobble: .8 }));
  }

  window.ART = { PAL: PAL, INK: INK, frag: frag, icon: icon, pic: pic, petals: petals, ICONS: ICONS, PICS: PICS };
})();
