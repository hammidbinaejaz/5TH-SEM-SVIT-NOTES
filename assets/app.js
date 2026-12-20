(() => {
  "use strict";
  const D = window.SEM_DATA;
  const USER = "hammidbinaejaz";
  const suf = (n) => (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
  const REPO = `${D.sem}${suf(D.sem).toUpperCase()}-SEM-SVIT-NOTES`;
  const GH = `https://github.com/${USER}/${REPO}`;
  const SEMS = [
    { n: 3, sub: "DSA · DDCO · Java · OS · Maths" },
    { n: 4, sub: "ADA · AI · DBMS · DMS · Biology · UHV" },
    { n: 5, sub: "CN · TOC · SE&PM · UNIX · RM&IPR" },
    { n: 6, sub: "ML · Blockchain · MC&ES · Waste Mgmt" },
    { n: 7, sub: "BDA · CNS · DL · ML-II · Road Safety" },
  ];
  const semUrl = (n) => `https://${USER}.github.io/${n}${suf(n).toUpperCase()}-SEM-SVIT-NOTES/`;
  const CATS = {
    ans: { l: "★ Answers", s: "Answers" },
    notes: { l: "Notes", s: "Notes" },
    qb: { l: "Q-Banks", s: "Question Bank" },
    pyq: { l: "PYQs", s: "PYQ" },
    extra: { l: "Lab & Syllabus", s: "Extra" },
  };
  const CAT_ORDER = ["ans", "notes", "qb", "pyq", "extra"];
  const K = (k) => `svit${D.sem}:${k}`;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(K(k))) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(K(k), JSON.stringify(v)); } catch {} },
  };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const href = (p) => encodeURI(p);
  const mb = (b) => (b >= 1e6 ? (b / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1e3)) + " KB");
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);
  const tilt = (s, k = 0.45) => (((Math.abs(hash(s)) % 5) - 2) * k).toFixed(2) + "deg";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const mobileView = () => matchMedia("(max-width: 760px), (pointer: coarse)").matches;

  const I = {
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12.5C4.5 7 8 4.8 12 5c4.2.1 7.6 2.6 10 7.3-2.3 4.8-5.8 7-10 6.9C7.9 19.1 4.4 17 2 12.5z"/><circle cx="12" cy="12" r="3.2"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v12.2M6.8 10.8l5.2 5.1 5.3-5.3"/><path d="M3.5 17.5c0 1.8.3 3 2 3.1 4.4.2 8.6.1 13 0 1.7-.1 2.1-1.2 2-3.2"/></svg>',
    zip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.2c4.6-.3 9.4-.2 14 .1.4 5.8.4 11.8-.1 17.6-4.6.3-9.3.3-13.9 0C4.6 15 4.7 9 5 3.2z"/><path d="M11 3.5v2h2v2h-2v2h2v2h-2v2"/><rect x="10" y="14" width="4" height="4" rx="1"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M10.5 3.6c4-.2 6.9 2.9 6.7 6.8-.2 3.7-3.2 6.4-6.9 6.3-3.8-.2-6.6-3.2-6.4-7 .2-3.4 3-6 6.6-6.1z"/><path d="M15.6 15.8l5 4.9"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.2l4.3 4.3L8.6 19.7l-5.2 1 1-5.3z"/><path d="M13.3 6.4l4.3 4.3"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 5.3c4.6 4.3 9.2 9 14 13.6M18.8 5c-4.5 4.7-9 9.4-13.7 14"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 3.5h7v7M20.3 3.7l-9 9"/><path d="M18 14.5c.1 2 .1 4-.2 6-4.6.3-9.3.3-14 0-.3-4.6-.3-9.3 0-14 2-.3 4-.2 6-.2"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5c-2.6 2.4-5 4.9-7.3 7.5 2.3 2.6 4.8 5 7.3 7.4"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4.5c2.6 2.4 5 4.9 7.3 7.5-2.3 2.6-4.8 5-7.3 7.4"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8.5 6h12M8.5 12h12M8.5 18h12"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 11.2l18.6-8-4.3 17.4-5.5-5.1-3 3.9-.3-5.6z"/><path d="M8 13.8l13-10.6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 2.8l2.8 6 6.5.6-4.9 4.4 1.5 6.4L12 16.9l-5.9 3.3 1.4-6.4-4.8-4.4 6.5-.6z"/></svg>',
  };
  const tickSVG = '<svg viewBox="0 0 26 26"><path class="box" d="M3.2 3.6c6.4-.6 12.9-.5 19.5-.1.5 6.3.4 12.6 0 18.9-6.5.5-13 .4-19.4.1-.4-6.4-.5-12.6-.1-18.9z"/><path class="chk" d="M6.5 13.2c1.8 1.6 3.3 3.4 4.6 5.4C13.6 13 17.4 8 22.8 3.2"/></svg>';

  /* ---------------- derived data ---------------- */
  const files = D.files.map((f, i) => ({ ...f, i }));
  const subjOf = Object.fromEntries(D.subjects.map((s) => [s.id, s]));
  const bySubj = (id) => files.filter((f) => f.s === id);
  const sortCat = (a, b) => CAT_ORDER.indexOf(a.c) - CAT_ORDER.indexOf(b.c) || a.i - b.i;
  const hasAns = files.some((f) => f.c === "ans");

  let done = new Set(store.get("done", []));
  let recent = store.get("recent", []).filter((p) => files.some((f) => f.p === p));
  const state = {
    subj: new URLSearchParams(location.search).get("s") || store.get("subj", D.subjects[0].id),
    cat: "all",
    mod: 0,
    view: store.get("view", "grid"),
  };
  if (!subjOf[state.subj]) state.subj = D.subjects[0].id;

  const body = document.body;

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg, ms = 2200) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    if (ms) toastT = setTimeout(() => t.classList.remove("show"), ms);
  }

  /* ---------------- hero ---------------- */
  function hero() {
    const pages = files.reduce((a, f) => a + f.pg, 0);
    const size = files.reduce((a, f) => a + f.sz, 0);
    const stats = [
      [files.length, "PDFs, sorted"],
      [pages, "pages of notes"],
      [D.subjects.length, "subjects"],
      [files.filter((f) => f.c === "pyq").length, "question papers"],
    ];
    $("#stats").innerHTML = stats
      .map(([n, l], i) => `<div class="stat sk ${i === 1 ? "dark" : i === 2 ? "hatchy" : ""}" style="--r:${[-2, 1.5, 1, -1.5][i]}deg"><b data-n="${n}">0</b><span>${l}</span></div>`)
      .join("");
    $$("#stats b").forEach((b) => countUp(b, +b.dataset.n));
    $("#sizeNote").textContent = `${mb(size)} of pure study material`;
    const words = (hasAns ? ["exam answers.", "module notes.", "PYQs.", "question banks.", "zero panic."] : ["module notes.", "PYQs.", "lab programs.", "question banks.", "zero panic."]);
    typeLoop($("#swap"), words);
    const tape = [...D.subjects.map((s) => `${s.id} · ${s.code}`), hasAns ? "read the answers first" : "notes · pyqs · q-banks", "all the best", "don't panic", "you got this"];
    const html = tape.map((t) => `<span>${esc(t)}</span>`).join("");
    $("#tape").innerHTML = html + html + html + html;
    if (!hasAns) $$("[data-needs-ans]").forEach((e) => e.remove());
  }
  function countUp(el, n) {
    if (reduced) { el.textContent = n.toLocaleString(); return; }
    const t0 = performance.now(), dur = 1300;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(n * e).toLocaleString();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function typeLoop(el, words) {
    if (reduced) { el.textContent = words[0]; return; }
    let w = 0, c = 0, del = false;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      el.textContent = word.slice(0, c);
      let wait = del ? 40 : 85;
      if (!del && c === word.length) { del = true; wait = 1500; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 280; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1700);
  }

  /* ---------------- recent ---------------- */
  function renderRecent() {
    const el = $("#recent");
    if (!recent.length) { el.innerHTML = ""; return; }
    el.innerHTML = `<span class="lbl">↻ pick up where you left:</span>` +
      recent.slice(0, 5).map((p) => {
        const f = files.find((x) => x.p === p);
        return `<button class="chip-link" data-open="${f.i}">${esc(f.s)} · ${esc(f.t)}</button>`;
      }).join("");
  }
  function pushRecent(f) {
    recent = [f.p, ...recent.filter((p) => p !== f.p)].slice(0, 8);
    store.set("recent", recent);
    renderRecent();
  }

  /* ---------------- done / progress ---------------- */
  function setDone(p, v) {
    v ? done.add(p) : done.delete(p);
    store.set("done", [...done]);
    $$(`[data-done="${CSS.escape(p)}"]`).forEach((inp) => {
      inp.checked = v;
      inp.closest(".card, li")?.classList.toggle("done", v);
    });
    renderProgress();
  }
  function renderProgress() {
    $$(".prog[data-subj]").forEach((el) => {
      const list = bySubj(el.dataset.subj).filter((f) => !el.dataset.cat || f.c === el.dataset.cat);
      const n = list.filter((f) => done.has(f.p)).length;
      const pct = list.length ? Math.round((n / list.length) * 100) : 0;
      const bar = $("i", el);
      bar.style.width = pct + "%";
      bar.classList.toggle("full", pct === 100);
      $("small", el).textContent = pct === 100 ? `all ${list.length} done — legend ★` : `${n}/${list.length} done`;
    });
  }
  function tickHTML(f) {
    return `<label class="tick" title="mark as done"><input type="checkbox" data-done="${esc(f.p)}" ${done.has(f.p) ? "checked" : ""} aria-label="Mark ${esc(f.t)} as done">${tickSVG}</label>`;
  }

  /* ---------------- answer packs ---------------- */
  function renderPacks() {
    const el = $("#packs");
    if (!el) return;
    el.innerHTML = D.subjects.map((s, k) => {
      const list = bySubj(s.id).filter((f) => f.c === "ans");
      if (!list.length) return "";
      const size = list.reduce((a, f) => a + f.sz, 0);
      return `<article class="pack sk reveal" style="--r:${[-1.2, .8, -.6, 1.1, -.9][k % 5]}deg">
        <div class="pack-top"><div class="pack-code">${esc(s.id)}</div><div><h3>${esc(s.name)}</h3><small>${esc(s.code)} · ${list.length} files · ${mb(size)}</small></div></div>
        <ul>${list.map((f) => `<li class="${done.has(f.p) ? "done" : ""}">${tickHTML(f)}
          <button class="nm" data-open="${f.i}"><span>${esc(f.t)}</span><small>${f.pg} pages · ${esc(f.d)}</small></button>
          <span class="mini-actions"><button class="mini" data-open="${f.i}" aria-label="Preview">${I.eye}</button><a class="mini" href="${href(f.p)}" download data-dl="${f.i}" aria-label="Download">${I.dl}</a></span></li>`).join("")}</ul>
        <div class="pack-foot"><div class="prog" data-subj="${s.id}" data-cat="ans"><div class="prog-bar"><i></i></div><small></small></div>
          <button class="btn sm solid" data-zip="${s.id}:ans">${I.zip}<span>All answers (.zip)</span></button></div>
      </article>`;
    }).join("");
  }

  /* ---------------- explorer ---------------- */
  function renderTabs() {
    $("#subjTabs").innerHTML = D.subjects.map((s) => `<button class="subj-tab ${s.id === state.subj ? "on" : ""}" data-subj="${s.id}" role="tab" aria-selected="${s.id === state.subj}"><b>${esc(s.id)}</b><small>${esc(s.code)} · ${bySubj(s.id).length} files</small></button>`).join("");
  }
  function currentList() {
    return bySubj(state.subj)
      .filter((f) => state.cat === "all" || f.c === state.cat)
      .filter((f) => !state.mod || f.m === state.mod)
      .sort(sortCat);
  }
  function renderExplorer(animate = true) {
    const s = subjOf[state.subj];
    const all = bySubj(s.id);
    renderTabs();
    const list = currentList();
    const size = list.reduce((a, f) => a + f.sz, 0);
    $("#subjBanner").innerHTML = `<div><h3>${esc(s.name)}</h3><p>${esc(s.code)} · ${esc(s.topics)}</p>
        <div class="prog" data-subj="${s.id}" style="max-width:340px;margin-top:10px"><div class="prog-bar"><i></i></div><small></small></div></div>
      <div class="right"><button class="btn sm solid" data-zip="view" ${list.length ? "" : "disabled"}>${I.zip}<span>Zip these ${list.length} (${mb(size)})</span></button>
      <a class="btn sm ghost" href="${GH}/tree/main/${encodeURIComponent(s.id)}" target="_blank" rel="noopener">${I.gh}<span>Folder on GitHub</span></a></div>`;
    const cats = CAT_ORDER.filter((c) => all.some((f) => f.c === c));
    $("#catChips").innerHTML = `<span class="lbl">show:</span>` + ["all", ...cats].map((c) => {
      const n = c === "all" ? all.length : all.filter((f) => f.c === c).length;
      return `<button class="chip ${state.cat === c ? "on" : ""}" data-cat="${c}">${c === "all" ? "Everything" : CATS[c].l}<i>${n}</i></button>`;
    }).join("");
    const inCat = all.filter((f) => state.cat === "all" || f.c === state.cat);
    const mods = [1, 2, 3, 4, 5];
    $("#modChips").innerHTML = `<span class="lbl">module:</span>` +
      `<button class="chip ${!state.mod ? "on" : ""}" data-mod="0">All</button>` +
      mods.map((m) => `<button class="chip ${state.mod === m ? "on" : ""}" data-mod="${m}" ${inCat.some((f) => f.m === m) ? "" : "disabled"}>M${m}</button>`).join("") +
      `<span class="grow"></span><div class="view-toggle" role="group" aria-label="Layout"><button data-view="grid" class="${state.view === "grid" ? "on" : ""}" aria-label="Grid view">${I.grid}</button><button data-view="list" class="${state.view === "list" ? "on" : ""}" aria-label="List view">${I.list}</button></div>`;
    const g = $("#grid");
    g.className = "grid" + (state.view === "list" ? " list" : "");
    g.innerHTML = list.length ? list.map((f, k) => cardHTML(f, animate ? k : -1)).join("") : `<div class="empty">nothing here yet ¯\\_(ツ)_/¯</div>`;
    renderProgress();
  }
  function cardHTML(f, k) {
    const badge = f.c === "ans" ? `<span class="badge tag solid">★ answers</span>` : f.c === "pyq" ? `<span class="badge tag">pyq</span>` : f.c === "qb" ? `<span class="badge tag">q-bank</span>` : "";
    return `<article class="card ${done.has(f.p) ? "done" : ""}" style="--r:${tilt(f.p)};--d:${k < 0 ? 0 : Math.min(k, 14) * 0.035}s${k < 0 ? ";animation:none" : ""}">
      ${badge}
      <button class="thumb" data-open="${f.i}" aria-label="Preview ${esc(f.t)}"><img src="${href(f.th)}" alt="" loading="lazy" decoding="async" width="420" height="441"><span class="pg">${f.pg} p</span></button>
      <div class="body"><h4>${esc(f.t)}</h4><div class="meta">${esc(f.d)} · ${mb(f.sz)}</div></div>
      <div class="acts">${tickHTML(f)}<button class="btn sm" data-open="${f.i}">${I.eye}<span>Preview</span></button><a class="btn sm solid" href="${href(f.p)}" download data-dl="${f.i}">${I.dl}<span>Get</span></a></div>
    </article>`;
  }

  /* ---------------- PYQ vault ---------------- */
  // PYQ titles look like "<Session> · Solutions"; sessions are sorted newest first.
  function sessionOf(f) {
    if (/^IA-\d/.test(f.t)) return "Internals";
    if (/Model/.test(f.t)) return "Model Papers";
    return f.t.split(" · ")[0].trim();
  }
  function sessionRank(s) {
    if (s === "Internals") return -1;
    if (s === "Model Papers") return -2;
    const yrs = s.match(/\d{4}/g);
    if (!yrs) return -3;
    return +yrs[yrs.length - 1] + (/June|July|Jun|Jul|Aug/i.test(s) ? 0.5 : 0);
  }
  function stampLabel(f) {
    if (/Solutions/.test(f.t)) return "Solutions";
    if (/Make-Up/.test(f.t)) return "Make-up";
    const ia = f.t.match(/^IA-\d[^·]*/);
    if (ia) return ia[0].trim();
    if (/Set \d/.test(f.t)) return f.t.match(/Set \d/)[0];
    return "Paper";
  }
  function renderVault() {
    const pyqs = files.filter((f) => f.c === "pyq");
    const cols = [...new Set(pyqs.map(sessionOf))].sort((a, b) => sessionRank(b) - sessionRank(a));
    const rows = D.subjects.filter((s) => pyqs.some((f) => f.s === s.id));
    $("#vault").innerHTML = `<table><thead><tr><th>Subject</th>${cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>` +
      rows.map((s) => `<tr><th>${esc(s.id)}<small>${esc(s.code)}</small></th>` + cols.map((c) => {
        const cell = pyqs.filter((f) => f.s === s.id && sessionOf(f) === c);
        return `<td>${cell.length ? cell.map((f) => `<button class="stamp ${/Solutions/.test(f.t) ? "sol" : ""}" data-open="${f.i}" title="${esc(f.t)}">${I.eye}${esc(stampLabel(f))}</button>`).join("") : `<span class="none">—</span>`}</td>`;
      }).join("") + `</tr>`).join("") + `</tbody></table>`;
    $("#pyqCount").textContent = pyqs.length;
  }

  /* ---------------- question banks ---------------- */
  function renderQB() {
    const qb = files.filter((f) => f.c === "qb");
    $("#qgrid").innerHTML = qb.map((f, k) => `<article class="qcard sk reveal" style="--r:${[-1, .8, -.5, 1.2][k % 4]}deg">
      <div class="q">?</div>
      <div><span class="tag solid">${esc(f.s)}</span><h4>${esc(f.t)}</h4><div class="meta">${f.pg} pages · ${esc(f.d)} · ${mb(f.sz)}</div>
      <div class="row"><button class="btn sm" data-open="${f.i}">${I.eye}<span>Preview</span></button><a class="btn sm solid" href="${href(f.p)}" download data-dl="${f.i}">${I.dl}<span>Download</span></a></div></div>
    </article>`).join("");
  }

  /* ---------------- other semesters ---------------- */
  function renderBooks() {
    $("#books").innerHTML = SEMS.map((s, k) => {
      const here = s.n === D.sem;
      return `<a class="book ${here ? "here" : k % 2 ? "stripe" : ""}" href="${semUrl(s.n)}" style="--r:${[-3, 2, -1.5, 2.5, -2][k]}deg" ${here ? 'aria-current="page"' : ""}>
        ${here ? '<span class="you">YOU ARE HERE</span>' : ""}
        <div><div class="num">${s.n}<sup>${suf(s.n)}</sup></div><div class="lbl">SEMESTER</div></div>
        <div><div class="sub">${esc(s.sub)}</div><div class="go">${here ? "↺ this one" : "open →"}</div></div></a>`;
    }).join("");
    $("#semtabs").innerHTML = SEMS.map((s) => `<a class="semtab ${s.n === D.sem ? "on" : ""}" href="${semUrl(s.n)}">${s.n}<sup>${suf(s.n)}</sup></a>`).join("");
  }

  /* ---------------- viewer ---------------- */
  const viewer = $("#viewerModal");
  let vList = [], vIdx = 0;
  function openFile(i, ctx) {
    const f = files[i];
    pushRecent(f);
    if (mobileView()) { window.open(href(f.p), "_blank", "noopener"); return; }
    vList = ctx || [f];
    vIdx = Math.max(0, vList.findIndex((x) => x.i === f.i));
    showInViewer();
    viewer.classList.add("open");
    body.style.overflow = "hidden";
    $(".viewer", viewer).focus({ preventScroll: true });
  }
  function showInViewer() {
    const f = vList[vIdx];
    const s = subjOf[f.s];
    $("#vTitle").innerHTML = `<b>${esc(f.s)} · ${esc(f.t)}</b><small>${esc(s.name)} · ${f.pg} pages · ${mb(f.sz)}</small>`;
    $("#vOpen").href = href(f.p);
    $("#vDl").href = href(f.p);
    $("#vPrev").disabled = vIdx <= 0;
    $("#vNext").disabled = vIdx >= vList.length - 1;
    $("#vLoading").hidden = false;
    const fr = $("#vFrame");
    fr.src = href(f.p) + "#view=FitH&toolbar=1";
    fr.onload = () => { $("#vLoading").hidden = true; };
    pushRecent(f);
  }
  function closeViewer() {
    viewer.classList.remove("open");
    $("#vFrame").src = "about:blank";
    body.style.overflow = "";
  }
  $("#vClose").addEventListener("click", closeViewer);
  $("#vPrev").addEventListener("click", () => { if (vIdx > 0) { vIdx--; showInViewer(); } });
  $("#vNext").addEventListener("click", () => { if (vIdx < vList.length - 1) { vIdx++; showInViewer(); } });
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });

  /* ---------------- search palette ---------------- */
  const pal = $("#paletteModal"), pin = $("#pIn"), plist = $("#pList");
  let pRes = [], pSel = 0;
  const hay = files.map((f) => `${f.s} ${subjOf[f.s].name} ${subjOf[f.s].code} ${f.t} ${f.d} ${CATS[f.c].s} ${f.m ? "m" + f.m + " module " + f.m : ""}`.toLowerCase());
  function openPalette() {
    pal.classList.add("open");
    body.style.overflow = "hidden";
    pin.value = "";
    runSearch();
    pin.focus();
  }
  function closePalette() { pal.classList.remove("open"); body.style.overflow = ""; }
  function hl(text, toks) {
    let out = esc(text);
    toks.forEach((t) => { if (t.length > 1) out = out.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"), "<mark>$1</mark>"); });
    return out;
  }
  function runSearch() {
    const q = pin.value.trim().toLowerCase();
    const toks = q.split(/\s+/).filter(Boolean);
    if (!toks.length) {
      pRes = [...files.filter((f) => f.c === "ans"), ...files.filter((f) => f.c !== "ans")].slice(0, 12);
    } else {
      pRes = files
        .map((f, i) => {
          if (!toks.every((t) => hay[i].includes(t))) return null;
          let score = f.c === "ans" ? 3 : f.c === "pyq" ? 2 : 1;
          toks.forEach((t) => { if (f.t.toLowerCase().includes(t)) score += 3; if (f.s.toLowerCase() === t) score += 5; });
          return { f, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score || a.f.i - b.f.i)
        .slice(0, 40)
        .map((x) => x.f);
    }
    pSel = 0;
    plist.innerHTML = pRes.length
      ? pRes.map((f, k) => `<li class="${k === 0 ? "on" : ""}" data-k="${k}" role="option"><span class="s">${esc(f.s)}</span><span class="t">${hl(f.t, toks)}<small>${esc(CATS[f.c].s)} · ${f.pg} pages · ${esc(f.d)}</small></span></li>`).join("")
      : `<li class="msg">no match. try "bda m3" or "pyq" ✎</li>`;
  }
  function movePal(d) {
    if (!pRes.length) return;
    pSel = (pSel + d + pRes.length) % pRes.length;
    $$("li", plist).forEach((li, k) => li.classList.toggle("on", k === pSel));
    $$("li", plist)[pSel].scrollIntoView({ block: "nearest" });
  }
  pin.addEventListener("input", runSearch);
  pin.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); movePal(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); movePal(-1); }
    else if (e.key === "Enter" && pRes[pSel]) { e.preventDefault(); const f = pRes[pSel]; closePalette(); openFile(f.i, pRes); }
  });
  plist.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-k]");
    if (!li) return;
    const f = pRes[+li.dataset.k];
    closePalette();
    openFile(f.i, pRes);
  });
  pal.addEventListener("click", (e) => { if (e.target === pal) closePalette(); });
  $$("[data-search]").forEach((b) => b.addEventListener("click", openPalette));

  /* ---------------- zip packs ---------------- */
  let zipping = false;
  function loadJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js";
      s.onload = () => res(window.JSZip);
      s.onerror = () => rej(new Error("zip library failed to load"));
      document.head.appendChild(s);
    });
  }
  async function zipFiles(list, name) {
    if (zipping) return toast("hold on, already zipping one…");
    const total = list.reduce((a, f) => a + f.sz, 0);
    if (total > 150e6 && !confirm(`That's ${mb(total)} — big download. Continue?`)) return;
    zipping = true;
    try {
      const JSZip = await loadJSZip();
      const zip = new JSZip();
      let got = 0;
      for (const f of list) {
        toast(`✎ packing ${Math.round((got / total) * 100)}% — ${f.t}`, 0);
        const r = await fetch(href(f.p));
        if (!r.ok) throw new Error(`${f.p}: ${r.status}`);
        zip.file(f.p.split("/").pop(), await r.arrayBuffer());
        got += f.sz;
      }
      toast("✎ tying it up…", 0);
      const blob = await zip.generateAsync({ type: "blob", compression: "STORE" });
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 20000);
      toast(`✓ ${name} downloaded`);
      burst();
    } catch (err) {
      toast("✗ zip failed — " + err.message, 4000);
    } finally {
      zipping = false;
    }
  }

  /* ---------------- confetti doodles ---------------- */
  function burst(x = innerWidth / 2, y = innerHeight / 2) {
    if (reduced) return;
    const glyphs = ["✷", "★", "✎", "☆", "✓", "⚡", "✦"];
    for (let k = 0; k < 16; k++) {
      const s = document.createElement("span");
      s.className = "burst";
      s.textContent = glyphs[k % glyphs.length];
      const a = (k / 16) * Math.PI * 2, d = 80 + Math.random() * 120;
      s.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--rr:${Math.random() * 360}deg`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }

  /* ---------------- global events (delegated) ---------------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const op = t.closest("[data-open]");
    if (op) {
      e.preventDefault();
      const i = +op.dataset.open;
      let ctx = null;
      if (op.closest("#grid")) ctx = currentList();
      else if (op.closest(".pack")) ctx = bySubj(files[i].s).filter((f) => f.c === "ans");
      else if (op.closest("#vault")) ctx = files.filter((f) => f.c === "pyq");
      else if (op.closest("#qgrid")) ctx = files.filter((f) => f.c === "qb");
      openFile(i, ctx);
      return;
    }
    const dl = t.closest("[data-dl]");
    if (dl) { pushRecent(files[+dl.dataset.dl]); toast("⬇ downloading " + files[+dl.dataset.dl].t); return; }
    const z = t.closest("[data-zip]");
    if (z) {
      if (z.dataset.zip === "view") zipFiles(currentList(), `${state.subj}-${state.cat === "all" ? "everything" : CATS[state.cat].s.replace(/\s/g, "-")}${state.mod ? "-M" + state.mod : ""}.zip`);
      else { const [s, c] = z.dataset.zip.split(":"); zipFiles(bySubj(s).filter((f) => f.c === c), `${s}-Answers.zip`); }
      return;
    }
    const st = t.closest("[data-subj].subj-tab");
    if (st) {
      state.subj = st.dataset.subj; state.cat = "all"; state.mod = 0;
      store.set("subj", state.subj);
      history.replaceState(null, "", `?s=${encodeURIComponent(state.subj)}${location.hash}`);
      renderExplorer();
      return;
    }
    const ch = t.closest("[data-cat]");
    if (ch) { state.cat = ch.dataset.cat; if (state.mod && !currentList().length) state.mod = 0; renderExplorer(); return; }
    const md = t.closest("[data-mod]");
    if (md && !md.disabled) { state.mod = +md.dataset.mod; renderExplorer(); return; }
    const vw = t.closest("[data-view]");
    if (vw) { state.view = vw.dataset.view; store.set("view", state.view); renderExplorer(false); return; }
    const go = t.closest("[data-goto-subj]");
    if (go) { state.subj = go.dataset.gotoSubj; state.cat = go.dataset.gotoCat || "all"; state.mod = 0; renderExplorer(); }
  });
  document.addEventListener("change", (e) => {
    const inp = e.target.closest("[data-done]");
    if (!inp) return;
    setDone(inp.dataset.done, inp.checked);
    if (inp.checked) {
      const r = inp.getBoundingClientRect();
      const f = files.find((x) => x.p === inp.dataset.done);
      const left = bySubj(f.s).filter((x) => x.c === f.c && !done.has(x.p)).length;
      if (!left) { burst(r.left + 13, r.top + 13); toast(`★ ${f.s} ${CATS[f.c].s} — all done!`); }
      else toast(`✓ nice. ${left} more ${f.s} ${CATS[f.c].s.toLowerCase()} to go`);
    }
  });
  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea/i.test(document.activeElement?.tagName) && document.activeElement.type !== "checkbox";
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); pal.classList.contains("open") ? closePalette() : openPalette(); return; }
    if (e.key === "Escape") { if (pal.classList.contains("open")) closePalette(); else if (viewer.classList.contains("open")) closeViewer(); return; }
    if (viewer.classList.contains("open")) {
      if (e.key === "ArrowLeft") $("#vPrev").click();
      if (e.key === "ArrowRight") $("#vNext").click();
      return;
    }
  });

  /* ---------------- scroll fx ---------------- */
  const bar = $("#scrollInk"), fab = $("#fab");
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      fab.classList.toggle("show", scrollY > 700);
      ticking = false;
    });
  }, { passive: true });
  fab.addEventListener("click", () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }));
  const io = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  const observeReveal = () => $$(".reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* ---------------- line boil (wobbly sketch lines) ---------------- */
  if (!reduced) {
    const turb = $("#boilTurb");
    let seed = 1;
    setInterval(() => { if (!document.hidden) { seed = (seed % 4) + 1; turb.setAttribute("seed", seed); } }, 140);
  }

  /* ---------------- ink trail ---------------- */
  const inkBtn = $("#inkBtn");
  let inkOn = store.get("ink", true) && finePointer && !reduced;
  if (!finePointer || reduced) inkBtn.hidden = true;
  const cv = $("#ink"), cx = cv.getContext("2d");
  let pts = [], raf = 0;
  const fit = () => { const r = devicePixelRatio || 1; cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0); };
  fit();
  addEventListener("resize", fit);
  addEventListener("pointermove", (e) => {
    if (!inkOn || e.pointerType !== "mouse") return;
    pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (!raf) raf = requestAnimationFrame(drawInk);
  }, { passive: true });
  function drawInk() {
    const now = performance.now();
    pts = pts.filter((p) => now - p.t < 520);
    cx.clearRect(0, 0, innerWidth, innerHeight);
    const col = getComputedStyle(body).getPropertyValue("--ink").trim();
    cx.lineCap = "round"; cx.lineJoin = "round"; cx.strokeStyle = col;
    for (let k = 1; k < pts.length; k++) {
      const a = pts[k - 1], b = pts[k], life = 1 - (now - b.t) / 520;
      cx.globalAlpha = Math.max(0, life) * 0.85;
      cx.lineWidth = 0.6 + life * 2.6;
      cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
    }
    raf = pts.length ? requestAnimationFrame(drawInk) : 0;
    if (!pts.length) cx.clearRect(0, 0, innerWidth, innerHeight);
  }
  const paintInk = () => { inkBtn.classList.toggle("off", !inkOn); inkBtn.title = inkOn ? "pencil trail: on" : "pencil trail: off"; };
  inkBtn.innerHTML = I.pen;
  paintInk();
  inkBtn.addEventListener("click", () => { inkOn = !inkOn; store.set("ink", inkOn); paintInk(); toast(inkOn ? "✎ pencil trail on" : "pencil trail off"); });

  /* ---------------- boot ---------------- */
  $("#ghLink").href = GH;
  $$("[data-gh]").forEach((a) => (a.href = GH));
  $$("[data-issues]").forEach((a) => (a.href = GH + "/issues/new"));
  hero();
  renderRecent();
  renderPacks();
  renderExplorer();
  renderVault();
  renderQB();
  renderBooks();
  renderProgress();
  if (!files.some((f) => f.c === "qb")) $("#qbank").remove();
  $$(".sec-num").forEach((n, k) => (n.textContent = k + 1));
  observeReveal();
})();
