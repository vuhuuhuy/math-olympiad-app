"use strict";
/* ---------- questions ---------- */
const Q = {}, PAPERS = {};
function addPaper(id, list) { PAPERS[id] = list; for (const q of list) { q.id = id + "#" + q.n; q.paper = id; Q[q.id] = q; } }
const TOPICS = ["Algebra & Word Problems", "Geometry & Spatial", "Number Theory & Arithmetic", "Counting & Probability", "Logic & Patterns"];
const SHORT = { "Algebra & Word Problems": "Algebra", "Geometry & Spatial": "Geometry", "Number Theory & Arithmetic": "Numbers", "Counting & Probability": "Counting & Probability", "Logic & Patterns": "Logic & Patterns" };
const levels = c => c.scoring === "kangaroo" ? { all: "All levels", 1: "Warm-up (first third), 1 point each", 2: "Medium (middle third), 2 points each", 3: "Hard (last third), 3 points each" }
  : { all: "All levels", 1: "Warm-up (questions 1–10), 1 point each", 2: "Medium (questions 11–20), 2 points each", 3: "Hard (questions 21–25), 3 points each" };
const L = "ABCDE";
const level = q => { const [a, b] = (paperInfo(q.paper) || {}).parts || [10, 20]; return q.n <= a ? 1 : q.n <= b ? 2 : 3; };
const worth = (c, q) => c.scoring === "kangaroo" ? level(q) + 2 : c.scoring === "sasmo" ? (q.n <= 15 ? 2 : 4) : 1;
// practice points: 1, 2 or 3 by level, and each hint takes off a tenth. Mock tests keep the official scoring (worth).
const earned = (q, r, h) => r === "no" ? 0 : level(q) * (1 - h / 10);
function tally(s) { // {right, total, acc, pts, max, by: points per level, ten: points per 10 questions}; null for scores of the old app
  const l = (s.items || []).filter(x => Q[x[0]]); if (!l.length) return null;
  const by = [0, 0, 0]; let max = 0; for (const [id, r, , h] of l) { by[level(Q[id]) - 1] += earned(Q[id], r, h); max += level(Q[id]); }
  const right = l.filter(x => x[1] !== "no").length; return { right, total: l.length, acc: Math.round(right / l.length * 100), pts: Math.round(by.reduce((x, y) => x + y) * 10) / 10, max, by, ten: Math.round(by.reduce((x, y) => x + y) / l.length * 100) / 10 };
}
const comp = id => CONFIG.competitions.find(c => c.id === id) || CONFIG.competitions[0];
const papersOf = c => CONFIG.papers.filter(p => p.comp === c && PAPERS[p.id]);
const paperInfo = id => CONFIG.papers.find(p => p.id === id);
const paperName = id => { const p = paperInfo(id); return p ? comp(p.comp).name + " " + p.name : id; };

/* ---------- saved data (this browser) ---------- */
const KEY = "math-olympiad-v1";
const blank = () => ({ name: "", email: "", comp: CONFIG.competitions[0].id, opts: { n: 10, topic: "mix", level: "all" }, q: {}, sessions: [], active: null, pending: [] });
let S = blank(), canSave = true;
let ACC = null, signIn = false; // ACC: who is signed in {user, name, token}. signIn: the sheet asks for a sign-in.
const getItem = k => { try { return localStorage.getItem(k); } catch (e) { canSave = false; return null; } };
const setItem = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); canSave = true; } catch (e) { canSave = false; } };
const place = () => ACC ? KEY + ":" + ACC.user : KEY; // each student has a separate place in this browser
function read(k) { try { return Object.assign(blank(), JSON.parse(getItem(k) || "{}")); } catch (e) { return blank(); } }
function load() { signIn = !!CONFIG.signIn || getItem(KEY + "-signin") === "1"; try { ACC = signIn ? JSON.parse(getItem(KEY + "-account")) : null; } catch (e) { ACC = null; } S = read(place()); if (ACC) S.name = ACC.name; }
function save() { if (signIn && !ACC) return; setItem(place(), JSON.stringify(S)); }

/* ---------- text: small markdown + maths ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function md(src, inline) {
  const math = [];
  let s = String(src).replace(/\\\$/g, "\u0001").replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, d, i) => {
    let h; const tex = (d || i).replace(/\u0001/g, "\\$");
    try { h = katex.renderToString(tex, { displayMode: !!d, throwOnError: false, strict: false }); } catch (e) { h = esc(tex); }
    math.push(h); return "\u0002" + (math.length - 1) + "\u0003";
  }).replace(/\u0001/g, "$");
  s = esc(s).replace(/&lt;br\s*\/?&gt;/g, "\n").replace(/&amp;nbsp;/g, "\u00a0")
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(\d|\)) \* (?=\d|\()/g, "$1 × ").replace(/(^|[^\w*])\*(\S[^*]*?)\*(?!\w)/g, "$1<i>$2</i>");
  if (!inline) {
    const out = []; let tab = null;
    for (const line of s.split("\n")) {
      const t = line.trim();
      if (/^\|.*\|$/.test(t)) { if (!tab) { tab = []; out.push(tab); } if (!/^\|[\s:|-]+\|$/.test(t)) tab.push(t.slice(1, -1).split("|")); continue; }
      tab = null; if (!t) continue;
      out.push(/^[•\-–]\s/.test(t) || /^\(?\d\)/.test(t) ? `<p class="li">${t.replace(/^-\s/, "• ")}</p>` : `<p>${t}</p>`);
    }
    s = out.map(x => Array.isArray(x) ? `<div class="scroll"><table>${x.map((r, i) => "<tr>" + r.map((c, j) => i && j ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("") + "</tr>").join("")}</table></div>` : x).join("");
  }
  return s.replace(/\u0002(\d+)\u0003/g, (m, n) => math[n]);
}
const clock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const longTime = s => { s = Math.round(s); return s >= 60 ? Math.floor(s / 60) + " min " + (s % 60) + " secs" : s + " secs"; };
const plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const num = x => Number.isInteger(x) ? String(x) : x.toFixed(1);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- picking questions ---------- */
const mockDone = id => S.sessions.some(s => s.mode === "mock" && s.paper === id);
function pool(c, o) {
  let list = papersOf(c).filter(p => !p.reserve || mockDone(p.id)).flatMap(p => PAPERS[p.id]).filter(q => !q.hold);
  if (o.level !== "all") list = list.filter(q => level(q) === +o.level);
  if (TOPICS.includes(o.topic)) list = list.filter(q => q.topic === o.topic);
  if (o.topic === "weak") { const w = weakTopics(); if (w.length) list = list.filter(q => w.includes(q.topic)); }
  return list;
}
function pick(c, o) {
  // new questions first, topics taken in turn; a question comes back only when no new one is left, longest ago first
  const all = shuffle(pool(c, o)), groups = {};
  for (const q of all) if (!S.q[q.id]) (groups[q.topic] = groups[q.topic] || []).push(q);
  const names = shuffle(Object.keys(groups)), out = [];
  while (out.length < o.n && names.some(n => groups[n].length)) for (const n of names) if (out.length < o.n && groups[n].length) out.push(groups[n].shift());
  out.push(...all.filter(q => S.q[q.id]).sort((a, b) => S.q[a.id].t - S.q[b.id].t).slice(0, o.n - out.length));
  return out.sort((a, b) => a.n - b.n).map(q => q.id);
}
// a missed question rests for 3 days before it can be fixed, so it is solved again and not just remembered
const REST = 3, missed = o => o.miss || o.t, back = o => { const d = new Date(missed(o)); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + REST).getTime(); };
const allMistakes = c => Object.keys(S.q).filter(id => Q[id] && !Q[id].hold && S.q[id].fix && (paperInfo(Q[id].paper) || {}).comp === c).sort((a, b) => missed(S.q[a]) - missed(S.q[b]));
const mistakes = c => allMistakes(c).filter(id => back(S.q[id]) <= Date.now());
const resting = c => { const d = allMistakes(c).map(id => back(S.q[id])).filter(t => t > Date.now()); return d.length ? { n: d.length, when: (d[0] === d[d.length - 1] ? "on " : "from ") + day(d[0]) } : null; };
function topicStats() {
  const by = {}; for (const t of TOPICS) by[t] = [];
  for (let i = S.sessions.length - 1; i >= 0; i--) for (const [id, r] of S.sessions[i].items || []) { const q = Q[id]; if (q && by[q.topic] && by[q.topic].length < 20) by[q.topic].push(r); }
  return TOPICS.map(t => { const a = by[t], ok = a.filter(r => r !== "no").length; return { t, n: a.length, ok, pct: a.length ? Math.round(ok / a.length * 100) : null }; });
}
function weakTopics() { const s = topicStats().filter(x => x.n >= 3).sort((a, b) => a.pct - b.pct); return s.slice(0, s.length > 2 ? 2 : 1).filter(x => x.pct < 100).map(x => x.t); }

/* ---------- sessions ---------- */
function startPractice(ids, label, level) { S.active = { mode: "practice", comp: S.comp, label, level, qs: ids, i: 0, res: {}, tried: {}, hints: {}, done: {}, secs: 0 }; save(); go("play"); }
function startMock(id) {
  const c = comp(paperInfo(id).comp), qs = PAPERS[id].filter(q => !q.hold).map(q => q.id);
  S.active = { mode: "mock", comp: c.id, paper: id, qs, i: 0, ans: {}, flag: {}, start: Date.now(), end: Date.now() + c.minutes * 60000 }; save(); go("play");
}
function record(id, r, t = Date.now()) {
  const o = S.q[id] || { k: 0, fix: false };
  if (r !== "ok") { o.fix = true; o.miss = t; } else if (o.fix && t >= back(o)) o.fix = false;
  o.r = r; o.t = t; o.k++;
  S.q[id] = o;
}
function finishPractice() {
  const A = S.active, items = A.qs.filter(id => A.res[id]).map(id => [id, A.res[id], A.tried[id][0], A.hints[id] || 0]);
  if (!items.length) { S.active = null; save(); return go("home"); }
  const pts = Math.round(items.reduce((s, x) => s + (x[1] === "no" ? 0 : 1 - x[3] / 10), 0) * 10) / 10;
  closeSession({ mode: "practice", comp: A.comp, label: A.label, level: A.level, items, right: items.filter(x => x[1] !== "no").length, total: items.length, pts, max: items.length, hints: items.reduce((s, x) => s + x[3], 0), secs: A.secs });
}
function finishMock() {
  const A = S.active, c = comp(A.comp), secs = Math.min(Date.now(), A.end) - A.start;
  const items = A.qs.map(id => { const a = A.ans[id]; return [id, a != null && L[a] === Q[id].answer ? "ok" : "no", a == null ? null : a, 0]; });
  let pts = 0, max = 0;
  if (c.scoring === "sasmo") pts = max = 15;
  for (const [id, r, a] of items) { const w = worth(c, Q[id]); max += w; pts += r === "ok" ? w : c.scoring === "sasmo" && w === 2 && a != null ? -1 : 0; }
  for (const [id, r] of items) record(id, r);
  closeSession({ mode: "mock", comp: A.comp, paper: A.paper, items, right: items.filter(x => x[1] === "ok").length, total: items.length, pts, max, hints: 0, secs: secs / 1000 });
}
function closeSession(s) {
  s.t = Date.now(); S.sessions.push(s); S.active = null;
  if (ACC || (S.email && CONFIG.sheetUrl)) S.pending.push(sheetRow(s));
  save(); if (ACC) sync(); else sendPending(); go("result");
}

/* ---------- Google Sheet: scores ---------- */
function sheetRow(s) {
  const d = new Date(s.t), p = n => String(n).padStart(2, "0"), c = s.comp;
  const row = { action: "log_score", date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`, email: S.email,
    type: s.mode === "mock" ? `Mock Test - ${c} ${s.paper.replace(/^.*-/, "")}` : `Practice Mode - ${c} (${s.label})`, results: `'${num(s.pts)}/${s.max}`, duration: longTime(s.secs), hints: s.hints };
  if (ACC) { delete row.action; delete row.email; row.results = row.results.slice(1); row.key = "t" + s.t; row.details = JSON.stringify({ m: s.mode, c, p: s.paper, l: s.label, v: s.level, i: s.items }); }
  return row;
}
let sending = false;
async function sendPending() {
  if (sending || signIn || !CONFIG.sheetUrl) return; sending = true;
  try { while (S.pending.length) { await fetch(CONFIG.sheetUrl, { method: "POST", mode: "no-cors", body: JSON.stringify(S.pending[0]) }); S.pending.shift(); save(); } } catch (e) { /* offline: kept and sent next time */ }
  sending = false;
}
function sheetTime(v) { // "2026-10-22 9:58:11" (time on the clock) or an ISO date
  const m = String(v || "").trim().match(/^(\d{4})-(\d\d?)-(\d\d?)[ T](\d\d?):(\d\d)(?::(\d\d))?(?:\.\d+)?(Z?)$/); if (!m) return Date.parse(v);
  const n = [+m[1], m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)]; return m[7] ? Date.UTC(...n) : new Date(...n).getTime();
}
async function importSheet() {
  const me = S.email, r = await fetch(CONFIG.sheetUrl + "?type=history"); let rows = await r.json();
  if (!Array.isArray(rows)) rows = rows.data || rows.history || rows.results || [];
  if (S.email !== me || signIn) return 0;
  return addRows(rows.map(x => Array.isArray(x) ? { date: x[0], email: x[1], type: x[2], results: x[3], duration: x[4], hints: x[5] } : { date: x.date || x.Date || x.timestamp, email: x.email || x.Email || x.EMAIL, type: x.type || x.Type, results: x.results || x.Results || x.score, duration: x.duration || x.Duration || x["Attempt duration"], hints: x.hints ?? x.Hints ?? x.hints_used ?? x["No. of Hints Used"] })
    .filter(g => String(g.email || "").trim().toLowerCase() === me));
}
const goodItems = l => (Array.isArray(l) ? l : []).filter(x => Array.isArray(x) && typeof x[0] === "string" && ["ok", "hint", "no"].includes(x[1])).map(x => [x[0], x[1], x[2] == null ? null : +x[2] || 0, +x[3] || 0]);
function addRows(rows) { // sheet rows -> sessions; returns how many are new here
  let added = 0, squares = false;
  for (const g of rows) {
    const t = /^t\d+$/.test(g.key || "") ? +g.key.slice(1) : sheetTime(g.date), m = String(g.results).trim().replace(/^'/, "").match(/^(-?[\d.]+)\s*\/\s*(\d+)$/); if (!t || !m) continue;
    let d = null; try { d = g.details ? JSON.parse(g.details) : null; } catch (e) { /* plain score */ }
    const items = d ? goodItems(d.i) : [];
    // already here (own session, brought in before, or the same set saved twice by a double click)
    const same = S.sessions.find(s => Math.abs(s.t - t) < 5000 && s.max === +m[2] && Math.abs(s.pts - m[1]) < 0.06);
    if (same && (same.items || !items.length)) continue;
    const type = String(g.type || ""), k = CONFIG.competitions.find(c => type.includes(c.id)) || CONFIG.competitions[0], dur = String(g.duration || ""), min = dur.match(/(\d+) min/), sec = dur.match(/(\d+) sec/);
    const s = { t, old: true, mode: type.startsWith("Mock") ? "mock" : "practice", comp: k.id, label: type.replace(/^.*?- /, ""), pts: +m[1], max: +m[2], right: null, total: +m[2], hints: g.hints == null || g.hints === "" ? null : +g.hints || 0, secs: (min ? +min[1] * 60 : 0) + (sec ? +sec[1] : 0) };
    if (items.length) { delete s.old; Object.assign(s, { items, right: items.filter(x => x[1] !== "no").length, total: items.length, label: String(d.l || "Practice"), level: ["all", "1", "2", "3"].includes(String(d.v)) ? String(d.v) : undefined }); if (paperInfo(d.p)) s.paper = d.p; else if (s.mode === "mock") delete s.items; squares = true; }
    if (same) Object.assign(same, s); else { S.sessions.push(s); added++; }
  }
  S.sessions.sort((x, y) => x.t - y.t); if (squares) redoSquares(); save(); return added;
}
function redoSquares() { // the squares and Fix my mistakes follow from the sessions, so every device shows the same
  S.q = {}; for (const s of S.sessions) for (const [id, r] of s.items || []) record(id, r, s.t);
  const A = S.active; if (A && A.mode === "practice") for (const id in A.res) record(id, A.res[id]);
}
function adopt(from) { // adds sessions made before signing in, or from a backup file
  let n = 0;
  for (const s of from.sessions || []) {
    const items = goodItems(s.items); if (!items.length || !(s.t > 0) || !(s.max > 0) || (s.mode === "mock" && !paperInfo(s.paper))) continue;
    const same = S.sessions.find(x => Math.abs(x.t - s.t) < 5000 && x.max === s.max && Math.abs(x.pts - s.pts) < 0.06); if (same && same.items) continue;
    const c = Object.assign({}, s, { items }); delete c.old; if (same) Object.assign(same, c); else S.sessions.push(c);
    S.pending.push(sheetRow(c)); n++;
  }
  S.sessions.sort((x, y) => x.t - y.t); redoSquares(); save(); return n;
}

/* ---------- sign-in ---------- */
// text/plain keeps this a simple request, which is what Google's script address accepts from a web page
async function ask4(data) { const r = await fetch(CONFIG.sheetUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) }); return r.json(); }
async function checkSignIn() { // has the sheet been switched to usernames and passwords?
  if (signIn || !CONFIG.sheetUrl) return signIn;
  let on = false; try { const h = await (await fetch(CONFIG.sheetUrl + "?type=hello")).json(); on = !!h && h.app === "math-olympiad" && h.signIn === true; } catch (e) { /* offline, or still the first script */ }
  setItem(KEY + "-signin", on ? "1" : "0"); return on;
}
let syncing = false, again = false;
async function sync() { // sends new scores and brings back all of this student's scores
  if (!ACC) return; if (syncing) { again = true; return; } syncing = true;
  const me = ACC.token; let ok = false;
  try {
    do {
      again = false; const sent = S.pending.slice(0, 50), r = await ask4({ action: "sync", user: ACC.user, token: me, rows: sent });
      if (!ACC || ACC.token !== me) break;
      if (r.error === "signin") { leave(); gateMsg = "Please sign in again. Your scores are safe."; draw(); break; }
      if (!r.ok) break;
      const keys = sent.map(x => x.key); S.pending = S.pending.filter(x => !keys.includes(x.key));
      if (r.name && r.name !== ACC.name) { S.name = ACC.name = r.name; setItem(KEY + "-account", JSON.stringify(ACC)); }
      if (addRows(r.rows || []) && (view === "progress" || view === "home") && !$("#ask").open) draw(true);
      ok = true; if (S.pending.length) again = true;
    } while (again);
  } catch (e) { /* offline: kept and sent next time */ }
  syncing = false; return ok;
}
function leave() { ACC = null; setItem(KEY + "-account", null); S = blank(); choice = null; }
let gateMsg = "";
const SAY = { wrong: "That username and password do not match. Check both and try again.", wait: "Too many wrong tries. Wait 15 minutes, then try again.", short: "Use at least 8 characters for the new password.", signin: "Please sign in again.", busy: "The score sheet is busy. Try again in a moment.",
  code: "This invitation does not work any more. Ask the person who invited you for a new one.", taken: "Someone already uses that username. Try another one.", full: "All places are taken. Ask the person who invited you.", user: "Use 2 to 20 letters or numbers for the username.", same: "The password cannot be the same as the username." };
const OFFLINE = "Could not connect. Check the internet connection and try again.";
let invite = "", joining = false; // from an invitation link: .../#join=CODE
function readInvite() {
  const m = location.hash.match(/^#join=([\w-]{4,40})$/); if (!m) return;
  if (!ACC) { invite = m[1]; joining = true; return; }
  history.replaceState(null, "", "#home");
  setTimeout(() => ask("Make another account?", `You are signed in as ${esc(ACC.name)}. To make an account for someone else on this device, sign out first, then open the invitation again.`, "Sign out", signOut, "Stay signed in"), 0);
}
function joinPage() {
  return `<section class="sheet gate"><h1>Create your account</h1><p class="soft" style="margin-top:8px">Practise for AMC 8, SASMO and Kangaroo. Other students cannot see your scores. The person who runs the app can.</p>
    <form data-form="join">${invite ? "" : `<label class="lab">Invitation code<input type="text" id="code" autocomplete="off" autocapitalize="none" spellcheck="false" required></label>`}
    <label class="lab">What should we call you?<input type="text" id="nick" maxlength="30" autocomplete="off" required><span class="small soft">A nickname is best, not your full name.</span></label>
    <label class="lab">Choose a username<input type="text" id="user" maxlength="30" autocomplete="username" autocapitalize="none" spellcheck="false" required><span class="small soft">Letters and numbers. You sign in with this.</span></label>
    <label class="lab">Choose a password<input type="password" id="pass" autocomplete="new-password" minlength="8" maxlength="100" required><span class="small soft">At least 8 characters. Write it down somewhere safe.</span></label>
    <label class="show"><input type="checkbox" data-showpass> Show password</label>
    <button class="btn main">Create account</button><p id="msg" role="status"></p></form>
    <p class="small soft" style="margin:0">Already have an account? <button class="link" data-act="tologin">Sign in</button></p></section>`;
}
function gate() {
  return joining ? joinPage() : `<section class="sheet gate"><h1>Sign in</h1><p class="soft" style="margin-top:8px">Other students cannot see your scores.</p>
    <form data-form="login"><label class="lab">Username<input type="text" id="user" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
    <label class="lab">Password<input type="password" id="pass" autocomplete="current-password" required></label>
    <label class="show"><input type="checkbox" data-showpass> Show password</label>
    <button class="btn main">Sign in</button><p id="msg" role="status">${gateMsg}</p></form>
    <p class="small soft" style="margin:0">Forgot your password? Ask the person who runs this app for a new one.</p>
    <p class="small soft" style="margin:8px 0 0">New here? <button class="link" data-act="tojoin">Create an account</button></p></section>`;
}
function enter(r) {
  ACC = { user: r.user, name: r.name, token: r.token }; setItem(KEY + "-account", JSON.stringify(ACC)); gateMsg = "";
  S = read(place()); S.name = r.name; addRows(r.rows || []); save(); history.replaceState(null, "", "#home"); draw(); sync();
  if (!joining) mine(); joining = false; invite = "";
}
function mine() { // practice done here before anyone signed in
  const before = read(KEY), n = before.sessions.filter(s => s.items).length;
  if (n) ask("Is this your work?", `${plural(n, "session")} ${n === 1 ? "was" : "were"} done in this browser before sign-in was added. Add ${n === 1 ? "it" : "them"} only if you did ${n === 1 ? "it" : "them"}.`, "Yes, add to my scores", () => { adopt(before); setItem(KEY, null); draw(); sync(); }, "No, not mine");
}
const FORM = {
  async login(f) {
    const r = await ask4({ action: "login", user: $("#user").value, password: $("#pass").value }); if (!r.ok) return SAY[r.error] || SAY.busy;
    enter(r);
  },
  async join() {
    const r = await ask4({ action: "signup", code: invite || $("#code").value, name: $("#nick").value, user: $("#user").value, password: $("#pass").value });
    if (!r.ok) return r.error === "wait" ? "Too many wrong codes. Wait 15 minutes, then try again." : SAY[r.error] || SAY.busy;
    enter(r); ask("Your account is ready", `Your username is <b>${esc(r.user)}</b>. Write it down with your password, so you can sign in on another device.`, "Start practising", () => mine(), "");
  },
  async password() {
    const next = $("#next").value; if (next.length < 8) return SAY.short; if (next !== $("#next2").value) return "The two new passwords are not the same.";
    const r = await ask4({ action: "password", user: ACC.user, token: ACC.token, password: $("#pass").value, next }); if (!r.ok) return r.error === "wrong" ? "The current password is not right." : SAY[r.error] || SAY.busy;
    for (const i of document.querySelectorAll("form input[type=password]")) i.value = ""; return "Password changed.";
  }
};
document.addEventListener("submit", async e => {
  e.preventDefault(); const f = e.target, b = $("button.main", f), m = $("[role=status]", f); if (b.disabled) return; b.disabled = true; m.textContent = "One moment…"; let t;
  try { t = await FORM[f.dataset.form](f); } catch (x) { t = OFFLINE; } b.disabled = false; m.textContent = t || "";
});
async function signOut() {
  if (S.pending.length) await sync(); if (!ACC) return; const n = S.pending.length, open = S.active;
  const out = () => { const a = ACC; ask4({ action: "signout", user: a.user, token: a.token }).catch(() => {}); setItem(place(), null); leave(); gateMsg = ""; history.replaceState(null, "", "#home"); draw(); };
  if (n || open) ask("Sign out now?", (n ? `${plural(n, "score")} could not be saved to the sheet yet and will be lost. Connect to the internet first. ` : "") + (open ? "The set you have open will be closed." : ""), "Sign out", out, "Stay signed in"); else out();
}

async function syncHistory() { // quietly brings in scores from the sheet, also those made on another device
  if (ACC) return sync(); if (signIn || !S.email || !CONFIG.sheetUrl) return;
  try { await sendPending(); if (await importSheet() && (view === "progress" || view === "home")) draw(true); } catch (e) { /* offline: tries again next time */ }
}

/* ---------- screens ---------- */
const $ = (s, r = document) => r.querySelector(s), app = $("#app");
const VIEWS = { home, play, result, progress, settings };
let view = "home", shown = null;
function go(v, arg) { shown = arg == null ? null : arg; if (location.hash === "#" + v) draw(); else location.hash = v; }
function draw(keep) {
  view = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : "home";
  if (view === "play" && !S.active) view = "home";
  const shut = signIn && !ACC; if (shut) view = "gate";
  $("#top").innerHTML = `<div class="in"><b>Math Olympiad App</b>${(shut ? [] : [["home", "Home"], ["progress", "Progress"], ["settings", "Settings"]]).map(([k, n]) => `<button data-go="${k}" ${view === k ? 'aria-current="page"' : ""}>${n}</button>`).join("")}</div>`;
  app.innerHTML = (canSave ? "" : `<p class="note bad">This browser is not letting the app save. Progress will be lost when the page closes. Try a normal (not private) window.</p>`) + (shut ? gate() : VIEWS[view]());
  if (!keep) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
const sel = (name, val, opts) => `<select data-opt="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(val) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;

function home() {
  const c = comp(S.comp), ps = papersOf(c.id), fix = mistakes(c.id), rest = resting(c.id), A = S.active, o = S.opts;
  const days = c.day ? Math.ceil((new Date(c.day + "T00:00:00") - Date.now()) / 864e5) : null;
  const all = ps.flatMap(p => PAPERS[p.id]).filter(q => !q.hold), solved = all.filter(q => S.q[q.id] && S.q[q.id].r === "ok").length, avail = pool(c.id, o).length;
  const held = ps.filter(p => p.reserve && !mockDone(p.id)), next = ps.slice().reverse().find(p => !p.reserve && !mockDone(p.id)) || held[held.length - 1] || ps[0];
  const cell = q => { const r = S.q[q.id]; return `<td class="${q.hold ? "x" : r ? r.r : ""}" data-one="${q.id}" title="Question ${q.n}"></td>`; };
  return `<div class="head"><h1>${S.name ? "Hi " + esc(S.name) + ". " : ""}${solved ? solved + " of " + all.length + " squares filled in" : "Fill in your first square"}</h1>
    <div class="tabs" role="group" aria-label="Competition">${CONFIG.competitions.map(x => `<button data-comp="${x.id}" aria-pressed="${x.id === c.id}">${x.name}</button>`).join("")}</div></div>
  <p class="exam"><strong>${c.name}: ${c.exam}</strong>${days > 0 ? `, <strong class="left">${plural(days, "day")} to go</strong>` : days === 0 ? `, <strong class="left">today. Good luck!</strong>` : ""}${CONFIG.otherDates.map(d => `<span class="soft"> &nbsp; ${d.name}: ${d.exam}</span>`).join("")}</p>
  ${A ? `<div class="sheet row" style="border-color:var(--blue)"><div style="flex:1 1 260px"><h2>${A.mode === "mock" ? "Mock test " + paperName(A.paper) + " is running" : "You have a practice set open"}</h2><span class="soft">${A.mode === "mock" ? clock((A.end - Date.now()) / 1000) + " left" : Object.keys(A.done).length + " of " + A.qs.length + " finished"}</span></div><button class="btn main" data-go="play">Continue</button></div>` : ""}
  ${!ACC && !S.email && !S.sessions.length ? `<div class="sheet row" style="border-color:var(--blue)"><div style="flex:1 1 260px"><h2>Used the old app?</h2><span class="soft">Add your Gmail once and your old scores come with you.</span></div><button class="btn" data-go="settings">Bring my scores</button></div>` : ""}
  <div class="do">
    <section class="sheet"><h2>Practice</h2>
      <div class="fields"><label>Topic${sel("topic", o.topic, [["mix", "All topics"], ["weak", "My weakest topics"], ...TOPICS.map(t => [t, t])])}</label>
      <label>Level${sel("level", o.level, Object.entries(levels(c)).reverse().sort((a, b) => a[0] === "all" ? -1 : b[0] === "all" ? 1 : a[0] - b[0]))}</label>
      <label>Questions${sel("n", o.n, [5, 10, 15, 20, 25].map(n => [n, n]))}</label></div>
      ${o.topic === "weak" ? `<p class="small soft">${weakTopics().length ? "Right now: " + weakTopics().join(" and ") + "." : "Answer a few more questions first. Until then this uses all topics."}</p>` : ""}
      ${avail ? "" : `<p class="small">No questions match. Choose another topic or level.</p>`}
      <button class="btn main" data-act="practice" ${avail ? "" : "disabled"}>Start practice</button></section>
    <div class="side">
      <section class="sheet"><h2>Fix my mistakes</h2><p class="soft">${fix.length ? plural(fix.length, "question") + " to try again. Each one leaves this list when you solve it without a hint." + (rest ? ` ${rest.n} more ${rest.n === 1 ? "comes" : "come"} back ${rest.when}.` : "") : rest ? `Nothing to fix today. ${plural(rest.n, "question")} ${rest.n === 1 ? "comes" : "come"} back ${rest.when}.` : `Nothing to fix. Questions you miss, or solve with a hint, come back here after ${REST} days.`}</p>
        <button class="btn" data-act="fix" ${fix.length ? "" : "disabled"}>Fix ${fix.length ? Math.min(10, fix.length) : ""} now</button></section>
      <section class="sheet"><h2>Mock test</h2><p class="soft">${c.minutes} minutes, no hints.</p>
        <label class="lab">Paper<select id="paper">${ps.map(p => { const best = S.sessions.filter(s => s.paper === p.id && s.mode === "mock").sort((a, b) => b.pts - a.pts)[0]; return `<option value="${p.id}" ${p === next ? "selected" : ""}>${p.name}${best ? ` (best ${num(best.pts)}/${best.max})` : ""}</option>`; }).join("")}</select></label>
        <button class="btn" data-act="mock" style="margin-top:14px">Start mock test</button></section>
    </div></div>
  <section class="sheet"><h2>Every ${c.name} question</h2>
    <p class="soft small">One row is one paper, one square is one question. Tap a square to try that question.</p>
    <div class="map"><table>${ps.map(p => { const l = PAPERS[p.id]; return `<tr><th scope="row">${p.name}<span class="sr">, ${l.filter(q => S.q[q.id] && S.q[q.id].r === "ok").length} solved</span></th>${l.map(cell).join("")}</tr>`; }).join("")}</table></div>
    <div class="key"><span><i class="ok"></i>Solved</span><span><i class="hint"></i>Solved with a hint</span><span><i class="no"></i>To fix</span><span><i></i>Not tried</span></div>
    ${held.length ? `<p class="small soft" style="margin:12px 0 0">${held.map(p => p.name).join(", ")} stay out of practice until you take them as mock tests, so they are still a surprise.</p>` : ""}</section>`;
}

const figure = q => q.image ? `<button class="zoom" data-zoom="${q.image}" title="Make the picture bigger"><img class="pic" src="images/${q.image}" width="${q.imageWidth || 300}" alt="Diagram for this question"></button>` : "";
const body = q => `<div class="q md">${q.context ? `<div class="ctx">${md(q.context)}</div>` : ""}${md(q.q)}</div>${figure(q)}`;
const method = (q, n) => `<p class="how"><b>Method.</b> ${md(q.how, true)}</p><ol class="md">${q.steps.slice(0, n).map(x => `<li>${md(x)}</li>`).join("")}</ol>`;
const later = id => S.q[id] ? `It comes back in Fix my mistakes on ${day(back(S.q[id]))}, to see if you can solve it alone.` : "";
const solution = (q, extra = "", open = false) => `<div class="sol md"><h3>Solution</h3>${md(q.solution)}<details class="steps"${open ? " open" : ""}><summary>The method, step by step</summary>${method(q)}</details>${q.remember ? `<div class="keep"><h3>Remember for next time</h3>${md(q.remember)}</div>` : ""}${extra}</div>`;
const optText = o => o ? `<span>${md(o, true)}</span>` : "";
function options(q, o) { // o: chosen, wrong[], reveal, lock
  return `<fieldset class="opts"><legend hidden>Choose one answer</legend>${q.options.map((t, i) => {
    const right = o.reveal && L[i] === q.answer, wrong = o.wrong && o.wrong.includes(i);
    return `<label class="${right ? "right" : wrong ? "wrong" : ""}"><input type="radio" name="a" value="${i}" ${o.chosen === i ? "checked" : ""} ${o.lock || wrong ? "disabled" : ""}><span class="let">${L[i]}</span>${optText(t)}${right ? '<span class="tag">Correct</span>' : wrong ? '<span class="tag">Not this one</span>' : ""}</label>`;
  }).join("")}</fieldset>`;
}
let choice = null; // practice: selected but not checked yet

function play() {
  const A = S.active, id = A.qs[A.i], q = Q[id];
  if (A.mode === "mock") {
    const left = (A.end - Date.now()) / 1000, c = comp(A.comp), n = Object.keys(A.ans).length;
    return `<section class="sheet" style="margin-top:0"><div class="bar"><h2>Mock test ${paperName(A.paper)}</h2><span class="clock ${left < 300 ? "low" : ""}" id="clock" role="timer">${clock(left)}</span></div>
      <nav class="dots" aria-label="Questions">${A.qs.map((x, i) => `<button data-to="${i}" class="${A.ans[x] != null ? "has" : ""} ${A.flag[x] ? "flag" : ""} ${i === A.i ? "now" : ""}" aria-label="Question ${Q[x].n}${A.ans[x] != null ? ", answered" : ""}${A.flag[x] ? ", marked to check" : ""}">${Q[x].n}</button>`).join("")}</nav></section>
    <section class="sheet"><div class="bar"><h2>Question ${q.n}</h2>${c.scoring === "sasmo" ? `<span class="small soft">${q.n <= 15 ? "2 points, wrong answer loses 1" : "4 points, nothing lost if wrong"}</span>` : c.scoring === "kangaroo" ? `<span class="small soft">${worth(c, q)} points</span>` : ""}</div>
      ${body(q)}${options(q, { chosen: A.ans[id] })}
      <div class="row"><button class="btn plain" data-act="flag">${A.flag[id] ? "Remove mark" : "Mark to check later"}</button>${A.ans[id] != null ? `<button class="btn plain" data-act="clear">Clear answer</button>` : ""}</div>
      <div class="foot"><button class="btn" data-to="${A.i - 1}" ${A.i ? "" : "disabled"}>Back</button>${A.i < A.qs.length - 1 ? `<button class="btn main" data-to="${A.i + 1}">Next</button>` : `<button class="btn main" data-act="hand">Finish test</button>`}</div></section>
    ${A.i < A.qs.length - 1 ? `<div class="row" style="justify-content:flex-end;margin-top:14px"><span class="soft small">${n} of ${A.qs.length} answered</span><button class="btn" data-act="hand">Finish test</button></div>` : ""}`;
  }
  const tried = A.tried[id] || [], h = A.hints[id] || 0, done = A.done[id], solved = done && L[tried[tried.length - 1]] === q.answer, first = tried.length === 1;
  const wrong = tried.filter(i => L[i] !== q.answer), last = A.i === A.qs.length - 1;
  return `<section class="sheet" style="margin-top:0"><div class="bar"><h2>${esc(A.label)} practice</h2><span class="clock" id="clock">${clock(A.secs)}</span></div>
    <div class="dots">${A.qs.map((x, i) => `<span class="${A.done[x] ? A.res[x] : ""} ${i === A.i ? "now" : ""}">${i + 1}</span>`).join("")}</div></section>
  <section class="sheet"><div class="bar"><h2>Question ${A.i + 1}</h2><span class="small soft">${LEVEL[level(q)]}, ${plural(level(q), "point")}</span></div>${body(q)}${options(q, { chosen: done ? null : choice, wrong, reveal: done, lock: done })}
    ${h ? `<div class="note hint"><h3>${md(q.idea, true)}</h3>${method(q, h)}${h < q.steps.length || done ? "" : `<p class="small">That is the last step. Do it and choose your answer.</p>`}</div>` : ""}
    <div aria-live="polite">${done ? (solved ? `<div class="note good"><h3>${first ? (h ? "Correct, with a hint" : "Correct!") : "You got there"}</h3>${first ? (h ? `This earns ${num(Math.round(earned(q, "ok", h) * 10) / 10)} of ${plural(level(q), "point")}. ${later(id)}` : `Solved on your own: ${plural(level(q), "point")}.${S.q[id] && S.q[id].fix ? " " + later(id) : ""}`) : later(id)}</div>` : `<div class="note bad"><h3>The answer is ${q.answer}</h3>Read the solution. ${later(id)}</div>`)
      : wrong.length ? `<div class="note bad"><h3>Not yet</h3>Look at the question again${h < q.steps.length ? (h ? ", or see the next step" : ", or take a hint") : ""}, and have another go.</div>` : ""}</div>
    ${done ? `${solution(q, `<p class="small soft">${q.topic}. From ${paperName(q.paper)}, question ${q.n}.</p>`, !solved && !h)}
      <div class="foot"><span></span><button class="btn main" data-act="next">${last ? "See results" : "Next question"}</button></div>`
    : `<div class="foot"><div class="row">${h < q.steps.length ? `<button class="btn" data-act="hint">${h ? "Show step " + (h + 1) : "Show me how to start"}${wrong.length ? "" : ` (−${num(level(q) / 10)} point)`}</button>` : ""}${wrong.length ? `<button class="btn plain" data-act="reveal">Show solution</button>` : ""}</div><button class="btn main" data-act="check" ${choice == null ? "disabled" : ""}>Check answer</button></div>`}
  </section><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn plain" data-act="stop">Stop here</button></div>`;
}

function review(s) {
  return s.items.map(([id, r, a, h]) => { const q = Q[id]; if (!q) return "";
    return `<details class="rv" data-r="${r}"><summary><span class="mark ${r}">${r === "no" ? "✗" : "✓"}</span><span>${s.mode === "mock" ? "Question " + q.n : paperName(q.paper) + ", question " + q.n}<span class="soft small hide-s"> &nbsp; ${SHORT[q.topic]}</span>${a == null ? '<span class="soft small"> &nbsp; no answer</span>' : ""}${h ? `<span class="soft small"> &nbsp; ${plural(h, "hint")}</span>` : ""}</span></summary>
    <div class="in">${body(q)}${options(q, { wrong: a != null && L[a] !== q.answer ? [a] : [], reveal: true, lock: true })}${solution(q)}</div></details>`; }).join("");
}
function result() {
  const s = shown != null ? S.sessions[shown] : S.sessions.filter(x => x.items).slice(-1)[0]; if (!s || !s.items) return home();
  const c = comp(s.comp), wrong = s.items.filter(x => x[1] === "no").length, none = s.items.filter(x => x[2] == null).length, prev = S.sessions.filter(x => x !== s && x.t < s.t && x.mode === "mock" && x.paper === s.paper && !x.old).slice(-1)[0];
  const T = tally(s) || { pts: s.pts, max: s.max }, lines = [`${s.right} of ${s.total} correct (${Math.round(s.right / s.total * 100)}%)`, `${longTime(s.secs)}`]; if (s.hints) lines.push(plural(s.hints, "hint") + " used"); if (none) lines.push(none + " left blank");
  return `<section class="sheet" style="margin-top:0"><h1>${s.mode === "mock" ? "Mock test " + paperName(s.paper) : esc(s.label) + " practice"}</h1>
    <div class="score"><b>${num(s.mode === "mock" ? s.pts : T.pts)}</b><span class="soft">out of ${s.mode === "mock" ? s.max : T.max} points</span></div><p>${lines.join(", ")}.</p>
    ${s.mode === "mock" && c.scoring === "sasmo" ? `<p class="small soft">SASMO scoring: everyone starts with 15 points. Questions 1–15 give 2, or lose 1 if wrong. Questions 16–25 give 4.</p>` : s.mode === "mock" && c.scoring === "kangaroo" ? `<p class="small soft">Kangaroo scoring: the easy questions give 3 points, the middle ones 4 and the hard ones 5. Nothing is taken away for a wrong answer.</p>` : ""}
    ${s.mode === "mock" && prev ? `<p>Last time on this paper: ${num(prev.pts)} points.</p>` : ""}
    <div class="row">${mistakes(s.comp).length ? `<button class="btn main" data-act="fix">Fix my mistakes</button>` : ""}<button class="btn" data-go="home">Home</button></div></section>
  <section class="sheet"><div class="bar"><h2>Look back</h2>${wrong && wrong < s.items.length ? `<div class="tabs"><button data-show="all" aria-pressed="true">All</button><button data-show="no" aria-pressed="false">Missed (${wrong})</button></div>` : ""}</div><div style="margin-top:14px" id="rv">${review(s)}</div></section>`;
}

const TINT = ["#A9BDF0", "#4A6BD8", "#1C2C6B"]; // warm-up, medium, hard
function chart(list) { // accuracy above, points per 10 questions below (so sets of any length compare), on the same dates
  if (list.length < 2) return "";
  const slim = innerWidth <= 720, W = slim ? 460 : 860, l = 44, top = 14, h1 = 176, base = 306, h2 = 72, H = 354, step = (W - l - 44) / (list.length - 1), x = i => l + 18 + i * step, y = p => top + (100 - p) * h1 / 100;
  const t = list.map(tally), val = list.map((s, i) => t[i] ? t[i].right / t[i].total * 100 : Math.max(0, s.pts / s.max * 100)), pts = list.map((s, i) => t[i] && s.mode !== "mock" ? t[i].ten : 0), goal = pts.some(p => p) ? CONFIG.target || 0 : 0, most = Math.max(...pts, goal, 1), w = Math.min(26, step * .62);
  const line = (keep, color, dash) => { const at = list.map((s, i) => i).filter(i => !!t[i] === keep); return at.length > 1 ? `<polyline fill="none" stroke="${color}" stroke-width="2.5" ${dash} points="${at.map(i => x(i).toFixed(1) + "," + y(val[i]).toFixed(1)).join(" ")}"/>` : ""; };
  const tip = (s, i) => `<title>${day(s.t, true)}: ${t[i] ? `${t[i].right} of ${t[i].total} right, ${s.mode === "mock" ? num(s.pts) + "/" + s.max : num(t[i].pts) + " of " + t[i].max} points${s.mode === "mock" ? "" : `, ${num(t[i].ten)} per 10 questions`}` : num(s.pts) + "/" + s.max + " in the old app"}</title>`;
  // one date for each day, under the middle of that day's points; the month goes below where it starts
  const days = []; list.forEach((s, i) => { const k = new Date(s.t).toDateString(), d = days[days.length - 1]; if (d && d.k === k) d.to = i; else days.push({ k, t: new Date(s.t), from: i, to: i }); });
  let month = "", last = -99; const dates = days.map(d => {
    const at = (x(d.from) + x(d.to)) / 2, m = day(d.t).replace(/^\d+ /, ""), first = m !== month; if (!first && at - last < (slim ? 17 : 20)) return ""; month = m; last = at;
    return `<text x="${at.toFixed(1)}" y="${H - 26}" text-anchor="middle">${d.t.getDate()}</text>${first ? `<text x="${at.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-weight="600">${m}</text>` : ""}`;
  }).join("");
  const aim = (base - goal / most * h2).toFixed(1), AIM = "#B4400A", nums = [];
  const bars = list.map((s, i) => { if (!pts[i]) return ""; let up = base; return `<g>${tip(s, i)}${t[i].by.map((p, k) => { const h = p / t[i].total * 10 / most * h2; if (!h) return ""; up -= h; return `<rect x="${(x(i) - w / 2).toFixed(1)}" y="${up.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${TINT[k]}"/>`; }).join("")}</g>${nums.push(`<text x="${x(i).toFixed(1)}" y="${(up - 5).toFixed(1)}">${slim ? Math.round(pts[i]) : num(pts[i])}</text>`) && ""}`; }).join("");
  const some = f => list.some((s, i) => f(s, i)), key = (on, css, name) => on ? `<span><i style="${css}"></i>${name}</span>` : "";
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Accuracy and points of the last ${list.length} sessions, ${day(list[0].t)} to ${day(list[list.length - 1].t)}">${[0, 25, 50, 75, 100].map(p => `<path d="M${l} ${y(p)}H${W - 8}" stroke="#CBD9EF"/><text x="${l - 8}" y="${y(p) + 5}" text-anchor="end" font-size="14" fill="#55608A">${p}%</text>`).join("")}
  ${line(false, "#A3ADC9", 'stroke-dasharray="5 5"')}${line(true, "#1C2C6B", "")}${list.map((s, i) => s.mode === "mock" ? `<rect x="${x(i) - 7}" y="${y(val[i]) - 7}" width="14" height="14" fill="#14866A">${tip(s, i)}</rect>` : `<circle cx="${x(i)}" cy="${y(val[i])}" r="5.5" fill="#fff" stroke="${t[i] ? "#1C2C6B" : "#A3ADC9"}" stroke-width="2.5">${tip(s, i)}</circle>`).join("")}
  <path d="M${l} ${base}H${W - 8}" stroke="#CBD9EF"/><text x="${l}" y="${base - h2 - 24}" font-size="14" fill="#55608A">Points per 10 questions</text>${bars}${goal ? `<path d="M${l} ${aim}H${W - 8}" stroke="${AIM}" stroke-width="2" stroke-dasharray="7 5"/><text x="${l - 8}" y="${+aim + 5}" text-anchor="end" font-size="14" font-weight="600" fill="${AIM}">${num(goal)}</text>` : ""}<g text-anchor="middle" font-size="${slim ? 12 : 13}" fill="#1F2747" stroke="#fff" stroke-width="4" stroke-linejoin="round" style="paint-order:stroke">${nums.join("")}</g><g font-size="14" fill="#55608A">${dates}</g></svg>
  <div class="key">${key(some((s, i) => t[i] && s.mode !== "mock"), "border-radius:50%;border:2.5px solid #1C2C6B", "Accuracy")}${key(some(s => s.mode === "mock"), "background:#14866A", "Mock test accuracy")}${key(some((s, i) => !t[i]), "border-radius:50%;border:2.5px solid #A3ADC9", "Old app score")}${["Warm-up", "Medium", "Hard"].map((n, k) => key(some((s, i) => pts[i] && t[i].by[k]), "background:" + TINT[k], n + " points")).join("")}${key(goal, `height:0;border:0;border-top:2px dashed ${AIM};vertical-align:4px;width:20px`, `Target: ${num(goal)} per 10 questions`)}</div>`;
}
// what the table says about a session: [topic, level]; "–" where the first app did not record it
const LEVEL = { all: "All levels", 1: "Warm-up", 2: "Medium", 3: "Hard" };
function about(s) {
  const qs = (s.items || []).map(x => Q[x[0]]).filter(Boolean), one = f => qs.length && qs.every(q => f(q) === f(qs[0])) ? f(qs[0]) : null;
  if (s.mode === "mock") return ["Mock " + (s.paper ? paperInfo(s.paper).name : esc(s.label)), "Full paper"];
  const chosen = s.label.replace(/^.*\((.+)\)$/, "$1"), kind = ["Fix my mistakes", "One question"].includes(chosen) ? chosen : "Practice", topic = one(q => q.topic);
  const name = kind === "Practice" && chosen === "Weakness Focus" ? "Weakest topics" : topic ? SHORT[topic] : qs.length || chosen === "Mixed" ? "Mixed" : Object.values(SHORT).includes(chosen) ? chosen : "–";
  const band = s.level && s.level !== "all" ? s.level : s.level ? null : qs.length === 1 || qs.length >= 5 ? one(level) : null; // sets saved before levels were kept: read it from the questions
  return [kind === "Practice" ? name : kind, band ? LEVEL[band] : qs.length ? "All levels" : "–"];
}
const day = (t, y) => new Date(t).toLocaleDateString("en-GB", y ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });
let allRows = false;
function progress() {
  const st = topicStats(), list = S.sessions.filter(s => s.comp === S.comp), c = comp(S.comp);
  if (!S.sessions.length) return `<section class="sheet" style="margin-top:0"><h1>Progress</h1><p style="margin-top:10px">Your scores and topics will show here after your first practice set.</p><button class="btn main" data-go="home">Choose a practice set</button></section>`;
  return `<section class="sheet" style="margin-top:0"><h1>Topics</h1><p class="soft small" style="margin-top:4px">From your last 20 questions in each topic.</p>
    ${st.map(x => `<div class="topic"><span>${x.t}</span><div class="track"><i class="${x.pct >= 70 ? "" : x.pct >= 50 ? "mid" : "low"}" style="width:${x.pct || 0}%"></i></div><span class="small">${x.n ? `${x.pct}% <span class="soft">(${x.ok} of ${x.n})</span>` : '<span class="soft">Not tried</span>'}</span></div>`).join("")}</section>
  <section class="sheet"><div class="bar"><h2>${c.name} scores</h2><div class="tabs" role="group" aria-label="Competition">${CONFIG.competitions.map(x => `<button data-comp="${x.id}" aria-pressed="${x.id === c.id}">${x.name}</button>`).join("")}</div></div>
    ${list.length ? (() => { const kept = list.map(tally).filter(Boolean), l = kept.slice(-10), sum = (k, z) => z.reduce((n, x) => n + x[k], 0), won = list.filter(s => s.mode !== "mock").map(tally).filter(Boolean);
      return `<p style="margin-top:10px">${plural(list.length, "session")} since ${day(list[0].t, true)}.${l.length ? ` Accuracy in the last ${l.length > 1 ? l.length : "one"}: <b>${Math.round(sum("right", l) / sum("total", l) * 100)}%</b>.${won.length ? ` Practice points so far: <b>${num(Math.round(sum("pts", won) * 10) / 10)}</b>.` : ""}` : ""}</p>`; })() : ""}
    ${chart(list.filter(s => (s.items ? s.items.length : s.max) >= 5).slice(-20))}
    ${list.length ? `<div class="scroll" style="margin-top:16px"><table class="tbl"><tr><th>Date</th><th>Topic</th><th class="hide-s">Level</th><th class="n">Accuracy</th><th class="n">Points</th><th class="n hide-s">Per 10</th><th class="n hide-s">Time</th><th class="n hide-s">Hints</th><th></th></tr>${list.slice().reverse().slice(0, allRows ? 9999 : 20).map(s => { const [topic, lev] = about(s), T = tally(s); return `<tr><td class="nw">${day(s.t)}<span class="hide-s"> ${new Date(s.t).getFullYear()}</span></td><td>${topic}<span class="show-s small soft">${lev === "–" ? "" : lev}</span></td><td class="hide-s nw">${lev}</td><td class="n">${T ? `<span class="soft hide-s">${T.right}/${T.total} &nbsp;</span>${T.acc}%` : "–"}</td><td class="n">${T && s.mode !== "mock" ? `${num(T.pts)}<span class="soft"> of ${T.max}</span>` : T ? `${num(s.pts)}<span class="soft"> of ${s.max}</span>` : `<span class="soft">${num(s.pts)}/${s.max}</span>`}</td><td class="n hide-s">${T && s.mode !== "mock" ? num(T.ten) : "–"}</td><td class="n hide-s">${s.secs ? clock(s.secs) : "–"}</td><td class="n hide-s">${s.hints ?? "–"}</td><td class="n">${s.items ? `<button class="btn plain" style="min-height:32px;padding:2px 4px" data-see="${S.sessions.indexOf(s)}"><span>Look<span class="hide-s"> back</span></span></button>` : ""}</td></tr>`; }).join("")}</table></div>${list.length > 20 && !allRows ? `<button class="btn" data-act="all" style="margin-top:14px">Show all ${list.length} sessions</button>` : ""}
    <p class="small soft" style="margin:14px 0 0">Practice points: Warm-up 1, Medium 2, Hard 3 for each question. Each hint takes off a tenth. Per 10 means points for every 10 questions, so short and long sets can be compared. The chart leaves out sets with fewer than 5 questions. Mock tests use the real competition scoring.${list.some(s => !s.items) ? " Grey scores come from the old app, which did not keep the questions, so they have no accuracy or level." : ""}</p>` : `<p style="margin-top:14px">No ${c.name} sessions yet.</p>`}</section>`;
}
function settings() {
  const held = CONFIG.papers.flatMap(p => (PAPERS[p.id] || []).filter(q => q.hold));
  return (ACC ? `<section class="sheet" style="margin-top:0"><h1>Settings</h1>
    <div class="row" style="margin-top:12px"><p style="flex:1 1 260px;margin:0">Signed in as <b>${esc(ACC.name)}</b>${ACC.name.toLowerCase() === ACC.user ? "" : ` (${esc(ACC.user)})`}.<br><span class="small soft">${S.pending.length ? plural(S.pending.length, "score") + " waiting to be saved. This happens by itself when the internet is back." : "All your scores are saved. They follow you to any device you sign in on."}</span></p><button class="btn" data-act="signout">Sign out</button></div></section>
  <section class="sheet"><h2>Change password</h2><form data-form="password"><input type="text" value="${esc(ACC.user)}" autocomplete="username" hidden>
    <div class="fields three"><label>Current password<input type="password" id="pass" autocomplete="current-password" required></label><label>New password<input type="password" id="next" autocomplete="new-password" minlength="8" required></label><label>New password again<input type="password" id="next2" autocomplete="new-password" required></label></div>
    <label class="show"><input type="checkbox" data-showpass> Show passwords</label><div class="row"><button class="btn main">Change password</button><span role="status" class="small"></span></div></form></section>
  <section class="sheet"><h2>Backup</h2><p class="soft">You do not need this to change device. Use it to add practice from the downloaded copy of the app, or to keep a copy.</p>
    <div class="row"><button class="btn" data-act="export">Save backup file</button><label class="btn">Load backup file<input type="file" id="file" accept=".json" hidden></label></div></section>` : `<section class="sheet" style="margin-top:0"><h1>Settings</h1>
    <div class="fields"><label>Name<input type="text" id="name" value="${esc(S.name)}" maxlength="30" autocomplete="off"></label>
    <label>Gmail for the score sheet (optional)<input type="email" id="email" value="${esc(S.email)}" autocomplete="off"></label></div>
    <p class="small soft">With a Gmail address, your scores from the old app appear in Progress, and each new score is also saved in the family Google Sheet. Without one, nothing leaves this device.${S.pending.length ? ` ${plural(S.pending.length, "score")} waiting to be sent.` : ""}</p>
    <div class="row"><button class="btn main" data-act="saveset">Save</button>${S.email ? `<button class="btn" data-act="import">Get scores from the sheet</button>` : ""}<span id="msg" role="status" class="small"></span></div></section>
  <section class="sheet"><h2>Backup</h2><p class="soft">Scores are kept in the Google Sheet when a Gmail is set. The coloured squares and the Fix my mistakes list are kept in this browser only. Save a backup file to move them to another device.</p>
    <div class="row"><button class="btn" data-act="export">Save backup file</button><label class="btn">Load backup file<input type="file" id="file" accept=".json" hidden></label><button class="btn plain" data-act="reset">Erase all progress</button></div></section>`) + `
  <section class="sheet"><h2>Questions left out</h2><p class="soft">These ${held.length} cannot be answered as written${ACC ? ", so the app skips them." : '. Correct them in the questions folder, then delete their "hold" line.'}</p>
    ${held.map(q => `<p class="small"><b>${paperName(q.paper)}, question ${q.n}.</b> ${esc(q.hold)}</p>`).join("")}</section>`;
}

/* ---------- actions ---------- */
function ask(title, text, yes, fn, no = "Go back") {
  const d = $("#ask"); d.classList.remove("wide"); d.innerHTML = `<h2>${title}</h2><p>${text}</p><div class="row"><button class="btn main" value="y">${yes}</button>${no ? `<button class="btn" value="n">${no}</button>` : ""}</div>`;
  d.onclick = e => { const b = e.target.closest("button"); if (!b) return; d.close(); if (b.value === "y") fn(); }; d.showModal();
}
function guard(fn) { if (!S.active) return fn(); ask("Start something new?", S.active.mode === "mock" ? "Your running mock test will be thrown away." : "Your open practice set will be closed. Answers you already checked are kept.", "Start new", () => { if (S.active.mode === "practice") keepOpenSet(); S.active = null; fn(); }); }
function keepOpenSet() { const A = S.active, items = A.qs.filter(id => A.res[id]); if (items.length) { const h = location.hash; finishPractice(); history.replaceState(null, "", h || "#home"); } }
function settle(id) { const A = S.active; A.done[id] = true; }
const ACT = {
  all() { allRows = true; draw(true); },
  practice() { guard(() => startPractice(pick(S.comp, S.opts), S.opts.topic === "mix" ? "Mixed" : S.opts.topic === "weak" ? "Weakness Focus" : SHORT[S.opts.topic], S.opts.level)); },
  fix() { guard(() => { const l = mistakes(S.comp).slice(0, 10); if (l.length) startPractice(l, "Fix my mistakes"); }); },
  mock() { const id = $("#paper").value, p = paperInfo(id), n = PAPERS[id].filter(q => !q.hold).length; guard(() => ask(`Start ${paperName(id)}?`, `${n} questions in ${comp(p.comp).minutes} minutes. The clock keeps running if you close the page. Get paper and a pencil first.`, "Start the clock", () => startMock(id), "Not yet")); },
  check() {
    const A = S.active, id = A.qs[A.i], q = Q[id]; if (choice == null || A.done[id]) return;
    const t = A.tried[id] = A.tried[id] || []; t.push(choice); const ok = L[choice] === q.answer;
    if (t.length === 1) { A.res[id] = ok ? (A.hints[id] ? "hint" : "ok") : "no"; record(id, A.res[id]); }
    if (ok || t.length >= 3) settle(id); choice = null; save(); draw(true);
  },
  hint() { const A = S.active, id = A.qs[A.i]; A.hints[id] = (A.hints[id] || 0) + 1; save(); draw(true); },
  reveal() { settle(S.active.qs[S.active.i]); save(); draw(true); },
  next() { const A = S.active; choice = null; if (A.i < A.qs.length - 1) { A.i++; save(); draw(); } else finishPractice(); },
  stop() { const n = Object.keys(S.active.res).length; ask("Stop here?", n ? `You will see results for the ${plural(n, "question")} you answered.` : "Nothing is answered yet, so nothing will be saved.", "Stop", finishPractice, "Keep going"); },
  flag() { const A = S.active, id = A.qs[A.i]; if (A.flag[id]) delete A.flag[id]; else A.flag[id] = 1; save(); draw(true); },
  clear() { const A = S.active; delete A.ans[A.qs[A.i]]; save(); draw(true); },
  hand() { const A = S.active, no = A.qs.filter(id => A.ans[id] == null).length, f = Object.keys(A.flag).length; ask("Finish the test?", `${no ? plural(no, "question") + " not answered. " : "Every question is answered. "}${f ? f + " marked to check. " : ""}${clock((A.end - Date.now()) / 1000)} left on the clock.`, "Finish test", finishMock, "Keep working"); },
  saveset() { const e = $("#email").value.trim().toLowerCase(); if (e && !/^\S+@\S+\.\S+$/.test(e)) { $("#msg").textContent = "That email address looks incomplete."; return; } S.name = $("#name").value.trim(); S.email = e; save(); draw(true); $("#msg").textContent = "Saved."; if (e) return ACT.import(); },
  async import() { $("#msg").textContent = "Getting scores…"; try { const n = await importSheet(); $("#msg").textContent = n ? plural(n, "score") + " added to Progress." : "Saved. Your scores are up to date."; } catch (e) { $("#msg").textContent = "Could not reach the sheet. Check the internet connection and try again."; } },
  export() { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = "math-olympiad-backup.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); },
  signout() { signOut(); },
  tojoin() { joining = true; gateMsg = ""; draw(); }, tologin() { joining = false; draw(); },
  reset() { ask("Erase all progress?", "All scores, squares and mistakes on this device will be deleted. This cannot be undone.", "Erase", () => { const { name, email } = S; S = blank(); S.name = name; S.email = email; save(); go("home"); }); }
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-go],[data-act],[data-comp],[data-to],[data-one],[data-show],[data-see],[data-zoom]"); if (!b || b.disabled) return; const d = b.dataset;
  if (d.go) go(d.go); else if (d.act) ACT[d.act](); else if (d.comp) { S.comp = d.comp; save(); draw(true); }
  else if (d.to != null) { S.active.i = +d.to; save(); draw(); }
  else if (d.one) { const q = Q[d.one]; if (q.hold) return; const p = paperInfo(q.paper); if (p.reserve && !mockDone(p.id)) return ask(`Save ${paperName(p.id)} for a mock test?`, "This paper is being kept as a surprise. You can still open the question now.", "Open it", () => guard(() => startPractice([q.id], "One question"))); guard(() => startPractice([q.id], "One question")); }
  else if (d.see) go("result", +d.see);
  else if (d.zoom) { const g = $("#ask"); g.classList.add("wide"); g.innerHTML = `<div class="scroll"><img src="images/${d.zoom}" alt="Diagram for this question"></div><div class="row"><button class="btn main">Close</button></div>`; g.onclick = e => { if (e.target === g || e.target.closest("button")) g.close(); }; g.onclose = () => g.classList.remove("wide"); g.showModal(); }
  else if (d.show) { for (const x of b.parentNode.children) x.setAttribute("aria-pressed", x === b); for (const x of document.querySelectorAll("#rv details")) x.hidden = d.show === "no" && x.dataset.r !== "no"; }
});
document.addEventListener("change", async e => {
  const t = e.target;
  if (t.dataset.showpass != null) for (const i of t.form.querySelectorAll("[id=pass],[id^=next]")) i.type = t.checked ? "text" : "password";
  else if (t.dataset.opt) { S.opts[t.dataset.opt] = t.dataset.opt === "n" ? +t.value : t.value; save(); draw(true); const s = $(`[data-opt="${t.dataset.opt}"]`); if (s) s.focus(); }
  else if (t.name === "a" && S.active) { const A = S.active; if (A.mode === "mock") { A.ans[A.qs[A.i]] = +t.value; save(); draw(true); } else { choice = +t.value; draw(true); } const r = $(`.opts input[value="${t.value}"]`); if (r) r.focus({ preventScroll: true }); }
  else if (t.id === "file" && t.files[0]) { try { const d = JSON.parse(await t.files[0].text()); if (!d.q || !Array.isArray(d.sessions)) throw 0; if (ACC) return ask("Add this backup?", `It has ${plural(d.sessions.length, "session")}. The ones you do not have yet are added to your scores.`, "Add to my scores", () => { adopt(d); go("progress"); sync(); }); ask("Load this backup?", `It has ${plural(d.sessions.length, "session")}. It replaces the progress on this device.`, "Load backup", () => { S = Object.assign(blank(), d, { pending: [] }); save(); go("home"); }); } catch (x) { ask("That file did not work", "Choose the file named math-olympiad-backup.json that this app saved.", "OK", () => {}, "Close"); } t.value = ""; }
});
document.addEventListener("keydown", e => { // A–E or 1–5 choose, Enter checks / goes on
  if (view !== "play" || !S.active || e.ctrlKey || e.metaKey || e.altKey || $("#ask").open || /^(SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  let i = L.toLowerCase().indexOf(e.key.toLowerCase()); if (i < 0 && /^[1-5]$/.test(e.key)) i = e.key - 1;
  if (e.key.length === 1 && i >= 0) { const r = $(`.opts input[value="${i}"]:not(:disabled)`); if (r) r.click(); }
  else if (e.key === "Enter" && e.target.tagName !== "BUTTON") { const b = $("#app .foot .btn.main:not(:disabled)"); if (b) { e.preventDefault(); b.click(); } }
});
setInterval(() => {
  const A = S.active; if (!A) return;
  if (A.mode === "mock") { const left = (A.end - Date.now()) / 1000; if (left <= 0) { if ($("#ask").open) $("#ask").close(); return finishMock(); } const c = $("#clock"); if (view === "play" && c) { c.textContent = clock(left); c.classList.toggle("low", left < 300); } }
  else if (view === "play" && !document.hidden && !A.done[A.qs[A.i]]) { A.secs++; if (A.secs % 5 === 0) save(); const c = $("#clock"); if (c) c.textContent = clock(A.secs); }
}, 1000);
addEventListener("hashchange", () => { choice = null; readInvite(); draw(); });
addEventListener("online", () => ACC ? sync() : sendPending());

/* ---------- start ---------- */
load();
const questions = Promise.all(CONFIG.papers.map(p => new Promise(ok => { const s = document.createElement("script"); s.src = `questions/${p.id}.js?v=8`; s.onload = s.onerror = ok; document.head.append(s); })));
const start = () => { if (S.active && !S.active.qs.every(id => Q[id])) S.active = null; if (!S.rest) { redoSquares(); S.rest = REST; save(); } draw(); syncHistory(); };
const asked = signIn ? null : checkSignIn(), first = getItem(KEY + "-signin") == null && !S.sessions.length && asked;
// a browser that is new here waits a moment for the answer; every other one opens straight away
Promise.all([questions, first && Promise.race([first, new Promise(ok => setTimeout(ok, 4000))])]).then(() => {
  if (!signIn && getItem(KEY + "-signin") === "1") load();
  readInvite(); start(); if (!signIn && asked) asked.then(on => { if (on && !signIn && !S.active) { load(); start(); } else if (!on) sendPending(); });
});
