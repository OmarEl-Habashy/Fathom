import { store as S, questions } from "./data.js";
import { Scene } from "./scenes.js";
import * as builder from "./builder.js";
import * as dev from "./dev.js";

const MODES = { builder: { ...builder, first: "home", phone: ["home", "live", "report"] }, dev: { ...dev, first: "overview", phone: ["overview", "finding", "fix"] } };
const stage = document.getElementById("stage"), toast = document.getElementById("toast"), shell = document.getElementById("shell");
const ui = { mode: "builder", size: "web" };
let frames = [], tt;

class Frame {
  constructor(screen) { this.el = document.createElement("div"); this.el.className = `app ${ui.mode}`; this.scenes = new Map(); this.go(screen); }
  go(screen) { this.screen = screen; this.render(true); this.el.scrollTop = 0; }
  render(enter = false) {
    const M = MODES[ui.mode], keep = this.el.scrollTop, act = document.activeElement, sel = this.el.contains(act) && act.dataset ? Object.entries(act.dataset)[0] : null;
    this.el.innerHTML = `<header class="bar"><span class="logo"><i></i>Fathom</span><nav aria-label="Fathom">${M.nav.map(([k, t]) => `<button data-go="${k}" ${k === this.screen ? 'aria-current="page"' : ""}>${t}</button>`).join("")}</nav></header><main class="${enter ? "enter" : ""}">${M.views[this.screen]()}</main>`;
    for (const p of this.el.querySelectorAll("i[data-scene]")) {
      const d = p.dataset; let s = this.scenes.get(d.scene);
      if (!s) this.scenes.set(d.scene, (s = new Scene(d.kind, +d.w, +d.h, { label: d.label, boat: d.boat ? +d.boat : 0.5, phase: +d.phase || 0 })));
      else if (s.world.kind !== d.kind) { s.set(d.kind, { party: d.kind === "clear" }); s.canvas.setAttribute("aria-label", d.label); }
      p.replaceWith(s.canvas);
    }
    this.el.scrollTop = keep;
    if (sel) { const k = sel[0].replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()); this.el.querySelector(`[data-${k}="${CSS.escape(sel[1])}"]`)?.focus({ preventScroll: true }); }
  }
}
const all = () => frames.forEach((f) => f.render());
const say = (t) => { toast.textContent = t; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 3200); };

function build(screen) {
  const M = MODES[ui.mode], wide = innerWidth > 900;
  document.body.dataset.mode = ui.mode; document.body.dataset.size = ui.size;
  const first = M.views[screen] ? screen : M.first;
  const list = ui.size === "web" ? [first] : wide ? M.phone : [first];
  frames = list.map((s) => new Frame(s)); stage.replaceChildren(...frames.map((f) => f.el));
  for (const b of shell.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.mode === ui.mode || b.dataset.size === ui.size));
  mark(first);
}
function mark(s) { const h = `#${ui.mode}-${s}${ui.size === "phone" ? "-phone" : ""}`; if (location.hash !== h) history.replaceState(null, "", h); }
function route() { const m = /^#(builder|dev)-([a-z]+)(-phone)?$/.exec(location.hash); if (m) { ui.mode = m[1]; ui.size = m[3] ? "phone" : "web"; } build(m?.[2]); }

shell.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.mode) ui.mode = b.dataset.mode; if (b.dataset.size) ui.size = b.dataset.size; if ("reset" in b.dataset) { Object.assign(S, { answers: {}, q: 0, facts: {}, rules: {}, pr: "open", tab: {}, frame: { orders: 2, paid: 2 }, status: { orders: "open", paid: "open" }, evidence: "Trace" }); say("Demo reset"); } build(b.dataset.mode ? null : frames[0]?.screen); });

const recheck = (id, ms, done) => { S.status[id] = "checking"; all(); setTimeout(() => { if (S.status[id] !== "checking") return; S.status[id] = "fixed"; all(); say(done); }, ms); };
stage.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset, f = frames.find((x) => x.el.contains(b));
  if (d.toast) return say(d.toast);
  if (d.go) { f.go(d.go); if (ui.size === "web") { mark(d.go); scrollTo(0, 0); } return; }
  if (d.ans) { S.answers[S.q] = d.ans; S.q++; return all(); }
  if (d.fact) { const [i, v] = d.fact.split(":"); S.facts[i] = v; all(); return say(v === "ok" ? "Saved. We’ll test for this." : "Removed. We won’t test for this."); }
  if (d.frame) { const [id, k] = d.frame.split(":"); S.frame[id] = +k; return all(); }
  if (d.tool) { S.tab.tool = d.tool; return all(); }
  if (d.copy) { const t = b.closest(".fix").querySelector("pre").textContent; const ok = () => { S.status[d.copy] = "copied"; all(); say(`Copied. Paste it into ${S.tab.tool ?? "Lovable"}.`); }; const no = () => { S.status[d.copy] = "copied"; all(); say("Select the text and copy it by hand."); }; return void (navigator.clipboard?.writeText(t).then(ok, no) ?? no()); }
  if (d.check) return recheck(d.check, 2800, "Fixed. It passed 3 out of 3 times.");
  if (d.find) { S.tab.finding = d.find; return all(); }
  if (d.ev) { S.evidence = d.ev; return all(); }
  if (d.send) return recheck(d.send, 3200, "New commit received. Re-tested 3 of 3.");
  if (d.pr) { S.pr = "sent" + d.pr; return all(); }
  if (d.rule) { const [i, v] = d.rule.split(":"); S.rules[i] = S.rules[i] === v ? undefined : v; return all(); }
});
stage.addEventListener("change", (e) => { if ("agent" in e.target.dataset) S.agent = e.target.value; });
stage.addEventListener("submit", (e) => { e.preventDefault(); const v = e.target.querySelector("input").value.trim(); say(v ? `In the real product, a check of ${v} starts here.` : "Paste your app’s link first."); });
addEventListener("hashchange", route);
let w = innerWidth > 900; addEventListener("resize", () => { const n = innerWidth > 900; if (n !== w) { w = n; if (ui.size === "phone") build(frames[0].screen); } });
window.fathom = { S, all, questions }; // for screenshots
route();
