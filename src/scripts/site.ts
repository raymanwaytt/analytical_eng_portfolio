// Small, dependency-free interactions. Everything degrades to readable static HTML.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
(window as unknown as { __siteReady: boolean }).__siteReady = true;

const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

/* ---- sticky header border ---- */
const head = document.querySelector<HTMLElement>("[data-head]");
const progress = document.querySelector<HTMLElement>("[data-progress]");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    head?.classList.toggle("is-stuck", y > 8);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));
    }
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---- number counters ---- */
function format(n: number, dec: number) {
  return n.toLocaleString("en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
function runCounter(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const to = Number(el.dataset.count);
  const dec = Number(el.dataset.decimals || 0);
  const pre = el.dataset.prefix || "";
  const suf = el.dataset.suffix || "";
  const final = pre + format(to, dec) + suf;
  if (reduce) { el.textContent = final; return; }
  const dur = 1400;
  const t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = k < 1 ? pre + format(to * e, dec) + suf : final;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- scroll reveal ---- */
const reveal = (el: Element) => {
  el.classList.add("is-in");
  setTimeout(() => el.classList.add("settled"), 1100);
  $$("[data-count]", el).forEach(runCounter);
  if ((el as HTMLElement).dataset.count) runCounter(el as HTMLElement);
};
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { reveal(en.target); io.unobserve(en.target); }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$("[data-reveal]").forEach((el) => io.observe(el));
  // counters not inside a reveal block
  const cio = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) { runCounter(en.target as HTMLElement); cio.unobserve(en.target); }
  }, { threshold: 0.4 });
  $$("[data-count]").forEach((el) => { if (!el.closest("[data-reveal]")) cio.observe(el); });
} else {
  $$("[data-reveal]").forEach(reveal);
  $$("[data-count]").forEach(runCounter);
}

/* ---- cursor spotlight on surfaces ---- */
if (finePointer && !reduce) {
  $$("[data-spot]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ---- sliding indicators (nav, segmented controls) ---- */
const activeSel = '[aria-pressed="true"], [aria-selected="true"], [aria-current="page"]';
const glides: Array<() => void> = [];
$$("[data-glide]").forEach((group) => {
  const glide = group.querySelector<HTMLElement>(".glide");
  if (!glide) return;
  const place = (target: HTMLElement | null, instant = false) => {
    if (!target) { glide.style.opacity = "0"; return; }
    const g = group.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    if (instant) glide.style.transition = "none";
    glide.style.opacity = "1";
    glide.style.width = `${r.width}px`;
    glide.style.height = `${r.height}px`;
    glide.style.transform = `translate(${r.left - g.left - group.clientLeft}px, ${r.top - g.top - group.clientTop}px)`;
    if (instant) { void glide.offsetWidth; glide.style.transition = ""; }
  };
  const current = () => group.querySelector<HTMLElement>(activeSel);
  const sync = (instant = false) => place(current(), instant);
  glides.push(() => sync(true));
  sync(true);
  group.addEventListener("click", () => requestAnimationFrame(() => sync()));
  if (group.dataset.glide === "nav" && finePointer) {
    $$<HTMLElement>("a", group).forEach((a) => a.addEventListener("pointerenter", () => place(a)));
    group.addEventListener("pointerleave", () => sync());
  }
  group.classList.add("has-glide");
});
const resync = () => glides.forEach((f) => f());
window.addEventListener("resize", resync);
document.fonts?.ready.then(resync);

/* ---- role lens ---- */
$$("[data-lens]").forEach((lens) => {
  const scope = document.querySelector(lens.dataset.lens!) || document;
  const noun = lens.dataset.noun || "projects";
  const count = lens.querySelector<HTMLElement>("[data-lens-count]");
  const buttons = $$<HTMLButtonElement>("[data-role]", lens);
  const apply = (role: string) => {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.role === role)));
    const items = $$("[data-roles]", scope);
    let hits = 0;
    const cards = items.filter((i) => !i.classList.contains("chip"));
    items.forEach((i) => {
      const ok = role === "all" || (i.dataset.roles || "").split(" ").includes(role);
      i.dataset.match = String(ok);
      i.classList.toggle("lensed", ok && role !== "all");
    });
    cards.forEach((c) => { if (c.dataset.match === "true") hits++; });
    if (count) count.textContent = role === "all" ? "" : `${hits} of ${cards.length} ${noun}`;
  };
  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.role!)));
});

/* ---- reconciliation toy ---- */
const toy = document.querySelector<HTMLElement>("[data-toy]");
if (toy) {
  const data = JSON.parse(toy.querySelector("[data-toy-data]")!.textContent || "{}");
  const naira = (n: number) => "₦" + n.toLocaleString("en-GB");
  const tone = (v: number) => (v >= 0.999 ? "good" : v >= 0.9 ? "warn" : "bad");
  const status = toy.querySelector<HTMLElement>(".status")!;

  // tabs
  const tabs = $$<HTMLButtonElement>("[data-tab]", toy);
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.setAttribute("aria-selected", String(x === t)));
    $$<HTMLElement>("[data-panel]", toy).forEach((p) => { p.hidden = p.dataset.panel !== t.dataset.tab; });
    requestAnimationFrame(resync);
  }));

  // window toggle
  const matchEl = toy.querySelector<HTMLElement>("[data-win-match]")!;
  const pill = toy.querySelector<HTMLElement>("[data-win-pill]")!;
  const note = toy.querySelector<HTMLElement>("[data-win-note]")!;
  let current = 96.69;
  const animateTo = (target: number) => {
    const from = current; current = target;
    if (reduce) { matchEl.textContent = target.toFixed(2) + "%"; return; }
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 600);
      const e = 1 - Math.pow(1 - k, 3);
      matchEl.textContent = (from + (target - from) * e).toFixed(2) + "%";
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const winButtons = $$<HTMLButtonElement>("[data-win]", toy);
  winButtons.forEach((b) => b.addEventListener("click", () => {
    const w = data.windows.find((x: { key: string }) => x.key === b.dataset.win);
    winButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    animateTo(w.match);
    $$<HTMLElement>("[data-meter]", toy).forEach((m) => {
      const v = w[m.dataset.meter!];
      const fill = m.querySelector<HTMLElement>(".fill")!;
      fill.style.setProperty("--v", String(v));
      m.dataset.tone = tone(v);
      m.querySelector<HTMLElement>("[data-val]")!.textContent = v.toFixed(3);
    });
    status.dataset.tone = tone(Math.min(w.precision, w.recall));
    pill.textContent = w.label;
    note.textContent = w.note;
  }));

  // exception types
  const excButtons = $$<HTMLButtonElement>("[data-exc]", toy);
  const openEl = toy.querySelector<HTMLElement>("[data-exc-open]")!;
  const openL = toy.querySelector<HTMLElement>("[data-exc-open-l]")!;
  const riskEl = toy.querySelector<HTMLElement>("[data-exc-risk]")!;
  const oldEl = toy.querySelector<HTMLElement>("[data-exc-old]")!;
  const act = toy.querySelector<HTMLElement>("[data-exc-action]")!;
  const showTotals = () => {
    openEl.textContent = String(data.totals.open);
    openL.textContent = `open of ${data.totals.raised} raised`;
    riskEl.textContent = naira(data.totals.atRisk);
    oldEl.textContent = String(data.totals.old);
    act.textContent = "Select a type to see who owns it and what they do next.";
  };
  excButtons.forEach((b) => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    excButtons.forEach((x) => x.setAttribute("aria-pressed", "false"));
    if (!on) return showTotals();
    b.setAttribute("aria-pressed", "true");
    const e = data.exceptions[Number(b.dataset.exc)];
    openEl.textContent = String(e.open);
    openL.textContent = `open of ${e.raised} raised`;
    riskEl.textContent = naira(e.atRisk);
    oldEl.textContent = String(e.old);
    act.innerHTML = "";
    const strong = document.createElement("b");
    strong.textContent = e.owner + ": ";
    act.append(strong, document.createTextNode(e.action));
  }));
}

/* ---- pipeline diagrams ---- */
$$("[data-flow]").forEach((flow) => {
  const name = flow.querySelector<HTMLElement>("[data-flow-name]")!;
  const detail = flow.querySelector<HTMLElement>("[data-flow-detail]")!;
  const panel = name.parentElement!;
  const idx = flow.querySelector<HTMLElement>("[data-flow-idx]");
  const buttons = $$<HTMLButtonElement>("button[data-name]", flow);
  const total = String(buttons.length).padStart(2, "0");
  const select = (b: HTMLButtonElement) => {
    if (b.getAttribute("aria-pressed") === "true") return;
    const at = buttons.indexOf(b);
    buttons.forEach((x, i) => { x.setAttribute("aria-pressed", String(x === b)); x.dataset.done = String(i < at); });
    flow.style.setProperty("--progress", String(at / buttons.length));
    if (idx) idx.textContent = `${b.dataset.step} / ${total}`;
    name.textContent = b.dataset.name!;
    detail.textContent = b.dataset.detail!;
    panel.classList.remove("is-swap");
    void panel.offsetWidth;
    panel.classList.add("is-swap");
  };
  buttons.forEach((b) => {
    b.addEventListener("click", () => select(b));
    if (finePointer) b.addEventListener("mouseenter", () => select(b));
  });
});

/* ---- chart lightbox ---- */
const zooms = $$<HTMLButtonElement>("[data-zoom]");
if (zooms.length) {
  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<div class="lightbox__frame"><img alt="" /></div><div class="lightbox__bar"><span></span><button type="button" class="btn btn--sm">Close <kbd>Esc</kbd></button></div>';
  document.body.append(dlg);
  const img = dlg.querySelector("img")!;
  const cap = dlg.querySelector("span")!;
  dlg.querySelector("button")!.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  zooms.forEach((z) => z.addEventListener("click", () => {
    img.src = z.dataset.zoom!;
    img.alt = z.dataset.alt || "";
    cap.textContent = z.dataset.alt || "";
    dlg.showModal();
  }));
}

/* ---- table of contents highlight ---- */
const tocLinks = $$<HTMLAnchorElement>("[data-toc] a");
if (tocLinks.length && "IntersectionObserver" in window) {
  const map = new Map(tocLinks.map((a) => [a.hash.slice(1), a]));
  const tio = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) {
      tocLinks.forEach((a) => a.classList.remove("is-active"));
      map.get(en.target.id)?.classList.add("is-active");
    }
  }, { rootMargin: "-20% 0px -70% 0px" });
  map.forEach((_, id) => { const h = document.getElementById(id); if (h) tio.observe(h); });
}

/* ---- copy email ---- */
$$<HTMLButtonElement>("[data-copy]").forEach((b) => {
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      const label = b.querySelector("[data-copy-label]");
      const old = label?.textContent;
      b.dataset.copied = "true";
      if (label) label.textContent = "Copied. Talk soon";
      setTimeout(() => { b.dataset.copied = "false"; if (label && old) label.textContent = old; }, 2200);
    } catch { window.location.href = "mailto:" + b.dataset.copy; }
  });
});
