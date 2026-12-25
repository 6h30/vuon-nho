/* Nói lời yêu thương và chia sẻ ghi nhận: dựng một tấm thiệp ảnh ngay trên máy rồi gửi qua nơi người dùng chọn.
   Không có máy chủ: ảnh chỉ đi tới đúng nơi người dùng bấm gửi. */
(function () {
  'use strict';
  const VN = window.VN, ART = window.ART;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const W = 1080, H = 1350, FONT = "'Baloo 2', 'Nunito', system-ui, sans-serif";

  const T = {
    vi: {
      love: 'Nói lời yêu thương', who: 'Gửi cho ai?', name: 'Tên gọi (không bắt buộc)', words: 'Lời của bạn', hint: 'Viết vài dòng, hoặc chọn một câu gợi ý ở trên.',
      card: 'Chọn thiệp', send: 'Gửi thiệp', copy: 'Chép lời', copied: 'Đã chép lời. Bạn dán vào đâu cũng được, vườn cũng đã nhớ.', empty: 'Bạn viết vài chữ trước đã nhé.',
      share: 'Chia sẻ', garden: 'Khu vườn', one: 'Một điều', week: '7 ngày', withNote: 'Kèm ghi chú', sendImg: 'Gửi ảnh', which: 'Chọn điều muốn chia sẻ',
      noEntry: 'Vườn chưa có điều nào để chia sẻ. Bạn gieo một hạt trước nhé.', noWeek: '7 ngày qua chưa có điều nào được ghi.',
      saved: 'Đã lưu ảnh về máy. Bạn gửi ảnh ấy cho ai tuỳ ý.', fail: 'Chưa gửi được. Bạn thử lại giúp nhé.',
      gTitle: 'Khu vườn của mình', gSub: '{n} điều đã được nhớ', gText: 'Khu vườn của mình trong Vườn Nhỏ.',
      did: '{when} mình đã {what}.', loved: '{when} mình đã gửi lời thương cho {to}.', wTitle: '7 ngày qua của mình', wSub: 'điều được ghi lại, rải ra {d} ngày'
    },
    en: {
      love: 'Send some love', who: 'Who is it for?', name: 'Their name (optional)', words: 'Your words', hint: 'Write a few lines, or pick an idea above.',
      card: 'Pick a card', send: 'Send card', copy: 'Copy words', copied: 'Copied. Paste it anywhere; the garden remembers it too.', empty: 'Write a few words first.',
      share: 'Share', garden: 'My garden', one: 'One thing', week: '7 days', withNote: 'Include my note', sendImg: 'Send picture', which: 'Choose what to share',
      noEntry: 'Nothing to share yet. Plant a seed first.', noWeek: 'Nothing recorded in the last 7 days.',
      saved: 'Picture saved. Send it to anyone you like.', fail: 'That didn’t send. Please try again.',
      gTitle: 'My little garden', gSub: '{n} things remembered', gText: 'My garden in Little Garden.',
      did: '{when} I {what}.', loved: '{when} I sent some love to {to}.', wTitle: 'My last 7 days', wSub: 'things noted, across {d} days'
    }
  };
  // ngôi thứ nhất cho thẻ chia sẻ tiếng Anh (tiếng Việt dùng được cụm sẵn có)
  const MINE = { thanks: 'was thanked', help: 'helped someone', calm: 'held back my anger', move: 'moved my body', hard: 'did something hard', self: 'was kind to myself', ordinary: 'showed up on an ordinary day', other: 'noted something small' };

  const WHO = [
    { id: 'mum', vi: ['Mẹ', 'Mẹ'], en: ['Mum', 'Mum'],
      ideas: { vi: ['Con biết mẹ đã lo cho con nhiều lắm. Con thương mẹ.', 'Cảm ơn mẹ vì những bữa cơm nóng hổi. Con nhớ mẹ.', 'Mẹ nhớ giữ gìn sức khỏe nhé. Có mẹ là con thấy yên lòng.'],
        en: ['I know how much you have looked after me. I love you.', 'Thank you for all the warm meals. I miss you.', 'Please take care of yourself. I feel safe knowing you are there.'] } },
    { id: 'dad', vi: ['Bố', 'Bố'], en: ['Dad', 'Dad'],
      ideas: { vi: ['Con ít khi nói ra, nhưng con biết ơn bố nhiều lắm.', 'Cảm ơn bố đã luôn lặng lẽ đứng phía sau con.', 'Bố nhớ nghỉ ngơi cho khỏe nhé. Con thương bố.'],
        en: ['I don’t say it often, but I am so grateful for you.', 'Thank you for always standing quietly behind me.', 'Please get some rest and stay well. I love you.'] } },
    { id: 'partner', vi: ['Người thương', 'người thương'], en: ['My love', 'my love'],
      ideas: { vi: ['Cảm ơn vì đã ở bên mình, cả những ngày mình khó chịu.', 'Về nhà có người chờ là điều mình quý nhất.', 'Hôm nay mình nhớ bạn. Chỉ muốn nói vậy thôi.'],
        en: ['Thank you for staying close, even on my grumpy days.', 'Coming home to you is the thing I treasure most.', 'I missed you today. I just wanted you to know.'] } },
    { id: 'child', vi: ['Con', 'con'], en: ['My child', 'my darling'],
      ideas: { vi: ['Hôm nay con đã cố gắng rồi. Bố mẹ thương con.', 'Con không cần giỏi nhất, chỉ cần con vui vẻ và khỏe mạnh.', 'Cảm ơn con đã đến làm con của bố mẹ.'],
        en: ['You tried hard today. We love you.', 'You don’t have to be the best. Be happy and be well.', 'Thank you for being our child.'] } },
    { id: 'friend', vi: ['Bạn thân', 'bạn thân'], en: ['Best friend', 'friend'],
      ideas: { vi: ['Lâu rồi chưa hỏi: dạo này bạn có ổn không?', 'Cảm ơn vì lần nào mình cần cũng có bạn.', 'Mình vẫn nhớ những lần hai đứa cười đau cả bụng.'],
        en: ['It’s been a while: how are you, really?', 'Thank you for showing up every time I needed you.', 'I still think about the times we laughed until it hurt.'] } },
    { id: 'mate', vi: ['Đồng nghiệp', 'bạn'], en: ['Colleague', 'there'],
      ideas: { vi: ['Cảm ơn bạn đã đỡ giúp mình hôm nay, nhờ vậy mà nhẹ đi nhiều.', 'Được làm chung với bạn, mình thấy yên tâm lắm.', 'Phần việc ấy bạn làm rất chỉn chu. Mình muốn nói để bạn biết.'],
        en: ['Thanks for backing me up today. It made a big difference.', 'Working with you puts my mind at ease.', 'You did that piece really well. I wanted you to know.'] } },
    { id: 'me', vi: ['Chính mình', 'mình'], en: ['Myself', 'me'],
      ideas: { vi: ['Hôm nay mình đã cố hết sức rồi. Như thế là đủ.', 'Mình cho phép mình được nghỉ ngơi.', 'Cảm ơn mình vì đã không bỏ cuộc.'],
        en: ['I did my best today, and that is enough.', 'I am allowed to rest.', 'Thank you, me, for not giving up.'] } },
    { id: 'other', vi: ['Người khác', 'bạn'], en: ['Someone else', 'friend'],
      ideas: { vi: ['Cảm ơn bạn. Điều bạn làm đã khiến ngày của mình dễ chịu hơn.', 'Chúc bạn một ngày thật nhẹ nhàng.', 'Mình đang nghĩ đến bạn và mong bạn vẫn khỏe.'],
        en: ['Thank you. What you did made my day easier.', 'Wishing you a gentle day.', 'I’m thinking of you and hope you’re well.'] } }
  ];

  const BG = [
    { id: 'kem', fill: '#fff4d6', ink: '#163a38' }, { id: 'chanh', fill: '#ffcb33', ink: '#163a38' },
    { id: 'san', fill: '#ff9c8b', ink: '#163a38' }, { id: 'xanh', fill: '#12756f', ink: '#fff6dd' }
  ];
  const CARD_ART = ['love', 'thanks', 'self', 'other', 'help', 'ordinary'];
  const cmdsFor = (k) => ART.PICS[k] || ART.ICONS[k];

  const lang = () => VN.lang();
  const tx = (k, v) => { let s = T[lang()][k]; for (const x in v || {}) s = s.split('{' + x + '}').join(v[x]); return s; };
  const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ===================== DỰNG ẢNH ===================== */
  const imgCache = {};
  function loadSvg(svg, key) {
    if (key && imgCache[key]) return imgCache[key];
    const p = new Promise((ok, fail) => {
      const im = new Image();
      im.onload = () => ok(im); im.onerror = fail;
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
    if (key) imgCache[key] = p;
    return p;
  }
  function art(name, px) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 104 104" width="${px}" height="${px}">` +
      ART.frag(cmdsFor(name), { grain: true, stroke: 1.5, wobble: .8, id: 'card-' + name }) + '</svg>';
    return loadSvg(svg, name + px);
  }
  // nền thiệp: khung vẽ tay và vài cánh hoa lấm tấm ở bốn góc
  function frame(bg) {
    // hai bông hai bên nằm cao hơn chỗ viết chữ, để không chạm vào lời
    const dots = [[12, 14, 'san'], [87, 11, 'ngoc'], [10, 39, 'vang'], [90, 43, 'hong'], [13, 108, 'tim'], [88, 111, 'cam']];
    const cmds = [];
    dots.forEach(([x, y, col], i) => cmds.push(...ART.petals(x, y, 2.4, 1.9, [bg.id === 'chanh' && col === 'vang' ? 'trang' : bg.id === 'san' && (col === 'san' || col === 'hong') ? 'trang' : col], 5, i), `=${bg.id === 'kem' ? 'vang' : 'kem'} c ${x} ${y} 1.6`));
    cmds.push('r 3.5 3.5 93 118 7');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125" width="${W}" height="${H}">` +
      `<rect width="100" height="125" fill="${bg.fill}"/>` + ART.frag(cmds, { ink: bg.ink, stroke: .55, grain: true, id: 'frame' + bg.id }) + '</svg>';
    return loadSvg(svg, 'frame' + bg.id);
  }

  function wrap(ctx, text, max) {
    const lines = [];
    String(text).split(/\n/).forEach((para) => {
      let line = '';
      para.split(/\s+/).filter(Boolean).forEach((word) => {
        const next = line ? line + ' ' + word : word;
        if (ctx.measureText(next).width <= max || !line) line = next; else { lines.push(line); line = word; }
        // một "từ" quá dài (đường dẫn...) thì cắt theo ký tự
        while (ctx.measureText(line).width > max && line.length > 1) {
          let cut = line.length - 1;
          while (cut > 1 && ctx.measureText(line.slice(0, cut)).width > max) cut--;
          lines.push(line.slice(0, cut)); line = line.slice(cut);
        }
      });
      if (line) lines.push(line);
    });
    return lines;
  }
  // viết một khối chữ canh giữa, tự thu nhỏ cho vừa chiều cao; trả về đáy của khối
  function block(ctx, text, y, o) {
    const max = o.max || 880;
    let size = o.size, lines;
    for (;;) {
      ctx.font = `${o.weight || 600} ${size}px ${FONT}`;
      lines = wrap(ctx, text, max);
      if (!o.height || lines.length * size * 1.32 <= o.height || size <= 28) break;
      size -= 2;
    }
    ctx.fillStyle = o.color; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    lines.forEach((l, i) => ctx.fillText(l, W / 2, y + i * size * 1.32));
    return y + lines.length * size * 1.32;
  }
  async function fonts() {
    if (!document.fonts) return;
    try { await Promise.all([600, 800].map((w) => document.fonts.load(`${w} 40px 'Baloo 2'`, 'Vườn Nhỏ ạ'))); } catch (e) { /* dùng phông máy */ }
  }
  async function signature(ctx, ink) {
    const seed = await art('seed', 120);
    ctx.font = `800 40px ${FONT}`;
    const name = lang() === 'vi' ? 'Vườn Nhỏ' : 'Little Garden';
    const w = ctx.measureText(name).width + 96, x = (W - w) / 2;
    ctx.drawImage(seed, x, H - 148, 80, 80);
    ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(name, x + 96, H - 104);
  }

  async function drawLove(ctx, s) {
    const bg = BG.find((b) => b.id === s.bg);
    ctx.drawImage(await frame(bg), 0, 0, W, H);
    ctx.drawImage(await art(s.art, 420), 330, 96, 420, 420);
    let y = block(ctx, s.hello, 556, { size: 62, weight: 800, color: bg.ink, height: 90 });
    block(ctx, s.text || '…', y + 26, { size: 62, color: bg.ink, height: 1160 - y - 26 });
    await signature(ctx, bg.ink);
  }

  async function drawOne(ctx, s) {
    const bg = BG[0], e = s.entry, info = VN.cat(e.cat);
    ctx.drawImage(await frame(bg), 0, 0, W, H);
    ctx.drawImage(await art(e.to ? 'love' : e.cat, 460), 310, 96, 460, 460);
    const d = new Date(e.ts);
    const date = d.toLocaleDateString(lang() === 'vi' ? 'vi-VN' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' });
    block(ctx, date, 590, { size: 38, color: '#12756f' });
    const days = VN.dayDiff(e.ts);
    const when = days === 0 ? (lang() === 'vi' ? 'Hôm nay' : 'Today') : days === 1 ? (lang() === 'vi' ? 'Hôm qua' : 'Yesterday') : (lang() === 'vi' ? 'Hôm ấy' : 'That day');
    const say = e.to ? tx('loved', { when, to: e.to }) : tx('did', { when, what: lang() === 'vi' ? info.phrase : MINE[e.cat] });
    const note = s.note && e.note ? `“${e.note}”` : '';
    const y = block(ctx, say, 660, { size: 72, weight: 800, color: bg.ink, height: note ? 290 : 460 });
    if (note) block(ctx, note, y + 36, { size: 46, color: bg.ink, height: 1150 - y - 36 });
    await signature(ctx, bg.ink);
    return say + (note ? ' ' + note : '');
  }

  async function drawGarden(ctx) {
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-9999px;top:0;width:400px;height:640px';
    host.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 640" width="400" height="640"></svg>';
    document.body.appendChild(host);
    const svg = host.firstChild, c = VN.counts(), total = VN.entries().length;
    window.Garden.render(svg, { H: 640, counts: c, recent: {}, hour: 10, total });
    svg.setAttribute('viewBox', '0 96 400 452'); svg.setAttribute('width', W); svg.setAttribute('height', 1220); svg.setAttribute('font-family', 'sans-serif');
    const markup = svg.outerHTML;
    host.remove();
    ctx.fillStyle = '#fff4d6'; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(await loadSvg(markup), 0, H - 1220, W, 1220);
    block(ctx, tx('gTitle'), 12, { size: 58, weight: 800, color: '#163a38' });
    block(ctx, tx('gSub', { n: total }), 84, { size: 32, color: '#12756f' });
    ctx.drawImage(await art('seed', 120), W - 126, 20, 92, 92);
    return tx('gText');
  }

  function lastWeek() {
    const from = new Date(); from.setHours(0, 0, 0, 0); from.setDate(from.getDate() - 6);
    return VN.entries().filter((e) => e.ts >= from.getTime());
  }
  async function drawWeek(ctx) {
    const bg = BG[0], list = lastWeek(), days = new Set(list.map((e) => new Date(e.ts).toDateString())).size;
    ctx.drawImage(await frame(bg), 0, 0, W, H);
    block(ctx, tx('wTitle'), 100, { size: 64, weight: 800, color: bg.ink });
    block(ctx, String(list.length), 196, { size: 200, weight: 800, color: '#ff6a57' });
    const y0 = block(ctx, tx('wSub', { d: days }), 436, { size: 42, color: bg.ink });
    const by = {};
    list.forEach((e) => { const k = e.to ? 'love' : e.cat; by[k] = (by[k] || 0) + 1; });
    const keys = Object.keys(by).sort((a, b) => by[b] - by[a]).slice(0, 8);
    const perRow = Math.min(4, Math.max(1, keys.length)), rows = Math.ceil(keys.length / 4);
    for (let i = 0; i < keys.length; i++) {
      const row = Math.floor(i / 4), inRow = row < rows - 1 ? 4 : keys.length - row * 4;
      const x = W / 2 + (i % 4 - (Math.min(inRow, perRow) - 1) / 2) * 230, y = y0 + 40 + row * 260;
      ctx.drawImage(await art(keys[i], 170), x - 85, y, 170, 170);
      ctx.fillStyle = bg.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.font = `800 44px ${FONT}`;
      ctx.fillText('×' + by[keys[i]], x, y + 174);
    }
    await signature(ctx, bg.ink);
    return `${tx('wTitle')}: ${list.length} ${tx('wSub', { d: days })}.`;
  }

  /* ===================== GỬI ===================== */
  // Bản web: dùng bảng chia sẻ của trình duyệt nếu có, không thì tải ảnh về. Bản app thay hàm này (native.js).
  VN.send = VN.send || async function (blob, name, text) {
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text }); return 'sent'; } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    return 'saved';
  };

  // Vẽ xong mỗi lần đổi lựa chọn và giữ sẵn ảnh, để lúc bấm gửi còn kịp mở bảng chia sẻ.
  function stage(canvasId, buttonId, paint) {
    let job = 0, timer = null, ready = Promise.resolve(null);
    const run = () => {
      const mine = ++job, btn = $(buttonId);
      btn.disabled = true;
      ready = (async () => {
        await fonts();
        const off = document.createElement('canvas');
        off.width = W; off.height = H;
        const text = await paint(off.getContext('2d'));
        if (mine !== job) return null;
        const view = $(canvasId);
        view.width = W; view.height = H; view.getContext('2d').drawImage(off, 0, 0);
        const blob = await new Promise((ok) => off.toBlob(ok, 'image/png'));
        if (mine !== job) return null;
        btn.disabled = false;
        return { blob, text };
      })();
    };
    return { redraw: (ms) => { clearTimeout(timer); $(buttonId).disabled = true; timer = setTimeout(run, ms || 0); }, get: () => ready };
  }

  /* ===================== LỜI THƯƠNG ===================== */
  const love = { who: 'mum', name: '', text: '', art: 'love', bg: 'kem', kept: '' };
  const person = () => WHO.find((w) => w.id === love.who);
  // tên người nhận như ghi trong sổ vườn: "Lời thương gửi …"
  const TO = {
    vi: { mum: 'Mẹ', dad: 'Bố', partner: 'người thương', child: 'con', friend: 'bạn thân', mate: 'đồng nghiệp', me: 'chính mình', other: 'một người' },
    en: { mum: 'Mum', dad: 'Dad', partner: 'my love', child: 'my child', friend: 'my best friend', mate: 'a colleague', me: 'myself', other: 'someone' }
  };
  const toName = () => love.name.trim().slice(0, 30) || TO[lang()][love.who];
  const hello = () => {
    const called = love.name.trim() || person()[lang()][1];
    return (lang() === 'vi' ? 'Gửi ' : 'Dear ') + called + ',';
  };
  const loveStage = stage('#loveCanvas', '#loveSend', async (ctx) => {
    await drawLove(ctx, { art: love.art, bg: love.bg, hello: hello(), text: love.text.trim() });
    return hello() + ' ' + love.text.trim();
  });

  function paintLoveChoices() {
    $('#loveWho').innerHTML = WHO.map((w) => `<button type="button" class="chip${w.id === love.who ? ' on' : ''}" data-who="${w.id}">${esc(w[lang()][0])}</button>`).join('');
    $('#loveIdeas').innerHTML = person().ideas[lang()].map((t, i) => `<button type="button" class="idea${t === love.text ? ' on' : ''}" data-idea="${i}">${esc(t)}</button>`).join('');
    $('#loveArt').innerHTML = CARD_ART.map((k) => `<button type="button" class="swatch art-sw${k === love.art ? ' on' : ''}" data-art="${k}" aria-label="${k}">${k === 'love' ? ART.pic('love') : ART.icon(k)}</button>`).join('');
    $('#loveBg').innerHTML = BG.map((b) => `<button type="button" class="swatch bg-sw${b.id === love.bg ? ' on' : ''}" data-bg="${b.id}" style="background:${b.fill}" aria-label="${b.id}"></button>`).join('');
  }
  function openLove() {
    $('#loveTitle').textContent = tx('love');
    $('#loveWhoLbl').textContent = tx('who'); $('#loveName').placeholder = tx('name');
    $('#loveWordsLbl').textContent = tx('words'); $('#loveText').placeholder = tx('hint');
    $('#loveCardLbl').textContent = tx('card');
    $('#loveSend').textContent = tx('send'); $('#loveCopy').textContent = tx('copy');
    $('#loveMsg').textContent = '';
    // đổi ngôn ngữ thì bỏ câu gợi ý của ngôn ngữ cũ
    if (WHO.some((w) => w.ideas[lang() === 'vi' ? 'en' : 'vi'].includes(love.text))) love.text = '';
    if (!love.text) love.text = person().ideas[lang()][0];
    $('#loveText').value = love.text; $('#loveName').value = love.name;
    paintLoveChoices();
    $('#dlgLove').showModal();
    $('#dlgLove .sh-b').scrollTop = 0;
    loveStage.redraw();
  }
  // Ghi vào vườn một lần cho mỗi lời, dù vừa chép vừa gửi.
  function keep() {
    const key = toName() + '|' + love.text.trim();
    if (love.kept === key) return false;
    love.kept = key;
    VN.addLove(toName(), love.text.trim());
    return true;
  }

  /* ===================== CHIA SẺ ===================== */
  const share = { kind: 'garden', id: null, note: true };
  const shareStage = stage('#shareCanvas', '#shareSend', async (ctx) => {
    if (share.kind === 'week') return drawWeek(ctx);
    if (share.kind === 'one') {
      const e = VN.entries().find((x) => x.id === share.id);
      if (e) return drawOne(ctx, { entry: e, note: share.note });
    }
    return drawGarden(ctx);
  });

  function paintShare() {
    const list = VN.entries().slice().sort((a, b) => b.ts - a.ts).slice(0, 60);
    if (!list.some((e) => e.id === share.id)) share.id = list.length ? list[0].id : null;
    const why = !list.length ? tx('noEntry') : share.kind === 'week' && !lastWeek().length ? tx('noWeek') : '';
    document.querySelectorAll('#shareKinds button').forEach((b) => b.classList.toggle('on', b.dataset.kind === share.kind));
    $('#shareOne').hidden = share.kind !== 'one' || !!why;
    if (!$('#shareOne').hidden) {
      $('#shareWhich').innerHTML = list.map((e) => {
        const d = new Date(e.ts).toLocaleDateString(lang() === 'vi' ? 'vi-VN' : 'en-US', { day: 'numeric', month: 'numeric' });
        const what = e.to ? (lang() === 'vi' ? 'Lời thương gửi ' : 'Love to ') + e.to : VN.cat(e.cat).nm;
        return `<option value="${e.id}"${e.id === share.id ? ' selected' : ''}>${esc(d + ' · ' + what + (e.note ? ' · ' + e.note.slice(0, 40) : ''))}</option>`;
      }).join('');
      const e = list.find((x) => x.id === share.id);
      $('#shareNoteRow').hidden = !e || !e.note;
      $('#shareNote').checked = share.note;
    }
    $('#shareEmpty').textContent = why;
    $('#shareEmpty').hidden = !why;
    $('#shareCanvas').hidden = !!why;
    $('#shareSend').closest('.sh-f').hidden = !!why;
    $('#shareMsg').textContent = '';
    if (!why) shareStage.redraw();
  }
  function openShare(kind, id) {
    share.kind = kind || 'garden';
    if (id) share.id = id;
    $('#shareTitle').textContent = tx('share');
    $('#shareKinds').innerHTML = ['garden', 'one', 'week'].map((k) => `<button type="button" data-kind="${k}">${esc(tx(k))}</button>`).join('');
    $('#shareWhichLbl').textContent = tx('which'); $('#shareNoteLbl').textContent = tx('withNote');
    $('#shareSend').textContent = tx('sendImg');
    paintShare();
    $('#dlgShare').showModal();
    $('#dlgShare .sh-b').scrollTop = 0;
  }

  async function sendFrom(stageObj, dlg, msg, after) {
    const out = await stageObj.get();
    if (!out) return;
    let result = 'fail';
    try { result = await VN.send(out.blob, 'vuon-nho-' + new Date().toISOString().slice(0, 10) + '.png', out.text); } catch (e) { result = 'fail'; }
    if (result === 'cancel') return;
    if (result === 'fail') { $(msg).textContent = tx('fail'); return; }
    if (after) after();
    if (result === 'saved') $(msg).textContent = tx('saved');
    else $(dlg).close();
  }

  /* ===================== SỰ KIỆN ===================== */
  $('#btnLove').onclick = openLove;
  $('#btnShare').onclick = () => openShare('garden');
  document.addEventListener('click', (ev) => {
    const el = ev.target.closest && ev.target.closest('[data-share],[data-who],[data-idea],[data-art],[data-bg],[data-kind]');
    if (!el) return;
    if (el.dataset.share) { $('#peek').hidden = true; return openShare(el.dataset.share, el.dataset.id); }
    if (el.dataset.kind) { share.kind = el.dataset.kind; return paintShare(); }
    if (el.dataset.who) {
      const had = person().ideas[lang()].includes(love.text);
      love.who = el.dataset.who; love.name = ''; $('#loveName').value = '';
      if (had || !love.text.trim()) { love.text = person().ideas[lang()][0]; $('#loveText').value = love.text; }
    } else if (el.dataset.idea) { love.text = person().ideas[lang()][+el.dataset.idea]; $('#loveText').value = love.text; }
    else if (el.dataset.art) love.art = el.dataset.art;
    else love.bg = el.dataset.bg;
    $('#loveMsg').textContent = '';
    paintLoveChoices(); loveStage.redraw();
  });
  $('#loveName').oninput = (e) => { love.name = e.target.value; loveStage.redraw(250); };
  $('#loveText').oninput = (e) => { love.text = e.target.value; $('#loveMsg').textContent = ''; loveStage.redraw(250); };
  $('#loveSend').onclick = () => {
    if (!love.text.trim()) { $('#loveMsg').textContent = tx('empty'); return; }
    sendFrom(loveStage, '#dlgLove', '#loveMsg', keep);
  };
  $('#loveCopy').onclick = async () => {
    if (!love.text.trim()) { $('#loveMsg').textContent = tx('empty'); return; }
    try { await navigator.clipboard.writeText(hello() + '\n' + love.text.trim()); } catch (e) { $('#loveText').select(); document.execCommand('copy'); }
    keep();
    $('#loveMsg').textContent = tx('copied');
  };
  $('#shareWhich').onchange = (e) => { share.id = e.target.value; paintShare(); };
  $('#shareNote').onchange = (e) => { share.note = e.target.checked; shareStage.redraw(); };
  $('#shareSend').onclick = () => sendFrom(shareStage, '#dlgShare', '#shareMsg');
})();
