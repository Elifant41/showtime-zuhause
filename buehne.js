'use strict';
/* Bühne (iPad/TV/PC): Raum, Aufbau des Abends, Ablauf, Wertung. Kennt als einziges Gerät die Lösungen. */
const Skip = { skip: 1 }, Abort = { abort: 1 };
const Stage = (() => {
  let cfg = Object.assign({ mode: 'auto', host: '', teams: 0, place: 'ort', adult: false, len: 1, evening: true, plan: [], single: 'buzz' }, store.get('st-cfg', {}));
  let custom = store.get('st-custom', []);
  let code = null, players = {}, S = null, view = 'lobby', cur = null, inputs = null, outs = {}, seq = 0, raf = 0, paused = null, custKind = 'quiz';
  const app = () => $('#app');
  const save = () => { store.set('st-cfg', cfg); };
  const saveS = () => (S ? store.set('st-session', S) : store.del('st-session'));
  const everyone = () => Object.entries(players).map(([u, p]) => ({ u, name: String(p.name || '').slice(0, 14), t: p.t || 0 })).sort((a, b) => a.t - b.t || (a.u < b.u ? -1 : 1));
  const hostUid = () => (cfg.mode === 'host' ? (S ? S.host : cfg.host) : null);
  const cast = () => everyone().filter((p) => p.u !== hostUid()).slice(0, 8);

  /* ---------- Raum ---------- */
  async function start() {
    document.body.className = 'stage';
    app().innerHTML = '<div class="mid"><h1>🎪 Showtime Zuhause</h1><p>Verbinde …</p></div>';
    try {
      await connect(); const old = store.get('st-stage', null);
      if (old) { const r = await Net.get('rooms/' + old); if (r && r.stage === Net.uid) code = old; }
      if (!code) {
        S = null; saveS();
        for (let i = 0; i < 6 && !code; i++) {
          const c = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPRSTUVWXYZ'[rnd(23)]).join('');
          try { await Net.set('rooms/' + c, { stage: Net.uid, created: Net.stamp() }); code = c; } catch (e) { if (i === 5) throw e; }
        }
        store.set('st-stage', code); await Net.del('out/' + code); await Net.del('inp/' + code);
      } else S = store.get('st-session', null);
      Net.watch(`rooms/${code}/players`, (v) => { players = v || {}; if (view === 'lobby') render(); pushHost(); }, netErr);
      Net.child(`inp/${code}`, onInput);
      keepAwake(); outs = {};
      if (S) { view = 'resume'; render(); } else { lobbyOut(); render(); }
    } catch (e) {
      app().innerHTML = `<div class="mid"><h1>🎪 Showtime Zuhause</h1><p class="err">${esc(e.message || e.code)}</p><button class="big" onclick="location.reload()">Nochmal</button><button class="ghost" onclick="location.href=location.pathname">Zurück</button></div>`;
    }
  }
  const lastIn = {};
  function onInput(u, o) {
    if (!o) return;
    if (o.v && lastIn[u + 'v'] !== o.v) { lastIn[u + 'v'] = o.v; try { const m = JSON.parse(o.v); if (inputs && m.q === inputs.q) inputs.on(u, m); } catch {} }
    if (o.c && lastIn[u + 'c'] !== o.c) {
      const first = lastIn[u + 'c'] === undefined; lastIn[u + 'c'] = o.c;
      try { const m = JSON.parse(o.c); if (u === hostUid() && (!first || Math.abs(Date.now() - parseInt(m.s, 10)) < 60000)) command(m.a, m.x); } catch {}
    }
  }
  function put(u, d) { const j = JSON.stringify(d); if (outs[u] === j) return; outs[u] = j; Net.set(`out/${code}/${u}`, j).catch(netErr); }
  const colorOf = (u) => { const i = S ? S.ps.findIndex((p) => p.u === u) : -1; if (i < 0) return '#c77dff'; const t = S.teams ? teamOf(u) : i; return COLORS[t % 8]; };
  const nameOf = (u) => { const p = S && S.ps.find((x) => x.u === u); return p ? p.name : (players[u] || {}).name || '?'; };
  const tag = (u) => `<b class="pn" style="--c:${colorOf(u)}">${esc(nameOf(u))}</b>`;
  const teamOf = (u) => (S.teams || []).findIndex((t) => t.includes(u));
  const score = (u) => (S && S.g && S.g.score[u]) || 0;
  function lobbyOut(msg) { everyone().forEach((p) => put(p.u, { key: 'l' + ++seq, k: 'wait', name: p.name, t: msg || 'Du bist dabei!', sub: 'Schau auf die Bühne' })); }

  /* ---------- Host ---------- */
  let hostInfo = {};
  function pushHost() {
    const h = hostUid(); if (!h || !S) return;
    const b = [{ v: 'next', l: '▶ Weiter' }, { v: 'more', l: '⏱ +15 s' }, { v: 'skip', l: '⏭ Runde überspringen' }];
    put(h, { key: 'host', k: 'host', name: nameOf(h) + ' · Host', t: hostInfo.t || '', sol: hostInfo.sol || '', info: hostInfo.info || '', btns: (hostInfo.btns || []).concat(b), players: S.g ? S.ps.map((p) => ({ v: p.u, l: p.name, s: score(p.u) })) : [] });
  }
  const setHost = (o) => { hostInfo = o; pushHost(); };
  function command(a, x) {
    if (a === 'skip') return cur && cur.rej(Skip);
    if (a === 'plus' || a === 'minus') { if (S && S.g && S.g.score[x] != null) { S.g.score[x] += a === 'plus' ? 50 : -50; saveS(); pushHost(); side(); } return; }
    if (a === 'more') { if (inputs && inputs.more) inputs.more(); return; }
    if (hostInfo.on && hostInfo.on(a, x)) return;
    if (a === 'next' && cur) cur.res();
  }
  // Ein wartender Schritt zur Zeit; Weiter/Überspringen/Abbrechen greifen hier ein
  const step = (setup) => new Promise((res, rej) => {
    let done = false, clean = () => {};
    const me = { res: (v) => fin(res, v), rej: (e) => fin(rej, e) };
    const fin = (f, v) => { if (done) return; done = true; clean(); if (cur === me) cur = null; f(v); };
    cur = me; clean = setup(me) || clean;
  });
  const hosted = () => S && S.mode === 'host';
  // Pause: automatisch nach secs, im Host-Modus erst auf „Weiter“
  async function pause(secs) {
    const btn = $('#nextBtn'); if (btn) btn.hidden = false;
    await step((me) => { if (hosted()) return () => {}; const t = setTimeout(me.res, secs * 1000 * (window.FAST || 1)); return () => clearTimeout(t); });
  }
  /* Frage an Spieler: screen(u) → Beschreibung. Ergebnis: {uid:{v,rt}} */
  async function ask({ who, screen, secs, others, on, stopWhen, ok }) {
    const q = 'q' + Date.now().toString(36) + ++seq, got = {}; secs *= window.FASTQ || 1; let end = Net.now() + secs * 1000, dur = secs;
    const push = () => S.ps.forEach((p) => {
      const d = who.includes(p.u) ? screen(p.u) : (others && others(p.u)) || { k: 'wait', t: 'Schau auf die Bühne' };
      put(p.u, Object.assign({ name: p.name, color: colorOf(p.u), score: score(p.u), q, end, dur }, d, { key: q + (d.key || '') }));
    });
    const res = await new Promise((resolve, reject) => {
      step((me) => {
        const tick = setInterval(() => {
          const left = end - Net.now(); timer(left / 1000 / dur, Math.ceil(left / 1000));
          if (left <= 0) me.res();
        }, 100);
        inputs = {
          q, more() { end += 15000; dur += 15; push(); },
          on(u, m) {
            if (!who.includes(u)) return;
            const a = { v: m.v, rt: +m.rt || 0 };
            if (on) { const r = on(u, a, got, api2); if (r === 'done') me.res(); return; }
            if (got[u] || (ok && !ok(u, a.v))) return;
            got[u] = a; mark(Object.keys(got)); SND.tick();
            if (who.every((x) => got[x]) || (stopWhen && stopWhen(got))) setTimeout(me.res, 250);
          },
        };
        const api2 = { push, end: () => me.res() };
        push(); mark([]);
        return () => { clearInterval(tick); inputs = null; timer(0, 0); };
      }).then(() => resolve(got), reject);
    });
    S.ps.forEach((p) => put(p.u, { key: q + 'w', k: 'wait', name: p.name, color: colorOf(p.u), score: score(p.u), t: 'Schau auf die Bühne' }));
    return res;
  }
  // Ergebnis: Bühne zeigen, persönliche Meldung aufs Handy
  function tell(f) { S.ps.forEach((p) => { const r = f(p.u); if (r) put(p.u, { key: 'r' + ++seq, k: 'wait', name: p.name, color: colorOf(p.u), score: score(p.u), t: r }); }); }
  let lastTick = 0;
  function timer(p, s) { const t = $('#tm'); if (!t) return; t.style.width = Math.max(0, Math.min(1, p)) * 100 + '%'; const n = $('#tn'); n.textContent = s > 0 ? s : ''; if (s > 0 && s <= 5 && s !== lastTick) { lastTick = s; SND.tick(); } }
  function mark(us) { S.ps.forEach((p) => { const e = document.getElementById('pl-' + p.u); if (e) e.classList.toggle('done', us.includes(p.u)); }); }
  function side() { const e = $('#side'); if (e) e.innerHTML = sideHTML(); }
  const sideHTML = () => S.ps.slice().sort((a, b) => score(b.u) - score(a.u)).map((p) => `<div id="pl-${esc(p.u)}" class="pl" style="--c:${colorOf(p.u)}"><span>${esc(p.name)}</span><b>${score(p.u)}</b></div>`).join('');
  function show(html, opt = {}) {
    const G = S.g && GAMES.find((x) => x.id === S.g.id);
    cancelAnimationFrame(raf);
    app().innerHTML = `<div class="st-top"><button data-s="menu" aria-label="Menü">☰</button><b>${G ? G.icon + ' ' + esc(G.name) : 'Showtime Zuhause'}</b><span>${S.g && S.g.round >= 0 ? `Runde ${S.g.round + 1}/${S.g.rounds}${S.g.dbl === S.g.round ? ' · ⚡ doppelt' : ''}` : ''}</span><i id="tn"></i><em>${esc(code)}</em></div>
      <div class="tmb"><i id="tm"></i></div><div class="st-body"><main>${html}</main>${S.g && !opt.wide ? `<aside id="side">${sideHTML()}</aside>` : ''}</div>
      <button id="nextBtn" class="next" data-s="next" hidden>Weiter ▶</button>`;
    if (opt.img) { const el = $('.st-body .reveal'); const f = () => { if (!el.isConnected) return; revealStep(el, opt.img, (Net.now() - opt.img.t0) / (opt.img.dur * 1000)); raf = requestAnimationFrame(f); }; if (el) f(); }
  }

  /* ---------- Ablauf ---------- */
  // Zieht ohne Wiederholung (über Abende hinweg) und wechselt die Kategorie, solange es geht
  function draw(pool, list, { cat, filter } = {}) {
    const key = (x) => x.q || x.t || x.w && x.f && x.w || (x.p ? x.p[0] + '|' + x.p[1] : '') || x.c || x;
    let used = store.get('st-used-' + pool, []);
    let av = list.filter((x) => (cfg.adult || !x.a) && (!filter || filter(x)));
    let free = av.filter((x) => !used.includes(key(x)));
    if (!free.length) { const ks = av.map(key); used = used.filter((k) => !ks.includes(k)); free = av; }
    if (cat) {
      const rec = store.get('st-cat-' + pool, []), cats = [...new Set(free.map(cat))];
      const age = (c) => rec.lastIndexOf(c), min = Math.min(...cats.map(age));
      const c = pick(cats.filter((x) => age(x) === min || (age(x) < rec.length - Math.min(8, cats.length - 1) && Math.random() < 0.3)));
      free = free.filter((x) => cat(x) === c); store.set('st-cat-' + pool, rec.concat(c).slice(-40));
    }
    // ist 18+ an, kommt davon spürbar etwas vor (rund ein Drittel)
    if (!cat && cfg.adult) { const hot = free.filter((x) => x.a), tame = free.filter((x) => !x.a); if (hot.length && tame.length) free = Math.random() < 0.35 ? hot : tame; }
    const x = pick(free); used.push(key(x)); store.set('st-used-' + pool, used.slice(-600)); return x;
  }
  const content = (k) => C[k].concat(custom.filter((x) => x.k === k).map((x) => x.d));
  function ctx() {
    const g = S.g;
    return {
      ps: S.ps.map((p) => p.u), g, s: g.data, name: nameOf, tag, esc, ask, show, pause, tell, draw, content, setHost, host: hosted(), remote: S.place === 'discord', teams: S.teams, teamOf,
      score, hasTeams: !!S.teams, side, cfg,
      add(u, n) { n = Math.round(n * (g.dbl === g.round ? 2 : 1)); g.score[u] = Math.max(0, (g.score[u] || 0) + n); return n; },
      save: saveS, credit(u, n) { (S.teams ? S.teams[teamOf(u)] : [u]).forEach((x) => { g.score[x] = (g.score[x] || 0) + n; }); return n; }, // ganze Punkte fürs Team, darf negativ werden
      now: () => Net.now(), step, mark, sleep: (s) => step((me) => { const t = setTimeout(me.res, s * 1000 * (window.FAST || 1)); return () => clearTimeout(t); }),
      out: (u, d) => put(u, Object.assign({ name: nameOf(u), color: colorOf(u), score: score(u) }, d, { key: 'o' + ++seq })),
    };
  }
  function units() { return S.teams ? S.teams.map((t, i) => ({ id: 't' + i, name: 'Team ' + (i + 1), color: COLORS[i], us: t })) : S.ps.map((p, i) => ({ id: p.u, name: p.name, color: COLORS[i % 8], us: [p.u] })); }
  const PTS = [10, 7, 5, 4, 3, 2, 1, 0];
  const startable = () => {
    const n = cast().length;
    if (n < 2) return 'Es braucht mindestens 2 Spieler.';
    if (cfg.mode === 'host' && !players[cfg.host]) return 'Wähle, wer Host ist.';
    const ids = cfg.evening ? cfg.plan : [cfg.single];
    if (!ids.length) return 'Wähle mindestens ein Spiel.';
    const bad = ids.map((i) => GAMES.find((g) => g.id === i)).find((g) => g.min > n);
    if (bad) return `${bad.name} braucht ${bad.min} Spieler.`;
    if (cfg.teams && n < cfg.teams * 2) return `${cfg.teams} Teams brauchen ${cfg.teams * 2} Spieler.`;
    return '';
  };
  function makeTeams() { const t = Array.from({ length: cfg.teams }, () => []); shuffle(cast().map((p) => p.u)).forEach((u, i) => t[i % cfg.teams].push(u)); return t; }
  let tm = null;
  function begin() {
    if (startable()) return;
    const ps = cast(); if (cfg.teams && (!tm || tm.flat().length !== ps.length || ps.some((p) => !tm.flat().includes(p.u)) || tm.some((t) => !t.length))) tm = makeTeams();
    S = { mode: cfg.mode, host: cfg.mode === 'host' ? cfg.host : null, place: cfg.place, ps, teams: cfg.teams ? tm : null, plan: cfg.evening ? cfg.plan.slice() : [cfg.single], i: 0, total: {}, g: null, evening: cfg.evening };
    units().forEach((u) => { S.total[u.id] = 0; }); saveS(); run();
  }
  async function run() {
    view = 'game';
    try {
      while (S.i < S.plan.length) {
        const G = GAMES.find((g) => g.id === S.plan[S.i]);
        if (!S.g) { const n = G.rounds[cfg.len]; S.g = { id: G.id, round: -1, rounds: typeof n === 'function' ? n(S.ps.length) : n, score: {}, data: {}, dbl: -1 }; S.ps.forEach((p) => { S.g.score[p.u] = 0; }); if (S.g.rounds > 3 && G.dbl !== false) S.g.dbl = 1 + rnd(S.g.rounds - 1); saveS(); await intro(G); S.g.round = 0; saveS(); }
        if (G.setup && !S.g.ready) { G.setup(ctx()); S.g.ready = true; saveS(); }
        while (S.g.round >= 0 && S.g.round < S.g.rounds) {
          const snap = JSON.stringify(S.g.score);
          if (S.g.round < 0) S.g.round = 0;
          try { if (S.g.dbl === S.g.round) { SND.show(); show('<div class="mid"><div class="huge">⚡</div><h1>Doppelte Punkte!</h1></div>'); await ctx().sleep(2); } if ((await G.round(ctx(), S.g.round)) === 'end') S.g.round = S.g.rounds; } catch (e) { if (e !== Skip) throw e; S.g.score = JSON.parse(snap); toast('Runde übersprungen'); }
          setHost({}); S.g.round++; saveS();
        }
        await finishGame(G);
      }
      await finale();
    } catch (e) {
      if (e !== Abort && e !== Skip) { console.error(e); toast('Fehler: ' + e.message); window.LAST_ERR = e; view = 'resume'; render(); return; }
      if (e === Skip) { run(); return; }
    }
    S = null; saveS(); hostInfo = {}; view = 'lobby'; lobbyOut('Das war’s – oder noch eine Runde?'); render();
  }
  async function intro(G) {
    SND.show(); tell(() => G.name); setHost({ t: G.name, info: G.desc });
    show(`<div class="mid intro"><div class="huge">${G.icon}</div><p>${S.plan.length > 1 ? `Spiel ${S.i + 1} von ${S.plan.length}` : ''}</p><h1>${esc(G.name)}</h1><p class="lead">${esc(G.desc)}</p></div>`, { wide: true });
    try { await pause(9); } catch (e) { if (e !== Skip) throw e; }
  }
  async function finishGame(G) {
    const us = units().map((u) => Object.assign(u, { pts: Math.round(u.us.reduce((a, x) => a + score(x), 0) / u.us.length) })).sort((a, b) => b.pts - a.pts);
    us.forEach((u) => { u.r = us.findIndex((x) => x.pts === u.pts); u.ev = u.pts > 0 ? PTS[u.r] : 0; S.total[u.id] += u.ev; });
    S.g.round = -1; S.i++; const doneG = S.g; S.g = null; saveS(); S.g = doneG; S.g.round = -1;
    SND.win(); const best = us[0].pts; tell((u) => { const x = us.find((y) => y.us.includes(u)); return `Platz ${x.r + 1} mit ${x.pts} Punkten`; });
    show(`<div class="mid"><h1>${best ? '🏆 ' + us.filter((u) => u.pts === best).map((u) => esc(u.name)).join(' & ') : 'Unentschieden'}</h1>
      <div class="board">${us.map((u) => `<div class="row" style="--c:${u.color}"><i>${u.r + 1}.</i><b>${esc(u.name)}${S.teams ? `<small>${u.us.map((x) => esc(nameOf(x))).join(', ')}</small>` : ''}</b><span>${u.pts}</span>${S.evening ? `<em>+${u.ev}</em>` : ''}</div>`).join('')}</div></div>`, { wide: true });
    S.g = null; setHost({ t: G.name + ' ist vorbei' });
    try { await pause(12); } catch (e) { if (e !== Skip) throw e; }
    if (S.evening && S.i < S.plan.length) { totals('Zwischenstand'); try { await pause(9); } catch (e) { if (e !== Skip) throw e; } }
  }
  function totals(t) {
    const us = units().sort((a, b) => S.total[b.id] - S.total[a.id]);
    show(`<div class="mid"><h1>${t}</h1><div class="board">${us.map((u) => `<div class="row" style="--c:${u.color}"><i>${us.findIndex((x) => S.total[x.id] === S.total[u.id]) + 1}.</i><b>${esc(u.name)}</b><span>${S.total[u.id]}</span></div>`).join('')}</div></div>`, { wide: true });
  }
  async function finale() {
    if (!S.evening) return;
    const us = units(), m = Math.max(...us.map((u) => S.total[u.id])), w = us.filter((u) => S.total[u.id] === m);
    totals(`👑 ${w.map((u) => esc(u.name)).join(' & ')} ${w.length > 1 ? 'teilen sich den Sieg' : 'gewinnt den Abend'}!`); SND.win(); confetti();
    tell((u) => (w.some((x) => x.us.includes(u)) ? '👑 Gewonnen!' : 'Danke fürs Mitspielen!')); $('#nextBtn').hidden = false;
    await step(() => {});
  }
  function confetti() { const d = document.createElement('div'); d.className = 'conf'; d.innerHTML = Array.from({ length: 80 }, () => `<i style="left:${rnd(100)}%;background:${pick(COLORS)};animation-delay:${Math.random() * 2}s"></i>`).join(''); document.body.append(d); setTimeout(() => d.remove(), 7000); }

  /* ---------- Lobby ---------- */
  const url = () => location.origin + location.pathname + '?r=' + code;
  const seg = (k, opts) => `<div class="seg">${opts.map(([v, l]) => `<button class="${cfg[k] === v ? 'on' : ''}" data-s="set" data-k="${k}" data-v='${JSON.stringify(v)}'>${l}</button>`).join('')}</div>`;
  function render() {
    document.body.className = 'stage';
    if (view === 'resume') { app().innerHTML = `<div class="mid"><h1>Weiterspielen?</h1><p>Es läuft noch ein Spiel. Die angefangene Runde beginnt neu.</p><button class="big pri" data-s="resume">▶ Weiter</button><button class="ghost" data-s="drop">Verwerfen</button></div>`; return; }
    if (view === 'custom') return customView();
    const all = everyone(), n = cast().length, err = startable();
    if (cfg.teams && (!tm || tm.length !== cfg.teams || tm.flat().sort().join() !== cast().map((p) => p.u).sort().join())) tm = n ? makeTeams() : null;
    const y = app().firstElementChild ? (app().querySelector('.setup') || {}).scrollTop || 0 : 0;
    app().innerHTML = `<div class="lobby"><section class="join"><h1>🎪 Showtime Zuhause</h1>${qrSVG(url())}<div class="roomcode">${esc(code)}</div><p class="sub">${esc(url().replace(/^https?:\/\//, ''))}</p>
      <div class="plist">${all.map((p) => `<button class="chip" data-s="kick" data-v="${esc(p.u)}">${cfg.mode === 'host' && cfg.host === p.u ? '🎙 ' : ''}${esc(p.name)} ✕</button>`).join('') || '<p class="sub">Scannt den Code mit dem Handy</p>'}</div>
      ${all.length > 9 ? '' : ''}<button class="big pri" data-s="begin" ${err ? 'disabled' : ''}>Showtime! 🎬</button><p class="err">${esc(err)}</p></section>
      <section class="setup"><h3>Was spielen wir?</h3>${seg('evening', [[true, 'Spieleabend'], [false, 'Einzelspiel']])}
      <h3>Moderation</h3>${seg('mode', [['auto', 'App moderiert'], ['host', 'Jemand ist Host']])}
      ${cfg.mode === 'host' ? `<div class="seg wrap">${all.map((p) => `<button class="${cfg.host === p.u ? 'on' : ''}" data-s="set" data-k="host" data-v='${JSON.stringify(p.u)}'>🎙 ${esc(p.name)}</button>`).join('')}</div>` : ''}
      <h3>Wertung</h3>${seg('teams', [[0, 'Solo'], [2, '2 Teams'], [3, '3 Teams'], [4, '4 Teams']])}
      ${cfg.teams && tm ? `<div class="teams">${tm.map((t, i) => `<div style="--c:${COLORS[i]}">${t.map((u) => `<button data-s="move" data-v="${esc(u)}">${esc((players[u] || {}).name)}</button>`).join('')}</div>`).join('')}</div><button class="ghost sm" data-s="mix">🔀 Neu mischen</button>` : ''}
      <h3>Ort</h3>${seg('place', [['ort', 'Zusammen im Raum'], ['discord', 'Discord']])}
      <h3>Länge</h3>${seg('len', [[0, 'Kurz'], [1, 'Normal'], [2, 'Lang']])}
      <h3>Inhalte</h3>${seg('adult', [[false, 'Jugendfrei'], [true, 'Mit 18+']])}
      <h3>Spiele ${cfg.evening ? `<small>${cfg.plan.length} gewählt, Reihenfolge = Antippen</small>` : ''}</h3>
      ${cfg.evening ? '<div class="row2"><button class="ghost sm" data-s="rand">🎲 5 zufällige</button><button class="ghost sm" data-s="clear">Leeren</button></div>' : ''}
      <div class="games">${GAMES.map((g) => { const i = cfg.evening ? cfg.plan.indexOf(g.id) : cfg.single === g.id ? 0 : -1; return `<button class="${i >= 0 ? 'on' : ''}" data-s="game" data-v="${g.id}" ${g.min > Math.max(n, 2) && n >= 2 ? 'disabled' : ''}>${i >= 0 ? `<i>${cfg.evening ? i + 1 : '✓'}</i>` : ''}<span>${g.icon}</span><b>${esc(g.name)}</b><small>${esc(g.short)}</small></button>`; }).join('')}</div>
      <div class="row2"><button class="ghost" data-s="custom">✏️ Eigene Inhalte (${custom.length})</button><button class="ghost" data-s="close">Raum schließen</button></div></section></div>`;
    $('.setup').scrollTop = y;
  }
  const KINDS = { quiz: ['Quizfrage', 'Frage | richtig | falsch | falsch | falsch'], skala: ['Skala', 'linkes Ende | rechtes Ende'], gedanke: ['Ein Gedanke', 'Nenne …'], andere: ['Andere Frage', 'Frage für alle | Frage für eine Person'], rang: ['Ranking', 'Wer …?'], janein: ['Ja/Nein', 'Hast du schon mal …?'], luege: ['Erfundene Antworten', 'Satz mit ___ | richtige Lösung'], erkl: ['Begriff', 'Begriff: verboten, verboten, verboten'] };
  function parse(k, t, a) {
    const p = t.split('|').map((x) => x.trim()).filter(Boolean);
    if (k === 'quiz') return p.length === 5 && new Set(p.slice(1)).size === 4 ? { c: '★ Eigene Fragen', q: p[0], o: p.slice(1), a } : null;
    if (k === 'skala' || k === 'andere') return p.length === 2 ? { p, a } : null;
    if (k === 'luege') return p.length === 2 && p[0].includes('___') ? { p, a } : null;
    if (k === 'erkl') { const [w, f] = t.split(':'); return w.trim() ? { w: w.trim(), f: (f || '').split(',').map((x) => x.trim()).filter(Boolean), a } : null; }
    return t.trim() ? { t: t.trim(), a } : null;
  }
  function customView() {
    const mine = custom.map((x, i) => ({ x, i })).filter((o) => o.x.k === custKind);
    app().innerHTML = `<div class="cust"><div class="row2"><button class="ghost" data-s="back">← Zurück</button><h2>Eigene Inhalte</h2></div><div class="seg wrap">${Object.entries(KINDS).map(([k, v]) => `<button class="${custKind === k ? 'on' : ''}" data-s="kind" data-v="${k}">${v[0]}</button>`).join('')}</div>
      <p class="sub">Eine pro Zeile: <b>${esc(KINDS[custKind][1])}</b></p><textarea id="ct" rows="5"></textarea><label><input type="checkbox" id="c18"> 18+</label><button class="big pri" data-s="addc">Hinzufügen</button>
      <div>${mine.map((o) => `<div class="ci"><span>${o.x.d.a ? '🔞 ' : ''}${esc(o.x.raw)}</span><button data-s="delc" data-v="${o.i}">🗑</button></div>`).join('')}</div></div>`;
  }
  function menu() {
    const d = $('#dlg'); const on = view === 'game';
    d.innerHTML = `<div class="mid"><h2>Menü</h2><p class="sub">Code ${esc(code)} · ${esc(url())}</p>${on ? '<button class="big" data-s="mskip">⏭ Runde überspringen</button><button class="big" data-s="mabort">🛑 Zurück zur Lobby</button>' : ''}<button class="big pri" data-s="mclose">Weiterspielen</button></div>`; d.showModal();
  }
  const A = {
    set(b) { cfg[b.dataset.k] = JSON.parse(b.dataset.v); if (b.dataset.k === 'teams') tm = null; save(); render(); },
    game(b) { const v = b.dataset.v; if (cfg.evening) cfg.plan = cfg.plan.includes(v) ? cfg.plan.filter((x) => x !== v) : cfg.plan.concat(v); else cfg.single = v; save(); render(); },
    rand() { const n = Math.max(2, cast().length); cfg.plan = shuffle(GAMES.filter((g) => g.min <= n)).slice(0, 5).map((g) => g.id); save(); render(); },
    clear() { cfg.plan = []; save(); render(); }, begin, mix() { tm = makeTeams(); render(); },
    move(b) { const u = b.dataset.v, i = tm.findIndex((t) => t.includes(u)); tm[i] = tm[i].filter((x) => x !== u); tm[(i + 1) % tm.length].push(u); render(); },
    kick(b) { if (confirm('Diese Person entfernen?')) Net.del(`rooms/${code}/players/${b.dataset.v}`).catch(netErr); },
    async close() { if (!confirm('Raum für alle schließen?')) return; try { await Net.del('out/' + code); await Net.del('inp/' + code); await Net.del('rooms/' + code); } catch (e) { netErr(e); } store.del('st-stage'); store.del('st-session'); location.href = location.pathname; },
    next() { if (!$('#nextBtn').hidden && cur) cur.res(); }, menu,
    mclose() { $('#dlg').close(); }, mskip() { $('#dlg').close(); if (cur) cur.rej(Skip); }, mabort() { $('#dlg').close(); if (cur) cur.rej(Abort); },
    resume() { run(); }, drop() { S = null; saveS(); view = 'lobby'; lobbyOut(); render(); },
    custom() { view = 'custom'; render(); }, back() { view = 'lobby'; render(); }, kind(b) { custKind = b.dataset.v; render(); },
    addc() { const bad = []; let n = 0; const a = $('#c18').checked; lines($('#ct').value).forEach((l) => { const d = parse(custKind, l, a); if (d) { custom.push({ k: custKind, d, raw: l }); n++; } else bad.push(l); }); store.set('st-custom', custom); render(); $('#ct').value = bad.join('\n'); toast(bad.length ? `${bad.length} Zeile(n) passen nicht zum Format` : `${n} hinzugefügt`); },
    delc(b) { custom.splice(+b.dataset.v, 1); store.set('st-custom', custom); render(); },
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b && !b.disabled && A[b.dataset.s]) A[b.dataset.s](b); });
  return { start, dbg: () => ({ S, view, code }) };
})();
