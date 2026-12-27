"use strict";
/* ---------- questions ---------- */
const Q = {}, PAPERS = {};
function addPaper(id, list) { PAPERS[id] = list; for (const q of list) { q.id = id + "#" + q.n; q.paper = id; Q[q.id] = q; } }
const TOPICS = ["Algebra & Word Problems", "Geometry & Spatial", "Number Theory & Arithmetic", "Counting & Probability", "Logic & Patterns"];
const SHORT = { "Algebra & Word Problems": "Algebra", "Geometry & Spatial": "Geometry", "Number Theory & Arithmetic": "Numbers", "Counting & Probability": "Counting & Probability", "Logic & Patterns": "Logic & Patterns" };
const levels = c => c.scoring === "kangaroo" ? { all: "All levels", 1: "Warm-up (3 points)", 2: "Medium (4 points)", 3: "Hard (5 points)" }
  : { all: "All levels", 1: "Warm-up (questions 1–10)", 2: "Medium (questions 11–20)", 3: "Hard (questions 21–25)" };
const L = "ABCDE";
const level = q => { const [a, b] = (paperInfo(q.paper) || {}).parts || [10, 20]; return q.n <= a ? 1 : q.n <= b ? 2 : 3; };
const worth = (c, q) => c.scoring === "kangaroo" ? level(q) + 2 : c.scoring === "sasmo" ? (q.n <= 15 ? 2 : 4) : 1;
const comp = id => CONFIG.competitions.find(c => c.id === id) || CONFIG.competitions[0];
const papersOf = c => CONFIG.papers.filter(p => p.comp === c && PAPERS[p.id]);
const paperInfo = id => CONFIG.papers.find(p => p.id === id);
const paperName = id => { const p = paperInfo(id); return p ? comp(p.comp).name + " " + p.name : id; };

/* ---------- saved data (this browser) ---------- */
const KEY = "math-olympiad-v1";
const blank = () => ({ name: "", email: "", comp: CONFIG.competitions[0].id, opts: { n: 10, topic: "mix", level: "all" }, q: {}, sessions: [], active: null, pending: [] });
let S = blank(), canSave = true;
function load() { try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { canSave = false; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); canSave = true; } catch (e) { canSave = false; } }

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
  // new questions first, then the ones seen longest ago; topics taken in turn
  const seen = q => S.q[q.id] ? S.q[q.id].t : 0, groups = {};
  for (const q of shuffle(pool(c, o)).sort((a, b) => seen(a) - seen(b))) (groups[q.topic] = groups[q.topic] || []).push(q);
  const names = shuffle(Object.keys(groups)), out = [];
  while (out.length < o.n && names.some(n => groups[n].length)) for (const n of names) if (out.length < o.n && groups[n].length) out.push(groups[n].shift());
  return out.sort((a, b) => a.n - b.n).map(q => q.id);
}
const mistakes = c => Object.keys(S.q).filter(id => Q[id] && !Q[id].hold && S.q[id].fix && (paperInfo(Q[id].paper) || {}).comp === c).sort((a, b) => S.q[a].t - S.q[b].t);
function topicStats() {
  const by = {}; for (const t of TOPICS) by[t] = [];
  for (let i = S.sessions.length - 1; i >= 0; i--) for (const [id, r] of S.sessions[i].items || []) { const q = Q[id]; if (q && by[q.topic] && by[q.topic].length < 20) by[q.topic].push(r); }
  return TOPICS.map(t => { const a = by[t], ok = a.filter(r => r !== "no").length; return { t, n: a.length, ok, pct: a.length ? Math.round(ok / a.length * 100) : null }; });
}
function weakTopics() { const s = topicStats().filter(x => x.n >= 3).sort((a, b) => a.pct - b.pct); return s.slice(0, s.length > 2 ? 2 : 1).filter(x => x.pct < 100).map(x => x.t); }

/* ---------- sessions ---------- */
function startPractice(ids, label) { S.active = { mode: "practice", comp: S.comp, label, qs: ids, i: 0, res: {}, tried: {}, hints: {}, done: {}, secs: 0 }; save(); go("play"); }
function startMock(id) {
  const c = comp(paperInfo(id).comp), qs = PAPERS[id].filter(q => !q.hold).map(q => q.id);
  S.active = { mode: "mock", comp: c.id, paper: id, qs, i: 0, ans: {}, flag: {}, start: Date.now(), end: Date.now() + c.minutes * 60000 }; save(); go("play");
}
function record(id, r) {
  const o = S.q[id] || { k: 0, fix: false };
  o.r = r; o.t = Date.now(); o.k++; if (r === "ok") o.fix = false; else o.fix = true;
  S.q[id] = o;
}
function finishPractice() {
  const A = S.active, items = A.qs.filter(id => A.res[id]).map(id => [id, A.res[id], A.tried[id][0], A.hints[id] || 0]);
  if (!items.length) { S.active = null; save(); return go("home"); }
  const pts = Math.round(items.reduce((s, x) => s + (x[1] === "no" ? 0 : 1 - x[3] / 10), 0) * 10) / 10;
  closeSession({ mode: "practice", comp: A.comp, label: A.label, items, right: items.filter(x => x[1] !== "no").length, total: items.length, pts, max: items.length, hints: items.reduce((s, x) => s + x[3], 0), secs: A.secs });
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
  if (S.email && CONFIG.sheetUrl) S.pending.push(sheetRow(s));
  save(); sendPending(); go("result");
}

/* ---------- Google Sheet log (only when an email is set) ---------- */
function sheetRow(s) {
  const d = new Date(s.t), p = n => String(n).padStart(2, "0"), c = s.comp;
  return { action: "log_score", date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`, email: S.email,
    type: s.mode === "mock" ? `Mock Test - ${c} ${s.paper.replace(/^.*-/, "")}` : `Practice Mode - ${c} (${s.label})`, results: `'${num(s.pts)}/${s.max}`, duration: longTime(s.secs), hints: s.hints };
}
let sending = false;
async function sendPending() {
  if (sending || !CONFIG.sheetUrl) return; sending = true;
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
  let added = 0; if (S.email !== me) return 0;
  for (const x of rows) {
    const g = Array.isArray(x) ? { date: x[0], email: x[1], type: x[2], results: x[3], duration: x[4], hints: x[5] } : { date: x.date || x.Date || x.timestamp, email: x.email || x.Email || x.EMAIL, type: x.type || x.Type, results: x.results || x.Results || x.score, duration: x.duration || x.Duration || x["Attempt duration"], hints: x.hints ?? x.Hints ?? x.hints_used ?? x["No. of Hints Used"] };
    if (String(g.email || "").trim().toLowerCase() !== me) continue;
    const t = sheetTime(g.date), m = String(g.results).trim().replace(/^'/, "").match(/^(-?[\d.]+)\s*\/\s*(\d+)$/); if (!t || !m) continue;
    // already here (own session, imported before, or the same set saved twice by a double click)
    if (S.sessions.some(s => Math.abs(s.t - t) < 5000 && s.max === +m[2] && Math.abs(s.pts - m[1]) < 0.06)) continue;
    const type = String(g.type || ""), k = CONFIG.competitions.find(c => type.includes(c.id)) || CONFIG.competitions[0], d = String(g.duration || ""), min = d.match(/(\d+) min/), sec = d.match(/(\d+) sec/);
    S.sessions.push({ t, old: true, mode: type.startsWith("Mock") ? "mock" : "practice", comp: k.id, label: type.replace(/^.*?- /, ""), pts: +m[1], max: +m[2], right: null, total: +m[2], hints: g.hints == null || g.hints === "" ? null : +g.hints || 0, secs: (min ? +min[1] * 60 : 0) + (sec ? +sec[1] : 0) });
    added++;
  }
  S.sessions.sort((a, b) => a.t - b.t); save(); return added;
}
async function syncHistory() { // quietly brings in scores from the sheet, also those made on another device
  if (!S.email || !CONFIG.sheetUrl) return;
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
  $("#top").innerHTML = `<div class="in"><b>Math Olympiad App</b>${[["home", "Home"], ["progress", "Progress"], ["settings", "Settings"]].map(([k, n]) => `<button data-go="${k}" ${view === k ? 'aria-current="page"' : ""}>${n}</button>`).join("")}</div>`;
  app.innerHTML = (canSave ? "" : `<p class="note bad">This browser is not letting the app save. Progress will be lost when the page closes. Try a normal (not private) window.</p>`) + VIEWS[view]();
  if (!keep) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
}
const sel = (name, val, opts) => `<select data-opt="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(val) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;

function home() {
  const c = comp(S.comp), ps = papersOf(c.id), fix = mistakes(c.id), A = S.active, o = S.opts;
  const days = c.day ? Math.ceil((new Date(c.day + "T00:00:00") - Date.now()) / 864e5) : null;
  const all = ps.flatMap(p => PAPERS[p.id]).filter(q => !q.hold), solved = all.filter(q => S.q[q.id] && S.q[q.id].r === "ok").length, avail = pool(c.id, o).length;
  const held = ps.filter(p => p.reserve && !mockDone(p.id)), next = ps.slice().reverse().find(p => !p.reserve && !mockDone(p.id)) || held[held.length - 1] || ps[0];
  const cell = q => { const r = S.q[q.id]; return `<td class="${q.hold ? "x" : r ? r.r : ""}" data-one="${q.id}" title="Question ${q.n}"></td>`; };
  return `<div class="head"><h1>${S.name ? "Hi " + esc(S.name) + ". " : ""}${solved ? solved + " of " + all.length + " squares filled in" : "Fill in your first square"}</h1>
    <div class="tabs" role="group" aria-label="Competition">${CONFIG.competitions.map(x => `<button data-comp="${x.id}" aria-pressed="${x.id === c.id}">${x.name}</button>`).join("")}</div></div>
  <p class="exam"><strong>${c.name}: ${c.exam}</strong>${days > 0 ? `, ${plural(days, "day")} to go` : days === 0 ? ", today. Good luck!" : ""}${CONFIG.otherDates.map(d => `<span class="soft"> &nbsp; ${d.name}: ${d.exam}</span>`).join("")}</p>
  ${A ? `<div class="sheet row" style="border-color:var(--blue)"><div style="flex:1 1 260px"><h2>${A.mode === "mock" ? "Mock test " + paperName(A.paper) + " is running" : "You have a practice set open"}</h2><span class="soft">${A.mode === "mock" ? clock((A.end - Date.now()) / 1000) + " left" : Object.keys(A.done).length + " of " + A.qs.length + " finished"}</span></div><button class="btn main" data-go="play">Continue</button></div>` : ""}
  ${!S.email && !S.sessions.length ? `<div class="sheet row" style="border-color:var(--blue)"><div style="flex:1 1 260px"><h2>Used the old app?</h2><span class="soft">Add your Gmail once and your old scores come with you.</span></div><button class="btn" data-go="settings">Bring my scores</button></div>` : ""}
  <div class="do">
    <section class="sheet"><h2>Practice</h2>
      <div class="fields"><label>Topic${sel("topic", o.topic, [["mix", "All topics"], ["weak", "My weakest topics"], ...TOPICS.map(t => [t, t])])}</label>
      <label>Level${sel("level", o.level, Object.entries(levels(c)).reverse().sort((a, b) => a[0] === "all" ? -1 : b[0] === "all" ? 1 : a[0] - b[0]))}</label>
      <label>Questions${sel("n", o.n, [5, 10, 15, 20, 25].map(n => [n, n]))}</label></div>
      ${o.topic === "weak" ? `<p class="small soft">${weakTopics().length ? "Right now: " + weakTopics().join(" and ") + "." : "Answer a few more questions first. Until then this uses all topics."}</p>` : ""}
      ${avail ? "" : `<p class="small">No questions match. Choose another topic or level.</p>`}
      <button class="btn main" data-act="practice" ${avail ? "" : "disabled"}>Start practice</button></section>
    <div class="side">
      <section class="sheet"><h2>Fix my mistakes</h2><p class="soft">${fix.length ? plural(fix.length, "question") + " to try again. Each one leaves this list when you solve it without a hint." : "Nothing to fix. Questions you miss, or solve with a hint, will wait for you here."}</p>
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
const solution = (q, extra = "") => `<div class="sol md"><h3>Solution</h3>${md(q.solution)}${q.steps ? `<details class="steps"><summary>Show it in small steps</summary><ol>${q.steps.map(x => `<li>${md(x)}</li>`).join("")}</ol></details>` : ""}${q.remember ? `<div class="keep"><h3>Remember for next time</h3>${md(q.remember)}</div>` : ""}${extra}</div>`;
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
  <section class="sheet"><h2>Question ${A.i + 1}</h2>${body(q)}${options(q, { chosen: done ? null : choice, wrong, reveal: done, lock: done })}
    ${h ? `<div class="note hint"><h3>${md(q.idea, true)}</h3><ol class="md">${q.hints.slice(0, h).map(x => `<li>${md(x)}</li>`).join("")}</ol></div>` : ""}
    <div aria-live="polite">${done ? (solved ? `<div class="note good"><h3>${first ? (h ? "Correct, with a hint" : "Correct!") : "You got there"}</h3>${first ? (h ? `This earns ${num(1 - h / 10)} points. It stays in Fix my mistakes until you solve it alone.` : "Solved on your own.") : "It stays in Fix my mistakes so you can solve it first time later."}</div>` : `<div class="note bad"><h3>The answer is ${q.answer}</h3>Read the solution, then find this one again in Fix my mistakes.</div>`)
      : wrong.length ? `<div class="note bad"><h3>Not yet</h3>Look at the question again${h < q.hints.length ? ", or take a hint" : ""}, and have another go.</div>` : ""}</div>
    ${done ? `${solution(q, `<p class="small soft">${q.topic}. From ${paperName(q.paper)}, question ${q.n}.</p>`)}
      <div class="foot"><span></span><button class="btn main" data-act="next">${last ? "See results" : "Next question"}</button></div>`
    : `<div class="foot"><div class="row">${h < q.hints.length ? `<button class="btn" data-act="hint">${h ? "Next hint" : "Hint"}${wrong.length ? "" : " (−0.1 point)"}</button>` : ""}${wrong.length ? `<button class="btn plain" data-act="reveal">Show solution</button>` : ""}</div><button class="btn main" data-act="check" ${choice == null ? "disabled" : ""}>Check answer</button></div>`}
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
  const lines = [`${s.right} of ${s.total} correct`, `${longTime(s.secs)}`]; if (s.hints) lines.push(plural(s.hints, "hint") + " used"); if (none) lines.push(none + " left blank");
  return `<section class="sheet" style="margin-top:0"><h1>${s.mode === "mock" ? "Mock test " + paperName(s.paper) : esc(s.label) + " practice"}</h1>
    <div class="score"><b>${num(s.pts)}</b><span class="soft">out of ${s.max} points</span></div><p>${lines.join(", ")}.</p>
    ${s.mode === "mock" && c.scoring === "sasmo" ? `<p class="small soft">SASMO scoring: everyone starts with 15 points. Questions 1–15 give 2, or lose 1 if wrong. Questions 16–25 give 4.</p>` : s.mode === "mock" && c.scoring === "kangaroo" ? `<p class="small soft">Kangaroo scoring: the easy questions give 3 points, the middle ones 4 and the hard ones 5. Nothing is taken away for a wrong answer.</p>` : ""}
    ${s.mode === "mock" && prev ? `<p>Last time on this paper: ${num(prev.pts)} points.</p>` : ""}
    <div class="row">${mistakes(s.comp).length ? `<button class="btn main" data-act="fix">Fix my mistakes</button>` : ""}<button class="btn" data-go="home">Home</button></div></section>
  <section class="sheet"><div class="bar"><h2>Look back</h2>${wrong && wrong < s.items.length ? `<div class="tabs"><button data-show="all" aria-pressed="true">All</button><button data-show="no" aria-pressed="false">Missed (${wrong})</button></div>` : ""}</div><div style="margin-top:14px" id="rv">${review(s)}</div></section>`;
}

function chart(list) {
  if (list.length < 2) return "";
  const W = 860, H = 230, l = 44, b = 28, x = i => l + i * (W - l - 16) / (list.length - 1), y = p => 12 + (100 - p) * (H - b - 12) / 100, pct = s => Math.max(0, s.pts / s.max * 100);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Score of the last ${list.length} sessions">${[0, 25, 50, 75, 100].map(p => `<path d="M${l} ${y(p)}H${W - 16}" stroke="#CBD9EF"/><text x="${l - 8}" y="${y(p) + 5}" text-anchor="end" font-size="14" fill="#55608A">${p}%</text>`).join("")}
  <polyline fill="none" stroke="#1C2C6B" stroke-width="2.5" points="${list.map((s, i) => x(i).toFixed(1) + "," + y(pct(s)).toFixed(1)).join(" ")}"/>${list.map((s, i) => s.mode === "mock" ? `<rect x="${x(i) - 7}" y="${y(pct(s)) - 7}" width="14" height="14" fill="#2B50C8"><title>${num(s.pts)}/${s.max}</title></rect>` : `<circle cx="${x(i)}" cy="${y(pct(s))}" r="5.5" fill="#fff" stroke="#1C2C6B" stroke-width="2.5"><title>${num(s.pts)}/${s.max}</title></circle>`).join("")}
  <text x="${l}" y="${H - 4}" font-size="14" fill="#55608A">${day(list[0].t)}</text><text x="${W - 16}" y="${H - 4}" text-anchor="end" font-size="14" fill="#55608A">${day(list[list.length - 1].t)}</text></svg>
  <div class="key"><span><i style="border-radius:50%;border:2.5px solid #1C2C6B"></i>Practice</span><span><i style="background:#2B50C8"></i>Mock test</span></div>`;
}
const day = (t, y) => new Date(t).toLocaleDateString("en-GB", y ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });
let allRows = false;
function progress() {
  const st = topicStats(), list = S.sessions.filter(s => s.comp === S.comp), c = comp(S.comp);
  if (!S.sessions.length) return `<section class="sheet" style="margin-top:0"><h1>Progress</h1><p style="margin-top:10px">Your scores and topics will show here after your first practice set.</p><button class="btn main" data-go="home">Choose a practice set</button></section>`;
  return `<section class="sheet" style="margin-top:0"><h1>Topics</h1><p class="soft small" style="margin-top:4px">From your last 20 questions in each topic.</p>
    ${st.map(x => `<div class="topic"><span>${x.t}</span><div class="track"><i class="${x.pct >= 70 ? "" : x.pct >= 50 ? "mid" : "low"}" style="width:${x.pct || 0}%"></i></div><span class="small">${x.n ? `${x.pct}% <span class="soft">(${x.ok} of ${x.n})</span>` : '<span class="soft">Not tried</span>'}</span></div>`).join("")}</section>
  <section class="sheet"><div class="bar"><h2>${c.name} scores</h2><div class="tabs" role="group" aria-label="Competition">${CONFIG.competitions.map(x => `<button data-comp="${x.id}" aria-pressed="${x.id === c.id}">${x.name}</button>`).join("")}</div></div>
    ${list.length ? (() => { const full = list.filter((s) => s.max > 1), l = (full.length ? full : list).slice(-10), avg = l.reduce((n, s) => n + Math.max(0, s.pts) / s.max, 0) / l.length; return `<p style="margin-top:10px">${plural(list.length, "session")} since ${day(list[0].t, true)}. Average of the last ${l.length}: <b>${Math.round(avg * 100)}%</b>.</p>`; })() : ""}
    ${chart(list.filter((s) => s.max > 1).slice(-20))}
    ${list.length ? `<div class="scroll" style="margin-top:16px"><table class="tbl"><tr><th>Date</th><th>Session</th><th class="n">Score</th><th class="n hide-s">Time</th><th class="n hide-s">Hints</th><th></th></tr>${list.slice().reverse().slice(0, allRows ? 9999 : 20).map(s => `<tr><td>${day(s.t, true)}</td><td>${s.mode === "mock" ? "Mock " + (s.paper ? paperInfo(s.paper).name : esc(s.label)) : esc(s.label)}</td><td class="n">${num(s.pts)}/${s.max}</td><td class="n hide-s">${s.secs ? clock(s.secs) : "–"}</td><td class="n hide-s">${s.hints ?? "–"}</td><td class="n">${s.items ? `<button class="btn plain" style="min-height:32px;padding:2px 4px" data-see="${S.sessions.indexOf(s)}">Look back</button>` : ""}</td></tr>`).join("")}</table></div>${list.length > 20 && !allRows ? `<button class="btn" data-act="all" style="margin-top:14px">Show all ${list.length} sessions</button>` : ""}` : `<p style="margin-top:14px">No ${c.name} sessions yet.</p>`}</section>`;
}
function settings() {
  const held = CONFIG.papers.flatMap(p => (PAPERS[p.id] || []).filter(q => q.hold));
  return `<section class="sheet" style="margin-top:0"><h1>Settings</h1>
    <div class="fields"><label>Name<input type="text" id="name" value="${esc(S.name)}" maxlength="30" autocomplete="off"></label>
    <label>Gmail for the score sheet (optional)<input type="email" id="email" value="${esc(S.email)}" autocomplete="off"></label></div>
    <p class="small soft">With a Gmail address, your scores from the old app appear in Progress, and each new score is also saved in the family Google Sheet. Without one, nothing leaves this device.${S.pending.length ? ` ${plural(S.pending.length, "score")} waiting to be sent.` : ""}</p>
    <div class="row"><button class="btn main" data-act="saveset">Save</button>${S.email ? `<button class="btn" data-act="import">Get scores from the sheet</button>` : ""}<span id="msg" role="status" class="small"></span></div></section>
  <section class="sheet"><h2>Backup</h2><p class="soft">Scores are kept in the Google Sheet when a Gmail is set. The coloured squares and the Fix my mistakes list are kept in this browser only. Save a backup file to move them to another device.</p>
    <div class="row"><button class="btn" data-act="export">Save backup file</button><label class="btn">Load backup file<input type="file" id="file" accept=".json" hidden></label><button class="btn plain" data-act="reset">Erase all progress</button></div></section>
  <section class="sheet"><h2>Questions left out</h2><p class="soft">These ${held.length} cannot be answered as written. Correct them in the questions folder, then delete their "hold" line.</p>
    ${held.map(q => `<p class="small"><b>${paperName(q.paper)}, question ${q.n}.</b> ${esc(q.hold)}</p>`).join("")}</section>`;
}

/* ---------- actions ---------- */
function ask(title, text, yes, fn, no = "Go back") {
  const d = $("#ask"); d.classList.remove("wide"); d.innerHTML = `<h2>${title}</h2><p>${text}</p><div class="row"><button class="btn main" value="y">${yes}</button><button class="btn" value="n">${no}</button></div>`;
  d.onclick = e => { const b = e.target.closest("button"); if (!b) return; d.close(); if (b.value === "y") fn(); }; d.showModal();
}
function guard(fn) { if (!S.active) return fn(); ask("Start something new?", S.active.mode === "mock" ? "Your running mock test will be thrown away." : "Your open practice set will be closed. Answers you already checked are kept.", "Start new", () => { if (S.active.mode === "practice") keepOpenSet(); S.active = null; fn(); }); }
function keepOpenSet() { const A = S.active, items = A.qs.filter(id => A.res[id]); if (items.length) { const h = location.hash; finishPractice(); history.replaceState(null, "", h || "#home"); } }
function settle(id) { const A = S.active; A.done[id] = true; }
const ACT = {
  all() { allRows = true; draw(true); },
  practice() { guard(() => startPractice(pick(S.comp, S.opts), S.opts.topic === "mix" ? "Mixed" : S.opts.topic === "weak" ? "Weakness Focus" : SHORT[S.opts.topic])); },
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
  if (t.dataset.opt) { S.opts[t.dataset.opt] = t.dataset.opt === "n" ? +t.value : t.value; save(); draw(true); const s = $(`[data-opt="${t.dataset.opt}"]`); if (s) s.focus(); }
  else if (t.name === "a" && S.active) { const A = S.active; if (A.mode === "mock") { A.ans[A.qs[A.i]] = +t.value; save(); draw(true); } else { choice = +t.value; draw(true); } const r = $(`.opts input[value="${t.value}"]`); if (r) r.focus({ preventScroll: true }); }
  else if (t.id === "file" && t.files[0]) { try { const d = JSON.parse(await t.files[0].text()); if (!d.q || !Array.isArray(d.sessions)) throw 0; ask("Load this backup?", `It has ${plural(d.sessions.length, "session")}. It replaces the progress on this device.`, "Load backup", () => { S = Object.assign(blank(), d); save(); go("home"); }); } catch (x) { ask("That file did not work", "Choose the file named math-olympiad-backup.json that this app saved.", "OK", () => {}, "Close"); } t.value = ""; }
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
addEventListener("hashchange", () => { choice = null; draw(); });
addEventListener("online", sendPending);

/* ---------- start ---------- */
load();
Promise.all(CONFIG.papers.map(p => new Promise(ok => { const s = document.createElement("script"); s.src = `questions/${p.id}.js`; s.onload = s.onerror = ok; document.head.append(s); }))).then(() => {
  if (S.active && !S.active.qs.every(id => Q[id])) S.active = null;
  draw(); if (S.email) syncHistory(); else sendPending();
});
