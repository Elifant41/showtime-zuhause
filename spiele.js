'use strict';
/* Die 17 Spiele. Jede Runde läuft über c.ask / c.show / c.pause (siehe buehne.js). */
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const H = {
  q: (cat, t, extra = '') => `<div class="qq">${cat ? `<div class="tag">${esc(cat)}</div>` : ''}<h1>${esc(t)}</h1>${extra}</div>`,
  opts: (o, right) => `<div class="sopts">${o.map((x, i) => `<div class="o${i % 4} ${right == null ? '' : i === right ? 'yes' : 'no'}">${x.flag ? flagSVG(x.flag) : esc(x.l || x)}</div>`).join('')}</div>`,
  list: (rows) => `<div class="slist">${rows.map((r) => `<div>${r}</div>`).join('')}</div>`,
  names: (c, us) => us.map((u) => c.tag(u)).join(' ') || '–',
};
const num = (n) => n.toLocaleString('de-DE');
const fast = (rt, secs) => Math.round(100 * (1 - Math.min(1, rt / 1000 / secs) * 0.5)); // 100 … 50 Punkte
const wait = (t) => () => ({ k: 'wait', t });
// Multiple Choice für alle mit Tempo-Punkten
async function mc(c, { cat, q, o, right, secs = 20, who = c.ps, img, sol, score = true, expl = '' }) {
  c.setHost({ t: q, sol: sol || (o[right].l || o[right].flag || o[right]) });
  c.show(H.q(cat, q, img ? imgHTML(img) : '') + H.opts(o));
  const a = await c.ask({ who, secs, screen: () => ({ k: 'choice', t: q, tag: cat, img, opts: o.map((x) => (x.flag ? { flag: x.flag } : { l: x })) }) });
  const hit = who.filter((u) => a[u] && +a[u].v === right), gain = {};
  if (score) hit.forEach((u) => { gain[u] = c.add(u, fast(a[u].rt, secs)); });
  c.show(H.q(cat, q, img ? imgHTML(img) : '') + H.opts(o, right) + `<p class="res">Richtig: ${H.names(c, hit)}${expl ? `<br>${esc(expl)}` : ''}</p>`);
  hit.length ? SND.good() : SND.bad();
  c.tell((u) => (who.includes(u) ? (hit.includes(u) ? `✅ Richtig!${gain[u] ? ' +' + gain[u] : ''}` : '❌ Leider falsch') : null));
  return { hit, a };
}
// Buzzern: Reaktionszeit ab Anzeige zählt, kurze Nachfrist gleicht Verzögerungen aus
async function buzzRound(c, { cat, q, o, right, img, secs = 25, answer, extra = '' }) {
  let alive = c.ps.slice(), winner = null;
  const left = () => Math.max(6, img ? (img.t0 + img.dur * 1000 - c.now()) / 1000 + 5 : secs);
  const view = (x = '') => c.show(H.q(cat, q, (img ? imgHTML(img) : '') + extra + x), { img });
  while (alive.length && winner == null) {
    c.setHost({ t: q, sol: answer, info: 'Warte auf Buzzer' }); view();
    let grace = null; const got = {};
    await c.ask({ who: alive, secs: left(), others: wait('Du bist in dieser Runde raus'), screen: () => ({ k: 'buzz', t: q, tag: cat, img }),
      on(u, m, _g, api) { if (got[u] != null) return; got[u] = m.rt; if (!grace) grace = setTimeout(() => api.end(), c.remote ? 900 : 350); c.mark(Object.keys(got)); } });
    clearTimeout(grace);
    const us = Object.keys(got).sort((a, b) => got[a] - got[b]); if (!us.length) break;
    const u = us[0]; SND.buzz(); let ok = false;
    if (img) img.t0 = Math.min(img.t0, c.now() + 1); const t = c.now();
    view(`<h2>${c.tag(u)} hat gebuzzert!</h2>`);
    if (c.host) {
      c.setHost({ t: `${c.name(u)} antwortet`, sol: answer, btns: [{ v: 'yes', l: '✅ Richtig' }, { v: 'no', l: '❌ Falsch' }], on: (a) => { if (a === 'yes' || a === 'no') { ok = a === 'yes'; c._judge(); return true; } return a === 'next'; } });
      c.tell((x) => (x === u ? 'Sag deine Antwort laut!' : `${c.name(u)} antwortet`));
      await c.step((me) => { c._judge = () => me.res(); });
    } else {
      const order = shuffle(o.map((_, i) => i));
      const a = await c.ask({ who: [u], secs: 8, others: wait(`${c.name(u)} antwortet`), screen: () => ({ k: 'choice', t: 'Schnell, deine Antwort!', opts: order.map((i) => ({ v: String(i), l: o[i] })) }) });
      ok = !!a[u] && +a[u].v === right;
    }
    if (img) img.t0 += c.now() - t; // während der Antwort steht das Bild still
    if (ok) winner = u; else { SND.bad(); c.add(u, -50); alive = alive.filter((x) => x !== u); if (alive.length) { view(`<h2>${c.tag(u)} liegt falsch (−50)</h2>`); c.tell((x) => (x === u ? '❌ Falsch −50' : 'Gleich weiter …')); await c.sleep(1.5); } }
  }
  if (winner) { const p = c.add(winner, 100); SND.good(); c.tell((u) => (u === winner ? `✅ +${p}` : `${c.name(winner)} hat's`)); }
  if (img) img.t0 = 1;
  c.setHost({ t: 'Auflösung', sol: answer });
  c.show(H.q(cat, q, (img ? imgHTML(img) : '') + extra) + `<p class="res big">${esc(answer)}</p><p class="res">${winner ? c.tag(winner) : 'Niemand'} holt den Punkt</p>`, { img });
  await c.pause(6);
}
const quizQ = (c, pool) => { const x = c.draw(pool || 'quiz', c.content('quiz'), { cat: (y) => y.c }); const o = shuffle(x.o); return { cat: x.c, q: x.q, o, right: o.indexOf(x.o[0]), sol: x.o[0] }; };
// Abstimmung auf eine Person
async function vote(c, q, secs = 40) {
  return c.ask({ who: c.ps, secs, ok: (u, v) => v !== u && c.ps.includes(v), screen: (u) => ({ k: 'choice', t: q, opts: c.ps.filter((x) => x !== u).map((x) => ({ v: x, l: c.name(x) })) }) });
}
const tally = (a) => { const t = {}; Object.values(a).forEach((x) => { t[x.v] = (t[x.v] || 0) + 1; }); return t; };
function topVoted(t) { const m = Math.max(0, ...Object.values(t)); const k = Object.keys(t).filter((x) => t[x] === m); return k.length === 1 ? k[0] : null; }
async function discuss(c, html, secs) {
  c.show(html + '<h2>Diskutiert!</h2>'); c.tell(() => 'Diskutiert!');
  const b = document.getElementById('nextBtn'); if (b) b.hidden = false;
  await c.ask({ who: [], secs, screen: () => ({}), others: () => ({ k: 'wait', t: 'Diskutiert! Gleich wird abgestimmt' }) });
}

const GAMES = [
  { id: 'hl', icon: '📈', name: 'Höher oder tiefer', short: 'Werte vergleichen', min: 2, rounds: [6, 10, 14], desc: 'Ist der nächste Wert höher oder tiefer? Wer schnell richtig liegt, bekommt mehr Punkte.',
    async round(c) {
      const t = c.draw('hl', C.hl, { filter: (x) => x.c !== c.s.last }); c.s.last = t.c;
      let a, b; const seen = c.s.seen = c.s.seen || []; let n = 0;
      do { [a, b] = shuffle(t.items); } while (a[1] === b[1] || (seen.includes(t.c + b[0]) && n++ < 20));
      seen.push(t.c + b[0]);
      const year = /Jahr \(|Jahr der|\(Jahr\)/.test(t.c), f = (v) => (year ? String(v) : num(v)); const up = b[1] > a[1] ? 0 : 1;
      await mc(c, { cat: t.c, q: `${a[0]}: ${f(a[1])} – und ${b[0]}?`, o: year ? ['⬆ Später', '⬇ Früher'] : ['⬆ Höher', '⬇ Tiefer'], right: up, secs: 15, sol: f(b[1]), expl: `${b[0]}: ${f(b[1])}` });
      await c.pause(6);
    } },
  { id: 'buzz', icon: '🔔', name: 'Buzzer-Quiz', short: 'Schnell sein, richtig liegen', min: 2, rounds: [6, 10, 15], desc: 'Wer zuerst buzzert, darf antworten. Richtig +100, falsch −50, dann dürfen die anderen.',
    async round(c) { const x = quizQ(c); await buzzRound(c, Object.assign(x, { answer: x.sol })); } },
  { id: 'tafel', icon: '🧩', name: 'Quiz-Tafel', short: 'Kategorie und Punkte wählen', min: 2, rounds: [15, 40, 50], dbl: false, desc: 'Reihum wählt eine Person Kategorie und Punkte und antwortet allein. Liegt sie falsch, haben die anderen 5 Sekunden zum Buzzern. Falsch kostet die Hälfte der Punkte.',
    setup(c) {
      const n = [3, 4, 5][c.cfg.len], all = []; while (all.length < n * (c.cfg.len ? 2 : 1)) all.push(c.draw('tafel', C.tafel, { filter: (x) => !all.includes(x) }));
      Object.assign(c.s, { n, cats: all, used: [], order: c.hasTeams ? interleave(c.teams) : shuffle(c.ps) });
    },
    async round(c, r) {
      const { n, order } = c.s, b = Math.floor(r / (n * 5)), cats = c.s.cats.slice(b * n, b * n + n), vals = [1, 2, 3, 4, 5].map((x) => x * 100 * (b + 1)), id = (k) => `${b}:${k}`;
      const free = cats.flatMap((_, i) => vals.map((_v, j) => `${i}-${j}`)).filter((k) => !c.s.used.includes(id(k))); if (!free.length) return;
      const u = order[r % order.length], usedNow = cats.flatMap((_, i) => vals.map((_v, j) => `${i}-${j}`)).filter((k) => !free.includes(k));
      if (b && r === n * 5) { SND.show(); c.show('<div class="mid"><div class="huge">2. Board</div><h1>Neue Kategorien, doppelte Punkte!</h1></div>'); c.tell(() => '2. Board: doppelte Punkte!'); await c.sleep(4); }
      const board = (sel) => `<div class="tafel" style="--n:${n}">${cats.map((x) => `<b>${esc(x.t)}</b>`).join('')}${vals.map((v, j) => cats.map((_, i) => `<i class="${usedNow.includes(`${i}-${j}`) ? 'off' : ''} ${sel === `${i}-${j}` ? 'sel' : ''}">${usedNow.includes(`${i}-${j}`) ? '' : v}</i>`).join('')).join('')}</div>`;
      c.setHost({ t: `${c.name(u)} wählt` }); c.show(`<h2>${c.tag(u)} wählt</h2>` + board());
      const p = await c.ask({ who: [u], secs: 25, ok: (_, v) => free.includes(v), others: wait(`${c.name(u)} wählt`), screen: () => ({ k: 'board', t: 'Du bist dran: wähle!', cats: cats.map((x) => x.t), vals, used: usedNow }) });
      const k = p[u] ? p[u].v : pick(free), [ci, vi] = k.split('-').map(Number), V = vals[vi], x = cats[ci].qs[vi], sol = x.o[0], o = shuffle(x.o), right = o.indexOf(sol), tried = [];
      c.s.used.push(id(k)); c.save(); c.show(`<h2>${c.tag(u)} nimmt ${V}</h2>` + board(k)); SND.show(); c.setHost({ t: x.q, sol }); await c.sleep(1.5);
      const cat = `${cats[ci].t} · ${V}`, log = [];
      const view = (h, done) => c.show(H.q(cat, x.q) + (c.host ? '' : H.opts(o, done ? right : null).replace(/<div class="o(\d)/g, (m, i) => (!done && tried.includes(+i) ? `<div class="o${i} no` : m))) + `<h2>${h}</h2>` + (log.length ? `<p class="res">${log.join(' ')}</p>` : ''));
      const answer = async (w, secs) => {
        view(`${c.tag(w)} antwortet`); let ok = false;
        if (c.host) {
          let judge; c.setHost({ t: `${c.name(w)}: ${x.q}`, sol, btns: [{ v: 'yes', l: '✅ Richtig' }, { v: 'no', l: '❌ Falsch' }], on: (a) => { if (a === 'yes' || a === 'no') { ok = a === 'yes'; judge(); return true; } return a === 'next'; } });
          c.ps.forEach((y) => c.out(y, { k: 'wait', tag: cat, t: x.q, sub: y === w ? 'Sag deine Antwort laut!' : `${c.name(w)} antwortet` })); await c.step((me) => { judge = () => me.res(); }); c.setHost({ t: x.q, sol });
        } else {
          const left = o.map((_, i) => i).filter((i) => !tried.includes(i));
          const a = await c.ask({ who: [w], secs, ok: (_, v) => left.includes(+v), others: () => ({ k: 'wait', tag: cat, t: x.q, sub: `${c.name(w)} antwortet` }), screen: () => ({ k: 'choice', tag: cat, t: x.q, opts: left.map((i) => ({ v: String(i), l: o[i] })) }) });
          if (a[w]) { ok = +a[w].v === right; if (!ok) tried.push(+a[w].v); }
        }
        const d = c.credit(w, ok ? V : -V / 2); log.push(`${c.tag(w)} ${d > 0 ? '+' : ''}${d}`); ok ? SND.good() : SND.bad(); return ok;
      };
      let won = (await answer(u, 20)) ? u : null;
      let alive = c.ps.filter((y) => (c.hasTeams ? c.teamOf(y) !== c.teamOf(u) : y !== u));
      while (!won && alive.length && tried.length < 3) {
        view('Wer buzzert? 5 Sekunden!'); let grace = null; const got = {};
        try {
          await c.ask({ who: alive, secs: 5, others: wait('Die anderen dürfen buzzern'), screen: () => ({ k: 'buzz', tag: cat, t: x.q, sub: `Falsch kostet ${V / 2}` }),
            on(y, m, _g, api) { if (got[y] != null) return; got[y] = m.rt; c.mark(Object.keys(got)); if (!grace) grace = setTimeout(() => api.end(), c.remote ? 900 : 350); } });
        } finally { clearTimeout(grace); }
        const w = Object.keys(got).sort((y, z) => got[y] - got[z])[0]; if (!w) break;
        SND.buzz(); if (await answer(w, 8)) won = w; else alive = alive.filter((y) => (c.hasTeams ? c.teamOf(y) !== c.teamOf(w) : y !== w));
      }
      c.setHost({ t: 'Auflösung', sol }); view(won ? `${c.tag(won)} holt ${V}!` : 'Niemand holt die Punkte', true);
      const main = document.querySelector('.st-body main'); if (main) main.insertAdjacentHTML('beforeend', `<p class="res big">${esc(sol)}</p>`);
      c.tell((y) => (y === won ? `✅ +${V}` : `Lösung: ${sol}`)); await c.pause(4);
    } },
  { id: 'four', icon: '🎯', name: 'Vier Antworten', short: 'Quiz für alle gleichzeitig', min: 2, rounds: [6, 10, 15], desc: 'Vier Antworten, eine stimmt. Alle tippen gleichzeitig, schneller bringt mehr.',
    async round(c) { await mc(c, quizQ(c)); await c.pause(5); } },
  { id: 'skala', icon: '🌡️', name: 'Skala treffen', short: 'Hinweis geben, Punkt finden', min: 2, rounds: [(n) => n, (n) => n * 2, (n) => n * 3], dbl: false, desc: 'Eine Person kennt eine geheime Stelle auf der Skala und gibt dazu einen Hinweis. Die anderen (bei Teams: das eigene Team) suchen die Stelle.',
    async round(c, r) {
      const order = c.s.order || (c.s.order = c.hasTeams ? interleave(c.teams) : shuffle(c.ps));
      const g = order[r % order.length]; let who = c.ps.filter((u) => u !== g); if (c.hasTeams) who = who.filter((u) => c.teamOf(u) === c.teamOf(g));
      if (!who.length) who = c.ps.filter((u) => u !== g);
      const x = c.draw('skala', c.content('skala')), pos = 4 + rnd(93), [l, rr] = x.p;
      const sc = (inner = '') => `<div class="scale"><div class="ends"><b>${esc(l)}</b><b>${esc(rr)}</b></div><div class="strip">${inner}</div></div>`;
      c.setHost({ t: `${c.name(g)} gibt einen Hinweis`, sol: `${l} ↔ ${rr}: ${pos} %` });
      c.show(H.q('', `${c.name(g)} denkt nach …`) + sc());
      const a = await c.ask({ who: [g], secs: 60, others: wait(`${c.name(g)} überlegt einen Hinweis`), screen: () => ({ k: 'clue', l, r: rr, pos, t: 'Welcher Begriff passt genau hierhin?' }) });
      if (!a[g]) { c.show(H.q('', 'Kein Hinweis – weiter geht’s')); return c.pause(3); }
      const clue = String(a[g].v).slice(0, 30);
      c.show(H.q(`Hinweis von ${c.name(g)}`, clue) + sc());
      const b = await c.ask({ who, secs: 40, others: wait(`Hinweis: ${clue}`), screen: () => ({ k: 'slider', l, r: rr, t: clue, sub: 'Wo liegt das auf der Skala?' }) });
      const pt = (v) => { const d = Math.abs(v - pos); return d <= 3 ? 100 : d <= 8 ? 75 : d <= 15 ? 50 : d <= 25 ? 25 : 0; }, gain = {};
      who.forEach((u) => { gain[u] = b[u] ? c.add(u, pt(+b[u].v)) : 0; }); gain[g] = c.add(g, avg(who.map((u) => gain[u])));
      c.show(H.q(`Hinweis von ${c.name(g)}`, clue) + sc(`<i class="target" style="left:${pos}%"></i>` + who.filter((u) => b[u]).map((u) => `<u style="left:${Math.max(0, Math.min(100, +b[u].v || 0))}%">${c.tag(u)}</u>`).join('')) + `<p class="res">${[g, ...who].map((u) => `${c.tag(u)} +${gain[u]}`).join(' ')}</p>`);
      SND.good(); c.tell((u) => (gain[u] != null ? `+${gain[u]}` : null)); await c.pause(9);
    } },
  { id: 'gleich', icon: '🧠', name: 'Ein Gedanke', short: 'Das Gleiche denken', min: 3, rounds: [5, 8, 12], desc: 'Alle schreiben heimlich eine Antwort. Je mehr dasselbe denken, desto mehr Punkte.',
    async round(c) {
      const x = c.draw('gedanke', c.content('gedanke')); c.setHost({ t: x.t }); c.show(H.q('', x.t));
      const a = await c.ask({ who: c.ps, secs: 35, screen: () => ({ k: 'text', t: x.t, max: 24 }) });
      const gr = []; c.ps.filter((u) => a[u]).forEach((u) => { const g = gr.find((y) => same(y.t, a[u].v)); g ? g.us.push(u) : gr.push({ t: String(a[u].v).slice(0, 24), us: [u] }); });
      gr.sort((p, q) => q.us.length - p.us.length); const gain = {};
      gr.forEach((g) => g.us.forEach((u) => { gain[u] = c.add(u, (g.us.length - 1) * 50); }));
      c.setHost({ t: x.t, info: 'Meinten zwei dasselbe? Mit +50 ausgleichen.' });
      c.show(H.q('', x.t) + H.list(gr.map((g) => `<b>${esc(g.t)}</b> ${H.names(c, g.us)} <em>+${gain[g.us[0]]}</em>`)));
      c.tell((u) => (gain[u] ? `+${gain[u]} – gleicher Gedanke!` : 'Das hatte sonst niemand')); await c.pause(8);
    } },
  { id: 'andere', icon: '🕵️', name: 'Andere Frage', short: 'Wer hat etwas anderes gelesen?', min: 3, rounds: [3, 5, 8], desc: 'Alle bekommen dieselbe Frage, nur eine Person eine andere – und weiß es selbst nicht. Findet sie!',
    async round(c) {
      const x = c.draw('andere', c.content('andere')), odd = pickFair(c, 'odd'), rev = Math.random() < 0.5, [A, B] = rev ? [x.p[1], x.p[0]] : x.p;
      c.setHost({ t: A, sol: `${c.name(odd)} hat: ${B}` }); c.show(H.q('', 'Beantwortet die Frage auf eurem Handy'));
      const a = await c.ask({ who: c.ps, secs: 50, screen: (u) => ({ k: 'text', t: u === odd ? B : A, max: 40 }) });
      const v = H.q('Die Frage lautete', A) + H.list(shuffle(c.ps).map((u) => `${c.tag(u)} <b>${esc(a[u] ? String(a[u].v).slice(0, 40) : '–')}</b>`));
      await discuss(c, v, 60); c.show(v + '<h2>Stimmt ab!</h2>');
      const w = await vote(c, 'Wer hatte die andere Frage?'); const gain = {};
      c.ps.forEach((u) => { if (u === odd) return; if (w[u] && w[u].v === odd) gain[u] = c.add(u, 100); });
      const t = tally(w); if (topVoted(t) !== odd) gain[odd] = c.add(odd, 150);
      c.show(H.q('Es war', c.name(odd)) + `<p class="res big">„${esc(B)}“</p><p class="res">Erkannt von: ${H.names(c, c.ps.filter((u) => u !== odd && gain[u]))}</p>`);
      SND.show(); c.tell((u) => (gain[u] ? `+${gain[u]}` : 'Diesmal nichts')); await c.pause(8);
    } },
  { id: 'raus', icon: '💀', name: 'Knockout', short: 'Falsch heißt Herz weg', min: 2, rounds: [10, 15, 25], dbl: false, desc: 'Jede falsche Antwort kostet ein Herz. Die Zeit wird immer knapper. Wer bleibt übrig?',
    setup(c) { c.s.l = {}; c.ps.forEach((u) => { c.s.l[u] = 3; }); },
    async round(c, r) {
      const L = c.s.l, alive = c.ps.filter((u) => L[u] > 0), x = quizQ(c);
      const { hit } = await mc(c, Object.assign(x, { who: alive, secs: Math.max(7, 18 - r), score: false }));
      const before = alive.slice(); alive.forEach((u) => { if (!hit.includes(u)) L[u]--; else c.add(u, 50); });
      let still = before.filter((u) => L[u] > 0); let none = '';
      if (!still.length) { before.forEach((u) => { L[u] = 1; }); still = before; none = '<p class="res">Alle wären raus – alle bleiben drin!</p>'; }
      await c.pause(4); const end = still.length === 1; if (end) { c.add(still[0], 200); SND.win(); }
      c.show(H.q('', end ? `${c.name(still[0])} bleibt übrig!` : 'Wer ist noch dabei?') + H.list(c.ps.map((u) => `${c.tag(u)} ${L[u] > 0 ? '❤️'.repeat(L[u]) : '💀'}`)) + none); await c.pause(4);
      return end ? 'end' : undefined;
    } },
  { id: 'leben', icon: '🔗', name: 'Reihum', short: 'Nennen, bis keiner mehr kann', min: 2, rounds: [2, 3, 5], dbl: false, desc: 'Reihum nennt jeder etwas aus der Kategorie. Falsch, doppelt oder zu langsam: ein Leben weg. Jeder hat zwei.',
    async round(c) {
      const K = c.draw('ketten', C.ketten), L = {}, said = []; c.ps.forEach((u) => { L[u] = 2; }); let order = shuffle(c.ps), i = 0, log = '';
      while (order.filter((u) => L[u] > 0).length > 1 && said.length < K.l.length) {
        const u = order[i++ % order.length]; if (L[u] <= 0) continue;
        const v = (x) => c.show(H.q('', K.t, `<h2>${c.tag(u)} ist dran</h2><p class="res">${x}</p>`) + H.list(c.ps.map((p) => `${c.tag(p)} ${L[p] > 0 ? '❤️'.repeat(L[p]) : '💀'}`)) + `<div class="said">${said.map((s) => `<span>${esc(label(K.l[s]))}</span>`).join('')}</div>`);
        v(log); let force = false; c.setHost({ t: `${c.name(u)} ist dran`, sol: K.t, info: 'Noch offen: ' + K.l.filter((_, j) => !said.includes(j)).map(label).join(', ') });
        const a = await c.ask({ who: [u], secs: 15, others: wait(`${c.name(u)} ist dran`), screen: () => ({ k: 'text', t: K.t, sub: 'Nenne etwas, das noch fehlt' }) });
        const s = a[u] ? String(a[u].v).slice(0, 40) : '', j = s ? findIn(K.l, s) : -1; force = j >= 0 && !said.includes(j);
        if (force) { said.push(j); c.add(u, 20); SND.good(); log = `✅ ${esc(label(K.l[j]))}`; } else { L[u]--; SND.bad(); log = `❌ ${s ? '„' + esc(s) + '“ ' + (j >= 0 ? 'war schon' : 'zählt nicht') : 'Zeit um'}`; }
        c.side(); v(log); await c.sleep(1.2);
      }
      const w = c.ps.filter((u) => L[u] > 0); w.forEach((u) => c.add(u, Math.round(100 / w.length)));
      c.show(H.q(K.t, w.map((u) => c.name(u)).join(' & ') + ' gewinnt!') + `<p class="res">Es fehlten noch: ${K.l.filter((_, j) => !said.includes(j)).slice(0, 30).map((x) => esc(label(x))).join(', ') || 'nichts!'}</p>`); SND.win(); await c.pause(8);
    } },
  { id: 'top', icon: '🔟', name: 'Top-Liste', short: 'Je weiter unten, desto mehr', min: 2, rounds: [3, 5, 7], desc: 'Gesucht ist etwas aus der Liste. Der untere Platz bringt am meisten, aber wer daneben liegt, geht leer aus. Zwei Versuche pro Liste.',
    async round(c) {
      const T = c.draw('top', C.top), found = {}; let last = '';
      const v = (all) => c.show(H.q(`Top ${T.l.length}`, T.t) + `<div class="toplist">${T.l.map((x, i) => `<div class="${found[i] ? 'hit' : ''}"><i>${i + 1}</i>${found[i] || all ? esc(label(x)) : '???'} ${found[i] ? H.names(c, found[i]) : ''}</div>`).join('')}</div>${last}`);
      for (let k = 0; k < 2; k++) {
        c.setHost({ t: T.t, info: T.l.map((x, i) => `${i + 1}. ${label(x)}`).join('\n') }); v();
        const a = await c.ask({ who: c.ps, secs: 30, screen: () => ({ k: 'text', t: T.t, sub: `Versuch ${k + 1} von 2 – nichts, was schon aufgedeckt ist` }) });
        const gain = {}, was = Object.keys(found);
        c.ps.forEach((u) => { const i = a[u] ? findIn(T.l, String(a[u].v)) : -1; if (i >= 0 && !was.includes(String(i))) { (found[i] = found[i] || []).push(u); gain[u] = c.add(u, Math.round((i + 1) / T.l.length * 100)); } });
        last = `<p class="res">${c.ps.filter((u) => a[u] && !gain[u]).map((u) => `${c.tag(u)} „${esc(String(a[u].v).slice(0, 30))}“ ✗`).join(' ')}</p>`;
        c.tell((u) => (gain[u] ? `✅ +${gain[u]}` : '❌ Nicht (mehr) in der Liste')); v(k === 1); await c.pause(k ? 8 : 4);
      }
    } },
  { id: 'flagge', icon: '🚩', name: 'Flaggen', short: 'Land zur Flagge, Flagge zum Land', min: 2, rounds: [6, 10, 15], desc: 'Mal siehst du die Flagge, mal das Land. Schnell und richtig bringt am meisten.',
    async round(c) {
      const all = Object.keys(C.flaggen), n = c.draw('flaggen', all), o = shuffle([n, ...shuffle(all.filter((x) => x !== n)).slice(0, 3)]), right = o.indexOf(n);
      if (Math.random() < 0.5) await mc(c, { q: 'Welches Land?', o, right, secs: 12, img: { flag: n } }); else await mc(c, { q: `Welche Flagge hat ${n}?`, o: o.map((x) => ({ flag: x })), right, secs: 12 });
      await c.pause(4);
    } },
  { id: 'bild', icon: '🖼️', name: 'Bild-Enthüllung', short: 'Erkennen und buzzern', min: 2, rounds: [5, 8, 12], desc: 'Das Bild wird langsam sichtbar – unscharf, gezoomt, gedreht oder in Kacheln. Zuerst buzzern und richtig liegen!',
    async round(c) {
      const all = Object.keys(C.bilder), n = c.draw('bilder', all); let m; do { m = pick(['blur', 'zoom', 'spin', 'strip', 'tiles']); } while (m === c.s.m); c.s.m = m;
      const o = shuffle([n, ...shuffle(all.filter((x) => x !== n)).slice(0, 3)]);
      await buzzRound(c, { q: 'Was ist das?', o, right: o.indexOf(n), answer: n, img: { pic: n, m, t0: c.now() + 600, dur: 22, o: `${30 + rnd(40)}% ${30 + rnd(40)}%` } });
    } },
  { id: 'oder', icon: '⚖️', name: 'Entweder – oder', short: 'Festlegen und Risiko wählen', min: 2, rounds: [5, 8, 12], desc: 'Zwei Möglichkeiten, eine stimmt. Du wählst auch dein Risiko: vorsichtig ±0/+50 oder volles Risiko +150/−100.',
    async round(c) {
      const x = c.draw('oder', C.oder), [q, A, B, R, why] = x.p, o = [A, B], right = R === 'A' ? 0 : 1;
      c.setHost({ t: q, sol: o[right] + ' – ' + why }); c.show(H.q('', q) + H.opts(o));
      const a = await c.ask({ who: c.ps, secs: 25, screen: () => ({ k: 'choice', t: q, opts: [0, 1].flatMap((i) => [{ v: i + 's', l: `${o[i]} · vorsichtig` }, { v: i + 'r', l: `${o[i]} · Risiko 🔥` }]) }) }), gain = {};
      c.ps.forEach((u) => { if (!a[u]) return; const ok = +String(a[u].v)[0] === right, r = String(a[u].v)[1] === 'r'; gain[u] = c.add(u, ok ? (r ? 150 : 50) : r ? -100 : 0); });
      c.show(H.q('', q) + H.opts(o, right) + `<p class="res">${esc(why)}</p><p class="res">${c.ps.filter((u) => a[u]).map((u) => `${c.tag(u)} ${gain[u] > 0 ? '+' : ''}${gain[u]}${String(a[u].v)[1] === 'r' ? '🔥' : ''}`).join(' ')}</p>`);
      c.tell((u) => (gain[u] == null ? 'Keine Antwort' : gain[u] > 0 ? `✅ +${gain[u]}` : `❌ ${gain[u]}`)); await c.pause(8);
    } },
  { id: 'rang', icon: '🥇', name: 'Freunde-Ranking', short: 'Wie ordnet die Person euch ein?', min: 3, rounds: [(n) => Math.min(n, 3), (n) => n, (n) => n * 2], dbl: false, desc: 'Eine Person ordnet die ganze Runde zu einem Thema. Die anderen erraten die Reihenfolge.',
    async round(c, r) {
      const f = (c.s.order = c.s.order || shuffle(c.ps))[r % c.ps.length], x = c.draw('rang', c.content('rang')), items = (u) => c.ps.map((p) => ({ v: p, l: c.name(p) }));
      c.setHost({ t: x.t }); c.show(H.q(`Im Fokus: ${c.name(f)}`, x.t) + '<p class="res">Platz 1 = trifft am meisten zu</p>');
      const valid = (u, v) => Array.isArray(v) && v.length === c.ps.length && new Set(v).size === v.length && v.every((y) => c.ps.includes(y));
      const a = await c.ask({ who: c.ps, secs: 60, ok: valid, screen: (u) => ({ k: 'rank', t: x.t, sub: u === f ? 'Ordne alle: Platz 1 zuerst antippen' : `Wie ordnet ${c.name(f)}?`, items: items(u) }) });
      if (!a[f]) { c.show(H.q('', `${c.name(f)} war zu langsam`)); return c.pause(4); }
      const R = a[f].v, gain = {}, best = avg([0]);
      c.ps.forEach((u) => { if (u === f || !a[u]) return; let p = best; R.forEach((x2, i) => { const d = Math.abs(a[u].v.indexOf(x2) - i); p += d === 0 ? 1 : d === 1 ? 0.4 : 0; }); gain[u] = c.add(u, p / R.length * 100); });
      gain[f] = c.add(f, avg(c.ps.filter((u) => u !== f).map((u) => gain[u] || 0)));
      c.show(H.q(`So sieht es ${c.name(f)}`, x.t) + H.list(R.map((u, i) => `<i>${i + 1}.</i> ${c.tag(u)}`)) + `<p class="res">${c.ps.map((u) => `${c.tag(u)} +${gain[u] || 0}`).join(' ')}</p>`); c.tell((u) => `+${gain[u] || 0}`); await c.pause(9);
    } },
  { id: 'jn', icon: '🤫', name: 'Ja/Nein-Geheimnisse', short: 'Wie viele sagen Ja?', min: 3, rounds: [5, 8, 12], desc: 'Alle antworten anonym mit Ja oder Nein und tippen, wie viele Ja gesagt haben. Niemand erfährt, wer was geantwortet hat.',
    async round(c) {
      const x = c.draw('janein', c.content('janein')), n = c.ps.length; c.setHost({ t: x.t }); c.show(H.q('Anonym', x.t));
      const a = await c.ask({ who: c.ps, secs: 35, ok: (u, v) => Array.isArray(v) && (v[0] === 0 || v[0] === 1) && v[1] >= 0, screen: () => ({ k: 'ynum', t: x.t, n }) });
      const us = c.ps.filter((u) => a[u]), yes = us.filter((u) => a[u].v[0] === 1).length, gain = {};
      us.forEach((u) => { const d = Math.abs(a[u].v[1] - yes); gain[u] = c.add(u, d === 0 ? 100 : d === 1 ? 40 : 0); });
      c.show(H.q('', x.t) + `<div class="huge">${yes}× Ja</div><p class="res">von ${us.length} Antworten</p><p class="res">Genau richtig: ${H.names(c, us.filter((u) => a[u].v[1] === yes))}</p>`); SND.show();
      c.tell((u) => (gain[u] ? `+${gain[u]}` : 'Leider daneben')); await c.pause(7);
    } },
  { id: 'imp', icon: '🎭', name: 'Imposter', short: 'Eine Person kennt das Wort nicht', min: 3, rounds: [2, 4, 6], desc: 'Alle kennen das geheime Wort, nur der Imposter nicht. Reihum gibt jeder zwei Hinweise aus einem Wort. Danach wird abgestimmt.',
    async round(c) {
      const K = c.draw('imposter', C.imposter), w = pick(K.w), imp = pickFair(c, 'imp'), clues = {}; c.ps.forEach((u) => { clues[u] = []; });
      c.setHost({ t: `Imposter: ${c.name(imp)}`, sol: w }); c.show(H.q('Kategorie', K.c, '<p class="lead">Schau heimlich auf dein Handy</p>'));
      const role = (u) => (u === imp ? { secret: '🎭 Du bist der Imposter!' } : { secret: w });
      await c.ask({ who: c.ps, secs: 15, screen: (u) => Object.assign({ k: 'choice', t: `Kategorie: ${K.c}`, opts: [{ l: 'Verstanden' }] }, role(u)) });
      const tab = () => H.q('Kategorie', K.c) + H.list(c.ps.map((u) => `${c.tag(u)} ${clues[u].map((x) => `<b>${esc(x)}</b>`).join(' · ')}`));
      const order = shuffle(c.ps);
      for (let k = 0; k < 2; k++) for (const u of order) {
        c.show(tab() + `<h2>${c.tag(u)} gibt einen Hinweis</h2>`);
        const a = await c.ask({ who: [u], secs: 30, others: (p) => Object.assign({ k: 'wait', t: `${c.name(u)} ist dran` }, role(p)), screen: () => Object.assign({ k: 'text', t: `Hinweis ${k + 1} von 2`, sub: `Kategorie: ${K.c}`, ph: 'Ein Wort', max: 20 }, role(u)) });
        clues[u].push(a[u] ? String(a[u].v).slice(0, 20) : '–');
      }
      await discuss(c, tab(), 60); c.show(tab() + '<h2>Wer ist der Imposter?</h2>');
      const v = await vote(c, 'Wer ist der Imposter?'), t = tally(v), caught = topVoted(t) === imp, gain = {};
      c.ps.forEach((u) => { if (u !== imp && v[u] && v[u].v === imp) gain[u] = c.add(u, 75); });
      let saved = false;
      c.show(H.q('Der Imposter war', c.name(imp), `<h2>${caught ? 'Erwischt!' : 'Unentdeckt!'}</h2>`)); SND.show();
      if (caught) {
        const o = shuffle([w, ...shuffle(K.w.filter((x) => x !== w)).slice(0, 5)]);
        const g = await c.ask({ who: [imp], secs: 20, others: wait('Der Imposter rät das Wort …'), screen: () => ({ k: 'choice', t: 'Letzte Chance: Wie lautet das Wort?', opts: o.map((l) => ({ l })) }) });
        saved = !!g[imp] && o[+g[imp].v] === w; if (saved) gain[imp] = c.add(imp, 100); else c.ps.forEach((u) => { if (u !== imp) gain[u] = (gain[u] || 0) + c.add(u, 50); });
      } else { gain[imp] = c.add(imp, 200); await c.sleep(2); }
      c.show(H.q('Das Wort war', w, `<h2>${c.tag(imp)} ${caught ? (saved ? 'errät es trotzdem!' : 'wurde erwischt') : 'blieb unentdeckt'}</h2>`) + `<p class="res">${c.ps.map((u) => `${c.tag(u)} +${gain[u] || 0}`).join(' ')}</p>`);
      c.tell((u) => `+${gain[u] || 0}`); await c.pause(8);
    } },
  { id: 'luege', icon: '🤥', name: 'Erfundene Antworten', short: 'Bluffen und durchschauen', min: 3, rounds: [3, 5, 8], desc: 'Füllt die Lücke mit einer glaubwürdigen Lüge. Danach sucht ihr die Wahrheit. Punkte fürs Finden und für jeden, der auf dich reinfällt.',
    async round(c) {
      const x = c.draw('luege', c.content('luege')), [q, truth] = x.p; c.setHost({ t: q, sol: truth }); c.show(H.q('Erfinde eine Antwort', q));
      const isTrue = (v) => same(v, truth) || same(v, truth.split(' (')[0]);
      const a = await c.ask({ who: c.ps, secs: 50, screen: () => ({ k: 'text', t: q, sub: 'Erfinde eine glaubwürdige Lüge', max: 32 }) });
      const opts = [{ t: truth, by: [] }], gain = {}; c.ps.forEach((u) => { gain[u] = 0; });
      c.ps.forEach((u) => { if (!a[u]) return; const t = String(a[u].v).slice(0, 32); if (isTrue(t)) { gain[u] += c.add(u, 100); return; } const o = opts.slice(1).find((y) => same(y.t, t)); o ? o.by.push(u) : opts.push({ t, by: [u] }); });
      const sh = shuffle(opts); c.show(H.q('Was ist die Wahrheit?', q) + H.opts(sh.map((o) => o.t)));
      const v = await c.ask({ who: c.ps, secs: 35, ok: (u, i) => sh[+i] && !sh[+i].by.includes(u), screen: (u) => ({ k: 'choice', t: q, opts: sh.map((o, i) => ({ v: String(i), l: o.t })).filter((_, i) => !sh[i].by.includes(u)) }) });
      c.ps.forEach((u) => { if (!v[u]) return; const o = sh[+v[u].v]; if (!o.by.length) gain[u] += c.add(u, 100); else o.by.forEach((b) => { gain[b] += c.add(b, 50); }); });
      c.show(H.q('', q) + H.list(sh.map((o, i) => `<b class="${o.by.length ? '' : 'true'}">${o.by.length ? '' : '✅ '}${esc(o.t)}</b> ${o.by.length ? `<small>von ${H.names(c, o.by)}</small>` : ''} ← ${H.names(c, c.ps.filter((u) => v[u] && +v[u].v === i))}`)) + `<p class="res">${c.ps.map((u) => `${c.tag(u)} +${gain[u]}`).join(' ')}</p>`);
      SND.good(); c.tell((u) => `+${gain[u]}`); await c.pause(10);
    } },
  { id: 'erkl', icon: '🎨', name: 'Zeig’s mir', short: 'Erklären, zeichnen, vormachen', min: 3, rounds: [(n) => n, (n) => n, (n) => n * 2], dbl: false, desc: 'Eine Person erklärt, zeichnet oder spielt Begriffe vor, die anderen (bei Teams: das eigene Team) tippen ihre Lösung ins Handy. 60 Sekunden!',
    async round(c, r) {
      const order = c.s.order || (c.s.order = c.hasTeams ? interleave(c.teams) : shuffle(c.ps)), g = order[r % order.length];
      let who = c.ps.filter((u) => u !== g); if (c.hasTeams) who = who.filter((u) => c.teamOf(u) === c.teamOf(g)); if (!who.length) who = c.ps.filter((u) => u !== g);
      const modes = c.remote ? ['reden', 'malen'] : ['reden', 'malen', 'pantomime'], m = modes[(r + (c.s.off = c.s.off == null ? rnd(3) : c.s.off)) % modes.length];
      const T = { reden: '🗣 Erklären', malen: '✏️ Zeichnen', pantomime: '🤸 Pantomime' }[m];
      c.setHost({ t: `${c.name(g)}: ${T}` }); c.show(H.q('', `${c.name(g)} ist dran`, `<div class="huge">${T}</div>`)); SND.show();
      c.tell((u) => (u === g ? `Du bist dran: ${T}` : `${c.name(g)} ist dran`)); await c.sleep(4);
      let w, k = 0, feed = []; const seen = {}; const nextW = () => { w = c.draw('erkl', c.content('erkl')); k++; }; nextW();
      const start = {}; [g, ...who].forEach((u) => { start[u] = c.score(u); });
      const view = () => { c.show(H.q(T, `${c.name(g)} – Wort ${k}`) + (m === 'malen' ? '<canvas id="scv" width="800" height="600"></canvas>' : '') + `<div class="feed">${feed.slice(-5).map((f) => `<span>${f}</span>`).join('')}</div>`); };
      const paint = (d) => { const cv = document.getElementById('scv'); if (!cv || !Array.isArray(d)) return; const x = cv.getContext('2d'); x.clearRect(0, 0, 800, 600); x.lineWidth = 8; x.lineCap = x.lineJoin = 'round'; d.forEach((s) => { x.beginPath(); s.forEach((p, i) => (i ? x.lineTo(p[0] * 4, p[1] * 4) : x.moveTo(p[0] * 4, p[1] * 4))); x.stroke(); }); };
      const feedOnly = () => { const e = document.querySelector('.feed'); if (e) e.innerHTML = feed.slice(-5).map((f) => `<span>${f}</span>`).join(''); };
      view(); const hostW = () => c.setHost({ t: `${c.name(g)}: ${T}`, sol: w.w, info: m === 'reden' && w.f.length ? 'Verboten: ' + w.f.join(', ') : '' }); hostW();
      await c.ask({ who: [g, ...who], secs: 60, others: wait('Das andere Team rät'),
        screen: (u) => (u === g ? { key: 'w' + k, k: m === 'malen' ? 'draw' : 'act', t: w.w, sub: m === 'reden' ? (w.f.length ? 'Verboten: ' + w.f.join(', ') : 'Ohne das Wort zu sagen') : m === 'malen' ? 'Keine Buchstaben!' : 'Ohne Worte!', btns: [{ v: 'skip', l: 'Nächstes Wort' }] } : { key: 'g', k: 'guess', t: T, sub: `${c.name(g)} ist dran`, msg: seen.msg || '' }),
        on(u, a, _g, api) {
          if (u === g) { if (a.v && a.v.d) paint(a.v.d); else if (a.v && a.v.a === 'skip') { feed.push(`⏭ ${esc(w.w)}`); nextW(); hostW(); view(); api.push(); } return; }
          const t = String(a.v).slice(0, 40);
          if (same(t, w.w)) { c.add(u, 50); c.add(g, 50); SND.good(); feed.push(`✅ ${c.tag(u)} ${esc(w.w)}`); seen.msg = `✅ ${w.w} (${c.name(u)})`; nextW(); hostW(); view(); api.push(); } else { feed.push(`${c.tag(u)} ${esc(t)}`); feedOnly(); }
        } });
      SND.end(); c.show(H.q('Zeit um!', `Letztes Wort: ${w.w}`) + `<p class="res">${[g, ...who].map((u) => `${c.tag(u)} +${c.score(u) - start[u]}`).join(' ')}</p>`); c.tell((u) => (start[u] != null ? `+${c.score(u) - start[u]}` : null)); await c.pause(6);
    } },
];
// Abwechselnd aus den Teams, damit jedes gleich oft drankommt
function interleave(teams) { const m = Math.max(...teams.map((t) => t.length)), r = []; for (let i = 0; i < m; i++) teams.forEach((t) => r.push(t[i % t.length])); return r; }
// Zufällige Person, aber nicht zweimal hintereinander dieselbe (bei 3 Spielern bleibt es trotzdem unberechenbar)
function pickFair(c, k) { const h = c.s[k] || (c.s[k] = []); const pool = h.length > 1 && h[0] === h[1] ? c.ps.filter((u) => u !== h[0]) : c.ps; const u = pick(pool); h.unshift(u); return u; }

if (params.get('buehne')) Stage.start(); else Phone.start();
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !params.get('net')) navigator.serviceWorker.register('sw.js').catch(() => {});
