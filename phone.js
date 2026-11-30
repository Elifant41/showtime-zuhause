'use strict';
/* Handy: zeigt, was die Bühne schickt, und sendet Eingaben zurück. Kennt selbst keine Spielregeln. */
const Phone = (() => {
  let room = null, name = '', D = null, key = null, shownAt = 0, sent = null, seq = 0, raf = 0, stop = [], rank = [], strokes = [], drawT = 0;
  const app = () => $('#app');
  function joinView(err = '') {
    document.body.className = 'phone';
    app().innerHTML = `<div class="scr"><div class="logo"><span>🎪</span><h1>Showtime Zuhause</h1></div>
      <input id="nm" maxlength="14" placeholder="Dein Name" autocomplete="off" value="${esc(store.get('st-name', ''))}">
      <input id="cd" class="code" maxlength="4" placeholder="CODE" autocomplete="off" autocapitalize="characters" value="${esc((params.get('r') || store.get('st-room', '') || '').slice(0, 4))}">
      <p class="err">${esc(err)}</p><button class="big pri" data-p="join">Mitspielen</button>
      <button class="ghost" data-p="stage">📺 Dieses Gerät ist die Bühne</button></div>`;
  }
  async function join() {
    const n = $('#nm').value.trim(), c = $('#cd').value.trim().toUpperCase();
    if (!n) return joinErr('Bitte gib deinen Namen ein.');
    if (!/^[A-Z]{4}$/.test(c)) return joinErr('Der Code hat 4 Buchstaben.');
    joinErr('Verbinde …');
    try {
      await connect();
      const r = await Net.get('rooms/' + c);
      if (!r || !r.stage) return joinErr('Diesen Raum gibt es nicht.');
      const ps = r.players || {};
      if (!ps[Net.uid] && Object.keys(ps).length >= 9) return joinErr('Der Raum ist voll.');
      if (Object.entries(ps).some(([u, p]) => u !== Net.uid && norm(p.name) === norm(n))) return joinErr('Der Name ist schon vergeben.');
      await Net.set(`rooms/${c}/players/${Net.uid}`, { name: n, t: (ps[Net.uid] && ps[Net.uid].t) || Net.stamp() });
      store.set('st-name', n); store.set('st-room', c); room = c; name = n; keepAwake(); listen();
    } catch (e) { joinErr('Verbindungsproblem: ' + (e.message || e.code)); }
  }
  const joinErr = (t) => { const e = $('.err'); if (e) e.textContent = t; };
  function listen() {
    stop.forEach((f) => f());
    D = { key: 'lobby', k: 'wait', t: 'Du bist dabei!', sub: 'Gleich geht’s los …' }; key = null; draw();
    let had = false;
    stop = [
      Net.watch(`out/${room}/${Net.uid}`, (v) => { if (!v) return; try { D = JSON.parse(v); } catch { return; } draw(); }, netErr),
      Net.watch(`rooms/${room}/players/${Net.uid}`, (v) => { if (v) had = true; else if (had) { stop.forEach((f) => f()); room = null; store.del('st-room'); joinView('Der Raum wurde geschlossen oder du wurdest entfernt.'); } }, netErr),
    ];
  }
  const send = (v, lock = true) => {
    Net.set(`inp/${room}/${Net.uid}/v`, JSON.stringify({ q: D.q, v, rt: Math.round(performance.now() - shownAt), s: ++seq + '-' + Date.now() })).catch(netErr);
    if (navigator.vibrate) navigator.vibrate(25);
    if (lock) { sent = D.key; body(); }
  };
  const cmd = (a, x) => Net.set(`inp/${room}/${Net.uid}/c`, JSON.stringify({ a, x, s: Date.now() + '-' + ++seq })).catch(netErr);
  function draw() {
    if (D.key !== key) { key = D.key; sent = null; rank = []; strokes = []; shownAt = performance.now(); body(); }
    const m = $('#msg'); if (m) m.innerHTML = D.msg ? esc(D.msg) : '';
    if (D.k === 'host') body();
  }
  function body() {
    cancelAnimationFrame(raf);
    const c = D.color || '#c77dff';
    document.body.className = 'phone'; document.body.style.setProperty('--me', c);
    const head = `<div class="ph-top"><b>${esc(D.name || name)}</b><span>${D.score != null ? D.score + ' P' : ''}</span></div><div class="bar"><i id="bar"></i></div>`;
    let h = '';
    if (D.img) h += imgHTML(D.img);
    if (D.tag) h += `<div class="tag">${esc(D.tag)}</div>`;
    if (D.t) h += `<h2>${esc(D.t)}</h2>`;
    if (D.sub) h += `<p class="sub">${esc(D.sub)}</p>`;
    if (D.secret) h += `<div class="secret">${esc(D.secret)}</div>`;
    h += '<p id="msg" class="msg"></p>';
    if (sent === D.key) h += '<div class="sent">✓<small>Abgeschickt</small></div>';
    else h += widget();
    app().innerHTML = `<div class="scr">${head}${h}</div>`;
    const m = $('#msg'); if (D.msg) m.textContent = D.msg;
    if (D.k === 'draw' && sent !== D.key) initDraw();
    animate();
  }
  function widget() {
    const W = {
      wait: () => '<div class="dots"><i></i><i></i><i></i></div>',
      choice: () => `<div class="opts${D.opts.some((o) => o.flag) ? ' flags' : ''}">${D.opts.map((o, i) => `<button class="opt o${i % 4}" data-p="opt" data-i="${o.v != null ? esc(o.v) : i}">${o.flag ? flagSVG(o.flag) : esc(o.l != null ? o.l : o)}</button>`).join('')}</div>`,
      text: () => `<input id="tx" maxlength="${D.max || 40}" placeholder="${esc(D.ph || 'Deine Antwort')}" autocomplete="off" ${D.num ? 'inputmode="numeric"' : ''}><button class="big pri" data-p="text">Abschicken</button>`,
      guess: () => `<input id="tx" maxlength="40" placeholder="Dein Tipp" autocomplete="off"><button class="big pri" data-p="guess">Raten</button>`,
      slider: () => `<div class="ends"><b>${esc(D.l)}</b><b>${esc(D.r)}</b></div><input id="sl" type="range" min="0" max="100" value="50" aria-label="Skala"><button class="big pri" data-p="slide">Festlegen</button>`,
      clue: () => `<div class="ends"><b>${esc(D.l)}</b><b>${esc(D.r)}</b></div><div class="track"><i style="left:${+D.pos}%"></i></div><input id="tx" maxlength="30" placeholder="Dein Hinweis" autocomplete="off"><button class="big pri" data-p="text">Hinweis geben</button>`,
      board: () => `<div class="pboard">${D.cats.map((c, i) => `<div><b>${esc(c)}</b><p>${D.vals.map((v, j) => `<button data-p="opt" data-i="${i}-${j}" ${D.used.includes(i + '-' + j) ? 'disabled' : ''}>${v}</button>`).join('')}</p></div>`).join('')}</div>`,
      buzz: () => '<button class="buzzer" data-p="buzz">BUZZ!</button>',
      rank: () => `<div class="opts">${D.items.map((o) => `<button class="opt ${rank.includes(o.v) ? 'on' : ''}" data-p="rank" data-i="${esc(o.v)}"><b>${rank.includes(o.v) ? rank.indexOf(o.v) + 1 + '.' : '–'}</b> ${esc(o.l)}</button>`).join('')}</div><button class="big pri" data-p="rankok" ${rank.length === D.items.length ? '' : 'disabled'}>Festlegen</button>`,
      ynum: () => `<div class="opts two"><button class="opt ${rank[0] === 1 ? 'on' : ''}" data-p="yn" data-i="1">Ja</button><button class="opt ${rank[0] === 0 ? 'on' : ''}" data-p="yn" data-i="0">Nein</button></div><p class="sub">Wie viele sagen insgesamt „Ja“?</p><div class="nums">${Array.from({ length: D.n + 1 }, (_, i) => `<button class="${rank[1] === i ? 'on' : ''}" data-p="num" data-i="${i}">${i}</button>`).join('')}</div><button class="big pri" data-p="rankok" ${rank[0] != null && rank[1] != null ? '' : 'disabled'}>Abschicken</button>`,
      draw: () => '<canvas id="cv"></canvas><div class="opts two"><button class="opt" data-p="clear">Alles löschen</button><button class="opt" data-p="act" data-i="skip">Nächstes Wort</button></div>',
      act: () => `<div class="opts two">${D.btns.map((b) => `<button class="opt" data-p="act" data-i="${esc(b.v)}">${esc(b.l)}</button>`).join('')}</div>`,
      host: () => `${D.sol ? `<div class="secret">${esc(D.sol)}</div>` : ''}${D.info ? `<pre>${esc(D.info)}</pre>` : ''}
        <div class="opts two">${(D.btns || []).map((b) => `<button class="opt" data-p="cmd" data-i="${esc(b.v)}" data-x="${esc(b.x == null ? '' : b.x)}">${esc(b.l)}</button>`).join('')}</div>
        <div class="hp">${(D.players || []).map((p) => `<div><span>${esc(p.l)} <b>${p.s}</b></span><button data-p="cmd" data-i="minus" data-x="${esc(p.v)}">−50</button><button data-p="cmd" data-i="plus" data-x="${esc(p.v)}">+50</button></div>`).join('')}</div>`,
    };
    return (W[D.k] || W.wait)();
  }
  function animate() {
    const bar = $('#bar'), im = $('.reveal');
    const f = () => {
      const now = Net.now();
      if (D.end) { const p = Math.max(0, Math.min(1, (D.end - now) / (D.dur * 1000))); bar.style.width = p * 100 + '%'; } else bar.style.width = '0';
      if (im && D.img.t0) revealStep(im, D.img, (now - D.img.t0) / (D.img.dur * 1000));
      if (D.end || im) raf = requestAnimationFrame(f);
    };
    f();
  }
  function initDraw() {
    const c = $('#cv'), r = c.getBoundingClientRect(); c.width = r.width; c.height = r.height;
    const x = c.getContext('2d'); x.lineWidth = 4; x.lineCap = 'round'; x.strokeStyle = '#111'; let cur = null;
    const pt = (e) => { const b = c.getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * 200), Math.round((e.clientY - b.top) / b.height * 150)]; };
    const push = () => { clearTimeout(drawT); drawT = setTimeout(() => D.k === 'draw' && send({ d: strokes }, false), 180); };
    c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); cur = [pt(e)]; strokes.push(cur); };
    c.onpointermove = (e) => { if (!cur || strokes.length > 150) return; const p = pt(e), l = cur[cur.length - 1]; if (Math.abs(p[0] - l[0]) + Math.abs(p[1] - l[1]) < 3) return; cur.push(p); x.beginPath(); x.moveTo(l[0] / 200 * c.width, l[1] / 150 * c.height); x.lineTo(p[0] / 200 * c.width, p[1] / 150 * c.height); x.stroke(); push(); };
    c.onpointerup = c.onpointercancel = () => { cur = null; push(); };
  }
  function click(b) {
    const i = b.dataset.i, tx = $('#tx');
    ({
      join, stage: () => { location.href = location.pathname + '?buehne=1' + (params.get('net') ? '&net=' + params.get('net') : ''); },
      opt: () => send(i), buzz: () => { SND.buzz(); send('buzz'); }, slide: () => send(+$('#sl').value),
      text: () => { const v = tx.value.trim(); if (!v || (D.num && !/^\d+([.,]\d+)?$/.test(v))) return toast(D.num ? 'Bitte eine Zahl eingeben' : 'Bitte etwas eingeben'); send(v); },
      guess: () => { const v = tx.value.trim(); if (v) { send(v, false); tx.value = ''; tx.focus(); } },
      rank: () => { rank = rank.includes(i) ? rank.filter((x) => x !== i) : rank.concat(i); body(); },
      yn: () => { rank[0] = +i; body(); }, num: () => { rank[1] = +i; body(); }, rankok: () => send(rank.slice()),
      clear: () => { strokes = []; send({ d: [] }, false); body(); }, act: () => send({ a: i, n: ++seq }, false), cmd: () => cmd(i, b.dataset.x),
    }[b.dataset.p] || (() => {}))();
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b && !b.disabled) click(b); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'tx') { const b = $('[data-p=text],[data-p=guess]'); if (b) click(b); } });
  async function start() {
    joinView(); const r = store.get('st-room', ''), want = (params.get('r') || r || '').toUpperCase();
    if (r && r === want) { try { await connect(); const p = await Net.get(`rooms/${r}/players/${Net.uid}`); if (p) { room = r; name = p.name; keepAwake(); listen(); } } catch {} }
  }
  return { start };
})();
/* Bilder für Bühne und Handy */
function imgHTML(im) { return im.flag ? `<div class="pic">${flagSVG(im.flag)}</div>` : `<div class="pic reveal m-${im.m}">${picSVG(im.pic)}${im.m === 'tiles' ? `<div class="tiles">${'<i></i>'.repeat(36)}</div>` : ''}</div>`; }
function revealStep(el, im, p) {
  p = Math.max(0, Math.min(1, p)); const s = el.firstElementChild;
  if (im.m === 'blur') s.style.filter = `blur(${(1 - p) * 26}px)`;
  if (im.m === 'zoom') { s.style.transformOrigin = im.o || '50% 50%'; s.style.transform = `scale(${1 + (1 - p) * 11})`; }
  if (im.m === 'spin') s.style.transform = `rotate(${(1 - p) * 1800}deg) scale(${0.08 + p * 0.92})`;
  if (im.m === 'strip') s.style.clipPath = `inset(0 ${(1 - p) * 96}% 0 0)`;
  if (im.m === 'tiles') el.querySelectorAll('.tiles i').forEach((t, i) => { t.style.opacity = ((i * 23 + 7) % 36) / 36 < p ? 0 : 1; });
}
