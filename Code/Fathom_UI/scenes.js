// Pixel scenes for the vibe-coder view. Weather and sea life: pixelfx (MIT). Sky, sea, boat and diver: drawn here.
import { createFrame, clearFrame, createFx, composite } from "./vendor/pixelfx/core/index.js";
import * as stormCloud from "./vendor/pixelfx/fx/lightning/storm-cloud.js";
import * as rain from "./vendor/pixelfx/fx/weather/rain.js";
import * as fog from "./vendor/pixelfx/fx/weather/fog.js";
import * as bird from "./vendor/pixelfx/fx/critters/bird.js";
import * as fish from "./vendor/pixelfx/fx/critters/fish-school.js";
import * as jelly from "./vendor/pixelfx/fx/critters/jellyfish.js";
import * as confetti from "./vendor/pixelfx/fx/ui/confetti.js";

const c = (h) => { const n = parseInt(h.slice(1), 16); return 0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16); };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dither = (x, y) => (BAYER[(x & 3) + (y & 3) * 4] + 0.5) / 16;
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- sprites -------------------------------------------------------------------------------------------------
function sprite(w, h, paint) {
  const d = new Uint32Array(w * h);
  paint((x, y, ww, hh, col) => { const v = c(col); for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (i >= 0 && j >= 0 && i < w && j < h) d[j * w + i] = v; });
  return { w, h, d };
}
const INK = "#14202b";
const BOAT = sprite(66, 38, (r) => {
  // hull
  for (let i = 0; i < 11; i++) { const l = 2 + Math.floor(i * 0.7), e = 63 - Math.floor(i * 0.9); r(l, 25 + i, e - l, 1, INK); r(l + 1, 25 + i, e - l - 2, 1, i < 3 ? "#ffd400" : i < 7 ? "#c8313f" : "#93202f"); }
  r(2, 24, 62, 1, INK); r(60, 21, 4, 3, INK); r(61, 22, 2, 2, "#ffd400");
  for (let x = 14; x < 50; x += 7) { r(x, 30, 3, 3, INK); r(x + 1, 31, 1, 1, "#ffe98a"); }
  // cabin
  r(6, 11, 17, 13, INK); r(7, 12, 15, 12, "#ffffff"); r(7, 20, 15, 4, "#d5e2ea"); r(5, 10, 19, 2, INK); r(6, 10, 17, 1, "#c8313f");
  r(9, 14, 5, 4, INK); r(10, 15, 3, 2, "#7cc8ee"); r(16, 14, 5, 4, INK); r(17, 15, 3, 2, "#7cc8ee");
  // funnel
  r(11, 2, 7, 8, INK); r(12, 3, 5, 7, "#ffd400"); r(12, 5, 5, 2, INK);
  // cargo: the app
  const box = (x, y, w, h, a, b) => { r(x, y, w, h, INK); r(x + 1, y + 1, w - 2, h - 2, a); r(x + 1, y + h - 3, w - 2, 2, b); for (let i = x + 3; i < x + w - 2; i += 3) r(i, y + 2, 1, h - 5, b); };
  box(26, 15, 15, 9, "#4f9fd1", "#2f7cae"); box(41, 15, 15, 9, "#ef8b3a", "#c76a1f"); box(33, 6, 15, 9, "#5bb06a", "#3b8a4b");
  r(58, 8, 1, 16, INK); r(52, 8, 6, 4, "#ffd400"); r(52, 8, 7, 1, INK); r(52, 12, 7, 1, INK); r(52, 8, 1, 5, INK);
});
const DIVER = sprite(26, 24, (r) => {
  r(8, 1, 13, 12, INK); r(7, 3, 15, 8, INK); r(9, 2, 11, 10, "#ffd400"); r(8, 4, 13, 6, "#ffd400"); r(9, 9, 11, 3, "#d8a900");
  r(13, 4, 8, 6, INK); r(14, 5, 6, 4, "#bfe9f7"); r(15, 5, 2, 2, "#ffffff");
  r(6, 13, 14, 8, INK); r(7, 13, 12, 7, "#e4603a"); r(7, 17, 12, 3, "#b94423"); r(9, 14, 8, 2, "#ffd400");
  r(3, 12, 5, 9, INK); r(4, 13, 3, 7, "#7f93a1"); r(4, 13, 1, 7, "#b5c5cf");
  r(19, 14, 6, 4, INK); r(20, 15, 4, 2, "#e4603a"); r(6, 20, 5, 4, INK); r(7, 20, 3, 3, "#33485a"); r(14, 20, 5, 4, INK); r(15, 20, 3, 3, "#33485a");
});
function blit(bg, W, H, s, x0, y0, tilt = 0, mask) {
  for (let i = 0; i < s.w; i++) { const dy = Math.round((i - s.w / 2) * tilt); for (let j = 0; j < s.h; j++) { const v = s.d[j * s.w + i]; if (!v) continue; const x = x0 + i, y = y0 + j + dy; if (x >= 0 && y >= 0 && x < W && y < H) { bg[y * W + x] = v; if (mask) mask[y * W + x] = 1; } } }
}
function bands(bg, W, y0, y1, cols) {
  const n = cols.length - 1, C = cols.map(c);
  for (let y = y0; y < y1; y++) { const k = ((y - y0) / Math.max(1, y1 - y0 - 1)) * n, a = Math.min(n - 1, k | 0), f = k - a; for (let x = 0; x < W; x++) bg[y * W + x] = f > dither(x, y) ? C[a + 1] : C[a]; }
}
function disc(bg, W, H, cx, cy, r, col) { const v = c(col); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) { const X = cx + x, Y = cy + y; if (X >= 0 && Y >= 0 && X < W && Y < H) bg[Y * W + X] = v; } }
function cloud(bg, W, H, x, y, s) { for (const [dx, dy, r] of [[-11, 2, 5], [-3, -2, 8], [7, 0, 7], [15, 3, 4]]) disc(bg, W, H, Math.round(x + dx * s), Math.round(y + dy * s), Math.round(r * s), "#ffffff"); const v = c("#d5edf8"); for (let i = -16 * s; i < 19 * s; i++) for (let j = 0; j < 3; j++) { const X = Math.round(x + i), Y = Math.round(y + 5 * s + j); if (X >= 0 && X < W && Y >= 0 && Y < H && bg[Y * W + X] === c("#ffffff")) bg[Y * W + X] = v; } }

const LOOK = {
  storm: { sky: ["#232a45", "#3a4568", "#5d6c93", "#7f8fae"], sea: ["#2d5f7a", "#1f4a63", "#17384d"], crest: "#a9c9d8", amp: 3.2, tilt: 0.12 },
  fog: { sky: ["#93a5b1", "#b3c2cb", "#d0dbe0"], sea: ["#7b98a6", "#648390", "#54727f"], crest: "#d6e3e8", amp: 1, tilt: 0.02 },
  clear: { sky: ["#4bb1e4", "#7cc8ee", "#b4e4f7", "#e2f6fc"], sea: ["#2a97c7", "#1c7dac", "#146691"], crest: "#e6f8ff", amp: 1.4, tilt: 0.035 },
};

class World {
  constructor(kind, w, h, opt = {}) {
    Object.assign(this, { kind, w, h, opt, t: 1.2 });
    this.bg = new Uint32Array(w * h); this.frame = createFrame(w, h); this.out = new Uint8ClampedArray(w * h * 4); this.fx = []; this.mask = new Uint8Array(w * h);
    const sea = (this.sea = Math.round(h * 0.7)), wide = w > 240;
    if (kind === "storm") {
      const cl = { cloud: ["#141827", "#20263c", "#2d3553", "#414c72", "#5a6894", "#7886b4", "#a5b2d6"], rain: ["#5b6d92", "#7f92b8", "#a8badb", "#d5e2f5"] };
      this.fx.push(createFx(stormCloud, { x: Math.round(w * (wide ? 0.72 : 0.7)), y: wide ? 166 : 152, seed: 8, ...cl }));
      if (wide) this.fx.push(createFx(stormCloud, { x: Math.round(w * 0.16), y: 172, seed: 21, ...cl })); this.clouds = this.fx.length;
      this.fx.push(createFx(rain, { x: w / 2, y: h + 14, density: wide ? 0.9 : 0.7, palette: ["#2d5f7a", "#3f7690", "#6b8fae", "#8aa9c6", "#a9c3dc", "#c8dcee", "#e6f1fb", "#ffffff"] }));
    }
    if (kind === "fog") this.fx.push(createFx(fog, { x: w / 2, y: h - 4, palette: ["#8ea2ad", "#9fb1bb", "#b2c1ca", "#c4d1d8", "#d5dfe4", "#e4ebee", "#f1f5f7", "#ffffff"] }));
    if (kind === "clear") { this.birds = [createFx(bird, { x: Math.round(w * 0.2), y: Math.round(h * 0.24) })]; if (wide) this.birds.push(createFx(bird, { x: Math.round(w * 0.82), y: Math.round(h * 0.2), seed: 5, flip: true })); this.fx.push(...this.birds); if (opt.party) this.party(); }
    if (kind === "dive") { const f = (x, y, seed, flip) => createFx(fish, { x, y, seed, flip }); this.fx.push(f(w * 0.3, h * 0.13, 1), f(w * 0.68, h * 0.72, 4, true), createFx(jelly, { x: Math.round(w * 0.24), y: Math.round(h * 0.82) })); this.phase = opt.phase ?? 2; this.dy = null; }
    for (let i = 0; i < 24; i++) for (const f of this.fx) f.update(0.05);
  }
  party() { for (const x of [0.3, 0.7]) { const f = createFx(confetti, { x: Math.round(this.w * x), y: this.sea + 4, seed: 11 + x * 10 }); f.once = true; this.fx.push(f); } }
  step(dt) { this.t += dt; for (const f of this.fx) f.update(dt); this.fx = this.fx.filter((f) => !(f.once && f.done())); }
  paint() {
    const { bg, w, h, t, sea, kind } = this;
    if (kind === "dive") this.paintDive();
    else {
      const L = LOOK[kind], C = L.sea.map(c), crest = c(L.crest);
      bands(bg, w, 0, sea, L.sky);
      if (kind === "clear") { disc(bg, w, h, Math.round(w * 0.66), Math.round(h * 0.2), Math.max(7, Math.round(h * 0.09)), "#fff3b0"); disc(bg, w, h, Math.round(w * 0.66), Math.round(h * 0.2), Math.max(5, Math.round(h * 0.07)), "#ffd400"); const s = h / 110; for (const [x, y, k, v] of [[0.1, 0.42, 0.9, 3], [0.46, 0.2, 0.7, 2], [0.93, 0.46, 1.1, 4]]) cloud(bg, w, h, ((x * w + t * v + 40) % (w + 80)) - 40, y * h, s * k + 0.2); }
      const water = (from) => { for (let x = 0; x < w; x++) { const y0 = Math.round(from + Math.sin(x * 0.07 + t * 1.6) * L.amp + Math.sin(x * 0.19 - t * 2.3) * L.amp * 0.4); for (let y = Math.max(0, y0); y < h; y++) { const d = y - y0; this.mask[y * w + x] = 0; bg[y * w + x] = d === 0 ? crest : C[d < 6 ? 0 : d < 14 ? (dither(x, y) < (d - 6) / 8 ? 1 : 0) : dither(x, y) < (d - 14) / 16 ? 2 : 1]; } } };
      this.mask.fill(0); water(sea - 3);
      const bob = Math.sin(t * 1.6 + 1) * L.amp, tilt = Math.sin(t * 1.3) * L.tilt, bx = Math.round(w * (this.opt.boat ?? 0.5) - 33);
      blit(bg, w, h, BOAT, bx, Math.round(sea - 29 + bob), tilt, this.mask);
      water(sea + 5);
      const g = c(L.crest); for (let i = 0; i < w / 12; i++) { const x = ((i * 53 + t * 9) | 0) % w, y = sea + 12 + ((i * 29) % Math.max(4, h - sea - 14)); for (let k = 0; k < 5; k++) if (x + k < w) bg[y * w + x + k] = g; }
    }
    clearFrame(this.frame); const F = this.frame, cut = (sea + 6) * w;
    this.fx.forEach((f, i) => { f.draw(F); if (kind === "storm" && i === (this.clouds ?? 1) - 1) { F.color.fill(0, cut); F.light.fill(0, cut); } });
    composite(F, this.out, bg, kind === "clear" ? 0.35 : 1);
    // keep the boat readable through rain and fog
    if (kind === "storm" || kind === "fog") { const k = kind === "storm" ? 0.72 : 0.5, o = this.out; for (let i = 0; i < bg.length; i++) if (this.mask[i]) { const v = bg[i], j = i * 4; o[j] += ((v & 255) - o[j]) * k; o[j + 1] += (((v >> 8) & 255) - o[j + 1]) * k; o[j + 2] += (((v >> 16) & 255) - o[j + 2]) * k; } }
    return this.out;
  }
  paintDive() {
    const { bg, w, h, t } = this;
    bands(bg, w, 0, h, ["#5cc3e6", "#2a97c7", "#1c7dac", "#146691", "#0f4f74", "#0b3a58"]);
    for (let x = 0; x < w; x++) { const y0 = 7 + Math.round(Math.sin(x * 0.12 + t * 1.8) * 1.6); for (let y = 0; y < y0; y++) bg[y * w + x] = c("#d9f3fb"); bg[y0 * w + x] = c("#ffffff"); }
    const lit = c("#7fd6f0"); for (let i = 1; i < 5; i++) { const y = Math.round((h * i) / 5); for (let x = 0; x < w; x += 6) { bg[y * w + x] = lit; bg[y * w + x + 1] = lit; } }
    for (let i = 0; i < 22; i++) { const s = (i * 37) % 97, y = h - ((t * (9 + (s % 7)) + s * 9) % h), x = Math.round((s * 13) % w + Math.sin(t * 2 + i) * 2); const r = s % 3; const v = c("#c9eef9"); if (y > 9) for (const [a, b] of r ? [[0, -r], [r, 0], [0, r], [-r, 0]] : [[0, 0]]) { const X = x + a, Y = Math.round(y) + b; if (X >= 0 && X < w && Y >= 0 && Y < h) bg[Y * w + X] = v; } }
    for (let x = 0; x < w; x++) { const y0 = h - 7 - Math.round(Math.sin(x * 0.09) * 2 + Math.sin(x * 0.31)); for (let y = y0; y < h; y++) bg[y * w + x] = c(y === y0 ? "#f0dca2" : "#cdb06a"); }
    const goal = (h * (this.phase + 0.5)) / 5; this.dy = this.dy === null ? goal : this.dy + (goal - this.dy) * 0.06;
    const dx = Math.round(w * 0.58), y = Math.round(this.dy - 12 + Math.sin(t * 2) * 1.6), rope = c(INK);
    for (let j = 9; j < y + 2; j++) bg[j * w + Math.min(w - 1, dx + 14 + Math.round(Math.sin(j * 0.09 + t) * 1.5))] = rope;
    blit(bg, w, h, DIVER, dx, y);
  }
}

const scenes = new Set();
export class Scene {
  constructor(kind, w, h, opt) {
    const cv = (this.canvas = document.createElement("canvas")); cv.width = w; cv.height = h; cv.className = "scene"; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", opt?.label ?? "");
    this.ctx = cv.getContext("2d"); this.world = new World(kind, w, h, opt); this.opt = opt; this.old = null; this.mix = 1; this.draw(); scenes.add(this);
  }
  set(kind, opt = {}) { if (kind === this.world.kind) return; this.old = this.world; this.mix = calm ? 1 : 0; this.world = new World(kind, this.world.w, this.world.h, { ...this.opt, ...opt }); if (calm) this.draw(); }
  step(dt) { this.world.step(dt); if (this.mix < 1) { this.old.step(dt); this.mix = Math.min(1, this.mix + dt / 1.4); } this.draw(); }
  draw() {
    const { w, h } = this.world, px = this.world.paint();
    if (this.mix < 1 && this.old) { const o = this.old.paint(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (dither(x >> 1, y >> 1) > this.mix) { const i = (y * w + x) * 4; px[i] = o[i]; px[i + 1] = o[i + 1]; px[i + 2] = o[i + 2]; } }
    this.ctx.putImageData(new ImageData(px, w, h), 0, 0);
  }
}
let last = 0;
function loop(now) { requestAnimationFrame(loop); if (now - last < 55 || document.hidden) return; const dt = Math.min(0.1, (now - last) / 1000); last = now; for (const s of scenes) { if (!s.canvas.isConnected) { if ((s.gone = (s.gone ?? 0) + 1) > 40) scenes.delete(s); continue; } s.gone = 0; const r = s.canvas.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight && r.width) s.step(dt); } }
if (!calm) requestAnimationFrame(loop);
