(function () {
  'use strict';

  const LS = 'vuonnho.v1', LS_LANG = 'vuonnho.lang';
  const CATS = ['thanks', 'help', 'calm', 'move', 'hard', 'self', 'ordinary', 'other'];
  const ICON = { thanks: '🌸', help: '🍎', calm: '🎋', move: '🌳', hard: '🌲', self: '💜', ordinary: '🌱', other: '🌼' };
  const COLOR = { thanks: '#e76f91', help: '#e4572e', calm: '#7fb069', move: '#6b8e3d', hard: '#2c6e49', self: '#8e6bbf', ordinary: '#a3c585', other: '#f2b134' };
  const DAY = 86400000;

  /* ===================== NỘI DUNG SONG NGỮ ===================== */
  const D = {
    vi: {
      'app.title': 'Vườn Nhỏ', 'app.sub': 'Mỗi việc nhỏ bạn làm, vườn đều nhớ giúp.',
      'nav.garden': 'Khu vườn', 'nav.journal': 'Sổ vườn', 'nav.review': 'Nhìn lại',
      'btn.add': 'Ghi nhận hôm nay', 'btn.heavy': 'Hôm nay mình thấy nặng nề',
      'add.title': 'Hôm nay có điều gì đáng nhớ?', 'add.note': 'Thêm một dòng nếu bạn muốn (không bắt buộc)',
      'add.today': 'Hôm nay', 'add.yesterday': 'Hôm qua', 'add.cancel': 'Để sau', 'add.save': 'Gieo vào vườn',
      'reply.ok': 'Xem vườn',
      'heavy.title': 'Ngày nặng nề cũng là một ngày bạn đã đi qua.', 'heavy.close': 'Đóng', 'heavy.add': 'Ghi lại: hôm nay mình vẫn có mặt',
      'heavy.body': 'Bạn không cần làm điều gì to tát. Hôm nay bạn vẫn đang ở đây, và vườn nhớ giúp bạn điều này:',
      'heavy.none': 'Bạn không cần làm điều gì to tát. Hôm nay bạn vẫn đang ở đây, thế là đủ để gieo hạt giống đầu tiên.',
      'set.title': 'Cài đặt', 'set.privacy': 'Mọi thứ nằm trong trình duyệt trên máy này. Hãy sao lưu thỉnh thoảng để không mất vườn khi đổi máy.',
      'set.export': 'Sao lưu (tải file)', 'set.import': 'Khôi phục từ file', 'set.reset': 'Xoá toàn bộ vườn', 'set.close': 'Xong',
      'set.exported': 'Đã tải file sao lưu.', 'set.imported': 'Đã khôi phục {n} điều mới vào vườn.', 'set.badfile': 'File này không đọc được. Bạn kiểm tra lại giúp nhé.',
      'set.confirmReset': 'Xoá toàn bộ vườn? Việc này không hoàn lại được. Bạn nên sao lưu trước.', 'set.resetDone': 'Vườn đã được dọn sạch.',
      'foot': 'Dữ liệu chỉ nằm trên máy bạn, không gửi đi đâu.',
      'rv.p7': '7 ngày', 'rv.p30': '30 ngày', 'rv.p365': 'Năm nay',
      'g.empty': 'Khu vườn đang chờ hạt giống đầu tiên. Khi có điều gì đáng nhớ, dù nhỏ đến đâu, bạn cứ gieo vào đây.',
      'g.evening': 'Một ngày sắp khép lại. Hôm nay có điều gì bạn muốn nhớ không?',
      'g.idle': 'Chào bạn. Vườn vẫn ở đây, bạn cứ thong thả.',
      'g.today': 'Hôm nay vườn đã có thêm {n} điều.',
      'total': 'Vườn đã nhớ {n} điều bạn làm, từ {d}.',
      'today': 'Hôm nay', 'yesterday': 'Hôm qua',
      'rc.lbl': 'Điều bạn đã làm',
      'rc.again': 'Xem điều khác',
      'rc.main': '{ago}, bạn đã {phrase}{note}.',
      'rc.since': ' Từ đó đến nay, bạn đã làm thêm {k} lần như thế.',
      'pi.count': '{n} lần ghi nhận', 'pi.age': 'Cây này đã {d} ngày tuổi.', 'pi.age0': 'Cây này mới được trồng hôm nay.',
      'pi.last': 'Lần gần nhất: {ago}', 'pi.add': 'Thêm một lần', 'pi.empty': 'Đất đang chờ hạt. Chạm vào để gieo.',
      'j.empty': 'Sổ vườn còn trống. Điều đầu tiên sẽ nằm ở đây.',
      'j.del': 'Xoá điều này khỏi vườn?',
      'rv.empty': 'Chưa có điều nào trong khoảng này. Không sao, vườn vẫn đợi.',
      'rv.sum': 'Trong {p}, bạn đã ghi {n} điều, rải ra {d} ngày khác nhau.',
      'rv.sum.7': '7 ngày qua', 'rv.sum.30': '30 ngày qua', 'rv.sum.365': 'năm nay',
      'rv.trait': 'Quãng thời gian này, điều nổi bật nhất ở bạn là {t}.',
      'rv.heat': '12 tuần gần đây. Ô càng đậm là ngày càng nhiều điều được ghi.',
      'ago.0': 'hôm nay', 'ago.1': 'hôm qua', 'ago.d': '{n} ngày trước', 'ago.w': '{n} tuần trước', 'ago.m': '{n} tháng trước', 'ago.y': '{n} năm trước',
      'ml.total.1': 'Điều đầu tiên đã nằm trong vườn.',
      'ml.total.50': 'Năm mươi điều rồi. Vườn bắt đầu có hình có dáng.',
      'ml.total.100': 'Một trăm điều bạn làm đã được giữ lại.',
      'ml.total.365': '365 điều, bằng đúng số ngày của một năm.',
      'ml.total.1000': 'Một nghìn điều. Đây là một cánh rừng nhỏ.'
    },
    en: {
      'app.title': 'Little Garden', 'app.sub': 'Every small thing you do, the garden remembers for you.',
      'nav.garden': 'Garden', 'nav.journal': 'Journal', 'nav.review': 'Look back',
      'btn.add': 'Record today', 'btn.heavy': 'Today feels heavy',
      'add.title': 'Is there something worth remembering today?', 'add.note': 'Add a line if you like (optional)',
      'add.today': 'Today', 'add.yesterday': 'Yesterday', 'add.cancel': 'Later', 'add.save': 'Plant it',
      'reply.ok': 'See the garden',
      'heavy.title': 'A heavy day is still a day you got through.', 'heavy.close': 'Close', 'heavy.add': 'Note it: I still showed up today',
      'heavy.body': 'You don’t have to do anything big. You’re still here today, and the garden remembers this for you:',
      'heavy.none': 'You don’t have to do anything big. You’re still here today, and that is enough to plant the very first seed.',
      'set.title': 'Settings', 'set.privacy': 'Everything stays in this browser on this device. Back up now and then so you don’t lose the garden when you switch devices.',
      'set.export': 'Back up (download file)', 'set.import': 'Restore from file', 'set.reset': 'Clear the whole garden', 'set.close': 'Done',
      'set.exported': 'Backup file downloaded.', 'set.imported': 'Restored {n} new things into the garden.', 'set.badfile': 'That file couldn’t be read. Please check it.',
      'set.confirmReset': 'Clear the whole garden? This can’t be undone. You may want to back up first.', 'set.resetDone': 'The garden has been cleared.',
      'foot': 'Your data stays on your device and goes nowhere else.',
      'rv.p7': '7 days', 'rv.p30': '30 days', 'rv.p365': 'This year',
      'g.empty': 'The garden is waiting for its first seed. When something is worth remembering, however small, plant it here.',
      'g.evening': 'The day is closing. Is there something you’d like to remember from it?',
      'g.idle': 'Hello. The garden is still here, no rush.',
      'g.today': 'The garden has {n} new {things} today.',
      'total': 'The garden remembers {n} {things} you did, since {d}.',
      'today': 'Today', 'yesterday': 'Yesterday',
      'rc.lbl': 'Something you did',
      'rc.again': 'Show another',
      'rc.main': '{ago}, you {phrase}{note}.',
      'rc.since': ' Since then, you’ve done the same {k} more times.',
      'pi.count': '{n} entries', 'pi.age': 'This plant is {d} days old.', 'pi.age0': 'This plant was planted today.',
      'pi.last': 'Most recent: {ago}', 'pi.add': 'Add one more', 'pi.empty': 'The soil is waiting for a seed. Tap to plant one.',
      'j.empty': 'The journal is empty. The first thing will live here.',
      'j.del': 'Remove this from the garden?',
      'rv.empty': 'Nothing in this stretch yet. That’s fine, the garden will wait.',
      'rv.sum': 'In {p}, you recorded {n} {things} across {d} different days.',
      'rv.sum.7': 'the last 7 days', 'rv.sum.30': 'the last 30 days', 'rv.sum.365': 'this year',
      'rv.trait': 'Over this stretch, what stands out most about you is {t}.',
      'rv.heat': 'The last 12 weeks. Darker squares are days with more recorded.',
      'ago.0': 'today', 'ago.1': 'yesterday', 'ago.d': '{n} days ago', 'ago.w': '{n} weeks ago', 'ago.m': '{n} months ago', 'ago.y': '{n} years ago',
      'ml.total.1': 'The first one now lives in the garden.',
      'ml.total.50': 'Fifty things. The garden is taking shape.',
      'ml.total.100': 'A hundred things you did, kept safe.',
      'ml.total.365': '365 of them, as many as days in a year.',
      'ml.total.1000': 'A thousand things. This is a small forest.'
    }
  };

  const CAT = {
    vi: {
      thanks: { nm: 'Được cảm ơn', ht: 'Đồng nghiệp, bạn bè, người lạ', plant: 'Hoa cảm ơn', phrase: 'được cảm ơn', trait: 'những đóng góp được người khác nhìn thấy' },
      help: { nm: 'Giúp một người', ht: 'Dù chỉ là việc rất nhỏ', plant: 'Cây quả tử tế', phrase: 'giúp một người', trait: 'sự tử tế' },
      calm: { nm: 'Kìm được cơn giận', ht: 'Bạn dừng lại trước khi nói hay làm', plant: 'Bụi tre', phrase: 'kìm được cơn giận', trait: 'sự kiên nhẫn' },
      move: { nm: 'Vận động', ht: 'Đi bộ, tập luyện, đứng dậy vươn vai', plant: 'Cây sồi', phrase: 'vận động cơ thể', trait: 'sự bền bỉ' },
      hard: { nm: 'Làm việc khó', ht: 'Việc bạn vẫn hay né', plant: 'Cây thông', phrase: 'làm một việc khó', trait: 'lòng can đảm' },
      self: { nm: 'Tử tế với mình', ht: 'Nghỉ ngơi, tha thứ cho mình', plant: 'Luống oải hương', phrase: 'tử tế với chính mình', trait: 'sự dịu dàng với chính mình' },
      ordinary: { nm: 'Vẫn có mặt', ht: 'Một ngày không có gì to tát', plant: 'Thảm cỏ', phrase: 'vẫn có mặt giữa một ngày bình thường', trait: 'sự kiên trì có mặt mỗi ngày' },
      other: { nm: 'Điều khác', ht: 'Điều gì cũng được', plant: 'Hoa dại', phrase: 'ghi lại một điều', trait: 'sự để ý đến những điều nhỏ' }
    },
    en: {
      thanks: { nm: 'Was thanked', ht: 'A colleague, a friend, a stranger', plant: 'Thank-you flowers', phrase: 'were thanked', trait: 'being appreciated by the people around you' },
      help: { nm: 'Helped someone', ht: 'Even something very small', plant: 'Kindness tree', phrase: 'helped someone', trait: 'kindness' },
      calm: { nm: 'Held back anger', ht: 'You paused before speaking or acting', plant: 'Bamboo grove', phrase: 'held back your anger', trait: 'patience' },
      move: { nm: 'Moved my body', ht: 'A walk, a workout, a stretch', plant: 'Oak tree', phrase: 'moved your body', trait: 'perseverance' },
      hard: { nm: 'Did something hard', ht: 'Something you usually dodge', plant: 'Pine tree', phrase: 'did something hard', trait: 'courage' },
      self: { nm: 'Kind to myself', ht: 'Rest, forgiving yourself', plant: 'Lavender patch', phrase: 'were kind to yourself', trait: 'gentleness with yourself' },
      ordinary: { nm: 'Showed up', ht: 'An ordinary, uneventful day', plant: 'Meadow grass', phrase: 'showed up on an ordinary day', trait: 'the steadiness of showing up' },
      other: { nm: 'Something else', ht: 'Anything at all', plant: 'Wildflowers', phrase: 'noted something', trait: 'noticing the small things' }
    }
  };

  // Lời đáp: ngắn, cụ thể, không sáo
  const REPLY = {
    vi: {
      thanks: ['Có người thấy được việc bạn làm, và còn nói ra thành lời. Điều ấy xứng đáng được giữ lại.', 'Một lời cảm ơn nhỏ thôi, nhưng nghĩa là công sức của bạn đã chạm tới một người.', 'Hoa cảm ơn thêm một nụ. Việc bạn làm đã có ích với ai đó.'],
      help: ['Hôm nay có một người nhẹ gánh hơn một chút, nhờ bạn.', 'Giúp người khi chẳng ai bắt buộc thì khó mà làm cho có. Cây đã nhận điều ấy.', 'Việc nhỏ thôi, nhưng người được giúp sẽ nhớ.'],
      calm: ['Kìm được cơn giận không dễ chút nào. Bụi tre vừa mọc thêm một đốt.', 'Có lúc im lặng cần nhiều sức hơn nói ra. Hôm nay bạn đã có sức ấy.', 'Cơn nóng đã qua, và bạn vẫn là người bạn muốn làm.'],
      move: ['Cơ thể nhớ những buổi như thế này. Cây sồi thêm một vòng gỗ.', 'Không ai thấy, nhưng bạn đã đứng dậy và làm. Thế là đủ.', 'Đều đặn quan trọng hơn dữ dội. Lại thêm một ngày đều đặn.'],
      hard: ['Việc khó thì ai cũng muốn né. Hôm nay bạn đã bước vào.', 'Cây thông cao thêm một tầng. Việc khó như thế mà bạn vẫn làm.', 'Xong hay chưa xong, bạn đã bắt đầu, và bắt đầu là phần nặng nhất.'],
      self: ['Dịu dàng với chính mình cũng là một việc phải học. Hôm nay bạn đã học thêm một bài.', 'Bạn xứng đáng được đối xử như cách bạn đối xử với người khác.', 'Thêm một khóm oải hương, thơm nhẹ nhàng.'],
      ordinary: ['Dậy, đi làm, về nhà. Ngày nào cũng làm được như thế, nghe thì thường mà không hề nhỏ.', 'Có những ngày chỉ cần có mặt thôi. Hôm nay bạn đã có mặt.', 'Cỏ không ồn ào, nhưng nhờ cỏ mà vườn xanh.'],
      other: ['Chỉ bạn biết điều này nặng bao nhiêu. Vườn sẽ nhớ giúp bạn.', 'Một đóa hoa dại mới, mọc lên đúng chỗ nó muốn.']
    },
    en: {
      thanks: ['Someone saw what you did, and said so out loud. That deserves a place here.', 'A small thank-you, but it means your effort reached another person.', 'One more bud on the flowers. What you do matters to someone.'],
      help: ['Someone’s day got a little lighter because of you.', 'Helping when no one required it is hard to fake. The tree took note.', 'A small thing, but the person you helped will remember it.'],
      calm: ['Holding back anger is not easy. The bamboo grew another joint.', 'Sometimes staying quiet takes more strength than speaking. You had it today.', 'The heat passed, and you are still who you want to be.'],
      move: ['Your body remembers sessions like this. The oak added another ring.', 'No one saw it, but you got up and did it. That’s enough.', 'Steady beats intense. One more steady day.'],
      hard: ['Everyone wants to dodge the hard things. Today you stepped in.', 'The pine grew another tier. It was hard and you did it anyway.', 'Finished or not, you started, and starting is the heaviest part.'],
      self: ['Being gentle with yourself is a skill too. You practised it today.', 'You deserve the same kindness you give other people.', 'One more patch of lavender, softly fragrant.'],
      ordinary: ['Get up, go to work, come home. Doing that day after day sounds ordinary and isn’t small.', 'Some days, showing up is the whole job. You showed up.', 'Grass is never loud, yet it’s what makes a garden green.'],
      other: ['Only you know how much this weighed. The garden will remember it for you.', 'A new wildflower, growing exactly where it wanted to.']
    }
  };

  const MILE = {
    vi: {
      1: (p) => `Hạt giống đầu tiên của ${p.toLowerCase()} đã nằm trong đất.`,
      10: (p) => `Lần thứ 10. ${p} giờ đã là một phần của khu vườn.`,
      30: () => 'Ba mươi lần rồi. Chuyện này không còn là tình cờ, nó là con người bạn.',
      100: (p) => `Một trăm lần. Bạn hãy nhìn ${p.toLowerCase()} mà xem.`,
      365: () => 'Ba trăm sáu mươi lăm lần, đúng bằng số ngày của một năm.'
    },
    en: {
      1: (p) => `The first seed of the ${p.toLowerCase()} is in the soil.`,
      10: (p) => `The 10th time. The ${p.toLowerCase()} is now part of the garden.`,
      30: () => 'Thirty times. This isn’t chance any more; it’s who you are.',
      100: (p) => `A hundred times. Just look at the ${p.toLowerCase()}.`,
      365: () => 'Three hundred and sixty-five times, as many as days in a year.'
    }
  };

  const STAGES = [
    [0, { vi: 'đất đang chờ hạt', en: 'soil waiting for a seed' }],
    [1, { vi: 'một hạt giống', en: 'a single seed' }],
    [2, { vi: 'mầm non', en: 'a young sprout' }],
    [4, { vi: 'cây con', en: 'a young plant' }],
    [10, { vi: 'đang lớn', en: 'growing well' }],
    [25, { vi: 'vững vàng', en: 'sturdy' }],
    [60, { vi: 'lâu năm, tán rộng', en: 'old and wide' }]
  ];

  /* ===================== TRẠNG THÁI ===================== */
  let lang = localStorage.getItem(LS_LANG) || ((navigator.language || 'vi').toLowerCase().startsWith('vi') ? 'vi' : 'en');
  let entries = [];
  let view = 'garden', period = 30, pop = null, lastReply = {}, recallId = null, pickedCat = null, pickedDay = 0;

  try { const raw = JSON.parse(localStorage.getItem(LS) || '[]'); if (Array.isArray(raw)) entries = raw.filter(valid); } catch (e) { entries = []; }
  function valid(e) { return e && typeof e.id === 'string' && CATS.includes(e.cat) && typeof e.ts === 'number'; }
  function save() { try { localStorage.setItem(LS, JSON.stringify(entries)); } catch (e) { /* đầy bộ nhớ */ } }

  /* ===================== TIỆN ÍCH ===================== */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function t(k, v) {
    let s = (D[lang] && D[lang][k]) || D.vi[k] || k;
    if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]);
    return s;
  }
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const startOfDay = (ts) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const dayDiff = (ts) => Math.round((startOfDay(Date.now()) - startOfDay(ts)) / DAY);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const catText = (c) => CAT[lang][c];
  const locale = () => (lang === 'vi' ? 'vi-VN' : 'en-US');

  function ago(ts) {
    const d = dayDiff(ts);
    if (d <= 0) return t('ago.0');
    if (d === 1) return t('ago.1');
    if (d < 7) return t('ago.d', { n: d });
    if (d < 30) return t('ago.w', { n: Math.floor(d / 7) });
    if (d < 365) return t('ago.m', { n: Math.floor(d / 30) });
    return t('ago.y', { n: Math.floor(d / 365) });
  }
  function things(n) { return lang === 'en' ? (n === 1 ? 'thing' : 'things') : ''; }
  function counts() { const c = {}; CATS.forEach((k) => (c[k] = 0)); entries.forEach((e) => c[e.cat]++); return c; }
  function stage(n) { let s = STAGES[0][1]; for (const [m, name] of STAGES) if (n >= m) s = name; return s[lang]; }

  /* ===================== NGÔN NGỮ ===================== */
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $('#btnLang').textContent = lang === 'vi' ? 'VI' : 'EN';
    $('#garden').setAttribute('aria-label', t('app.title'));
    document.title = lang === 'vi' ? 'Vườn Nhỏ · Little Garden' : 'Little Garden · Vườn Nhỏ';
    buildCatGrid();
  }

  /* ===================== KHU VƯỜN ===================== */
  function renderGarden() {
    const c = counts(), total = entries.length, hour = new Date().getHours();
    const recent = {};
    entries.forEach((e) => { if (Date.now() - e.ts < DAY) recent[e.cat] = true; });
    Garden.render($('#garden'), { counts: c, recent, hour, total, pop });
    pop = null;

    const todayN = entries.filter((e) => dayDiff(e.ts) === 0).length;
    let g;
    if (!total) g = t('g.empty');
    else if (todayN) g = t('g.today', { n: todayN, things: things(todayN) });
    else if (hour >= 18) g = t('g.evening');
    else g = t('g.idle');
    $('#greeting').textContent = g;

    if (total) {
      const first = Math.min(...entries.map((e) => e.ts));
      const d = new Date(first).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
      $('#total').textContent = t('total', { n: total, d, things: things(total) });
    } else $('#total').textContent = '';

    $('#chips').innerHTML = CATS.map((k) => `<button class="chip" data-cat="${k}">${ICON[k]} ${esc(catText(k).nm)} <b>${c[k]}</b></button>`).join('');
  }

  function showPlant(cat) {
    const c = counts()[cat], info = catText(cat), box = $('#plantInfo');
    const mine = entries.filter((e) => e.cat === cat).sort((a, b) => b.ts - a.ts);
    let h = `<h3>${ICON[cat]} ${esc(info.plant)}</h3>`;
    if (!c) h += `<p>${esc(t('pi.empty'))}</p>`;
    else {
      const first = mine[mine.length - 1], age = dayDiff(first.ts);
      h += `<p>${esc(t('pi.count', { n: c }))} · ${esc(stage(c))}</p>`;
      h += `<p>${esc(age > 0 ? t('pi.age', { d: age }) : t('pi.age0'))}</p>`;
      h += `<p>${esc(t('pi.last', { ago: ago(mine[0].ts) }))}</p>`;
      const withNote = mine.find((e) => e.note);
      if (withNote) h += `<p class="quote">“${esc(withNote.note)}”</p>`;
    }
    h += `<div class="row" style="justify-content:flex-start"><button class="ghost" data-add="${cat}">${esc(t('pi.add'))}</button></div>`;
    box.innerHTML = h; box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ===================== NHẮC LẠI ===================== */
  function recallText(e) {
    const info = catText(e.cat), later = entries.filter((x) => x.cat === e.cat && x.ts > e.ts).length;
    const note = e.note ? (lang === 'vi' ? `: “${e.note}”` : `: “${e.note}”`) : '';
    let s = t('rc.main', { ago: cap(ago(e.ts)), phrase: info.phrase, note });
    if (later > 0) s += t('rc.since', { k: later });
    return s;
  }
  function recallPool() {
    const sod = startOfDay(Date.now());
    const old = entries.filter((e) => e.ts < sod);
    const richer = old.filter((e) => e.note && sod - e.ts > 5 * DAY);
    return richer.length ? richer : (old.length ? old : []);
  }
  function renderRecall(again) {
    const box = $('#recall'), pool = recallPool();
    if (!pool.length) { box.hidden = true; return; }
    let e = pool.find((x) => x.id === recallId);
    if (!e || again) { const others = pool.filter((x) => x.id !== recallId); e = pick(others.length ? others : pool); recallId = e.id; }
    box.innerHTML = `<div class="lbl">${esc(t('rc.lbl'))}</div><p>${esc(recallText(e))}</p><button id="recallAgain">${esc(t('rc.again'))}</button>`;
    box.hidden = false;
  }

  /* ===================== GHI NHẬN ===================== */
  function buildCatGrid() {
    $('#catGrid').innerHTML = CATS.map((k) => `<button type="button" class="cat${pickedCat === k ? ' on' : ''}" data-cat="${k}"><span class="ico">${ICON[k]}</span><span><span class="nm">${esc(catText(k).nm)}</span><br><span class="ht">${esc(catText(k).ht)}</span></span></button>`).join('');
  }
  function openAdd(cat) {
    pickedCat = cat || null; pickedDay = 0;
    $('#note').value = '';
    $$('#when button').forEach((b) => b.classList.toggle('on', b.dataset.d === '0'));
    buildCatGrid(); $('#addSave').disabled = !pickedCat;
    $('#dlgAdd').showModal();
    if (pickedCat) setTimeout(() => $('#note').focus(), 50);
  }
  function addEntry(cat, note, daysAgo) {
    const ts = Date.now() - (daysAgo || 0) * DAY;
    entries.push({ id: ts.toString(36) + Math.random().toString(36).slice(2, 6), ts, cat, note: (note || '').trim() });
    save();
    const n = counts()[cat], total = entries.length, info = catText(cat);
    const pool = REPLY[lang][cat];
    let msg; do { msg = pick(pool); } while (pool.length > 1 && msg === lastReply[cat]);
    lastReply[cat] = msg;
    const mile = [];
    const mf = MILE[lang][n]; if (mf) mile.push(mf(info.plant));
    const tm = D[lang]['ml.total.' + total]; if (tm) mile.push(tm);
    pop = cat; recallId = null;
    renderAll();
    $('#replyIco').textContent = ICON[cat];
    $('#replyMsg').textContent = msg;
    $('#replyMile').textContent = mile.join(' ');
    $('#dlgReply').showModal();
  }

  /* ===================== NGÀY NẶNG NỀ ===================== */
  function openHeavy() {
    const pool = entries.length ? (recallPool().length ? recallPool() : entries.slice()) : [];
    if (pool.length) {
      const e = pick(pool);
      $('#heavyBody').textContent = t('heavy.body');
      $('#heavyRecall').textContent = recallText(e);
    } else {
      $('#heavyBody').textContent = t('heavy.none');
      $('#heavyRecall').textContent = '';
    }
    $('#dlgHeavy').showModal();
  }

  /* ===================== SỔ VƯỜN ===================== */
  function renderJournal() {
    const box = $('#journalList');
    if (!entries.length) { box.innerHTML = `<div class="empty">${esc(t('j.empty'))}</div>`; return; }
    const sorted = entries.slice().sort((a, b) => b.ts - a.ts);
    let h = '', cur = '';
    for (const e of sorted) {
      const k = startOfDay(e.ts);
      if (k !== cur) {
        cur = k;
        const d = dayDiff(e.ts);
        const label = d === 0 ? t('today') : d === 1 ? t('yesterday') : new Date(e.ts).toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'long', year: d > 300 ? 'numeric' : undefined });
        h += `<div class="day">${esc(label)}</div>`;
      }
      const tm = new Date(e.ts).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' });
      h += `<div class="entry"><span class="ico">${ICON[e.cat]}</span><div class="body"><div class="nm">${esc(catText(e.cat).nm)} <span class="tm">· ${tm}</span></div>${e.note ? `<div class="nt">${esc(e.note)}</div>` : ''}</div><button class="del" data-del="${e.id}" aria-label="Delete">×</button></div>`;
    }
    box.innerHTML = h;
  }

  /* ===================== NHÌN LẠI ===================== */
  function renderReview() {
    const box = $('#reviewBody');
    let from;
    if (period === 365) from = new Date(new Date().getFullYear(), 0, 1).getTime();
    else from = startOfDay(Date.now() - (period - 1) * DAY);
    const list = entries.filter((e) => e.ts >= from);
    let h = '';
    if (!list.length) h += `<div class="empty">${esc(t('rv.empty'))}</div>`;
    else {
      const days = new Set(list.map((e) => startOfDay(e.ts))).size;
      const c = {}; CATS.forEach((k) => (c[k] = 0)); list.forEach((e) => c[e.cat]++);
      const max = Math.max(...Object.values(c)), top = CATS.slice().sort((a, b) => c[b] - c[a])[0];
      const sum = t('rv.sum', { p: t('rv.sum.' + period), n: list.length, d: days, things: things(list.length) });
      h += `<div class="card"><p class="big">${esc(sum)}</p>`;
      h += CATS.filter((k) => c[k] > 0).sort((a, b) => c[b] - c[a]).map((k) => `<div class="bar"><span class="l">${ICON[k]} ${esc(catText(k).nm)}</span><span class="track"><span class="fill" style="display:block;width:${Math.max(6, (c[k] / max) * 100)}%;background:${COLOR[k]}"></span></span><span class="v">${c[k]}</span></div>`).join('');
      h += `</div><div class="card"><p class="big">${esc(t('rv.trait', { t: catText(top).trait }))}</p></div>`;
    }
    // lưới 12 tuần
    const today = startOfDay(Date.now()), dow = (new Date(today).getDay() + 6) % 7; // thứ Hai = 0
    const startGrid = today - dow * DAY - 11 * 7 * DAY, per = {};
    entries.forEach((e) => { const k = startOfDay(e.ts); per[k] = (per[k] || 0) + 1; });
    let cells = '';
    for (let i = 0; i < 84; i++) {
      const ts = startGrid + i * DAY, n = per[ts] || 0, lv = n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : 3;
      cells += `<i data-l="${lv}" class="${ts > today ? 'fut' : ''}" title="${new Date(ts).toLocaleDateString(locale())}: ${n}"></i>`;
    }
    h += `<div class="card"><div class="heat">${cells}</div><p class="muted" style="margin:10px 0 0">${esc(t('rv.heat'))}</p></div>`;
    box.innerHTML = h;
  }

  /* ===================== TỔNG HỢP ===================== */
  function renderAll() {
    renderGarden();
    renderRecall(false);
    if (view === 'journal') renderJournal();
    if (view === 'review') renderReview();
  }
  function setView(v) {
    view = v;
    $$('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.view === v));
    $$('.view').forEach((s) => s.classList.toggle('on', s.id === 'view-' + v));
    if (v === 'journal') renderJournal();
    if (v === 'review') renderReview();
    window.scrollTo({ top: 0 });
  }

  /* ===================== SỰ KIỆN ===================== */
  document.addEventListener('click', (ev) => {
    const el = ev.target;
    const tab = el.closest('.tabs button'); if (tab) return setView(tab.dataset.view);
    const plot = el.closest('#garden [data-cat]'); if (plot) return showPlant(plot.dataset.cat);
    const chip = el.closest('#chips .chip'); if (chip) return openAdd(chip.dataset.cat);
    const add = el.closest('[data-add]'); if (add) return openAdd(add.dataset.add);
    const cat = el.closest('#catGrid .cat');
    if (cat) { pickedCat = cat.dataset.cat; buildCatGrid(); $('#addSave').disabled = false; $('#note').focus(); return; }
    const when = el.closest('#when button');
    if (when) { pickedDay = +when.dataset.d; $$('#when button').forEach((b) => b.classList.toggle('on', b === when)); return; }
    const seg = el.closest('#seg button');
    if (seg) { period = +seg.dataset.p; $$('#seg button').forEach((b) => b.classList.toggle('on', b === seg)); return renderReview(); }
    const del = el.closest('[data-del]');
    if (del) { if (confirm(t('j.del'))) { entries = entries.filter((e) => e.id !== del.dataset.del); save(); renderAll(); } return; }
    if (el.closest('#recallAgain')) return renderRecall(true);
    // bấm ra ngoài hộp thoại để đóng
    if (el.tagName === 'DIALOG') el.close();
  });
  $('#btnAdd').onclick = () => openAdd(null);
  $('#btnHeavy').onclick = openHeavy;
  $('#addCancel').onclick = () => $('#dlgAdd').close();
  $('#addForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!pickedCat) return;
    const note = $('#note').value;
    $('#dlgAdd').close();
    addEntry(pickedCat, note, pickedDay);
  });
  $('#replyOk').onclick = () => { $('#dlgReply').close(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  $('#heavyClose').onclick = () => $('#dlgHeavy').close();
  $('#heavyAdd').onclick = () => { $('#dlgHeavy').close(); addEntry('ordinary', '', 0); };
  $('#btnLang').onclick = () => { lang = lang === 'vi' ? 'en' : 'vi'; localStorage.setItem(LS_LANG, lang); applyLang(); renderAll(); $('#plantInfo').hidden = true; };
  $('#btnSettings').onclick = () => { $('#setMsg').textContent = ''; $('#dlgSettings').showModal(); };
  $('#setClose').onclick = () => $('#dlgSettings').close();

  $('#btnExport').onclick = () => {
    const blob = new Blob([JSON.stringify({ app: 'vuon-nho', version: 1, entries }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'vuon-nho-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    $('#setMsg').textContent = t('set.exported');
  };
  $('#btnImport').onclick = () => $('#fileImport').click();
  $('#fileImport').onchange = (ev) => {
    const file = ev.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result), list = Array.isArray(data) ? data : data.entries;
        if (!Array.isArray(list)) throw new Error('bad');
        const have = new Set(entries.map((e) => e.id));
        let added = 0;
        list.filter(valid).forEach((e) => { if (!have.has(e.id)) { entries.push({ id: e.id, ts: e.ts, cat: e.cat, note: String(e.note || '').slice(0, 160) }); added++; } });
        save(); renderAll();
        $('#setMsg').textContent = t('set.imported', { n: added });
      } catch (e) { $('#setMsg').textContent = t('set.badfile'); }
      ev.target.value = '';
    };
    r.readAsText(file);
  };
  $('#btnReset').onclick = () => {
    if (!confirm(t('set.confirmReset'))) return;
    entries = []; save(); recallId = null; renderAll(); $('#plantInfo').hidden = true;
    $('#setMsg').textContent = t('set.resetDone');
  };

  /* ===================== KHỞI ĐỘNG ===================== */
  applyLang();
  renderAll();
  // cập nhật bầu trời theo giờ khi để app mở lâu
  setInterval(() => { if (view === 'garden' && !document.querySelector('dialog[open]')) renderGarden(); }, 15 * 60 * 1000);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
})();
