/* ============================================================================
   The Branch Field Guide — app-light.js
   Renders the light editorial variant from the SAME window.CURRICULUM data.
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.CURRICULUM;
  if (!DATA) { console.error("CURRICULUM data not found. Is data.js loaded?"); return; }

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

  /* darken a branch hue so it's legible as text/number on white paper */
  const ink = (hex) => `color-mix(in srgb, ${hex} 62%, #14182a)`;
  const themeColor = (t) => (DATA.themes[t] && DATA.themes[t].color) || "#7d8499";

  /* ---- subject-name normalization (shared with dark build) ---- */
  const FILLER = new Set(["applications","application","intro","introduction","basics","basic",
    "i","ii","iii","iv","of","and","the","a","an","in","for","its","with","amp"]);
  const normKey = (name) => name.toLowerCase().replace(/\(.*?\)/g," ").replace(/[^a-z0-9]+/g," ")
    .split(" ").filter(w => w && !FILLER.has(w)).sort().join(" ");

  const allSubjects = (b) => Object.values(b.semesters).flat();
  const shortCode = (c) => c.replace("CSE (","").replace(")","").replace(" / AI&DS","").trim();

  /* ============================== MASTHEAD ============================== */
  function renderMast() {
    $("[data-mast-meta]").innerHTML =
      `<span>Field guide</span><span>${esc(DATA.meta.lastUpdated)}</span><span>${DATA.branches.length} branches</span>`;
    $("[data-mast-title]").innerHTML = esc(DATA.meta.subtitle).replace(/(Wildly different)/i, "<em>$1</em>");
    $("[data-mast-lede]").textContent = DATA.meta.intro;

    const idx = $("[data-mast-index]");
    DATA.branches.forEach(b => {
      const a = el("button", "toc");
      a.style.setProperty("--tc", b.accent);
      a.innerHTML = `<span class="toc__pct">${b.overlap}%</span>${esc(shortCode(b.code))}`;
      a.addEventListener("click", () => scrollToSpread(b.id));
      idx.appendChild(a);
    });
  }

  /* ============================== DOCK ============================== */
  function renderDock() {
    const dock = $("[data-dock]");
    DATA.branches.forEach(b => {
      const d = el("button", "dock__dot");
      d.style.background = b.accent;
      d.innerHTML = `${esc(shortCode(b.code).slice(0,3).toUpperCase())}<span>${esc(b.name)}</span>`;
      d.setAttribute("aria-label", "Jump to " + b.name);
      d.addEventListener("click", () => scrollToSpread(b.id));
      dock.appendChild(d);
    });
  }
  function scrollToSpread(id) {
    const target = id === "top" ? $("#top") : $("#spread-" + id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ============================== ORIGIN ============================== */
  function renderOrigin() {
    const c = DATA.commonFirstYear;
    const box = $("[data-origin]");
    box.innerHTML = `<p class="kicker">Where everyone begins</p>
      <h3>Year one is identical for all seven</h3><p>${esc(c.note)}</p>`;
    const chips = el("div", "origin__chips");
    c.subjects.forEach(s => {
      const sp = el("span", "ochip"); sp.textContent = s.n;
      sp.style.setProperty("--ct", themeColor(s.t)); chips.appendChild(sp);
    });
    box.appendChild(chips);
  }

  /* ============================== FILTER ============================== */
  let activeTheme = null;
  function renderLegend() {
    const wrap = $("[data-legend]");
    Object.entries(DATA.themes).forEach(([key, t]) => {
      const b = el("button", "fchip");
      b.style.setProperty("--fc", t.color);
      b.innerHTML = `<span class="fchip__dot" style="background:${t.color}"></span>${esc(t.label)}`;
      b.dataset.theme = key;
      b.addEventListener("click", () => toggleTheme(key, b));
      wrap.appendChild(b);
    });
  }
  function toggleTheme(key, btn) {
    const on = activeTheme !== key;
    $$(".fchip").forEach(b => b.classList.remove("is-active"));
    document.body.classList.toggle("filtering", on);
    activeTheme = on ? key : null;
    if (on) btn.classList.add("is-active");
    $$(".sub").forEach(c => c.classList.toggle("match", on && c.dataset.theme === key));
  }

  /* ============================== SPREADS ============================== */
  function stars(n) { let s=""; for (let i=1;i<=5;i++) s += i<=n ? "★" : '<span class="off">★</span>'; return s; }

  function renderSpreads() {
    const main = $("[data-spreads]");
    DATA.branches.forEach((b, i) => {
      const sigSet = new Set(b.signature.map(normKey));
      const sems = Object.keys(b.semesters).sort((a,c)=>a-c).map(sem => {
        const subs = b.semesters[sem].map(s => {
          const sig = sigSet.has(normKey(s.n)) ? " is-sig" : "";
          return `<span class="sub${sig}" role="button" tabindex="0" data-theme="${s.t}" data-name="${esc(s.n)}" style="--ct:${themeColor(s.t)}">${esc(s.n)}</span>`;
        }).join("");
        return `<div class="semrow"><div class="semrow__no">SEM ${sem}</div><div class="semrow__subs">${subs}</div></div>`;
      }).join("");

      const electives = b.electives.map(t =>
        `<div class="pillrow">${t.options.map(o=>`<span class="pill">${esc(o)}</span>`).join("")}</div>`).join("");

      const sec = el("section", "spread reveal");
      sec.id = "spread-" + b.id;
      sec.style.setProperty("--bc", b.accent);
      sec.style.setProperty("--bc-ink", ink(b.accent));
      sec.innerHTML = `
        <div class="spread__grid">
          <div class="spread__lead">
            <div class="spread__no">No. ${String(i+1).padStart(2,"0")} / ${String(DATA.branches.length).padStart(2,"0")}</div>
            <div class="spread__pctwrap"><span class="spread__pct">${b.overlap}<sup>%</sup></span></div>
            <div class="spread__pctlabel">of the degree is shared with core CSE${b.isBaseline ? " — it is the baseline" : ""}</div>
            <div class="spread__code">${esc(b.code)}</div>
            <h3 class="spread__name">${esc(b.name)}</h3>
            <p class="spread__tag">${esc(b.tagline)}</p>
            <div class="spread__badges">
              <span class="tagpill">Demand · ${esc(b.demand)}</span>
              <span class="tagpill">${esc(b.vibe)}</span>
            </div>
          </div>
          <div class="spread__body">
            <div class="block">
              <h4>The four years</h4>
              <div class="semtable">${sems}</div>
            </div>
            <div class="block">
              <h4>Signature subjects ★</h4>
              <div class="pillrow">${b.signature.map(s=>`<span class="pill">${esc(s)}</span>`).join("")}</div>
            </div>
            <div class="block">
              <h4>Elective tracks</h4>
              ${electives}
            </div>
            <div class="block cols2">
              <div class="note"><h5>Scope</h5><p>${esc(b.career.scope)}</p></div>
              <div class="note"><h5>Placement reality</h5><p>${esc(b.placement)}</p></div>
              <div class="note"><h5>Typical roles</h5><p>${esc(b.career.roles.join(" · "))}</p></div>
              <div class="note"><h5>Who it's for</h5><p>${esc(b.whoFor)}</p></div>
            </div>
            <div class="block">
              <h4>The honest verdict</h4>
              <div class="verdict">
                <div class="verdict__stars">${stars(b.verdict.rating)}</div>
                <p>${esc(b.verdict.text)}</p>
              </div>
            </div>
          </div>
        </div>`;
      main.appendChild(sec);
    });
  }

  /* ============================== SUBJECT GLOSSARY POPOVER ============================== */
  const GLOSSARY = DATA.glossary || {};
  function describe(name) {
    if (GLOSSARY[name]) return GLOSSARY[name];
    if (/elective/i.test(name)) return "An optional course you choose from a menu — your chance to go deeper into a topic you actually like, or explore something new.";
    return "Part of this branch's core curriculum.";
  }

  let pop, openChip = null;
  function buildPopover() {
    pop = el("div", "subpop");
    pop.hidden = true;
    pop.setAttribute("role", "dialog");
    document.body.appendChild(pop);
  }
  function closePop() {
    if (!pop) return;
    pop.hidden = true;
    if (openChip) { openChip.classList.remove("is-open"); openChip = null; }
  }
  function openPop(chip) {
    if (openChip === chip) { closePop(); return; }
    if (openChip) openChip.classList.remove("is-open");
    openChip = chip; chip.classList.add("is-open");

    const name = chip.dataset.name;
    const color = themeColor(chip.dataset.theme);
    const label = (DATA.themes[chip.dataset.theme] || {}).label || "Subject";
    pop.style.setProperty("--pc", color);
    pop.innerHTML =
      `<button class="subpop__close" aria-label="Close">✕</button>
       <span class="subpop__eyebrow"><span class="dot"></span>${esc(label)}</span>
       <div class="subpop__name">${esc(name)}</div>
       <p class="subpop__desc">${esc(describe(name))}</p>`;
    pop.querySelector(".subpop__close").addEventListener("click", closePop);

    // measure then position (below chip if room, else above; clamp horizontally)
    pop.hidden = false;
    const r = chip.getBoundingClientRect();
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    const gap = 8, pad = 12;
    let top = r.bottom + window.scrollY + gap;
    if (r.bottom + ph + gap > window.innerHeight && r.top - ph - gap > 0) {
      top = r.top + window.scrollY - ph - gap;   // flip above
    }
    let left = r.left + window.scrollX;
    const maxLeft = window.scrollX + document.documentElement.clientWidth - pw - pad;
    left = Math.max(window.scrollX + pad, Math.min(left, maxLeft));
    pop.style.top = top + "px";
    pop.style.left = left + "px";
  }

  function wireSubjectPopover() {
    buildPopover();
    const spreads = $("[data-spreads]");
    spreads.addEventListener("click", (e) => {
      const chip = e.target.closest(".sub");
      if (chip) openPop(chip);
    });
    spreads.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("sub")) {
        e.preventDefault(); openPop(e.target);
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
    document.addEventListener("mousedown", (e) => {
      if (pop && !pop.hidden && !pop.contains(e.target) && !e.target.closest(".sub")) closePop();
    });
    // popover is positioned in document coordinates, so it stays anchored to its
    // chip while scrolling — no need to close on scroll (that broke taps on mobile).
    window.addEventListener("resize", closePop);
  }

  /* ============================== HEAD TO HEAD ============================== */
  let picks = ["cse", "aiml"];   // sensible default so the section is never empty
  const MAX = 3;

  function renderComparePicks() {
    const wrap = $("[data-compare-picks]");
    wrap.innerHTML = "";
    DATA.branches.forEach(b => {
      const on = picks.includes(b.id);
      const full = picks.length >= MAX && !on;
      const btn = el("button", "cpick" + (on ? " is-on" : "") + (full ? " is-disabled" : ""));
      btn.style.setProperty("--cc", b.accent);
      btn.innerHTML = `<span class="cpick__dot"></span>${esc(shortCode(b.code))}`;
      btn.disabled = full;
      btn.setAttribute("aria-pressed", on);
      btn.addEventListener("click", () => {
        const i = picks.indexOf(b.id);
        if (i >= 0) { if (picks.length > 1) picks.splice(i, 1); }   // keep at least one
        else if (picks.length < MAX) picks.push(b.id);
        renderComparePicks();
        renderCompareStage();
      });
      wrap.appendChild(btn);
    });
  }

  function renderCompareStage() {
    const stage = $("[data-compare-stage]");
    if (picks.length < 2) {
      stage.innerHTML = `<p class="compare-empty">Pick one more branch to compare.</p>`;
      return;
    }
    const branches = picks.map(id => DATA.branches.find(b => b.id === id));

    // key -> { count, name } across the selected branches
    const info = {};
    branches.forEach(b => {
      const seen = new Set();
      allSubjects(b).forEach(s => {
        const k = normKey(s.n);
        if (seen.has(k)) return; seen.add(k);
        if (!info[k]) info[k] = { count: 0, name: s.n };
        info[k].count++;
      });
    });

    const sharedAll = Object.entries(info)
      .filter(([, v]) => v.count === branches.length)
      .map(([, v]) => v.name);

    // common-ground banner
    const cg = sharedAll.length
      ? `<div class="common-ground__head"><span class="common-ground__n">${sharedAll.length}</span>
           <span class="common-ground__lbl">subject${sharedAll.length>1?"s":""} every one of these shares</span></div>
         <div class="common-ground__chips">${sharedAll.map(n=>`<span class="cg-chip">${esc(n)}</span>`).join("")}</div>`
      : `<p class="common-ground__empty">These barely overlap — almost nothing is common across this selection.</p>`;

    // per-branch difference cards
    const cards = branches.map(b => {
      const seen = new Set();
      const subs = allSubjects(b).filter(s => { const k = normKey(s.n); if (seen.has(k)) return false; seen.add(k); return true; });
      const unique = [], partial = [];
      subs.forEach(s => {
        const c = info[normKey(s.n)].count;
        if (c === 1) unique.push(s.n);
        else if (c < branches.length) partial.push(s.n);
      });
      const ink2 = ink(b.accent);
      const group = (label, arr, cls) => arr.length
        ? `<div class="cmp-card__group"><div class="cmp-card__glabel">${label}</div>
             <div class="cmp-card__subs">${arr.map(n=>`<span class="dsub ${cls}">${esc(n)}</span>`).join("")}</div></div>` : "";
      return `<div class="cmp-card" style="--cc:${b.accent};--cc-ink:${ink2}">
          <div class="cmp-card__code">${esc(b.code)}</div>
          <div class="cmp-card__name">${esc(b.name)}</div>
          <div class="cmp-card__stat"><b>${unique.length}</b> subject${unique.length===1?"":"s"} unique to it here</div>
          ${group("Only here", unique, "unique")}
          ${branches.length>2 ? group("Shared with some", partial, "partial") : ""}
        </div>`;
    }).join("");

    stage.innerHTML =
      `<div class="common-ground">${cg}</div>
       <div class="cmp-grid" style="--cols:${branches.length}">${cards}</div>`;
  }

  /* ============================== MATRIX ============================== */
  function renderMatrix() {
    const themeKeys = Object.keys(DATA.themes);
    const table = $("[data-matrix]");

    let head = "<colgroup><col/>" + themeKeys.map(k=>`<col data-col="${k}"/>`).join("") + "</colgroup>";
    head += "<thead><tr><th>Branch</th>" + themeKeys.map(k =>
      `<th data-colhead="${k}"><button class="colbtn">${esc(DATA.themes[k].label)}</button></th>`).join("") + "</tr></thead>";

    let body = "<tbody>";
    DATA.branches.forEach(b => {
      const counts = {};
      allSubjects(b).forEach(s => { counts[s.t] = (counts[s.t]||0)+1; });
      body += `<tr><th><span class="swatch" style="background:${b.accent}"></span>${esc(shortCode(b.code))}</th>`;
      themeKeys.forEach(k => {
        const n = counts[k] || 0;
        const col = DATA.themes[k].color;
        const cell = n ? `<span class="dotcount" style="background:color-mix(in srgb, ${col} ${Math.min(18+n*10,60)}%, #fff); color:${ink(col)}">${n}</span>` : `<span style="color:var(--rule-2)">·</span>`;
        body += `<td class="matrix__cell" data-cell="${k}">${cell}</td>`;
      });
      body += "</tr>";
    });
    body += "</tbody>";
    table.innerHTML = head + body;

    // click a theme column to highlight it
    let hot = null;
    $$("[data-colhead]", table).forEach(th => {
      th.addEventListener("click", () => {
        const k = th.dataset.colhead;
        const on = hot !== k;
        $$("col[data-col]", table).forEach(c => c.classList.remove("is-hot"));
        $$("[data-colhead]", table).forEach(h => h.classList.remove("is-hot"));
        hot = on ? k : null;
        if (on) { table.querySelector(`col[data-col="${k}"]`).classList.add("is-hot"); th.classList.add("is-hot"); }
      });
    });
  }

  /* ============================== FOOTER ============================== */
  function renderFooter() {
    const notes = [
      "CSE-specialized branches often close 2,000–3,000 ranks later than core CSE — a backdoor into top colleges.",
      "Indicative closing bands (top colleges, varies yearly): AI/DS ~800–950 · ISE ~1,000–1,200 · ECE ~1,500–2,000.",
      "ISE ≈ CSE for placements — the smartest value pick if CSE is just out of reach.",
      "Your projects, internships and self-study decide your career far more than the branch name."
    ];
    $("[data-footer-notes]").innerHTML = notes.map(n=>`<li>${esc(n)}</li>`).join("");
    $("[data-footer-sources]").innerHTML = DATA.meta.sources
      .map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join("");
    $("[data-footer-disclaimer]").textContent = DATA.meta.disclaimer;
  }

  /* ============================== SCROLL REVEAL ============================== */
  function wireReveal() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e=>e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(e => io.observe(e));
  }

  /* ============================== INIT ============================== */
  renderMast();
  renderDock();
  renderOrigin();
  renderLegend();
  renderSpreads();
  wireSubjectPopover();
  renderComparePicks();
  renderCompareStage();
  renderMatrix();
  renderFooter();
  wireReveal();
})();
