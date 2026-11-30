'use strict';
/* Helfer, Töne, QR-Code und Verbindung (Firebase oder – zum Testen – lokal per ?net=local) */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
const COLORS = ['#ff5d73', '#ffd23f', '#3ddc97', '#5aa9ff', '#c77dff', '#ff9f45', '#4de1e8', '#f78fd0'];
const rnd = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[^a-z0-9 ]/g, '').replace(/^(der|die|das|ein|eine|einen|dem|den) /, '').replace(/ /g, '');
function lev(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}
// Tippfehler-tolerant: ab 5 Zeichen ein Fehler, ab 9 zwei
const same = (a, b) => { a = norm(a); b = norm(b); if (!a || !b) return false; if (a === b) return true; const n = Math.min(a.length, b.length); return n >= 5 && lev(a, b) <= (n >= 9 ? 2 : 1); };
// Index in einer Liste (exakte Treffer vor ungefähren, z. B. Niger/Nigeria)
function findIn(list, s) {
  const al = list.map((x) => x.split('/'));
  const e = al.findIndex((a) => a.some((x) => norm(x) && norm(x) === norm(s)));
  return e >= 0 ? e : al.findIndex((a) => a.some((x) => same(x, s)));
}
const label = (x) => x.split('/')[0];
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 3500); }

/* Töne */
let ac = null;
const unlock = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {} };
document.addEventListener('pointerdown', unlock, { passive: true });
function tone(f, d = 0.15, w = 0, v = 0.2) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + w; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); }
const SND = {
  good() { [523, 659, 784].forEach((f, i) => tone(f, 0.25, i * 0.09)); }, bad() { tone(196, 0.35); tone(147, 0.5, 0.15); },
  buzz() { tone(330, 0.3, 0, 0.35); }, tick() { tone(880, 0.05, 0, 0.08); }, end() { tone(440, 0.4); }, show() { tone(392, 0.12); tone(587, 0.2, 0.1); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.35, i * 0.14)); },
};
let wl = null;
async function keepAwake() { try { wl = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wl) keepAwake(); });

/* QR-Code (Byte-Modus, Fehlerstufe L, Version 1–5, Maske 0) */
function qrSVG(text) {
  const data = [...new TextEncoder().encode(text)];
  const DC = [19, 34, 55, 80, 108], EC = [7, 10, 15, 20, 26];
  const v = DC.findIndex((d) => d >= data.length + 2); if (v < 0) return '';
  const n = 21 + v * 4; let bits = '0100' + data.length.toString(2).padStart(8, '0') + data.map((b) => b.toString(2).padStart(8, '0')).join('');
  bits += '0'.repeat(Math.min(4, DC[v] * 8 - bits.length)); while (bits.length % 8) bits += '0';
  const cw = bits.match(/.{8}/g).map((b) => parseInt(b, 2)); for (let i = 0; cw.length < DC[v]; i++) cw.push(i % 2 ? 17 : 236);
  const ex = [], lg = []; for (let i = 0, x = 1; i < 255; i++) { ex[i] = x; lg[x] = i; x <<= 1; if (x > 255) x ^= 285; }
  const mul = (a, b) => (a && b ? ex[(lg[a] + lg[b]) % 255] : 0);
  let g = [1]; for (let i = 0; i < EC[v]; i++) { const r = Array(g.length + 1).fill(0); g.forEach((c, j) => { r[j] ^= c; r[j + 1] ^= mul(c, ex[i]); }); g = r; }
  const rem = cw.concat(Array(EC[v]).fill(0)); for (let i = 0; i < cw.length; i++) { const f = rem[i]; if (f) g.forEach((c, j) => { rem[i + j] ^= mul(c, f); }); }
  const all = cw.concat(rem.slice(cw.length)).map((b) => b.toString(2).padStart(8, '0')).join('');
  const M = Array.from({ length: n }, () => Array(n).fill(null));
  const fin = (r, c) => { for (let y = -1; y < 8; y++) for (let x = -1; x < 8; x++) if (M[r + y] && r + y >= 0 && c + x >= 0 && c + x < n) M[r + y][c + x] = (y >= 0 && y < 7 && (x === 0 || x === 6)) || (x >= 0 && x < 7 && (y === 0 || y === 6)) || (y > 1 && y < 5 && x > 1 && x < 5) ? 1 : 0; };
  fin(0, 0); fin(0, n - 7); fin(n - 7, 0);
  if (v) { const p = n - 7; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) M[p + y][p + x] = Math.max(Math.abs(x), Math.abs(y)) === 1 ? 0 : 1; }
  for (let i = 8; i < n - 8; i++) M[6][i] = M[i][6] = i % 2 ? 0 : 1;
  const F = [...'111011111000100'].map(Number);
  for (let i = 0; i < 15; i++) {
    const a = i < 6 ? [8, i] : i === 6 ? [8, 7] : i === 7 ? [8, 8] : i === 8 ? [7, 8] : [14 - i, 8];
    M[a[0]][a[1]] = F[i]; const b = i < 7 ? [n - 1 - i, 8] : [8, n - 15 + i]; M[b[0]][b[1]] = F[i];
  }
  M[n - 8][8] = 1;
  let k = 0, up = true;
  for (let c = n - 1; c > 0; c -= 2) { if (c === 6) c = 5; for (let i = 0; i < n; i++) { const r = up ? n - 1 - i : i; for (const x of [c, c - 1]) if (M[r][x] === null) { const b = +(all[k++] || 0); M[r][x] = (r + x) % 2 ? b : b ^ 1; } } up = !up; }
  let p = ''; M.forEach((row, y) => row.forEach((b, x) => { if (b) p += `M${x + 2} ${y + 2}h1v1h-1z`; }));
  return `<svg class="qr" viewBox="0 0 ${n + 4} ${n + 4}"><rect width="100%" height="100%" fill="#fff"/><path d="${p}" fill="#000"/></svg>`;
}

/* Verbindung: set / watch / get / del mit Pfaden */
let Net = null;
const params = new URLSearchParams(location.search);
async function connect() {
  if (Net) return Net;
  if (params.get('net') === 'local') return (Net = localNet());
  if (!window.FIREBASE_CONFIG) throw new Error('Firebase ist noch nicht eingerichtet (siehe ANLEITUNG.md).');
  const base = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  const [A, U, D] = await Promise.all(['app', 'auth', 'database'].map((m) => import(`${base}${m}.js`)));
  const app = A.initializeApp(window.FIREBASE_CONFIG), auth = U.getAuth(app);
  let user = await new Promise((res) => { const un = U.onAuthStateChanged(auth, (u) => { un(); res(u); }); });
  if (!user) user = (await U.signInAnonymously(auth)).user;
  const db = D.getDatabase(app), r = (p) => D.ref(db, p);
  let off = 0; D.onValue(r('.info/serverTimeOffset'), (s) => { off = s.val() || 0; });
  return (Net = {
    uid: user.uid, now: () => Date.now() + off, stamp: () => D.serverTimestamp(),
    set: (p, v) => D.set(r(p), v), get: async (p) => (await D.get(r(p))).val(), del: (p) => D.remove(r(p)),
    watch: (p, cb, err) => D.onValue(r(p), (s) => cb(s.val()), err),
    child: (p, cb) => { const a = D.onChildAdded(r(p), (s) => cb(s.key, s.val())), b = D.onChildChanged(r(p), (s) => cb(s.key, s.val())); return () => { a(); b(); }; },
  });
}
function localNet() {
  const uid = params.get('uid') || sessionStorage.uid || (sessionStorage.uid = 'u' + Math.random().toString(36).slice(2, 10));
  const bc = new BroadcastChannel('showtime-test'), subs = new Set();
  const read = () => JSON.parse(localStorage.getItem('st-localdb') || '{}');
  const at = (p) => p.split('/').reduce((o, k) => (o == null ? null : o[k]), read());
  const put = (p, v) => { const d = read(), ks = p.split('/'), l = ks.pop(); let o = d; ks.forEach((k) => { o = o[k] = o[k] || {}; }); if (v == null) delete o[l]; else o[l] = v; localStorage.setItem('st-localdb', JSON.stringify(d)); bc.postMessage(p); fire(p); };
  const fire = (p) => subs.forEach((s) => { if (p.startsWith(s.p) || s.p.startsWith(p)) s.f(); });
  bc.onmessage = (e) => fire(e.data);
  const watch = (p, cb) => { let last; const s = { p, f: () => { const v = at(p) ?? null, j = JSON.stringify(v); if (j !== last) { last = j; setTimeout(() => cb(v)); } } }; subs.add(s); s.f(); return () => subs.delete(s); };
  return {
    uid, now: () => Date.now(), stamp: () => Date.now(), set: async (p, v) => put(p, v), get: async (p) => at(p) ?? null, del: async (p) => put(p, null), watch,
    child: (p, cb) => { const seen = {}; return watch(p, (v) => Object.entries(v || {}).forEach(([k, x]) => { const j = JSON.stringify(x); if (seen[k] !== j) { seen[k] = j; cb(k, x); } })); },
  };
}
const netErr = (e) => { console.error(e); toast('Verbindungsproblem: ' + ((e && (e.code || e.message)) || e)); };
