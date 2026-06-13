/* ============================================================================
   Branch Decoder — app.js
   Renders the whole UI from window.CURRICULUM and wires up the interactions:
   hero spectrum, branch grid, detail overlay, theme filter, and compare view.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.CURRICULUM;
  if (!DATA) { console.error("CURRICULUM data not found. Is data.js loaded?"); return; }

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

  /* ---- subject-name normalization for shared/unique matching ---- */
  const FILLER = new Set(["applications","application","intro","introduction","basics","basic",
    "i","ii","iii","iv","of","and","the","a","an","in","for","its","with","amp"]);
  function normKey(name) {
    return name.toLowerCase()
      .replace(/\(.*?\)/g, " ")        // drop parentheticals
      .replace(/[^a-z0-9]+/g, " ")     // punctuation -> space
      .split(" ")
      .filter(w => w && !FILLER.has(w))
      .sort()
      .join(" ");
  }
  const themeColor = (t) => (DATA.themes[t] && DATA.themes[t].color) || "var(--text-3)";

  /* a reusable subject chip */
  function chip(sub, extraCls) {
    const c = el("span", "chip" + (extraCls ? " " + extraCls : ""));
    c.textContent = sub.n;
    c.style.setProperty("--ct", themeColor(sub.t));
    c.dataset.theme = sub.t;
    c.dataset.key = normKey(sub.n);
    return c;
  }

  const allSubjects = (b) => Object.values(b.semesters).flat();

  /* ========================== HERO ========================== */
  function renderHero() {
    $("[data-hero-eyebrow]").textContent = "Curriculum decoder · " + DATA.meta.lastUpdated;
    const t = DATA.meta.title;
    $("[data-hero-title]").innerHTML = esc(DATA.meta.subtitle).replace(/(wildly different)/i, '<span class="pop">$1</span>');
    $("[data-hero-lede]").textContent = DATA.meta.intro;

    const track = $("[data-spectrum]");
    const ranked = [...DATA.branches].sort((a, b) => b.overlap - a.overlap);
    ranked.forEach((b) => {
      const bar = el("button", "spectrum__bar");
      bar.style.setProperty("--bc", b.accent);
      bar.setAttribute("aria-label", `${b.code}: about ${b.overlap}% shared with CSE`);
      bar.innerHTML =
        `<span class="spectrum__name">${esc(b.code.replace("CSE (","").replace(")",""))}</span>
         <span class="spectrum__meter"><span class="spectrum__fill" style="background:${b.accent}"></span></span>
         <span class="spectrum__pct">${b.overlap}%</span>`;
      bar.addEventListener("click", () => { switchView("explore"); openDetail(b.id); });
      track.appendChild(bar);
      // animate fill after paint
      requestAnimationFrame(() => requestAnimationFrame(() => {
        bar.querySelector(".spectrum__fill").style.width = b.overlap + "%";
      }));
    });
  }

  /* ========================== LEGEND / FILTER ========================== */
  let activeTheme = null;
  function renderLegend() {
    const wrap = $("[data-legend]");
    Object.entries(DATA.themes).forEach(([key, t]) => {
      const c = el("button", "lchip");
      c.innerHTML = `<span class="lchip__dot" style="background:${t.color}"></span>${esc(t.label)}`;
      c.addEventListener("click", () => toggleTheme(key, c));
      c.dataset.theme = key;
      wrap.appendChild(c);
    });
  }
  function toggleTheme(key, btn) {
    const turningOn = activeTheme !== key;
    $$(".lchip").forEach(b => b.classList.remove("is-active"));
    document.body.classList.toggle("filtering", turningOn);
    activeTheme = turningOn ? key : null;
    if (turningOn) btn.classList.add("is-active");
    applyFilter();
  }
  function applyFilter() {
    $$(".chip").forEach(c => {
      c.classList.toggle("match", activeTheme && c.dataset.theme === activeTheme);
    });
  }

  /* ========================== COMMON FIRST YEAR ========================== */
  function renderCommon() {
    const c = DATA.commonFirstYear;
    const box = $("[data-common]");
    box.innerHTML = `<div class="common__head"><span class="common__tag">Sem 1–2</span><h3>Everyone starts identical</h3></div>
                     <p>${esc(c.note)}</p>`;
    const chips = el("div", "common__chips");
    c.subjects.forEach(s => chips.appendChild(chip(s)));
    box.appendChild(chips);
  }

  /* ========================== BRANCH GRID ========================== */
  function renderGrid() {
    const grid = $("[data-grid]");
    DATA.branches.forEach(b => {
      const card = el("button", "card");
      card.style.setProperty("--bc", b.accent);
      card.setAttribute("aria-label", `Open details for ${b.name}`);
      card.innerHTML = `
        <div class="card__top">
          <div class="card__icon">${b.icon}</div>
          <span class="badge">${esc(b.demand)}</span>
        </div>
        <div class="card__code">${esc(b.code)}${b.isBaseline ? " · baseline" : ""}</div>
        <div class="card__name">${esc(b.name)}</div>
        <p class="card__tag">${esc(b.tagline)}</p>
        <div class="card__meter">
          <div class="card__meter-cap"><span>Shared with CSE</span><span>${b.overlap}%</span></div>
          <div class="meter"><span class="meter__fill"></span></div>
        </div>
        <div class="card__foot">
          <span class="card__vibe">${esc(b.vibe)}</span>
          <span class="card__go">View 4 years →</span>
        </div>`;
      card.addEventListener("click", () => openDetail(b.id));
      grid.appendChild(card);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        card.querySelector(".meter__fill").style.width = b.overlap + "%";
      }));
    });
  }

  /* ========================== DETAIL OVERLAY ========================== */
  const detail = $("[data-detail]");
  const detailPanel = $("[data-detail-panel]");
  let lastFocus = null;

  function stars(n) {
    let s = "";
    for (let i = 1; i <= 5; i++) s += i <= n ? "★" : '<span class="off">★</span>';
    return s;
  }

  function openDetail(id) {
    const b = DATA.branches.find(x => x.id === id);
    if (!b) return;
    const sigSet = new Set(b.signature.map(normKey));

    let spine = "";
    Object.keys(b.semesters).sort((a, c) => a - c).forEach(sem => {
      const chips = b.semesters[sem].map(s => {
        const sig = sigSet.has(normKey(s.n)) ? " is-sig" : "";
        return `<span class="chip${sig}" data-theme="${s.t}" data-key="${normKey(s.n)}" style="--ct:${themeColor(s.t)}">${esc(s.n)}</span>`;
      }).join("");
      spine += `<div class="sem"><div class="sem__no">SEMESTER ${sem}</div><div class="sem__chips">${chips}</div></div>`;
    });

    const electives = b.electives.map(t =>
      `<div class="d-block"><h4>${esc(t.track)}</h4><div class="pill-row">${t.options.map(o => `<span class="pill">${esc(o)}</span>`).join("")}</div></div>`
    ).join("");

    detailPanel.style.setProperty("--bc", b.accent);
    detailPanel.innerHTML = `
      <div class="d-head">
        <button class="d-close" data-detail-close aria-label="Close">✕</button>
        <div class="d-code">${esc(b.code)}</div>
        <h2 class="d-name">${esc(b.name)}</h2>
        <p class="d-tag">${esc(b.tagline)}</p>
        <div class="d-meta">
          <span class="badge">Demand: ${esc(b.demand)}</span>
          <span class="badge">${esc(b.vibe)}</span>
          <span class="badge">Sources: ${b.sources.map(esc).join(", ")}</span>
        </div>
      </div>

      <div class="d-section">
        <h3>Overlap with core CSE</h3>
        <div class="d-overlap"><b>~${b.overlap}%</b><div class="meter"><span class="meter__fill" style="width:${b.overlap}%"></span></div></div>
      </div>

      <div class="d-section">
        <h3>The four years, semester by semester</h3>
        <div class="spine">${spine}</div>
        <p class="footer__disc" style="margin-top:.4rem">★ = signature subject that makes this branch what it is.</p>
      </div>

      <div class="d-section">
        <h3>Elective tracks you can pick</h3>
        ${electives}
      </div>

      <div class="d-section">
        <h3>Where it takes you</h3>
        <div class="d-block"><h4>Typical roles</h4><div class="pill-row">${b.career.roles.map(r => `<span class="pill">${esc(r)}</span>`).join("")}</div></div>
        <div class="d-block"><h4>Scope</h4><p>${esc(b.career.scope)}</p></div>
        <div class="d-block"><h4>Placement reality</h4><p>${esc(b.placement)}</p></div>
        <div class="d-block"><h4>Who it's for</h4><p>${esc(b.whoFor)}</p></div>
      </div>

      <div class="d-section">
        <h3>The honest verdict</h3>
        <div class="d-block verdict">
          <div class="stars">${stars(b.verdict.rating)}</div>
          <p>${esc(b.verdict.text)}</p>
        </div>
      </div>`;

    detail.hidden = false;
    document.body.style.overflow = "hidden";
    lastFocus = document.activeElement;
    detailPanel.scrollTop = 0;
    detailPanel.focus();
    applyFilter(); // keep theme filter consistent inside overlay
    $$("[data-detail-close]", detail).forEach(b2 => b2.addEventListener("click", closeDetail));
  }

  function closeDetail() {
    detail.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("[data-detail-close]").addEventListener("click", closeDetail);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !detail.hidden) closeDetail(); });

  /* ========================== VIEW SWITCHING ========================== */
  function switchView(view) {
    $$(".viewtab").forEach(t => t.classList.toggle("is-active", t.dataset.view === view));
    $$("[data-view-panel]").forEach(p => p.classList.toggle("is-active", p.dataset.viewPanel === view));
    window.scrollTo({ top: $(".hero").offsetHeight - 60, behavior: "smooth" });
  }
  $$(".viewtab").forEach(t => t.addEventListener("click", () => switchView(t.dataset.view)));

  /* ========================== COMPARE ========================== */
  let picks = [];
  const MAX = 3;

  function renderComparePicks() {
    const wrap = $("[data-compare-picks]");
    wrap.innerHTML = "";
    DATA.branches.forEach(b => {
      const on = picks.includes(b.id);
      const full = picks.length >= MAX && !on;
      const btn = el("button", "pickbtn" + (on ? " is-on" : "") + (full ? " is-disabled" : ""));
      btn.style.setProperty("--bc", b.accent);
      btn.innerHTML = `<span class="pickbtn__dot"></span>${esc(b.code)}`;
      btn.disabled = full;
      btn.addEventListener("click", () => togglePick(b.id));
      wrap.appendChild(btn);
    });
    const badge = $("[data-compare-count]");
    badge.textContent = picks.length;
    badge.hidden = picks.length === 0;
  }

  function togglePick(id) {
    const i = picks.indexOf(id);
    if (i >= 0) picks.splice(i, 1);
    else if (picks.length < MAX) picks.push(id);
    renderComparePicks();
    renderCompareStage();
  }

  function renderCompareStage() {
    const stage = $("[data-compare-stage]");
    if (picks.length < 2) {
      stage.innerHTML = `<p class="compare__empty">${picks.length === 0 ? "Select branches above to build a side-by-side." : "Pick one more branch to compare."}</p>`;
      return;
    }
    const branches = picks.map(id => DATA.branches.find(b => b.id === id));

    // key -> count of branches that have it
    const counts = {};
    branches.forEach(b => {
      const keys = new Set(allSubjects(b).map(s => normKey(s.n)));
      keys.forEach(k => { counts[k] = (counts[k] || 0) + 1; });
    });

    stage.innerHTML = `
      <div class="cmp-summary">
        <span class="key"><span class="swatch shared"></span> shared by 2+ of these branches</span>
        ${branches.map(b => `<span class="key"><span class="swatch" style="background:${b.accent}"></span> unique to ${esc(b.code)}</span>`).join("")}
      </div>
      <div class="cmp-cols" style="--cols:${branches.length}"></div>`;

    const cols = $(".cmp-cols", stage);
    branches.forEach(b => {
      const total = allSubjects(b).length;
      let shared = 0;
      const sems = Object.keys(b.semesters).sort((a, c) => a - c).map(sem => {
        const chips = b.semesters[sem].map(s => {
          const k = normKey(s.n);
          const isShared = counts[k] > 1;
          if (isShared) shared++;
          const cls = isShared ? "shared" : "unique";
          return `<span class="chip ${cls}" data-theme="${s.t}" data-key="${k}" style="--ct:${themeColor(s.t)};--bc:${b.accent}">${esc(s.n)}</span>`;
        }).join("");
        return `<div class="cmp-sem"><div class="cmp-sem__no">Sem ${sem}</div><div class="cmp-sem__chips">${chips}</div></div>`;
      }).join("");

      const uniquePct = Math.round(((total - shared) / total) * 100);
      const col = el("div", "cmp-col");
      col.style.setProperty("--bc", b.accent);
      col.innerHTML = `
        <div class="cmp-col__head">
          <div class="cmp-col__code">${esc(b.code)}</div>
          <div class="cmp-col__name">${esc(b.name)}</div>
          <div class="cmp-col__stat">${uniquePct}% of subjects unique to it here · ~${b.overlap}% shared with CSE overall</div>
        </div>
        ${sems}`;
      cols.appendChild(col);
    });
    applyFilter();
  }

  /* ========================== FOOTER ========================== */
  function renderFooter() {
    const notes = [
      "CSE-specialized branches often close 2,000–3,000 ranks later than core CSE — a backdoor into top colleges.",
      "Indicative closing bands (top colleges, varies yearly): AI/DS ~800–950 · ISE ~1,000–1,200 · ECE ~1,500–2,000.",
      "ISE ≈ CSE for placements — the smartest value pick if CSE is just out of reach.",
      "Your projects, internships and self-study decide your career far more than the branch name."
    ];
    $("[data-footer-notes]").innerHTML = notes.map(n => `<li>${esc(n)}</li>`).join("");
    $("[data-footer-sources]").innerHTML = DATA.meta.sources
      .map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("");
    $("[data-footer-disclaimer]").textContent = DATA.meta.disclaimer;
  }

  /* ========================== INIT ========================== */
  renderHero();
  renderLegend();
  renderCommon();
  renderGrid();
  renderComparePicks();
  renderFooter();
})();
