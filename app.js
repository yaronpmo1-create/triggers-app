/* Triggers: a personal self-observation log. Data stays on the device (IndexedDB). Plain JS, no build step. */
(function () {
'use strict';

var DEFAULT_TR = ['דוא"ל מהעבודה', 'רעש', 'עייפות', 'ויכוח', 'איחור', 'פרסומות'];
var COLS = ['#e66a5c', '#7c9cf0', '#f2b544', '#b78af0', '#35c4a0', '#e58fb8', '#5cc3e6', '#c6d36b'];
var DN = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];

/* ---------- icons (24x24, one stroke style) ---------- */
var TP = {
  'דוא"ל מהעבודה': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  'רעש': '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  'עייפות': '<path d="M19 14.5A8 8 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5z"/><path d="M14 3h4l-4 4h4"/>',
  'ויכוח': '<path d="M3 4h11v8H8l-3 3v-3H3z"/><path d="M9 16h5l3 3v-3h4v-7h-5"/><path d="M8.5 6.5v2.5M8.5 10.5v.01"/>',
  'איחור': '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  'פרסומות': '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
  '+': '<path d="M12 5v14M5 12h14"/>',
  '_': '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
  'refresh': '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  'home': '<path d="M3 11l9-8 9 8v10H3z"/>',
  'book': '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 7h6"/>',
  'chart': '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  'gear': '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  'trash': '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  'check': '<path d="M5 12l5 5 9-10"/>',
  'down': '<path d="M12 4v12M6 11l6 6 6-6M5 21h14"/>',
  'up': '<path d="M12 20V8M6 13l6-6 6 6M5 3h14"/>',
  'pen': '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  'look': '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="15.5" cy="10" r="1.2"/><path d="M12 21a3 3 0 0 1 0-6h2"/>',
  'back': '<path d="M9 5l7 7-7 7"/>',
  'left': '<path d="M15 5l-7 7 7 7"/>',
  'vol': '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  'list': '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  'play': '<path d="M8 5l11 7-11 7z"/>',
  'x': '<path d="M6 6l12 12M18 6L6 18"/>',
  'heart': '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  'user': '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  'users': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>',
  'phone': '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  'car': '<path d="M5 16v-5l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><path d="M7.5 13h.01M16.5 13h.01"/>',
  'money': '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  'food': '<path d="M5 3v8a2 2 0 0 0 2 2v8M9 3v8a2 2 0 0 1-2 2M7 3v6"/><path d="M17 21V3c-2 1-3 4-3 8h3"/>',
  'bolt': '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  'cloud': '<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>',
  'star': '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  'brief': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 12h18"/>',
  'screen': '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'
};
/* icons the user can pick for a trigger */
var ICONS = ['דוא"ל מהעבודה', 'רעש', 'עייפות', 'ויכוח', 'איחור', 'פרסומות', 'heart', 'user', 'users', 'phone', 'car', 'money', 'food', 'bolt', 'cloud', 'star', 'brief', 'screen', 'home', '_'];
var PICK = ['#5ea2ff', '#c58bff', '#ffd166', '#ff8a65', '#4fd1c5', '#ff8fc8', '#e66a5c', '#35c4a0', '#c6d36b', '#a0aab8'];
function ic(k, cls) {
  return '<svg class="' + (cls || 'sv') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (TP[k] || TP._) + '</svg>';
}
function iconOf(name) { var m = TM[name]; if (m && m.ic && TP[m.ic]) return m.ic; return TP[name] ? name : '_'; }
function tic(name) { return ic(iconOf(name), 'tic').replace('<svg ', '<svg style="color:' + colorOf(name) + '" '); }

/* ---------- small helpers ---------- */
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function p2(n) { return ('0' + n).slice(-2); }
function fmt(n) { return String(Math.round(n * 10) / 10); }
function dkey(ts) { var d = new Date(ts); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function hm(ts) { var d = new Date(ts); return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function startOfDay(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
function dayLabel(ts) {
  var t = startOfDay(Date.now()), d = startOfDay(ts);
  if (d === t) return 'היום';
  if (d === t - 864e5) return 'אתמול';
  return new Date(ts).toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'numeric' });
}
var FIXED = { 'דוא"ל מהעבודה': '#5ea2ff', 'רעש': '#c58bff', 'עייפות': '#ffd166', 'ויכוח': '#ff8a65', 'איחור': '#4fd1c5', 'פרסומות': '#ff8fc8' };
function colorOf(name) {
  if (TM[name] && TM[name].c) return TM[name].c;
  if (FIXED[name]) return FIXED[name];
  var h = 0, i;
  for (i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return COLS[h % COLS.length];
}
function hex2(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function mix(a, b, t) {
  var x = hex2(a), y = hex2(b), r = [0, 1, 2].map(function (i) { return Math.round(x[i] + (y[i] - x[i]) * t); });
  return '#' + r.map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('');
}
/* intensity scale: green (weak) to dark red (strong) */
var STOPS = [[0, '#2ecc71'], [3, '#f1c40f'], [5, '#e74c3c'], [7.5, '#c0392b'], [10, '#8b0000']];
function lvColor(v) {
  v = (Math.min(10, Math.max(1, v)) - 1) / 9 * 10;
  for (var i = 1; i < STOPS.length; i++) {
    if (v <= STOPS[i][0]) { var a = STOPS[i - 1], b = STOPS[i]; return mix(a[1], b[1], (v - a[0]) / (b[0] - a[0])); }
  }
  return STOPS[STOPS.length - 1][1];
}
var GRAD = 'linear-gradient(to left,#2ecc71 0%,#f1c40f 30%,#e74c3c 50%,#c0392b 75%,#8b0000 100%)';
function lum(c) { var x = hex2(c); return (0.299 * x[0] + 0.587 * x[1] + 0.114 * x[2]) / 255; }
/* main button follows the intensity color; text flips to white on dark reds */
function bigStyle(v) {
  var c = lvColor(v), x = hex2(c).join(',');
  return '--c:' + c + ';--h1:rgba(' + x + ',.22);--h2:rgba(' + x + ',.10);color:' + (lum(c) > 0.5 ? '#0f141a' : '#ffffff');
}
function fr(v) { return Math.min(1, Math.max(0, (v - 1) / 9)); }
function flBg(v) { return 'background-image:' + GRAD + ';background-size:' + Math.round(100 / Math.max(fr(v), 0.03)) + '% 100%;background-position:right;background-repeat:no-repeat'; }

/* ---------- storage: IndexedDB with in-memory fallback ---------- */
var db = null;
function dbOpen() {
  return new Promise(function (res) {
    try {
      var r = indexedDB.open('triggers-app', 1);
      r.onupgradeneeded = function () {
        var d = r.result;
        d.createObjectStore('entries', { keyPath: 'id' });
        d.createObjectStore('meta');
      };
      r.onsuccess = function () { db = r.result; res(); };
      r.onerror = function () { res(); };
      r.onblocked = function () { res(); };
    } catch (e) { res(); }
  });
}
function dbReq(store, mode, fn) {
  return new Promise(function (res) {
    if (!db) { res(undefined); return; }
    try {
      var t = db.transaction(store, mode), s = t.objectStore(store), q = fn(s);
      t.oncomplete = function () { res(q ? q.result : undefined); };
      t.onerror = t.onabort = function () { res(undefined); };
    } catch (e) { res(undefined); }
  });
}
function saveEntry(e) { return dbReq('entries', 'readwrite', function (s) { return s.put(e); }); }
function dropEntry(id) { return dbReq('entries', 'readwrite', function (s) { return s.delete(id); }); }
function clearEntries() { return dbReq('entries', 'readwrite', function (s) { return s.clear(); }); }
function setMeta(k, v) { return dbReq('meta', 'readwrite', function (s) { return s.put(v, k); }); }
function getMeta(k) { return dbReq('meta', 'readonly', function (s) { return s.get(k); }); }

/* ---------- state ---------- */
var E = [];        /* entries: {id, tr, lv, ts, n, help} */
var T = [];        /* trigger names */
var TM = {};       /* per-trigger look: {name: {ic, c}} */
var SND = { on: true, s: 'pop', vol: 0.7, pitch: 1, vib: true };
var D = null;      /* open dialog: {k: 'menu'|'ren'|'look'|'del', t: name, err} */
var S = { order: [0, 2, 1, 3], tab: 0, sub: '', sel: '', lvl: 5, last: -1, toast: false, detail: false, adding: false, filter: '', open: -1, arm: '', msg: '', err: false, persisted: true };

function nextId() { var m = 0; E.forEach(function (x) { if (x.id > m) m = x.id; }); return m + 1; }
function saveTriggers() { setMeta('triggers', T.slice()); setMeta('tmeta', JSON.parse(JSON.stringify(TM))); }
function saveSnd() { setMeta('snd', JSON.parse(JSON.stringify(SND))); }

/* ---------- sounds: synthesized with Web Audio, no files ---------- */
var SOUNDS = [['pop', 'בועה (פופ)'], ['tick', 'טיק עדין'], ['wood', 'נקישת עץ'], ['chime', 'פעמון קטן'], ['drum', 'תוף רך'], ['lv', 'פעמון לפי עוצמה']];
var AC = null;
function actx() {
  try {
    if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); }
    if (AC.state === 'suspended') AC.resume();
  } catch (e) { return null; }
  return AC;
}
function tone(a, f1, f2, dur, type, vol, t0) {
  var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + (t0 || 0);
  o.type = type; o.frequency.setValueAtTime(f1, t);
  if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.03);
}
function noise(a, dur, vol, hp) {
  var n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0), i;
  for (i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = b; f.type = 'highpass'; f.frequency.value = hp; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(a.destination); s.start();
}
function playSound(id, lv) {
  var a = actx();
  if (!a) return;
  var v = SND.vol, p = SND.pitch;
  try {
    if (id === 'tick') { noise(a, 0.03, 0.6 * v, 2500 * p); tone(a, 2200 * p, 1800 * p, 0.04, 'sine', 0.25 * v); }
    else if (id === 'pop') tone(a, 380 * p, 950 * p, 0.09, 'sine', 0.5 * v);
    else if (id === 'wood') { tone(a, 950 * p, 900 * p, 0.08, 'triangle', 0.55 * v); tone(a, 1400 * p, 1350 * p, 0.05, 'sine', 0.25 * v); }
    else if (id === 'chime' || id === 'lv') {
      /* "lv": 1 = high and light, 10 = low and deep */
      var f = (id === 'lv' ? 1320 * Math.pow(2, -((Math.min(10, Math.max(1, lv || 5)) - 1) / 9) * 1.35) : 1320) * p;
      tone(a, f, f, 0.9, 'sine', 0.35 * v); tone(a, f * 2.01, f * 2.01, 0.5, 'sine', 0.12 * v);
    }
    else if (id === 'drum') { tone(a, 150 * p, 55 * p, 0.25, 'sine', 0.8 * v); noise(a, 0.02, 0.15 * v, 1500); }
  } catch (e) {}
}
function entryById(id) { for (var i = 0; i < E.length; i++) if (E[i].id === id) return E[i]; return null; }
function sorted() { return E.slice().sort(function (a, b) { return b.ts - a.ts; }); }

/* ---------- render ---------- */
var main = document.getElementById('main'), nav = document.getElementById('nav');

function rowH(x) {
  var o = S.open === x.id, sub = [];
  if (x.n) sub.push(esc(x.n));
  if (x.help) sub.push('מה עזר: ' + esc(x.help));
  return '<div class="row" data-o="' + x.id + '"><span class="ri">' + tic(x.tr) + '</span><span class="tx">' + esc(x.tr) +
    (sub.length ? '<span class="sb">' + sub.join('<br>') + '</span>' : '') +
    (o ? '<span class="act"><input class="in" data-en="' + x.id + '" placeholder="הערה (לא חובה)" maxlength="500" value="' + esc(x.n || '') + '"><input class="in" data-eh="' + x.id + '" placeholder="מה עזר? (לא חובה)" maxlength="500" value="' + esc(x.help || '') + '">' +
      (S.arm === 'e' + x.id
        ? '<button class="ibtn red arm" data-del="' + x.id + '" aria-label="אישור מחיקה">' + ic('trash', 'sv') + ' למחוק?</button>'
        : '<button class="ibtn red" data-del="' + x.id + '" title="מחיקת הרישום" aria-label="מחיקת הרישום">' + ic('trash', 'sv') + '</button>') + '</span>' : '') +
    '</span><span class="ds" style="color:' + lvColor(x.lv) + '">' + fmt(x.lv) + '</span><span class="tm">' + hm(x.ts) + '</span></div>';
}

function top30H() {
  var t0 = startOfDay(Date.now()), cnt = {};
  E.forEach(function (x) { if (x.ts >= t0 - 29 * 864e5) cnt[x.tr] = (cnt[x.tr] || 0) + 1; });
  var names = Object.keys(cnt).sort(function (p, q) { return cnt[q] - cnt[p]; }), mx = cnt[names[0]] || 1;
  var h = '<div class="card"><h4>מה חוזר הכי הרבה (30 יום)</h4>';
  if (!names.length) h += '<div class="empty" style="padding:8px">הסטטיסטיקה תופיע אחרי הרישומים הראשונים.</div>';
  names.forEach(function (k) { h += '<div class="bar"><span class="bn"><span class="ri">' + tic(k) + '</span>' + esc(k) + '</span><i style="width:' + Math.round(cnt[k] / mx * 100) + '%;background:' + colorOf(k) + '"></i><span>' + cnt[k] + '</span></div>'; });
  return h + '</div>';
}

function homeH() {
  var h = '';
  if (!T.length) h += '<div class="empty" style="margin-top:20dvh">עוד אין טריגרים. מוסיפים את הראשון:</div>';
  if (T.length) {
    var today = startOfDay(Date.now()), cs = E.filter(function (x) { return x.tr === S.sel && x.ts >= today; }).length;
    h += '<div class="bigwrap"><button class="big' + (S.pulse ? ' pulse' : '') + '" id="bg" style="' + bigStyle(S.lvl) + '">' + tic(S.sel).replace(/style="color:[^"]*"/, '') + '<span>' + esc(S.sel) + '</span><small>היום: ' + cs + '</small></button></div>';
    S.pulse = false;
    h += '<div class="lbl flex" style="justify-content:space-between"><span>עוצמה: מחליקים אצבע על הפס</span><b id="lvn" style="color:' + lvColor(S.lvl) + ';font-size:16px">' + fmt(S.lvl) + '</b></div>';
    h += '<div class="sl" id="b5" tabindex="0" role="slider" aria-label="עוצמה" aria-valuemin="1" aria-valuemax="10" aria-valuenow="' + fmt(S.lvl) + '"><div class="tk"></div><div class="fl" style="width:' + fr(S.lvl) * 100 + '%;' + flBg(S.lvl) + '"></div><div class="th" style="inset-inline-start:calc(' + fr(S.lvl) * 100 + '% - 14px);background:' + lvColor(S.lvl) + '"></div></div>';
    h += '<div class="lvs"><span>1</span><span>10</span></div>';
    h += '<div class="tiles" id="tl">';
    T.forEach(function (t) {
      h += '<button class="tile' + (S.sel === t ? ' on' : '') + '" style="--c:' + colorOf(t) + '" data-s="' + esc(t) + '" title="' + esc(t) + '" aria-label="' + esc(t) + '">' + tic(t) + '<span>' + esc(t) + '</span></button>';
    });
    h += '</div>';
  }
  h += '<button class="newb" id="ad" title="טריגר חדש" aria-label="טריגר חדש">' + ic('+', 'sv') + '<span>טריגר חדש</span></button>';
  if (S.adding) h += '<div class="flex" style="margin-top:10px"><input class="in" id="nt" placeholder="שם הטריגר החדש" maxlength="30"><button class="ibtn" id="ntok" title="הוספה" aria-label="הוספת טריגר">' + ic('check') + '</button></div>';
  var L = entryById(S.last);
  if (S.toast && L) {
    h += '<div class="card flex"><span style="flex:1">נרשם ב-' + hm(L.ts) + ': ' + esc(L.tr) + ', עוצמה ' + fmt(L.lv) + '</span>';
    if (!S.detail) h += '<button class="ibtn" data-more="1" title="הוספת פרטים לרישום הזה" aria-label="הוספת פרטים לרישום הזה">' + ic('book') + '</button>';
    h += '<button class="ibtn red" data-undo="' + L.id + '" title="ביטול הרישום" aria-label="ביטול הרישום">' + ic('trash') + '</button></div>';
  }
  if (S.detail && L) {
    h += '<div class="card"><h4>פרטים (לא חובה)</h4><div class="lbl">הערה</div><input class="in" id="nn" maxlength="500" placeholder="מה קרה, איפה, עם מי" value="' + esc(L.n || '') + '">';
    h += '<div class="lbl">מה עזר?</div><input class="in" id="nh" maxlength="500" placeholder="לא חובה" value="' + esc(L.help || '') + '">';
    h += '<button class="save" id="sv" title="סיום" aria-label="סיום">' + ic('check') + '<span>סיום</span></button></div>';
  }
  return h + top30H();
}

function journalH() {
  var names = T.slice();
  E.forEach(function (x) { if (names.indexOf(x.tr) < 0) names.push(x.tr); });
  var h = '<div class="chips"><button data-f="" class="' + (S.filter === '' ? 'on' : '') + '">הכול</button>';
  names.forEach(function (t) { h += '<button data-f="' + esc(t) + '" class="' + (S.filter === t ? 'on' : '') + '" style="--c:' + colorOf(t) + '"><span class="ci">' + tic(t) + '</span>' + esc(t) + '</button>'; });
  h += '</div>';
  var list = sorted().filter(function (x) { return S.filter === '' || x.tr === S.filter; });
  if (!list.length) return h + '<div class="empty">אין עדיין רישומים. הרישום הראשון נעשה במסך הבית.</div>';
  var last = '';
  list.forEach(function (x) {
    var k = dkey(x.ts);
    if (k !== last) { h += '<div class="dayh">' + esc(dayLabel(x.ts)) + '</div>'; last = k; }
    h += rowH(x);
  });
  return h;
}

function statsH() {
  if (!E.length) return '<div class="empty">הנתונים יופיעו אחרי הרישומים הראשונים.</div>';
  var now = Date.now(), t0 = startOfDay(now), i, days = {};
  E.forEach(function (x) { days[dkey(x.ts)] = true; });
  var streak = 0, c = t0;
  if (!days[dkey(c)]) c -= 864e5;
  while (days[dkey(c)]) { streak++; c -= 864e5; }
  var wk = [], tot = 0, prev = 0;
  for (i = 6; i >= 0; i--) {
    var s = t0 - i * 864e5, n = E.filter(function (x) { return x.ts >= s && x.ts < s + 864e5; }).length;
    wk.push({ n: n, d: DN[new Date(s).getDay()], today: i === 0 });
    tot += n;
  }
  prev = E.filter(function (x) { return x.ts >= t0 - 13 * 864e5 && x.ts < t0 - 6 * 864e5; }).length;
  var df = tot - prev;
  var m30 = E.filter(function (x) { return x.ts >= t0 - 29 * 864e5; });
  var hrs = []; for (i = 0; i < 24; i++) hrs.push(0);
  var cnt = {};
  m30.forEach(function (x) { hrs[new Date(x.ts).getHours()]++; cnt[x.tr] = (cnt[x.tr] || 0) + 1; });
  var names = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }), mx = cnt[names[0]] || 1;
  var h = '<div class="two"><div class="card"><b>' + streak + '</b><small>ימים ברצף</small></div><div class="card"><b>' + m30.length + '</b><small>ב-30 הימים האחרונים</small></div></div>';
  var wm = Math.max.apply(null, wk.map(function (w) { return w.n; })) || 1;
  h += '<div class="card"><h4>7 הימים האחרונים</h4><div class="cols">';
  wk.forEach(function (w) { h += '<div class="' + (w.today ? 'today' : '') + '"><span>' + w.n + '</span><i style="height:' + Math.round(w.n / wm * 62) + 'px"></i>' + w.d + '</div>'; });
  h += '</div></div><div class="card"><h4>לפי שעות ביום</h4><div class="hrs">';
  var hx = Math.max.apply(null, hrs) || 1;
  hrs.forEach(function (v) { h += '<i style="height:' + Math.round(v / hx * 100) + '%"></i>'; });
  h += '</div><div class="hl"><span>0</span><span>6</span><span>12</span><span>18</span><span>23</span></div></div>';
  h += top30H();
  h += '<div class="card"><h4>מגמה</h4><div style="font-size:13.5px;line-height:1.6">ב-7 הימים האחרונים ' + tot + ' רישומים, ובשבוע שלפניהם ' + prev + '. ' + (df < 0 ? 'ירידה של ' + (-df) : df > 0 ? 'עלייה של ' + df : 'ללא שינוי') + '.</div></div>';
  return h;
}

/* settings: a grid of groups (like the Jewish app); each group opens its own page */
var GROUPS = [['tr', 'הטריגרים שלי', 'list'], ['snd', 'צליל ורטט', 'vol'], ['data', 'גיבוי ונתונים', 'down'], ['upd', 'עדכון האפליקציה', 'refresh'], ['about', 'אודות', 'info']];
function groupName(k) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][0] === k) return GROUPS[i][1]; return ''; }
function swH(id, on, label, sub) {
  return '<div class="srow tap" data-sw="' + id + '"><div class="grow"><div class="t">' + label + '</div>' + (sub ? '<div class="s">' + sub + '</div>' : '') + '</div><span class="sw' + (on ? ' on' : '') + '" role="switch" aria-checked="' + on + '" aria-label="' + label + '"></span></div>';
}
function segH(id, opts, cur) {
  return '<div class="seg">' + opts.map(function (o) { return '<button data-seg="' + id + '" data-v="' + o[0] + '" class="' + (String(cur) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
}
function settingsH() {
  if (!S.sub) {
    return '<div class="sgrid">' + GROUPS.map(function (g) { return '<button class="gi" data-sub="' + g[0] + '" title="' + g[1] + '" aria-label="' + g[1] + '">' + ic(g[2], 'sv') + '<span>' + g[1] + '</span></button>'; }).join('') + '</div>';
  }
  var h = '<div class="phead"><button class="ibtn" id="sback" title="חזרה להגדרות" aria-label="חזרה להגדרות">' + ic('back') + '</button><h2>' + groupName(S.sub) + '</h2></div>';
  if (S.sub === 'tr') return h + trSettingsH();
  if (S.sub === 'snd') return h + sndSettingsH();
  if (S.sub === 'data') return h + dataSettingsH();
  if (S.sub === 'upd') return h + updateCardH();
  return h + '<div class="card"><p class="note" style="margin:0;color:#c5ccd6">כלי להתבוננות עצמית, לא טיפול ולא ייעוץ רפואי. אם קשה לך, כדאי לפנות לאיש מקצוע.</p><p class="note">הנתונים נשמרים רק בטלפון הזה ולא נשלחים לשום מקום.</p></div>';
}
function trSettingsH() {
  var h = '<div class="card">';
  if (!T.length) h += '<div class="empty" style="padding:8px">עוד אין טריגרים.</div>';
  T.forEach(function (t, k) {
    h += '<div class="lrow"><span class="ri">' + tic(t) + '</span><span class="sp">' + esc(t) + '</span>' +
      '<button class="ibtn" data-dlg="ren" data-t="' + k + '" title="שינוי שם" aria-label="שינוי השם של ' + esc(t) + '">' + ic('pen') + '</button>' +
      '<button class="ibtn" data-dlg="look" data-t="' + k + '" title="אייקון וצבע" aria-label="אייקון וצבע של ' + esc(t) + '">' + ic('look') + '</button>' +
      '<button class="ibtn red" data-dlg="del" data-t="' + k + '" title="מחיקה" aria-label="מחיקת ' + esc(t) + '">' + ic('trash') + '</button></div>';
  });
  h += '<div class="flex" style="margin-top:10px"><input class="in" id="st" placeholder="טריגר חדש" maxlength="30"><button class="ibtn" id="stok" title="הוספה" aria-label="הוספת טריגר">' + ic('check') + '</button></div>';
  return h + '<p class="note">גם במסך הבית: לחיצה ארוכה על טריגר פותחת שינוי שם, אייקון וצבע ומחיקה. לחיצה ארוכה והזזת האצבע משנה את הסדר.</p></div>';
}
function sndSettingsH() {
  var h = '<div class="card">' + swH('on', SND.on, 'צליל בלחיצה', 'צליל קצר בכל רישום בכפתור הגדול') + swH('vib', SND.vib, 'רטט בלחיצה', '') + '</div>';
  h += '<div class="sect">הצליל</div><div class="card' + (SND.on ? '' : ' dim') + '">';
  SOUNDS.forEach(function (s) {
    h += '<div class="srow tap" data-snd="' + s[0] + '"><span class="rd' + (SND.s === s[0] ? ' on' : '') + '"></span><div class="grow"><div class="t">' + s[1] + '</div>' +
      (s[0] === 'lv' ? '<div class="s">צליל גבוה בעוצמה נמוכה, ונמוך ועמוק בעוצמה גבוהה</div>' : '') + '</div>' +
      '<button class="ibtn" data-play="' + s[0] + '" title="השמעה" aria-label="השמעת ' + s[1] + '">' + ic('play') + '</button></div>';
  });
  h += '</div><div class="sect">עוצמת הצליל</div><div class="card"><input type="range" class="rng" id="vol" min="10" max="100" step="5" value="' + Math.round(SND.vol * 100) + '" aria-label="עוצמת הצליל"><div class="lvs" style="margin:2px 0 0"><span>חלש</span><span>חזק</span></div></div>';
  h += '<div class="sect">גובה הצליל</div>' + segH('pitch', [[0.75, 'נמוך'], [1, 'רגיל'], [1.3, 'גבוה']], SND.pitch);
  return h + '<p class="note">הצליל מתנגן בעוצמת המדיה של הטלפון, גם כשהטלפון במצב שקט. להשתקה: המתג "צליל בלחיצה" למעלה.</p>';
}
function dataSettingsH() {
  var h = '<div class="card"><h4>גיבוי הנתונים</h4>';
  h += '<button class="act2" id="ex">' + ic('down') + '<span>ייצוא הנתונים לקובץ גיבוי</span></button>';
  h += '<button class="act2" id="im">' + ic('up') + '<span>ייבוא מקובץ גיבוי</span></button>';
  h += '<input type="file" id="fi" accept=".json,application/json" hidden>';
  h += '<div class="msg' + (S.err ? ' err' : '') + '" id="bm">' + esc(S.msg) + '</div>';
  h += '<p class="note">הנתונים נשמרים רק בטלפון הזה. ניקוי נתוני הדפדפן או החלפת מכשיר מוחקים אותם, ולכן כדאי לגבות מדי פעם.' + (S.persisted ? '' : ' השמירה בטלפון לא זמינה כרגע, והרישומים יימחקו עם סגירת האפליקציה.') + '</p></div>';
  h += '<div class="card"><h4>מחיקת כל הנתונים</h4>' +
    (S.arm === 'all'
      ? '<button class="act2 red" id="clr">' + ic('trash') + '<span>לחיצה נוספת מוחקת את כל הרישומים</span></button>'
      : '<button class="act2 red" id="clr">' + ic('trash') + '<span>מחיקת כל הרישומים</span></button>') + '</div>';
  return h;
}

/* ---------- dialogs: trigger menu, rename, icon and colour, delete ---------- */
function dlgH() {
  var t = D.t, h = '<div class="sheet"><div class="grab"></div>';
  var head = '<div class="dh"><span class="ri">' + tic(t) + '</span><h3>' + esc(t) + '</h3></div>';
  if (D.k === 'menu') {
    return h + head +
      '<button class="opt" data-go="ren">' + ic('pen') + '<span>שינוי שם</span></button>' +
      '<button class="opt" data-go="look">' + ic('look') + '<span>אייקון וצבע</span></button>' +
      '<button class="opt red" data-go="del">' + ic('trash') + '<span>מחיקה</span></button>' +
      '<button class="later" data-close="1">סגירה</button></div>';
  }
  if (D.k === 'ren') {
    var n = E.filter(function (x) { return x.tr === t; }).length;
    return h + '<h3>שינוי שם</h3><input class="in" id="rn" maxlength="30" value="' + esc(t) + '" aria-label="השם החדש">' +
      '<div class="msg err" id="rerr">' + esc(D.err || '') + '</div>' +
      (n ? '<p class="note" style="margin:0 0 10px">גם ' + (n === 1 ? 'הרישום הקודם שלו יעבור' : n + ' הרישומים הקודמים שלו יעברו') + ' לשם החדש.</p>' : '') +
      '<button class="go" id="rok">' + ic('check', 'sv') + '<span>שמירה</span></button><button class="later" data-close="1">ביטול</button></div>';
  }
  if (D.k === 'look') {
    var cur = iconOf(t), col = colorOf(t);
    h += head + '<div class="lbl">אייקון</div><div class="icg">';
    ICONS.forEach(function (k) { h += '<button class="icb' + (cur === k ? ' on' : '') + '" data-ic="' + esc(k) + '" style="color:' + col + '" aria-label="אייקון">' + ic(k, 'tic') + '</button>'; });
    h += '</div><div class="lbl">צבע</div><div class="clg">';
    PICK.forEach(function (c) { h += '<button class="clb' + (col === c ? ' on' : '') + '" data-col="' + c + '" style="background:' + c + '" aria-label="צבע"></button>'; });
    return h + '</div><button class="go" data-close="1" style="margin-top:14px">' + ic('check', 'sv') + '<span>סיום</span></button>' +
      (TM[t] ? '<button class="later" id="lreset">חזרה לאייקון ולצבע המקוריים</button>' : '') + '</div>';
  }
  var cnt = E.filter(function (x) { return x.tr === t; }).length;
  return h + head + '<p class="ver">למחוק את הטריגר?' + (cnt ? ' ' + (cnt === 1 ? 'יש לו רישום אחד' : 'יש לו ' + cnt + ' רישומים') + ', והם נשמרים ביומן ובנתונים.' : '') + '</p>' +
    '<button class="go dang" data-delx="0">' + ic('trash', 'sv') + '<span>מחיקת הטריגר' + (cnt ? ' (הרישומים נשמרים)' : '') + '</span></button>' +
    (cnt ? '<button class="go dang2" data-delx="1">' + ic('trash', 'sv') + '<span>מחיקת הטריגר וגם ' + (cnt === 1 ? 'הרישום שלו' : cnt + ' הרישומים שלו') + '</span></button>' : '') +
    '<button class="later" data-close="1">ביטול</button></div>';
}
function openDlg(k, t) { D = { k: k, t: t, err: '' }; renderDlg(); if (k === 'ren') { var i = document.getElementById('rn'); if (i) { i.focus(); i.select(); } } }
function closeDlg() { D = null; renderDlg(); }
/* phone back button: every screen, page and open window is a history step, so back returns to the previous one */
function hs() { return history.state || {}; }
function navState() { return { tab: S.tab, sub: S.sub }; }
function goScreen(tab, sub) {
  if (tab === S.tab && sub === S.sub) return;
  S.tab = tab; S.sub = sub; S.open = -1; S.arm = ''; S.msg = ''; S.err = false;
  try { history.pushState(navState(), ''); } catch (x) {}
  render(); main.scrollTop = 0;
}
function syncOverlay(key, open) {
  try {
    var st = hs();
    if (open && !st[key]) { var n = navState(); n[key] = 1; if (st.dlg && key !== 'dlg') n.dlg = 1; history.pushState(n, ''); }
    else if (!open && st[key]) history.back();
  } catch (x) {}
}
function renderDlg() {
  var el = document.getElementById('dlg');
  if (!el) return;
  el.className = 'ov' + (D ? ' show' : '');
  el.innerHTML = D ? dlgH() : '';
  syncOverlay('dlg', !!D);
  if (!D) return;
  el.onclick = function (e) { if (e.target === el) closeDlg(); };
  el.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = closeDlg; });
  el.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { openDlg(b.dataset.go, D.t); }; });
  var rok = document.getElementById('rok'), rn = document.getElementById('rn');
  if (rok) rok.onclick = function () { doRename(rn.value); };
  if (rn) rn.onkeydown = function (e) { if (e.key === 'Enter') doRename(rn.value); };
  el.querySelectorAll('[data-ic]').forEach(function (b) { b.onclick = function () { setLook(D.t, 'ic', b.dataset.ic); }; });
  el.querySelectorAll('[data-col]').forEach(function (b) { b.onclick = function () { setLook(D.t, 'c', b.dataset.col); }; });
  var lr = document.getElementById('lreset');
  if (lr) lr.onclick = function () { delete TM[D.t]; saveTriggers(); renderDlg(); render(); };
  el.querySelectorAll('[data-delx]').forEach(function (b) { b.onclick = function () { doDelete(D.t, b.dataset.delx === '1'); }; });
}
function setLook(t, key, v) { TM[t] = TM[t] || {}; TM[t][key] = v; saveTriggers(); renderDlg(); render(); }
function doRename(v) {
  var old = D.t; v = (v || '').trim();
  if (!v) { D.err = 'צריך לכתוב שם.'; renderDlg(); return; }
  if (v === old) { closeDlg(); return; }
  if (T.indexOf(v) >= 0) { D.err = 'כבר יש טריגר בשם הזה.'; renderDlg(); return; }
  var i = T.indexOf(old);
  if (i >= 0) T[i] = v;
  if (TM[old]) { TM[v] = TM[old]; delete TM[old]; }
  else if (TP[old] || FIXED[old]) TM[v] = { ic: TP[old] ? old : '_', c: colorOf(old) };  /* keep the look of a built-in trigger */
  E.forEach(function (x) { if (x.tr === old) { x.tr = v; saveEntry(x); } });
  if (S.sel === old) { S.sel = v; setMeta('sel', v); }
  if (S.filter === old) S.filter = v;
  saveTriggers(); closeDlg(); render(); showToast('השם שונה ל"' + v + '"');
}
var UNDO = null, undoTimer = 0;
function doDelete(t, withEntries) {
  var i = T.indexOf(t), gone = withEntries ? E.filter(function (x) { return x.tr === t; }) : [];
  UNDO = { t: t, i: i, look: TM[t], sel: S.sel === t, gone: gone };
  if (i >= 0) T.splice(i, 1);
  delete TM[t];
  gone.forEach(function (x) { removeEntry(x.id); if (S.last === x.id) { S.last = -1; S.toast = false; S.detail = false; } });
  if (T.indexOf(S.sel) < 0) { S.sel = T[0] || ''; setMeta('sel', S.sel); }
  saveTriggers(); closeDlg(); render();
  showUndo('"' + t + '" נמחק' + (gone.length ? ' עם ' + (gone.length === 1 ? 'הרישום שלו' : gone.length + ' רישומים') : ''));
}
function showUndo(msg) {
  var u = document.getElementById('undo');
  if (!u) return;
  u.innerHTML = '<span>' + esc(msg) + '</span><button id="undob">ביטול</button>';
  u.classList.add('show');
  document.getElementById('undob').onclick = function () {
    var x = UNDO; if (!x) return;
    if (T.indexOf(x.t) < 0) T.splice(Math.max(0, Math.min(x.i, T.length)), 0, x.t);
    if (x.look) TM[x.t] = x.look;
    x.gone.forEach(function (e) { E.push(e); saveEntry(e); });
    if (x.sel) { S.sel = x.t; setMeta('sel', x.t); }
    saveTriggers(); UNDO = null; hideUndo(); render(); showToast('הטריגר הוחזר');
  };
  clearTimeout(undoTimer);
  undoTimer = setTimeout(function () { UNDO = null; hideUndo(); }, 5000);
}
function hideUndo() { var u = document.getElementById('undo'); if (u) u.classList.remove('show'); }

var TABS = [['בית', 'home'], ['יומן', 'book'], ['נתונים', 'chart'], ['הגדרות', 'gear']];
var noClick = 0;
/* long press: with onHold, a press that stays still opens a menu, and moving the finger after the press starts a drag */
function sortable(box, sel, done, onHold) {
  if (!box) return;
  var drag = null, arr = [], timer = 0, sx = 0, sy = 0, before = '', held = null;
  function items() { return [].slice.call(box.querySelectorAll(sel)); }
  function stop(e) { e.preventDefault(); }
  function apply() { arr.forEach(function (el, i) { el.style.order = i; }); }
  function startDrag(it) {
    drag = it; arr = items(); before = arr.map(function (el) { return el.dataset.s || el.dataset.n; }).join('|');
    apply(); it.classList.add('drag');
    document.addEventListener('touchmove', stop, { passive: false });
  }
  function end(commit) {
    clearTimeout(timer); timer = 0;
    if (held) {
      var h = held; held = null; h.classList.remove('hold');
      document.removeEventListener('touchmove', stop, { passive: false });
      if (commit) { noClick = Date.now(); onHold(h); }
      return;
    }
    if (!drag) return;
    var it = drag, changed = arr.map(function (el) { return el.dataset.s || el.dataset.n; }).join('|') !== before;
    drag = null; it.classList.remove('drag');
    document.removeEventListener('touchmove', stop, { passive: false });
    if (commit && changed) { noClick = Date.now(); done(arr.slice()); }
    else arr.forEach(function (el) { el.style.order = ''; });
  }
  box.addEventListener('pointerdown', function (e) {
    var it = e.target.closest(sel);
    if (!it || !box.contains(it)) return;
    sx = e.clientX; sy = e.clientY;
    clearTimeout(timer);
    timer = setTimeout(function () {
      timer = 0;
      if (onHold) { held = it; it.classList.add('hold'); document.addEventListener('touchmove', stop, { passive: false }); }
      else startDrag(it);
      try { if (navigator.vibrate) navigator.vibrate(14); } catch (x) {}
    }, 420);
  });
  box.addEventListener('contextmenu', function (e) { if (e.target.closest(sel)) e.preventDefault(); });
  box.addEventListener('pointermove', function (e) {
    if (held) {
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { var h = held; held = null; h.classList.remove('hold'); document.removeEventListener('touchmove', stop, { passive: false }); startDrag(h); }
      else return;
    }
    if (!drag) { if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { clearTimeout(timer); timer = 0; } return; }
    var el = document.elementFromPoint(e.clientX, e.clientY), t = el && el.closest(sel);
    if (t && t !== drag && box.contains(t)) {
      var di = arr.indexOf(drag), ti = arr.indexOf(t);
      arr.splice(di, 1);
      arr.splice(ti, 0, drag);
      apply();
    }
  });
  box.addEventListener('pointerup', function () { end(true); });
  box.addEventListener('pointercancel', function () { end(false); });
}
function render() {
  main.innerHTML = [homeH, journalH, statsH, settingsH][S.tab]();
  var n = '';
  S.order.forEach(function (k) { var t = TABS[k]; n += '<button data-n="' + k + '" class="' + (S.tab === k ? 'on' : '') + '">' + ic(t[1]) + t[0] + '</button>'; });
  nav.innerHTML = n;
  bind();
  sortable(document.getElementById('tl'), '.tile[data-s]', function (arr) {
    T = arr.map(function (el) { return el.dataset.s; }); saveTriggers(); render();
  }, function (el) { openDlg('menu', el.dataset.s); });
}

/* ---------- actions ---------- */
function addTrigger(v) {
  v = (v || '').trim();
  if (!v) return '';
  if (T.indexOf(v) < 0) { T.push(v); saveTriggers(); }
  return v;
}
function bind() {
  function q(s, f) { main.querySelectorAll(s).forEach(f); }
  nav.querySelectorAll('[data-n]').forEach(function (b) {
    b.onclick = function () { if (Date.now() - noClick < 450) return; goScreen(+b.dataset.n, ''); };
  });
  q('[data-s]', function (b) { b.onclick = function () { if (Date.now() - noClick < 450) return; S.sel = b.dataset.s; setMeta('sel', S.sel); render(); }; });
  var ad = main.querySelector('#ad');
  if (ad) ad.onclick = function () { S.adding = !S.adding; render(); var i = document.getElementById('nt'); if (i) i.focus(); };
  var ntok = main.querySelector('#ntok'), nt = main.querySelector('#nt');
  function doAdd() { var v = addTrigger(nt.value); if (v) { S.sel = v; setMeta('sel', v); } S.adding = false; render(); }
  if (ntok) ntok.onclick = doAdd;
  if (nt) nt.onkeydown = function (e) { if (e.key === 'Enter') doAdd(); };

  var bg = main.querySelector('#bg');
  if (bg) bg.onclick = function () {
    if (SND.vib) { try { if (navigator.vibrate) navigator.vibrate(18); } catch (x) {} }
    if (SND.on) playSound(SND.s, S.lvl);
    var e = { id: nextId(), tr: S.sel, lv: S.lvl, ts: Date.now(), n: '', help: '' };
    E.push(e); saveEntry(e); S.last = e.id; S.toast = true; S.detail = false; S.pulse = true; render();
  };
  q('[data-more]', function (b) { b.onclick = function () { S.detail = true; render(); var i = document.getElementById('nn'); if (i) i.focus(); }; });
  q('[data-undo]', function (b) { b.onclick = function () { removeEntry(+b.dataset.undo); S.toast = false; S.detail = false; S.last = -1; render(); }; });
  var sv = main.querySelector('#sv');
  if (sv) sv.onclick = function () { S.detail = false; render(); };
  function bindText(sel, field) {
    q(sel, function (i) {
      i.oninput = function () {
        var id = +(i.dataset.en || i.dataset.eh || 0), x = entryById(id);
        if (x) { x[field] = i.value; saveEntry(x); }
      };
    });
  }
  bindText('[data-en]', 'n'); bindText('[data-eh]', 'help');
  var nn = main.querySelector('#nn'), nh = main.querySelector('#nh');
  if (nn) nn.oninput = function () { var x = entryById(S.last); if (x) { x.n = nn.value; saveEntry(x); } };
  if (nh) nh.oninput = function () { var x = entryById(S.last); if (x) { x.help = nh.value; saveEntry(x); } };

  var b5 = main.querySelector('#b5');
  if (b5) {
    var dr = false;
    var setL = function (v) {
      v = Math.round(Math.min(10, Math.max(1, v)) * 10) / 10; S.lvl = v;
      var fl = b5.querySelector('.fl'), th = b5.querySelector('.th'), c = lvColor(v);
      fl.style.width = fr(v) * 100 + '%';
      fl.style.backgroundSize = Math.round(100 / Math.max(fr(v), 0.03)) + '% 100%';
      th.style.insetInlineStart = 'calc(' + fr(v) * 100 + '% - 14px)';
      th.style.background = c;
      b5.setAttribute('aria-valuenow', fmt(v));
      var ln = document.getElementById('lvn'); ln.textContent = fmt(v); ln.style.color = c;
      var bgb = document.getElementById('bg'); if (bgb) bgb.setAttribute('style', bigStyle(v));
      var hn = main.querySelector('.hint'); if (hn) hn.textContent = 'לחיצה רושמת: ' + S.sel + ', עוצמה ' + fmt(v);
    };
    var fromX = function (e) { var r = b5.getBoundingClientRect(); setL(1 + Math.min(1, Math.max(0, (r.right - e.clientX) / r.width)) * 9); };
    b5.addEventListener('pointerdown', function (e) { dr = true; try { b5.setPointerCapture(e.pointerId); } catch (x) {} fromX(e); });
    b5.addEventListener('pointermove', function (e) { if (dr) fromX(e); });
    b5.addEventListener('pointerup', function () { dr = false; setMeta('lvl', S.lvl); });
    b5.addEventListener('pointercancel', function () { dr = false; });
    b5.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? 0.5 : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? -0.5 : 0;
      if (d) { e.preventDefault(); setL(S.lvl + d); }
    });
  }

  q('[data-f]', function (b) { b.onclick = function () { S.filter = b.dataset.f; S.open = -1; render(); }; });
  q('[data-o]', function (r) {
    r.onclick = function (e) {
      if (e.target.closest('[data-del],input')) return;
      var id = +r.dataset.o; S.open = S.open === id ? -1 : id; S.arm = ''; render();
    };
  });
  q('[data-del]', function (b) {
    b.onclick = function () {
      var id = +b.dataset.del;
      if (S.arm !== 'e' + id) { S.arm = 'e' + id; render(); return; }
      removeEntry(id); S.open = -1; S.arm = ''; if (S.last === id) { S.last = -1; S.toast = false; S.detail = false; } render();
    };
  });
  q('[data-dlg]', function (b) { b.onclick = function () { var t = T[+b.dataset.t]; if (t != null) openDlg(b.dataset.dlg, t); }; });
  q('[data-sub]', function (b) { b.onclick = function () { goScreen(S.tab, b.dataset.sub); }; });
  var sback = main.querySelector('#sback');
  if (sback) sback.onclick = function () { if (hs().sub) history.back(); else goScreen(S.tab, ''); };
  q('[data-sw]', function (r) { r.onclick = function () { var k = r.dataset.sw; SND[k] = !SND[k]; saveSnd(); render(); }; });
  q('[data-snd]', function (r) { r.onclick = function (e) { if (e.target.closest('[data-play]')) return; SND.s = r.dataset.snd; saveSnd(); playSound(SND.s, S.lvl); render(); }; });
  q('[data-play]', function (b) { b.onclick = function () { if (b.dataset.play === 'lv') { playSound('lv', 1); setTimeout(function () { playSound('lv', 5); }, 650); setTimeout(function () { playSound('lv', 10); }, 1300); } else playSound(b.dataset.play, S.lvl); }; });
  var vol = main.querySelector('#vol');
  if (vol) { vol.oninput = function () { SND.vol = +vol.value / 100; }; vol.onchange = function () { SND.vol = +vol.value / 100; saveSnd(); playSound(SND.s, S.lvl); }; }
  q('[data-seg]', function (b) { b.onclick = function () { if (b.dataset.seg === 'pitch') { SND.pitch = +b.dataset.v; saveSnd(); playSound(SND.s, S.lvl); render(); } }; });
  var st = main.querySelector('#st'), stok = main.querySelector('#stok');
  function doAdd2() { addTrigger(st.value); if (!S.sel) S.sel = T[0] || ''; render(); }
  if (stok) stok.onclick = doAdd2;
  if (st) st.onkeydown = function (e) { if (e.key === 'Enter') doAdd2(); };
  var chkb = main.querySelector('#chkb');
  if (chkb) chkb.onclick = function () { checkUpdate(true, true); };
  var ex = main.querySelector('#ex'), im = main.querySelector('#im'), fi = main.querySelector('#fi'), clr = main.querySelector('#clr');
  if (ex) ex.onclick = exportData;
  if (im) im.onclick = function () { fi.click(); };
  if (fi) fi.onchange = function () { if (fi.files[0]) importData(fi.files[0]); };
  if (clr) clr.onclick = function () {
    if (S.arm !== 'all') { S.arm = 'all'; render(); return; }
    E = []; clearEntries(); S.arm = ''; S.last = -1; S.toast = false; S.msg = 'כל הרישומים נמחקו.'; S.err = false; render();
  };
}
function removeEntry(id) { E = E.filter(function (x) { return x.id !== id; }); dropEntry(id); }
function note(msg, err) { S.msg = msg; S.err = !!err; var m = document.getElementById('bm'); if (m) { m.textContent = msg; m.className = 'msg' + (err ? ' err' : ''); } }

var NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
function nativeExport(json, name) {
  var P = window.Capacitor.Plugins || {}, F = P.Filesystem, Sh = P.Share;
  if (!F || !Sh) { note('השיתוף לא זמין במכשיר הזה.', true); return; }
  F.writeFile({ path: name, data: json, directory: 'CACHE', encoding: 'utf8' })
    .then(function (r) { return Sh.share({ title: 'גיבוי טריגרים', url: r.uri, dialogTitle: 'שמירת קובץ הגיבוי' }); })
    .then(function () { note('קובץ הגיבוי מוכן לשמירה (למשל בקבצים או ב-Drive).'); })
    .catch(function (e) { if (e && /cancel/i.test(String(e.message || e))) return; note('הייצוא לא הצליח.', true); });
}
function exportData() {
  try {
    var data = { app: 'triggers', version: 1, exported: new Date().toISOString(), triggers: T, looks: TM, entries: E };
    var d = new Date();
    var fname = 'triggers-backup-' + d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + '.json';
    if (NATIVE) { nativeExport(JSON.stringify(data), fname); return; }
    var blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fname;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    note('נוצר קובץ גיבוי עם ' + E.length + ' רישומים. הוא נשמר בתיקיית ההורדות.');
  } catch (e) { note('הייצוא לא הצליח.', true); }
}
function importData(file) {
  var r = new FileReader();
  r.onload = function () {
    try {
      var d = JSON.parse(r.result);
      if (!d || d.app !== 'triggers' || !Array.isArray(d.entries)) throw new Error('bad');
      var added = 0, seen = {};
      E.forEach(function (x) { seen[x.ts + '|' + x.tr] = true; });
      d.entries.forEach(function (x) {
        if (!x || typeof x.tr !== 'string' || typeof x.ts !== 'number') return;
        var k = x.ts + '|' + x.tr; if (seen[k]) return; seen[k] = true;
        var lv = Math.min(10, Math.max(1, Number(x.lv) || 1));
        var e = { id: nextId(), tr: x.tr.slice(0, 30), lv: lv, ts: x.ts, n: String(x.n || '').slice(0, 500), help: String(x.help || '').slice(0, 500) };
        E.push(e); saveEntry(e); added++;
      });
      if (Array.isArray(d.triggers)) d.triggers.forEach(function (t) { if (typeof t === 'string') addTrigger(t.slice(0, 30)); });
      if (d.looks && typeof d.looks === 'object') Object.keys(d.looks).forEach(function (t) {
        var l = d.looks[t]; if (TM[t] || !l || typeof l !== 'object') return;
        var o = {}; if (typeof l.ic === 'string' && TP[l.ic]) o.ic = l.ic; if (typeof l.c === 'string' && /^#[0-9a-f]{6}$/i.test(l.c)) o.c = l.c;
        TM[t] = o;
      });
      saveTriggers();
      if (!S.sel) S.sel = T[0] || '';
      S.msg = 'נוספו ' + added + ' רישומים מהקובץ.'; S.err = false; render();
    } catch (e) { note('הקובץ לא תקין, ולא נטען כלום.', true); }
  };
  r.onerror = function () { note('לא הצלחתי לקרוא את הקובץ.', true); };
  r.readAsText(file);
}

/* ---------- in-app update (Android app only) ---------- */
var TRP = NATIVE ? (window.Capacitor.Plugins || {}).Triggers : null;
var REL = 'https://github.com/yaronpmo1-create/triggers-app/releases/download/triggers-latest/';
var U = { cur: 0, info: { native: 1, apk: 0 }, avail: null, last: '', sheet: false, state: 'idle', pct: -1 };
function usz(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' מ״ב' : Math.max(1, Math.round(n / 1024)) + ' ק״ב'; }
function updHeader() {
  var b = document.getElementById('upd');
  if (!b) return;
  b.hidden = !TRP;
  b.classList.toggle('has', !!U.avail);
  b.classList.toggle('spin', U.state === 'checking');
}
function updateCardH() {
  if (!TRP) return '<div class="card"><h4>עדכון האפליקציה</h4><p class="note" style="margin:0">האתר מתעדכן לבד בכל פתיחה עם אינטרנט.</p></div>';
  var busy = U.state === 'checking' || U.state === 'down' || U.state === 'wait';
  return '<div class="card"><h4>עדכון האפליקציה</h4><div style="font-weight:600;font-size:15px">גרסת האפליקציה: ' + (U.cur || '—') + '</div>' +
    '<div class="note" style="margin:4px 0 0">נבדק לאחרונה: ' + (U.last || 'עוד לא נבדק') + '</div>' +
    (U.avail ? '<div class="note" style="margin:2px 0 0">הגרסה האחרונה בשרת: ' + U.avail.m.version + '</div>' : '') +
    (U.msg ? '<div style="margin-top:8px;font-size:14px;color:#35c4a0">' + esc(U.msg) + '</div>' : '') +
    '<button class="go" id="chkb" style="margin-top:12px"' + (busy ? ' disabled' : '') + '>' + ic('refresh', 'sv') + '<span>' + (U.state === 'checking' ? 'בודק...' : (U.avail ? 'עדכן עכשיו' : 'בדוק ועדכן')) + '</span></button>' +
    '<p class="note">הנתונים וההגדרות נשמרים. אם עדכון לא עולה, האפליקציה חוזרת לבד לגרסה הקודמת.</p></div>';
}
function sheetH() {
  var a = U.avail, h = '<div class="sheet"><div class="grab"></div>';
  if (U.state === 'checking') return h + '<h3>בודק עדכון...</h3></div>';
  if (U.state === 'down') {
    return h + '<h3>' + (a && a.type === 'apk' ? 'מוריד את קובץ ההתקנה' : 'מוריד את העדכון') + '</h3><div class="pbar"><i id="pb" style="width:' + Math.max(U.pct, 4) + '%"></i></div><div class="ver" id="pt">' + (U.pct >= 0 ? U.pct + '%' : 'מוריד...') + '</div></div>';
  }
  if (U.state === 'wait') return h + '<h3>מפעיל מחדש עם הגרסה החדשה</h3></div>';
  if (U.state === 'installing') return h + '<h3>נפתח חלון ההתקנה של Android</h3><div class="ver">לאשר "התקנה" ולחזור לאפליקציה. הנתונים נשארים.</div><button class="go" id="sok">סגירה</button></div>';
  if (U.state === 'perm') return h + '<h3>צריך לאפשר התקנה מהאפליקציה</h3><div class="ver">נפתחו ההגדרות של Android. מאפשרים "התקנת אפליקציות" לאפליקציה הזו, חוזרים ולוחצים שוב.</div><button class="go" id="sgo">נסה שוב</button><button class="later" id="slater">סגירה</button></div>';
  if (U.state === 'err') return h + '<h3>העדכון לא הצליח</h3><div class="ver">בדוק חיבור לאינטרנט ונסה שוב. הגרסה הנוכחית נשארת כמו שהיא.</div><button class="go" id="sok">סגירה</button></div>';
  if (!a) return h + '<h3>אין עדכון חדש</h3><div class="ver">הגרסה שלך, ' + (U.cur || '—') + ', היא האחרונה.</div><button class="go" id="sok">סגירה</button></div>';
  var m = a.m, apk = a.type === 'apk';
  h += '<h3>' + (apk ? 'גרסה חדשה דורשת התקנה' : 'גרסה חדשה זמינה') + '</h3><div class="ver">' + (U.cur || '—') + ' ← ' + m.version + ' · ' + (apk ? 'כ-3 מ״ב' : usz(m.size)) + '</div><ul>';
  var notes = (m.notes && m.notes.length) ? m.notes : ['שיפורים ותיקונים'];
  notes.forEach(function (n) { h += '<li>' + esc(n) + '</li>'; });
  if (apk) h += '<li>Android ישאל אישור להתקנה</li><li>הנתונים שלך נשארים</li>';
  h += '</ul><button class="go" id="sgo">' + ic('refresh', 'sv') + '<span>' + (apk ? 'הורדה והתקנה' : 'עדכון עכשיו') + '</span></button><button class="later" id="slater">לא עכשיו</button></div>';
  return h;
}
function renderSheet() {
  var sh = document.getElementById('sheet');
  if (!sh) return;
  sh.className = 'ov' + (U.sheet ? ' show' : '');
  sh.innerHTML = U.sheet ? sheetH() : '';
  syncOverlay('sheet', !!U.sheet);
  var go = document.getElementById('sgo'), later = document.getElementById('slater'), ok = document.getElementById('sok');
  if (go) go.onclick = applyUpdate;
  if (later) later.onclick = function () { U.sheet = false; U.state = 'idle'; renderSheet(); };
  if (ok) ok.onclick = function () { U.sheet = false; U.state = 'idle'; renderSheet(); };
  sh.onclick = function (e) { if (e.target === sh && U.state !== 'down' && U.state !== 'wait') { U.sheet = false; U.state = 'idle'; renderSheet(); } };
}
function updProg(pct) {
  U.pct = pct;
  var pb = document.getElementById('pb'), pt = document.getElementById('pt');
  if (pb) pb.style.width = Math.max(pct, 4) + '%';
  if (pt) pt.textContent = pct >= 0 ? pct + '%' : 'מוריד...';
}
/* manual: user asked. direct: from the settings button, which updates right away (no sheet unless an APK is needed). */
function checkUpdate(manual, direct) {
  if (!TRP) return;
  U.msg = '';
  if (manual && U.avail) {
    if (direct && U.avail.type === 'ota') { U.sheet = true; applyUpdate(); return; }
    U.sheet = true; U.state = 'idle'; renderSheet(); return;
  }
  U.state = 'checking'; updHeader();
  if (manual && !direct) { U.sheet = true; renderSheet(); }
  if (S.tab === 3) render();
  TRP.otaFetch({ url: REL + 'ota.json' }).then(function (r) {
    var m = JSON.parse(r.text);
    U.last = hm(Date.now());
    U.avail = m.version > U.cur ? { m: m, type: m.minNative > U.info.native ? 'apk' : 'ota' } : null;
    U.state = 'idle'; updHeader();
    if (direct) {
      if (U.avail) { U.sheet = true; if (U.avail.type === 'ota') { applyUpdate(); return; } }
      else U.msg = 'אין עדכון חדש. הגרסה שלך היא האחרונה.';
    }
    if (U.sheet) renderSheet();
    if (S.tab === 3) render();
  }).catch(function () {
    U.state = manual && !direct ? 'err' : 'idle'; updHeader();
    if (direct) { U.msg = 'הבדיקה לא הצליחה. בדוק חיבור לאינטרנט.'; }
    if (U.sheet) renderSheet();
    if (S.tab === 3) render();
  });
}
function applyUpdate() {
  var a = U.avail;
  if (!a || !TRP) return;
  U.state = 'down'; U.pct = -1; renderSheet(); updHeader();
  if (a.type === 'apk') {
    TRP.apkInstall({ url: REL + 'triggers-app.apk' }).then(function () { U.state = 'installing'; renderSheet(); })
      .catch(function (e) { U.state = String(e && (e.message || e)).indexOf('perm') >= 0 ? 'perm' : 'err'; renderSheet(); });
    return;
  }
  TRP.otaDownload({ url: REL + 'bundle.zip', sha256: a.m.sha256, version: String(a.m.version), minNative: a.m.minNative }).then(function () {
    U.state = 'wait'; renderSheet();
    try { localStorage.setItem('tr_updated', String(a.m.version)); } catch (x) {}
    return TRP.otaReload();
  }).catch(function () { U.state = 'err'; renderSheet(); });
}
function showToast(t) {
  var x = document.getElementById('toast');
  if (!x) return;
  x.textContent = t; x.classList.add('show');
  setTimeout(function () { x.classList.remove('show'); }, 3000);
}
function startUpdates() {
  var upd = document.getElementById('upd');
  if (upd) upd.onclick = function () { checkUpdate(true); };
  if (!TRP) { updHeader(); return; }
  try { TRP.addListener('otaProgress', function (e) { updProg(e.pct); }); TRP.addListener('apkProgress', function (e) { updProg(e.pct); }); } catch (x) {}
  fetch('bundle.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { U.cur = j.version || 0; }).catch(function () {})
    .then(function () { return TRP.otaInfo(); }).then(function (i) { U.info = i; }).catch(function () {})
    .then(function () {
      try { TRP.otaOk(); } catch (x) {}
      try {
        var v = localStorage.getItem('tr_updated');
        if (v) { localStorage.removeItem('tr_updated'); showToast('האפליקציה עודכנה לגרסה ' + v); }
      } catch (x) {}
      updHeader(); checkUpdate(false);
    });
}

/* ---------- start ---------- */
function start() {
  dbOpen().then(function () {
    S.persisted = !!db;
    return Promise.all([dbReq('entries', 'readonly', function (s) { return s.getAll(); }), getMeta('triggers'), getMeta('sel'), getMeta('lvl'), getMeta('order'), getMeta('tmeta'), getMeta('snd')]);
  }).then(function (r) {
    if (r[5] && typeof r[5] === 'object') TM = r[5];
    if (r[6] && typeof r[6] === 'object') { for (var k in SND) if (k in r[6]) SND[k] = r[6][k]; }
    E = Array.isArray(r[0]) ? r[0] : [];
    T = Array.isArray(r[1]) ? r[1] : DEFAULT_TR.slice();
    if (!Array.isArray(r[1])) saveTriggers();
    S.sel = T.indexOf(r[2]) >= 0 ? r[2] : (T[0] || '');
    if (typeof r[3] === 'number') S.lvl = Math.min(10, Math.max(1, r[3]));
    if (Array.isArray(r[4]) && r[4].length === 4 && [0, 1, 2, 3].every(function (k) { return r[4].indexOf(k) >= 0; })) S.order = r[4];
    document.getElementById('date').textContent = new Date().toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'numeric' });
    render();
    sortable(nav, 'button[data-n]', function (arr) { S.order = arr.map(function (el) { return +el.dataset.n; }); setMeta('order', S.order); render(); });
    startUpdates();
    try { history.replaceState(navState(), ''); } catch (x) {}
    window.addEventListener('popstate', function () {
      var st = hs();
      if (D && !st.dlg) { D = null; renderDlg(); }
      if (U.sheet && !st.sheet) {
        if (U.state === 'down' || U.state === 'wait') { syncOverlay('sheet', true); return; }  /* an update in progress stays on screen */
        U.sheet = false; U.state = 'idle'; renderSheet();
      }
      if (typeof st.tab === 'number' && (st.tab !== S.tab || (st.sub || '') !== S.sub)) {
        S.tab = st.tab; S.sub = st.sub || ''; S.open = -1; S.arm = ''; S.msg = ''; S.err = false; render(); main.scrollTop = 0;
      }
    });
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
  });
  if (!NATIVE && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
}
start();
})();
