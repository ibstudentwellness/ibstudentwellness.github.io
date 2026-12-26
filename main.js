/* IB Student Wellness. No libraries. Each block only runs on pages that have that tool. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clock = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

/* Phone menu */
const menu = $(".menu"), nav = $(".nav");
if (menu) {
  const setMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });
}

/* Links straight to a folded section open it */
function openTarget() {
  let el; try { el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
  if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView(); }
}
addEventListener("hashchange", openTarget); openTarget();

/* Home page search. The list it searches is in search-data.js */
const q = $("#q");
if (q && window.SEARCH) {
  const list = $("#results"), status = $("#search-status");
  const skip = new Set(["i","a","an","the","to","for","my","me","is","of","and","in","on","need","how","do","can","im","am","have","with","what"]);
  const clean = (s) => s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9 ]/g, " ");
  const search = (text) => {
    const all = clean(text).split(/\s+/).filter(Boolean);
    const words = all.filter((w) => !skip.has(w));
    if (!words.length) return [];
    return SEARCH.map((item) => {
      const title = clean(item.title).split(/\s+/), tags = clean(item.words).split(/\s+/);
      let score = 0;
      for (const w of words) {
        const hit = (t) => t.startsWith(w) || (w.length > 4 && t.length > 3 && w.startsWith(t));
        if (title.some(hit)) score += 3; else if (tags.some(hit)) score += 2;
      }
      return { item, score };
    }).filter((r) => r.score).sort((a, b) => b.score - a.score).slice(0, 6).map((r) => r.item);
  };
  const show = () => {
    list.replaceChildren();
    if (!clean(q.value).trim()) { list.hidden = true; status.textContent = ""; return; }
    const found = search(q.value);
    for (const f of found) {
      const li = document.createElement("li"), a = document.createElement("a"), s = document.createElement("small");
      a.href = f.link; a.textContent = f.title; s.textContent = f.page; a.append(s); li.append(a); list.append(li);
    }
    if (!found.length) {
      const li = document.createElement("li"); li.className = "none";
      li.textContent = "Nothing for that yet. Try one word, like “sleep” or “extension”."; list.append(li);
    }
    status.textContent = found.length + (found.length === 1 ? " result" : " results");
    list.hidden = false;
  };
  q.addEventListener("input", show);
  q.addEventListener("focus", show);
  $("#find").addEventListener("submit", (e) => { e.preventDefault(); show(); const a = $("a", list); if (a) location.href = a.href; });
  $("#find").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { list.hidden = true; return; }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const stops = [q, ...$$("a", list)], i = stops.indexOf(document.activeElement);
    const next = stops[i + (e.key === "ArrowDown" ? 1 : -1)];
    if (next) { e.preventDefault(); next.focus(); }
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#find")) list.hidden = true; });
}

/* Breathing guide: in for 5, out for 5 */
const breathe = $("#breathe");
if (breathe) {
  const orb = $(".orb", breathe), word = $("b", breathe), btn = $("button", breathe), left = $("#breath-left");
  let timer = null, start = 0;
  const stop = (msg) => { clearInterval(timer); timer = null; orb.style.transform = ""; word.textContent = msg; btn.textContent = "Start"; left.textContent = "3 minutes. Stop whenever you like."; };
  const tick = () => {
    const s = Math.floor((Date.now() - start) / 1000);
    if (s >= 180) return stop("Nicely done");
    const inward = s % 10 < 5;
    word.textContent = inward ? "Breathe in" : "Breathe out";
    orb.style.transform = inward ? "scale(1)" : "scale(.55)";
    left.textContent = clock(180 - s) + " left";
  };
  btn.addEventListener("click", () => {
    if (timer) return stop("Ready?");
    start = Date.now(); btn.textContent = "Stop"; tick(); timer = setInterval(tick, 200);
  });
}

/* Focus timer. Works from the real clock, so it stays right in a background tab. */
const focus = $("#focus");
if (focus) {
  const face = $(".clock", focus), go = $(".go", focus), msg = $("#focus-msg"), title = document.title;
  let total = 1500, left = 1500, end = 0, timer = null;
  const draw = () => { face.textContent = clock(left); $(".bar i", focus).style.transform = `scaleX(${1 - left / total})`; };
  const pause = () => { clearInterval(timer); timer = null; go.textContent = "Start"; document.title = title; };
  const tick = () => {
    left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); draw(); document.title = clock(left) + " | Focus timer";
    if (!left) { pause(); document.title = "Time's up"; msg.textContent = "Time's up. Stand up, drink some water, look out of a window."; }
  };
  go.addEventListener("click", () => {
    if (timer) return pause();
    if (!left) left = total;
    msg.textContent = ""; end = Date.now() + left * 1000; go.textContent = "Pause"; tick(); timer = setInterval(tick, 250);
  });
  $$("[data-min]", focus).forEach((b) => b.addEventListener("click", () => {
    pause(); msg.textContent = ""; total = left = b.dataset.min * 60; draw();
    $$("[data-min]", focus).forEach((x) => x.setAttribute("aria-pressed", x === b));
  }));
  draw();
}

/* Spaced revision dates */
const spaced = $("#spaced");
if (spaced) {
  const day = $("#learned"), out = $(".dates", spaced);
  const now = new Date();
  day.value = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const draw = () => {
    out.replaceChildren();
    if (!day.value) return;
    const [y, m, d] = day.value.split("-").map(Number);
    [["First quiz", 1], ["Second quiz", 3], ["Third quiz", 7], ["Fourth quiz", 14], ["Final check", 30]].forEach(([name, add]) => {
      const li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("strong");
      a.textContent = name; b.textContent = new Date(y, m - 1, d + add).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
      li.append(a, b); out.append(li);
    });
  };
  day.addEventListener("input", draw); draw();
}

/* Email templates: fill in once, every template updates. Nothing is saved or sent. */
$$("[data-fill]").forEach((input) => input.addEventListener("input", () => {
  $$(`[data-slot="${input.dataset.fill}"]`).forEach((m) => { m.textContent = input.value.trim() || m.dataset.blank; });
}));
$$(".template").forEach((t) => {
  const subject = () => $(".mail-subject", t).textContent, body = () => $(".mail-body", t).textContent;
  const copy = $(".copy", t);
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(body()); copy.textContent = "Copied"; }
    catch { getSelection().selectAllChildren($(".mail-body", t)); copy.textContent = "Selected. Now copy it"; }
    setTimeout(() => { copy.textContent = "Copy email"; }, 2500);
  });
  $(".send", t).addEventListener("click", (e) => {
    e.currentTarget.href = "mailto:?subject=" + encodeURIComponent(subject()) + "&body=" + encodeURIComponent(body().replace(/\n/g, "\r\n"));
  });
});

/* Five-minute movement: five moves, one minute each. The moves are in move.html */
const mover = $("#mover");
if (mover) {
  const name = $("#move-name"), how = $("#move-how"), face = $(".clock", mover), go = $(".go", mover), next = $("#move-next");
  let moves = [], i = 0, left = 60, end = 0, timer = null;
  const draw = () => {
    name.textContent = moves[i].name; how.textContent = moves[i].how; next.textContent = moves[i + 1] ? "Next: " + moves[i + 1].name : "Last one";
    face.textContent = clock(left); $(".bar i", mover).style.transform = `scaleX(${(i * 60 + 60 - left) / (moves.length * 60)})`;
  };
  const pause = () => { clearInterval(timer); timer = null; go.textContent = "Start"; };
  const tick = () => {
    left = Math.ceil((end - Date.now()) / 1000);
    while (left <= 0 && i < moves.length - 1) { i++; end += 60000; left = Math.ceil((end - Date.now()) / 1000); }
    if (left <= 0) { left = 0; draw(); pause(); name.textContent = "Done. That counts."; how.textContent = "Have some water, then get back to it."; next.textContent = ""; i = 0; left = 60; return; }
    draw();
  };
  const pick = (b) => {
    pause(); i = 0; left = 60;
    moves = $$("li", document.getElementById(b.dataset.routine)).map((li) => ({ name: $("b", li).textContent, how: $("span", li).textContent }));
    $$("[data-routine]").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw();
  };
  $$("[data-routine]").forEach((b) => b.addEventListener("click", () => pick(b)));
  go.addEventListener("click", () => { if (timer) return pause(); end = Date.now() + left * 1000; go.textContent = "Pause"; tick(); timer = setInterval(tick, 250); });
  $("#move-skip").addEventListener("click", () => { if (i < moves.length - 1) i++; else i = 0; left = 60; end = Date.now() + 60000; draw(); });
  pick($("[data-routine]"));
}

/* Creative prompts. The prompts are the list in create.html */
const spark = $("#spark");
if (spark) {
  const prompts = $$("#prompts li").map((li) => li.textContent), out = $(".prompt", spark);
  let last = -1;
  const roll = () => { let n; do { n = Math.floor(Math.random() * prompts.length); } while (n === last && prompts.length > 1); last = n; out.textContent = prompts[n]; };
  $("button", spark).addEventListener("click", roll); roll();
}

/* Small drawings pop into place as you reach them */
const icons = $$(".ico");
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((all) => all.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); } }), { threshold: 0.3 });
  icons.forEach((i) => seen.observe(i));
} else icons.forEach((i) => i.classList.add("in"));
