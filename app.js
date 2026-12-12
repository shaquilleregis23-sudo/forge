/* FORGE — progressive overload tracker, nutrition & hydration for the bulk.
   All data lives on-device in localStorage. */
"use strict";

// ═════════════ Icons ═════════════
const I = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2.5zM19 19v2H6"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-7 0-3-1.6-5.4-3.5-7.5-.6 2-1.7 3-3 3.5C12.8 7.5 11 4.5 8.5 2 8.6 5.3 5 8.4 5 14.5 5 19 8 22 12 22z"/>',
  chart: '<path d="M3 3v18h18M7 15l4-4 3 3 6-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5 10 17.5 19.5 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  drop: '<path d="M12 2.7s-6.5 7-6.5 12A6.5 6.5 0 0 0 12 21.2a6.5 6.5 0 0 0 6.5-6.5c0-5-6.5-12-6.5-12z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  chevL: '<path d="m15 6-6 6 6 6"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  down: '<path d="M12 5v14M5 12l7 7 7-7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  scale: '<path d="M4 5h16v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM9 9a4 4 0 0 1 6 0l-2 3h-2z"/>',
  alert: '<path d="M12 3 2 20h20zM12 10v4M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  pause: '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>',
};
const barcodeIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7V4h3M18 4h3v3M21 17v3h-3M6 20H3v-3M7 8v8M10 8v8M13 8v8M17 8v8"/></svg>`;
const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

// ═════════════ Utils ═════════════
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 10);
const dkey = (d = new Date()) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const addDays = (k, n) => { const d = new Date(k + "T12:00:00"); d.setDate(d.getDate() + n); return dkey(d); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sum = (a) => a.reduce((x, y) => x + y, 0);
const EX = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));
const fmtDate = (t) => new Date(t).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
const dur = (ms) => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`; };

// ═════════════ State ═════════════
const KEY = "forge.v1";
const blank = () => ({
  v: 1, profile: null, favorites: ["bench", "squat", "deadlift", "ohp", "pullup", "bbrow"],
  routines: [], sessions: [], active: null, food: {}, water: {}, weights: [], customFoods: [],
  calAdjust: 0, lastAdjust: null, ai: { key: "", log: [] }, rest: null,
});
let S;
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = blank(); }
// Saved twice: localStorage (fast) plus an IndexedDB mirror (see extras.js) that restores it if Safari ever clears localStorage.
const save = () => {
  const j = JSON.stringify(S);
  try { localStorage.setItem(KEY, j); } catch { toast("Couldn't save. Is this a Private tab?"); }
  window.mirrorState?.(j);
};

// ═════════════ Units ═════════════
const U = () => S.profile?.units || "lb";
const LB = 2.20462;
const toD = (lb) => (U() === "kg" ? lb / LB : lb);
const fromD = (v) => (U() === "kg" ? v * LB : v);
const r05 = (x) => Math.round(x * 2) / 2;
const fw = (lb) => (lb == null || lb === "" ? "—" : `${+r05(toD(lb)).toFixed(1).replace(/\.0$/, "")}`);
const fwu = (lb) => `${fw(lb)} ${U()}`;
const roundPlate = (lb) => { // round to loadable increments in the user's unit
  const step = U() === "kg" ? 1.25 : 2.5;
  return fromD(Math.round(toD(lb) / step) * step);
};

// ═════════════ Nutrition targets ═════════════
const ACT = [
  { v: 1.2, l: "Desk job, little activity" },
  { v: 1.375, l: "Light — training 2–3x / week" },
  { v: 1.55, l: "Moderate — training 3–5x / week" },
  { v: 1.725, l: "Very active — 6x / week or physical job" },
  { v: 1.9, l: "Athlete — 2-a-days or heavy labor" },
];
const PACE = {
  lean: { l: "Lean bulk", s: 250, lo: 0.25, hi: 0.5, d: "+250 kcal · ~0.25–0.5 lb/week · minimal fat gain" },
  steady: { l: "Steady bulk", s: 400, lo: 0.5, hi: 0.75, d: "+400 kcal · ~0.5–0.75 lb/week · recommended" },
  fast: { l: "Aggressive bulk", s: 600, lo: 0.75, hi: 1.0, d: "+600 kcal · ~0.75–1 lb/week · for hard-gainers" },
};
function curWeight() { return S.weights.length ? S.weights[S.weights.length - 1].lb : S.profile.weightLb; }
function targets() {
  const p = S.profile, lb = curWeight(), kg = lb / LB, cm = p.heightIn * 2.54;
  const bmr = 10 * kg + 6.25 * cm - 5 * p.age + (p.sex === "m" ? 5 : -161);
  const tdee = bmr * p.activity;
  const kcal = Math.round((tdee + PACE[p.pace].s + (S.calAdjust || 0)) / 50) * 50;
  const protein = Math.round(lb * 0.9);
  const fat = Math.round((kcal * 0.25) / 9);
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  const trained = S.sessions.some((s) => dkey(s.end) === dkey());
  const water = Math.max(80, Math.round(lb * 0.55)) + (trained ? 16 : 0);
  return { kcal, protein, fat, carbs, water, tdee: Math.round(tdee) };
}
const dayFood = (k = dkey()) => S.food[k] || [];
const dayTotals = (k = dkey()) => {
  const f = dayFood(k);
  return { kcal: sum(f.map((x) => x.kcal)), p: sum(f.map((x) => x.p)), c: sum(f.map((x) => x.c)), f: sum(f.map((x) => x.f)) };
};
const waterOz = (k = dkey()) => S.water[k] || 0;
const wUnit = () => (U() === "kg" ? "ml" : "oz");
const fwater = (oz) => (U() === "kg" ? Math.round(oz * 29.57) : Math.round(oz));

// Weight-gain rate (lb/week) via linear regression on last 21 days
function gainRate() {
  const cutoff = Date.now() - 21 * 864e5;
  const pts = S.weights.filter((w) => new Date(w.d + "T12:00:00") >= cutoff);
  if (pts.length < 4) return null;
  const xs = pts.map((w) => new Date(w.d + "T12:00:00").getTime() / 864e5), ys = pts.map((w) => w.lb);
  const span = xs[xs.length - 1] - xs[0];
  if (span < 7) return null;
  const mx = sum(xs) / xs.length, my = sum(ys) / ys.length;
  const slope = sum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / sum(xs.map((x) => (x - mx) ** 2));
  return { perWeek: slope * 7, span };
}
function calorieAdvice() {
  const g = gainRate();
  if (!g) return null;
  const p = PACE[S.profile.pace];
  if (S.lastAdjust && Date.now() - S.lastAdjust < 10 * 864e5) return null;
  if (g.perWeek < p.lo) return { delta: g.perWeek < p.lo - 0.25 ? 200 : 150, g, msg: `You're gaining ${g.perWeek.toFixed(2)} lb/week — below your ${p.l.toLowerCase()} target (${p.lo}–${p.hi}).` };
  if (g.perWeek > p.hi + 0.15) return { delta: -100, g, msg: `You're gaining ${g.perWeek.toFixed(2)} lb/week — faster than ${p.hi} lb/week means extra fat.` };
  return null;
}

// ═════════════ Progressive overload engine ═════════════
const e1rm = (w, r) => (r <= 0 ? 0 : r === 1 ? w : w * (1 + r / 30));
function incFor(ex) {
  const ov = S.exSet?.[ex.id]?.inc;
  if (ov) return r05(toD(ov));
  const lower = ex.primary.some((m) => ["quads", "glutes", "hams"].includes(m));
  const kg = U() === "kg";
  if (ex.equip === "Dumbbell" || ex.equip === "Kettlebell") return kg ? 2 : 5;
  if (ex.kind === "compound" && lower) return kg ? 5 : 10;
  if (ex.kind === "compound") return kg ? 2.5 : 5;
  if (lower || ex.primary.includes("calves")) return kg ? 5 : 10;
  return kg ? 2.5 : 5;
}
function history(exId, limit = 6, excludeId) {
  const out = [];
  for (let i = S.sessions.length - 1; i >= 0 && out.length < limit; i--) {
    const s = S.sessions[i];
    if (s.id === excludeId) continue;
    const e = s.entries.find((e) => e.exId === exId);
    if (!e) continue;
    const sets = e.sets.filter((x) => x.done && x.r > 0 && !x.warm);
    if (sets.length) out.push({ t: s.end, sets, cfg: e.cfg });
  }
  return out;
}
const bestSet = (sets) => sets.reduce((b, s) => (e1rm(s.w || 0, s.r) > e1rm(b.w || 0, b.r) ? s : b), sets[0]);
const sessionE1 = (sets) => Math.max(...sets.map((s) => e1rm(s.w || 0, s.r)));

function suggest(exId, cfg) {
  const ex = EX[exId], h = history(exId, 4);
  const incD = incFor(ex), inc = fromD(incD);
  const bw = ex.equip === "Bodyweight";
  if (!h.length) {
    return { type: "new", w: null, reps: Array(cfg.sets).fill(cfg.repMin), title: "Calibration day",
      msg: bw ? `Do clean reps in the ${cfg.repMin}–${cfg.repMax} range. Log 0 for weight (or added weight).` : `Pick a weight you can lift for about ${cfg.repMax - 2} reps with 2 reps left in the tank. The coach dials in from there.` };
  }
  const last = h[0].sets;
  const topW = Math.max(...last.map((s) => s.w || 0));
  const working = last.filter((s) => (s.w || 0) === topW);
  const enough = working.length >= Math.min(cfg.sets, last.length);
  const allTop = enough && working.every((s) => s.r >= cfg.repMax);
  const anyFail = working.some((s) => s.r < cfg.repMin);
  const rpes = working.map((s) => +s.rpe).filter(Boolean);
  const maxRpe = rpes.length ? Math.max(...rpes) : null;
  let fails = 0;
  for (const x of h) {
    const tw = Math.max(...x.sets.map((s) => s.w || 0));
    if (tw >= topW && x.sets.filter((s) => (s.w || 0) === tw).some((s) => s.r < cfg.repMin)) fails++; else break;
  }
  // plateau: last 3 sessions' best e1RM didn't beat the one before
  let plateau = false;
  if (h.length >= 4 && !bw) {
    const recent = Math.max(...h.slice(0, 3).map((x) => sessionE1(x.sets)));
    const topOf = (x) => Math.max(...x.sets.map((q) => q.w || 0));
    plateau = recent <= sessionE1(h[3].sets) * 1.005 && topOf(h[0]) <= topOf(h[3]);
  }
  const trend = h.length >= 2 ? sessionE1(h[0].sets) - sessionE1(h[1].sets) : 0;
  let r;
  if (allTop && maxRpe >= 10) {
    r = { type: "consolidate", w: topW, reps: Array(cfg.sets).fill(cfg.repMax), title: "Own this weight",
      msg: `You hit ${cfg.repMax} reps but it was an all-out grind (RPE 10). Repeat ${fwu(topW)} once more — when it moves faster, you add weight.` };
  } else if (allTop) {
    const nw = bw && topW === 0 ? inc : roundPlate(topW + inc);
    r = { type: "increase", w: nw, reps: Array(cfg.sets).fill(cfg.repMin), title: `Add ${incD} ${U()} today`,
      msg: bw && topW === 0
        ? `You hit ${cfg.repMax}+ reps on every set. Add ${incD} ${U()} (belt, vest or dumbbell) and drop back to ${cfg.repMin} reps.`
        : `You hit ${cfg.repMax}+ reps on every set at ${fwu(topW)}. Go to <b>${fwu(nw)}</b> — expect around ${cfg.repMin} reps and build back up.` };
  } else if (fails >= 2 && topW > 0) {
    const nw = roundPlate(topW * 0.9);
    r = { type: "deload", w: nw, reps: Array(cfg.sets).fill(cfg.repMax - 1), title: "Smart deload",
      msg: `Below ${cfg.repMin} reps two sessions running. Drop 10% to <b>${fwu(nw)}</b>, hit crisp reps, and you'll pass your old mark in 2–3 weeks. Check sleep and calories too.` };
  } else if (anyFail) {
    r = { type: "hold", w: topW, reps: Array(cfg.sets).fill(cfg.repMin), title: "Hold the weight",
      msg: `A set fell under ${cfg.repMin} reps. Stay at ${fwu(topW)} and get ${cfg.repMin}+ on every set before moving up.` };
  } else {
    const reps = Array.from({ length: cfg.sets }, (_, i) => Math.min(cfg.repMax, (working[i]?.r ?? working[working.length - 1].r) + 1));
    r = { type: "reps", w: topW, reps, title: "Beat last time",
      msg: `Same weight (${fwu(topW)}), one more rep per set: aim for <b>${reps.join(" / ")}</b>. At ${cfg.repMax} on every set, you add weight.` };
  }
  if (plateau && r.type !== "deload") r.msg += ` <br><span class="dim">Plateau detected: no strength gain in 3 sessions. Try more food and sleep, or a lighter week.</span>`;
  r.trend = trend; r.last = last; r.inc = incD;
  return r;
}

// ═════════════ Stick-figure form demos ═════════════
const ST = { hd: [100, 38], sh: [100, 60], el: [100, 89], ha: [101, 116], hp: [100, 118], kn: [101, 150], an: [100, 182], to: [114, 184] };
const P = (o) => Object.assign({}, ST, o);
const POSES = {
  squat: [P({ hd: [104, 38], el: [84, 72], ha: [92, 60] }), { hd: [116, 82], sh: [102, 100], el: [84, 110], ha: [94, 98], hp: [70, 140], kn: [116, 146], an: [100, 182], to: [114, 184] }],
  hinge: [P({ ha: [103, 117] }), { hd: [146, 86], sh: [130, 96], el: [130, 124], ha: [130, 152], hp: [86, 118], kn: [106, 150], an: [100, 182], to: [114, 184] }],
  hpush: [{ hd: [44, 112], sh: [62, 119], el: [62, 95], ha: [62, 70], hp: [122, 121], kn: [150, 118], an: [160, 170], to: [173, 172] },
          { hd: [44, 112], sh: [62, 119], el: [46, 134], ha: [62, 108], hp: [122, 121], kn: [150, 118], an: [160, 170], to: [173, 172] }],
  fly: [{ hd: [44, 112], sh: [62, 119], el: [62, 95], ha: [62, 70], hp: [122, 121], kn: [150, 118], an: [160, 170], to: [173, 172] },
        { hd: [44, 112], sh: [62, 119], el: [44, 104], ha: [28, 118], hp: [122, 121], kn: [150, 118], an: [160, 170], to: [173, 172] }],
  skull: [{ hd: [44, 112], sh: [62, 119], el: [58, 93], ha: [56, 68], hp: [122, 121], kn: [150, 118], an: [160, 170], to: [173, 172] },
          { hd: [44, 112], sh: [62, 119], el: [58, 93], ha: [36, 104], hp: [122, 121], kn: [150, 118], an: [160, 170], to: [173, 172] }],
  vpush: [P({ el: [86, 80], ha: [98, 62] }), P({ el: [101, 34], ha: [101, 8] })],
  hpull: [{ hd: [144, 80], sh: [128, 90], el: [128, 118], ha: [128, 146], hp: [88, 118], kn: [104, 150], an: [100, 182], to: [114, 184] },
          { hd: [144, 80], sh: [128, 90], el: [104, 98], ha: [122, 118], hp: [88, 118], kn: [104, 150], an: [100, 182], to: [114, 184] }],
  vpull: [{ ha: [100, 14], el: [100, 38], sh: [100, 62], hd: [107, 47], hp: [100, 120], kn: [97, 150], an: [104, 178], to: [116, 180] },
          { ha: [100, 14], el: [83, 30], sh: [100, 36], hd: [108, 10], hp: [100, 94], kn: [97, 124], an: [104, 152], to: [116, 154] }],
  legraise: [{ ha: [100, 14], el: [100, 36], sh: [100, 58], hd: [107, 44], hp: [100, 116], kn: [100, 148], an: [100, 178], to: [112, 180] },
             { ha: [100, 14], el: [100, 36], sh: [100, 58], hd: [107, 44], hp: [104, 112], kn: [134, 100], an: [152, 128], to: [162, 122] }],
  curl: [P({ ha: [103, 117] }), P({ ha: [114, 66] })],
  pushdown: [P({ ha: [120, 70] }), P({ ha: [106, 116] })],
  ohext: [P({ el: [104, 26], ha: [86, 44] }), P({ el: [104, 26], ha: [104, 0] })],
  raise: [P({ ha: [103, 117] }), P({ el: [126, 62], ha: [152, 60] })],
  shrug: [P({ ha: [103, 117] }), P({ sh: [100, 51], hd: [100, 34], el: [100, 80], ha: [103, 107] })],
  lunge: [{ hd: [100, 38], sh: [100, 60], el: [100, 89], ha: [101, 116], hp: [100, 118], kn: [118, 148], an: [128, 182], to: [142, 184], kn2: [86, 150], an2: [64, 178], to2: [58, 184] },
          { hd: [100, 64], sh: [100, 86], el: [100, 114], ha: [101, 140], hp: [100, 144], kn: [130, 146], an: [128, 182], to: [142, 184], kn2: [84, 178], an2: [60, 178], to2: [52, 184] }],
  legext: [{ hd: [96, 46], sh: [96, 68], el: [102, 96], ha: [108, 118], hp: [100, 124], kn: [140, 124], an: [140, 168], to: [153, 170] },
           { hd: [96, 46], sh: [96, 68], el: [102, 96], ha: [108, 118], hp: [100, 124], kn: [140, 124], an: [183, 118], to: [190, 106] }],
  legcurl: [{ hd: [40, 122], sh: [60, 127], el: [50, 145], ha: [38, 148], hp: [120, 129], kn: [156, 131], an: [194, 131], to: [200, 122] },
            { hd: [40, 122], sh: [60, 127], el: [50, 145], ha: [38, 148], hp: [120, 129], kn: [156, 131], an: [170, 95], to: [182, 92] }],
  calf: [P({ ha: [103, 117] }), P({ hd: [100, 26], sh: [100, 48], el: [100, 77], ha: [103, 105], hp: [100, 106], kn: [101, 138], an: [102, 170], to: [114, 184] })],
  hipthrust: [{ hd: [44, 112], sh: [60, 124], el: [76, 142], ha: [98, 152], hp: [104, 166], kn: [140, 140], an: [146, 182], to: [160, 184] },
              { hd: [44, 112], sh: [60, 124], el: [78, 128], ha: [102, 126], hp: [104, 124], kn: [144, 124], an: [146, 182], to: [160, 184] }],
  pushup: [{ hd: [42, 118], sh: [58, 126], el: [58, 154], ha: [58, 182], hp: [118, 146], kn: [150, 160], an: [182, 174], to: [190, 184] },
           { hd: [42, 158], sh: [58, 164], el: [84, 154], ha: [58, 182], hp: [118, 170], kn: [150, 175], an: [182, 178], to: [190, 184] }],
  dip: [{ hd: [104, 34], sh: [100, 56], el: [100, 82], ha: [100, 108], hp: [96, 114], kn: [110, 140], an: [96, 160], to: [104, 168] },
        { hd: [110, 62], sh: [104, 84], el: [80, 92], ha: [100, 108], hp: [94, 140], kn: [108, 166], an: [94, 184], to: [102, 190] }],
  crunch: [{ hd: [40, 166], sh: [58, 170], el: [50, 156], ha: [46, 150], hp: [110, 174], kn: [136, 146], an: [160, 178], to: [172, 182] },
           { hd: [76, 128], sh: [80, 146], el: [70, 132], ha: [66, 124], hp: [110, 174], kn: [136, 146], an: [160, 178], to: [172, 182] }],
  ipush: [{ hd: [56, 86], sh: [70, 102], el: [74, 76], ha: [78, 50], hp: [120, 134], kn: [150, 128], an: [156, 172], to: [169, 174] },
          { hd: [56, 86], sh: [70, 102], el: [52, 118], ha: [68, 92], hp: [120, 134], kn: [150, 128], an: [156, 172], to: [169, 174] }],
  legpress: [{ hd: [44, 96], sh: [58, 112], el: [72, 132], ha: [88, 142], hp: [96, 146], kn: [100, 114], an: [126, 108], to: [131, 94] },
             { hd: [44, 96], sh: [58, 112], el: [72, 132], ha: [88, 142], hp: [96, 146], kn: [124, 129], an: [152, 110], to: [158, 98] }],
  rfly: [{ hd: [144, 80], sh: [128, 90], el: [130, 116], ha: [132, 142], hp: [88, 118], kn: [104, 150], an: [100, 182], to: [114, 184] },
         { hd: [144, 80], sh: [128, 90], el: [112, 82], ha: [100, 72], hp: [88, 118], kn: [104, 150], an: [100, 182], to: [114, 184] }],
  uprow: [P({ ha: [103, 117] }), P({ el: [82, 62], ha: [103, 72] })],
  wrist: [{ hd: [96, 46], sh: [96, 68], el: [112, 118], ha: [141, 124], hp: [100, 124], kn: [140, 124], an: [140, 168], to: [153, 170] },
          { hd: [96, 46], sh: [96, 68], el: [112, 118], ha: [141, 108], hp: [100, 124], kn: [140, 124], an: [140, 168], to: [153, 170] }],
  rollout: [{ hd: [84, 106], sh: [96, 118], el: [98, 148], ha: [100, 174], hp: [118, 148], kn: [126, 180], an: [158, 182], to: [166, 178] },
            { hd: [38, 150], sh: [54, 160], el: [32, 168], ha: [10, 174], hp: [104, 164], kn: [126, 180], an: [158, 182], to: [166, 178] }],
  twist: [{ hd: [80, 108], sh: [86, 128], el: [104, 150], ha: [118, 138], hp: [110, 172], kn: [140, 142], an: [168, 158], to: [176, 152] },
          { hd: [78, 106], sh: [84, 128], el: [82, 154], ha: [92, 150], hp: [110, 172], kn: [140, 142], an: [168, 158], to: [176, 152] }],
  pallof: [P({ el: [96, 84], ha: [112, 72] }), P({ el: [126, 66], ha: [152, 66] })],
  plank: [{ hd: [42, 140], sh: [58, 148], el: [58, 176], ha: [80, 180], hp: [120, 155], kn: [150, 165], an: [182, 175], to: [188, 184] },
          { hd: [42, 138], sh: [58, 147], el: [58, 176], ha: [80, 180], hp: [120, 150], kn: [150, 163], an: [182, 175], to: [188, 184] }],
};
const ALIAS = {};
const PROPS = { hpush: "bench", fly: "bench", skull: "bench", legcurl: "bench", hipthrust: "bench2", vpull: "pullbar", legraise: "pullbar", legext: "seat", wrist: "seat", dip: "dipbar", pushdown: "cable", ipush: "incline", legpress: "sled", rollout: "wheel", pallof: "cableSide", uprow: "cableLow", calf: "step" };
const SEG = { chest: "torso", lats: "torso", traps: "torso", lowerback: "torso", abs: "torso", obliques: "torso", delts: "upper", reardelts: "upper", biceps: "upper", triceps: "upper", forearms: "fore", quads: "thigh", hams: "thigh", glutes: "thigh", calves: "shin" };
const poseKey = (p) => (POSES[p] ? p : ALIAS[p] || "curl");
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function tween(A, B, t) {
  const o = {};
  for (const k of ["hd", "sh", "el", "ha", "hp", "kn", "an", "to", "kn2", "an2", "to2"]) {
    const a = A[k] || A[k.replace("2", "")], b = B[k] || B[k.replace("2", "")];
    o[k] = lerp(a, b, t);
  }
  return o;
}
function figureSVG(ex, t = 0, size = "") {
  const pk = poseKey(ex.pattern), [A, B] = POSES[pk], p = tween(A, B, t);
  const hl = new Set(ex.primary.map((m) => SEG[m]));
  const col = (seg) => (hl.has(seg) ? "url(#hl)" : "url(#fg)");
  const L = (a, b, w = 9, c = "url(#fg)") => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const off = (q) => [q[0] - 5, q[1] - 2];
  const prop = PROPS[pk] || (ex.equip === "Cable" ? "cable" : "");
  let back = "", front = "";
  const DK = "#22222C", MD = "#2A2A36";
  if (prop === "bench") back += `<rect x="26" y="127" width="112" height="7" rx="3.5" fill="${MD}"/><rect x="40" y="134" width="6" height="50" fill="${DK}"/><rect x="118" y="134" width="6" height="50" fill="${DK}"/>`;
  if (prop === "bench2") back += `<rect x="20" y="128" width="54" height="8" rx="4" fill="${MD}"/><rect x="40" y="136" width="8" height="48" fill="${DK}"/>`;
  if (prop === "incline") back += `<line x1="50" y1="96" x2="124" y2="142" stroke="${MD}" stroke-width="8" stroke-linecap="round"/><rect x="112" y="140" width="34" height="7" rx="3" fill="${MD}"/><rect x="124" y="146" width="6" height="38" fill="${DK}"/><rect x="62" y="110" width="6" height="74" fill="${DK}"/>`;
  if (prop === "pullbar") back += `<line x1="64" y1="14" x2="136" y2="14" stroke="#4A4A58" stroke-width="5" stroke-linecap="round"/>`;
  if (prop === "seat") back += `<rect x="78" y="128" width="68" height="9" rx="4" fill="${MD}"/><rect x="80" y="62" width="9" height="70" rx="4" fill="${MD}"/><rect x="108" y="137" width="8" height="47" fill="${DK}"/>`;
  if (prop === "sled") back += `<line x1="34" y1="86" x2="66" y2="142" stroke="${MD}" stroke-width="8" stroke-linecap="round"/><line x1="66" y1="146" x2="106" y2="156" stroke="${MD}" stroke-width="8" stroke-linecap="round"/><rect x="80" y="156" width="8" height="28" fill="${DK}"/><line x1="120" y1="184" x2="196" y2="70" stroke="${DK}" stroke-width="4"/>`
    + `<line x1="${p.an[0] + 4}" y1="${p.an[1] + 22}" x2="${p.an[0] + 20}" y2="${p.an[1] - 18}" stroke="#4A4A58" stroke-width="7" stroke-linecap="round"/>`;
  if (prop === "dipbar") back += `<line x1="76" y1="110" x2="128" y2="110" stroke="#4A4A58" stroke-width="5" stroke-linecap="round"/><line x1="122" y1="110" x2="122" y2="184" stroke="#33333F" stroke-width="4"/>`;
  if (prop === "step") back += `<rect x="84" y="184" width="44" height="6" rx="2" fill="${MD}"/>`;
  if (prop === "cable") back += `<line x1="${pk === "pushdown" ? 140 : 190}" y1="${pk === "pushdown" ? 0 : 90}" x2="${p.ha[0]}" y2="${p.ha[1]}" stroke="#5A5A6A" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  if (prop === "cableSide") back += `<rect x="194" y="20" width="8" height="164" rx="3" fill="${DK}"/><line x1="196" y1="70" x2="${p.ha[0]}" y2="${p.ha[1]}" stroke="#5A5A6A" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  if (prop === "cableLow") back += `<line x1="160" y1="182" x2="${p.ha[0]}" y2="${p.ha[1]}" stroke="#5A5A6A" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  if (prop === "wheel") front += `<circle cx="${p.ha[0]}" cy="${p.ha[1] + 2}" r="9" fill="none" stroke="url(#pl)" stroke-width="4"/>`;
  // implement at hands
  if (ex.equip === "Barbell" && pk !== "hipthrust") back += `<circle cx="${p.ha[0]}" cy="${p.ha[1]}" r="17" fill="none" stroke="url(#pl)" stroke-width="6"/><circle cx="${p.ha[0]}" cy="${p.ha[1]}" r="3" fill="#FFB547"/>`;
  if (ex.equip === "Barbell" && pk === "hipthrust") front += `<circle cx="${p.hp[0]}" cy="${p.hp[1] - 14}" r="15" fill="none" stroke="url(#pl)" stroke-width="6"/>`;
  if (ex.equip === "Dumbbell" || ex.equip === "Kettlebell") front += `<rect x="${p.ha[0] - 10}" y="${p.ha[1] - 4}" width="20" height="8" rx="3" fill="#FFB547"/><rect x="${p.ha[0] - 13}" y="${p.ha[1] - 7}" width="6" height="14" rx="2" fill="#FF6B35"/><rect x="${p.ha[0] + 7}" y="${p.ha[1] - 7}" width="6" height="14" rx="2" fill="#FF6B35"/>`;
  if ((ex.equip === "Cable" || ex.equip === "Machine") && prop !== "wheel") front += `<circle cx="${p.ha[0]}" cy="${p.ha[1]}" r="4.5" fill="#FFB547"/>`;
  // far-side limbs for depth
  const FAR = "#34343F";
  const farLeg = p.kn2 && pk === "lunge" ? L(p.hp, p.kn2, 9, FAR) + L(p.kn2, p.an2, 8, FAR) + L(p.an2, p.to2, 6, FAR) : L(off(p.hp), off(p.kn), 9, FAR) + L(off(p.kn), off(p.an), 8, FAR) + L(off(p.an), off(p.to), 6, FAR);
  const farArm = ex.name.startsWith("One-Arm") ? "" : L(off(p.sh), off(p.el), 7, FAR) + L(off(p.el), off(p.ha), 6, FAR);
  const gx = (p.an[0] + p.hp[0]) / 2;
  return `<svg class="figure ${size}" viewBox="0 -12 210 204" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9C9D6"/></linearGradient>
    <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB547"/><stop offset="1" stop-color="#FF6B35"/></linearGradient>
    <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B35"/><stop offset="1" stop-color="#FFB547"/></linearGradient>
    <radialGradient id="gs"><stop offset="0" stop-color="#FF6B35" stop-opacity=".28"/><stop offset="1" stop-color="#FF6B35" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="${gx}" cy="187" rx="58" ry="7" fill="url(#gs)"/>
    <line x1="8" y1="186" x2="202" y2="186" stroke="#26262F" stroke-width="2"/>
    ${back}${farLeg}${farArm}
    ${L(p.hp, p.kn, 10, col("thigh"))}${L(p.kn, p.an, 9, col("shin"))}${L(p.an, p.to, 7)}
    ${L(p.sh, p.hp, 13, col("torso"))}
    ${L(p.sh, p.el, 8, col("upper"))}${L(p.el, p.ha, 7, col("fore"))}
    <circle cx="${p.hd[0]}" cy="${p.hd[1]}" r="11" fill="url(#fg)"/>
    ${front}
  </svg>`;
}
// animate every [data-anim] figure on screen
let animRAF = null;
function startAnim() {
  cancelAnimationFrame(animRAF);
  const t0 = performance.now();
  const loop = (now) => {
    const els = $$("[data-anim]");
    if (!els.length) return;
    const ph = ((now - t0) % 2800) / 2800;
    // hold at each end, ease in between
    const raw = ph < 0.15 ? 0 : ph < 0.5 ? (ph - 0.15) / 0.35 : ph < 0.65 ? 1 : 1 - (ph - 0.65) / 0.35;
    const t = 0.5 - Math.cos(Math.PI * raw) / 2;
    for (const el of els) el.innerHTML = figureSVG(EX[el.dataset.anim], t, el.dataset.size || "");
    animRAF = requestAnimationFrame(loop);
  };
  animRAF = requestAnimationFrame(loop);
}

// muscle map (stylised front/back)
const MAP = {
  front: [["delts", "ellipse", 30, 34, 9, 8], ["delts", "ellipse", 70, 34, 9, 8], ["chest", "ellipse", 41, 42, 10, 8], ["chest", "ellipse", 59, 42, 10, 8],
    ["biceps", "ellipse", 24, 54, 5.5, 10], ["biceps", "ellipse", 76, 54, 5.5, 10], ["forearms", "ellipse", 20, 76, 5, 11], ["forearms", "ellipse", 80, 76, 5, 11],
    ["abs", "rect", 42, 52, 16, 30], ["obliques", "ellipse", 37, 66, 4, 11], ["obliques", "ellipse", 63, 66, 4, 11],
    ["quads", "ellipse", 40, 108, 9, 21], ["quads", "ellipse", 60, 108, 9, 21], ["calves", "ellipse", 40, 150, 6, 14], ["calves", "ellipse", 60, 150, 6, 14]],
  back: [["traps", "ellipse", 50, 30, 15, 7], ["reardelts", "ellipse", 30, 35, 8, 7], ["reardelts", "ellipse", 70, 35, 8, 7], ["lats", "ellipse", 38, 52, 9, 14], ["lats", "ellipse", 62, 52, 9, 14],
    ["triceps", "ellipse", 24, 54, 5.5, 10], ["triceps", "ellipse", 76, 54, 5.5, 10], ["forearms", "ellipse", 20, 76, 5, 11], ["forearms", "ellipse", 80, 76, 5, 11],
    ["lowerback", "rect", 43, 64, 14, 14], ["glutes", "ellipse", 41, 88, 10, 9], ["glutes", "ellipse", 59, 88, 10, 9],
    ["hams", "ellipse", 40, 114, 8.5, 17], ["hams", "ellipse", 60, 114, 8.5, 17], ["calves", "ellipse", 40, 150, 6.5, 14], ["calves", "ellipse", 60, 150, 6.5, 14]],
};
function muscleSVG(side, prim, sec) {
  const col = (m) => (prim.includes(m) ? "url(#mp)" : sec.includes(m) ? "rgba(255,181,71,.38)" : "#22222C");
  const shapes = MAP[side].map(([m, t, x, y, a, b]) => t === "rect" ? `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="5" fill="${col(m)}"/>` : `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${col(m)}"/>`).join("");
  return `<svg viewBox="0 0 100 172"><defs><linearGradient id="mp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB547"/><stop offset="1" stop-color="#FF6B35"/></linearGradient></defs>
    <circle cx="50" cy="13" r="9" fill="#2A2A36"/><rect x="45" y="20" width="10" height="7" fill="#2A2A36"/>
    <path d="M24 28 Q50 22 76 28 L84 92 L74 94 L70 64 L66 96 L72 168 L54 168 L50 104 L46 168 L28 168 L34 96 L30 64 L26 94 L16 92 Z" fill="#17171E"/>
    ${shapes}<text x="50" y="171" text-anchor="middle" font-size="7" fill="#5E5E6A" font-weight="700" letter-spacing="1">${side.toUpperCase()}</text></svg>`;
}

// ═════════════ Small render helpers ═════════════
function ring(pct, c1, c2, size = 92, sw = 10, id = uid()) {
  const r = (size - sw) / 2, C = 2 * Math.PI * r, off = C * (1 - clamp(pct, 0, 1));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
    <defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="${sw}"/>
    <circle class="prog" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#g${id})" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}"/></svg>`;
}
function lineChart(pts, { color = "#FF6B35", h = 150, fmtY = null, target = null } = {}) {
  if (pts.length < 2) return `<div class="empty small">Log at least 2 entries to see your trend.</div>`;
  const W = 340, H = h, pad = { l: 34, r: 8, t: 12, b: 22 };
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y).concat(target != null ? [target] : []);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const yr = y1 - y0 || 1, ylo = y0 - yr * 0.15, yhi = y1 + yr * 0.15;
  fmtY ||= (v) => v.toFixed(yhi - ylo < 8 ? 1 : 0);
  const X = (x) => pad.l + ((x - x0) / (x1 - x0 || 1)) * (W - pad.l - pad.r);
  const Y = (y) => pad.t + (1 - (y - ylo) / (yhi - ylo)) * (H - pad.t - pad.b);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`).join("");
  const area = `${d}L${X(x1)},${H - pad.b}L${X(x0)},${H - pad.b}Z`;
  const id = uid();
  const grid = [0, 0.5, 1].map((f) => { const v = ylo + (yhi - ylo) * f; return `<line x1="${pad.l}" x2="${W - pad.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(255,255,255,.05)"/><text x="${pad.l - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="10" fill="#5E5E6A">${fmtY(v)}</text>`; }).join("");
  const lab = [pts[0], pts[pts.length - 1]].map((p, i) => `<text x="${X(p.x)}" y="${H - 6}" text-anchor="${i ? "end" : "start"}" font-size="10" fill="#5E5E6A">${new Date(p.x).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</text>`).join("");
  const last = pts[pts.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="a${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    ${grid}<path d="${area}" fill="url(#a${id})"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.map((p) => `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="2.5" fill="${color}"/>`).join("")}
    <circle cx="${X(last.x)}" cy="${Y(last.y)}" r="5" fill="${color}" stroke="#07070A" stroke-width="2"/>${lab}</svg>`;
}
let toastT;
function toast(msg) {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.innerHTML = msg; requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
}

// ═════════════ Sheets ═════════════
let sheetStack = [];
function openSheet(title, body, { full = false, onClose, id } = {}) {
  const bd = document.createElement("div"); bd.className = "backdrop";
  const sh = document.createElement("div"); sh.className = "sheet" + (full ? " full" : "");
  if (id) sh.dataset.sheet = id;
  sh.innerHTML = `${full ? `<div style="height:var(--safe-top)"></div>` : `<div class="grab"></div>`}<div class="sh-hdr"><h3>${title}</h3><button class="iconbtn" data-a="closeSheet">${ic("x")}</button></div><div class="sh-body">${body}</div>`;
  document.body.append(bd, sh);
  bd.addEventListener("click", closeSheet);
  requestAnimationFrame(() => { bd.classList.add("show"); sh.classList.add("show"); });
  sheetStack.push({ bd, sh, onClose });
  startAnim();
  return sh;
}
function closeSheet() {
  const s = sheetStack.pop(); if (!s) return;
  s.bd.classList.remove("show"); s.sh.classList.remove("show");
  setTimeout(() => { s.bd.remove(); s.sh.remove(); }, 400);
  s.onClose?.();
}
const closeAllSheets = () => { while (sheetStack.length) closeSheet(); };
const sheetBody = () => sheetStack.length && $(".sh-body", sheetStack[sheetStack.length - 1].sh);

// ═════════════ Routing ═════════════
let tab = S.active ? "train" : "today", libFilter = { q: "", g: "all", eq: "all", fav: false }, fuelDay = dkey(), chartEx = null;
const TABS = [["today", "home", "Today"], ["train", "dumbbell", "Train"], ["library", "book", "Library"], ["fuel", "flame", "Fuel"], ["progress", "chart", "Progress"]];
function renderTabs() {
  $("#tabs").innerHTML = TABS.map(([k, i, l]) => `<button class="${tab === k ? "on" : ""}" data-a="tab" data-k="${k}">${ic(i)}<span>${l}</span></button>`).join("");
}
function render(keepScroll = false) {
  const m = $("#main"), st = m.scrollTop;
  if (!S.profile) { m.innerHTML = ""; $("#tabs").style.display = "none"; return onboarding(); }
  $("#tabs").style.display = "";
  renderTabs();
  const v = { today: vToday, train: vTrain, library: vLibrary, fuel: vFuel, progress: vProgress }[tab]();
  m.innerHTML = `<div class="view">${v}</div>`;
  if (keepScroll) { m.style.scrollBehavior = "auto"; m.scrollTop = st; m.style.scrollBehavior = ""; $(".view", m).style.animation = "none"; }
  renderRest();
  startAnim();
  if (tab === "progress") fillPhotos();
}

// ═════════════ TODAY ═════════════
function nextRoutine() {
  if (!S.routines.length) return null;
  const last = [...S.sessions].reverse().find((s) => s.routineId);
  const i = last ? S.routines.findIndex((r) => r.id === last.routineId) : -1;
  return S.routines[(i + 1) % S.routines.length];
}
function weekCount() {
  const now = new Date(), day = (now.getDay() + 6) % 7, start = new Date(now); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - day);
  return S.sessions.filter((s) => s.end >= start.getTime()).length;
}
function weekStreak() {
  let n = 0; const goal = S.profile.days || 4;
  const now = new Date(), day = (now.getDay() + 6) % 7, start = new Date(now); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - day);
  for (let w = 1; w < 52; w++) {
    const a = start.getTime() - w * 7 * 864e5, b = a + 7 * 864e5;
    if (S.sessions.filter((s) => s.end >= a && s.end < b).length >= Math.min(goal, 3)) n++; else break;
  }
  return n + (weekCount() >= Math.min(goal, 3) ? 1 : 0);
}
function insights() {
  const out = [], T = targets(), tot = dayTotals(), h = new Date().getHours();
  const nr = nextRoutine();
  if (nr) {
    const ups = nr.exercises.map((e) => ({ e, s: suggest(e.exId, e) })).filter((x) => x.s.type === "increase");
    if (ups.length) out.push({ i: "trend", c: "var(--good)", b: `${ups.length} lift${ups.length > 1 ? "s" : ""} ready for more weight`, s: ups.slice(0, 3).map((x) => `${EX[x.e.exId].name} → ${fwu(x.s.w)}`).join(" · ") });
    const dl = nr.exercises.filter((e) => suggest(e.exId, e).type === "deload");
    if (dl.length) out.push({ i: "alert", c: "var(--bad)", b: "Deload recommended", s: dl.map((e) => EX[e.exId].name).join(", ") + " — stalled 2 sessions" });
  }
  const left = T.kcal - tot.kcal;
  if (h >= 14 && left > T.kcal * 0.5) out.push({ i: "flame", c: "var(--kcal)", b: `${left.toLocaleString()} kcal to go`, s: "You're behind for a bulk day. A mass shake (900 kcal) or a big rice bowl closes the gap fast." });
  else if (left > 0 && h >= 19) out.push({ i: "flame", c: "var(--kcal)", b: `${left.toLocaleString()} kcal left today`, s: "Finish strong — PB on toast, whole milk or Greek yogurt before bed." });
  const pl = T.protein - tot.p;
  if (pl > 40 && h >= 12) out.push({ i: "bolt", c: "var(--protein)", b: `${Math.round(pl)} g protein to go`, s: "Spread it across 2–3 meals. A whey scoop is 24 g." });
  const w = waterOz();
  if (w < T.water * (h / 22) * 0.7 && h >= 10) out.push({ i: "drop", c: "var(--water)", b: "Hydration is behind", s: `${fwater(w)} / ${fwater(T.water)} ${wUnit()}. Even 2% dehydration drops strength.` });
  const adv = calorieAdvice();
  if (adv) out.push({ i: "scale", c: "var(--warn)", b: `Adjust calories ${adv.delta > 0 ? "+" : ""}${adv.delta}`, s: adv.msg, a: "applyAdjust" });
  const lag = laggingMuscles();
  if (lag.length) out.push({ i: "dumbbell", c: "var(--warn)", b: `${lag.map((x) => x[0]).join(", ")} behind this week`, s: lag.map((x) => `${x[0]} ${x[1]} sets`).join(" · ") + " — aim for 10+ hard sets per muscle each week.", a: "goProgress" });
  const dow = new Date().getDay();
  if (dow === 0 || dow === 1) { const r = weekRecap(dow === 0 ? 0 : 1); if (r.workouts) out.push({ i: "trophy", c: "var(--ember2)", b: `${dow === 0 ? "This" : "Last"} week: ${r.workouts} workouts${r.prs ? ` · ${r.prs} PRs` : ""}${r.dW != null ? ` · ${r.dW >= 0 ? "+" : ""}${fw(r.dW)} ${U()}` : ""}`, s: recapLine(r, T), a: "goProgress" }); }
  if (needsBackup()) out.push({ i: "down", c: "var(--water)", b: "Back up your data", s: "Everything lives on this phone. Save a copy to iCloud Drive in one tap.", a: "backup" });
  if (!S.weights.some((x) => x.d === dkey())) out.push({ i: "scale", c: "var(--dim)", b: "Log your morning weight", s: "Daily weigh-ins let the coach track your gain rate and tune calories.", a: "logWeight" });
  return out;
}
function vToday() {
  const T = targets(), tot = dayTotals(), w = waterOz(), h = new Date().getHours();
  const greet = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  const nr = nextRoutine(), wc = weekCount(), streak = weekStreak();
  let hero;
  if (S.active) {
    const done = sum(S.active.entries.map((e) => e.sets.filter((s) => s.done).length));
    hero = `<div class="hero"><div class="eyebrow">In progress · ${dur(Date.now() - S.active.start)}</div><h3>${esc(S.active.name)}</h3><p>${done} sets logged. Keep the momentum.</p><button class="btn primary" data-a="tab" data-k="train">${ic("play")} Resume workout</button></div>`;
  } else if (nr) {
    const c = nr.color || "#FF6B35";
    hero = `<div class="hero" style="--c1:${c}33;--c2:#0E0E13;--hc:${c}66;--hc2:${c}"><div class="eyebrow">Up next</div><h3>${esc(nr.name)}</h3><p>${nr.exercises.length} exercises · ${sum(nr.exercises.map((e) => e.sets))} sets · ~${Math.round(sum(nr.exercises.map((e) => e.sets * ((e.rest || 120) + 45))) / 60)} min</p><button class="btn primary" data-a="startRoutine" data-id="${nr.id}">${ic("play")} Start workout</button></div>`;
  } else hero = `<div class="hero"><div class="eyebrow">Get started</div><h3>Build your first routine</h3><p>Pick a template or make your own from the library.</p><button class="btn primary" data-a="tab" data-k="train">${ic("plus")} Set up training</button></div>`;
  const ins = insights();
  return `
  <div class="hdr"><div><div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</div><h1>${greet}${S.profile.name ? ", " + esc(S.profile.name) : ""}</h1></div>
  <button class="iconbtn" data-a="settings">${ic("gear")}</button></div>
  <div class="row" style="gap:8px;margin:-6px 0 16px"><span class="pill">${ic("dumbbell")} ${wc}/${S.profile.days || 4} this week</span><span class="pill" style="color:var(--ember2)">${ic("flame")} ${streak ? `${streak} week streak` : "Start a streak"}</span><span class="pill">${ic("scale")} ${fwu(curWeight())}</span></div>
  ${hero}
  <div class="card">
    <div class="rings">
      <div class="ring tap" data-a="tab" data-k="fuel"><div class="wrap">${ring(tot.kcal / T.kcal, "#4ADE80", "#BEF264")}<div class="val"><div><b>${Math.round((tot.kcal / T.kcal) * 100)}%</b><span>${tot.kcal.toLocaleString()}</span></div></div></div><div class="lbl">Calories</div></div>
      <div class="ring tap" data-a="tab" data-k="fuel"><div class="wrap">${ring(tot.p / T.protein, "#8B5CF6", "#C4B5FD")}<div class="val"><div><b>${Math.round(tot.p)}g</b><span>of ${T.protein}g</span></div></div></div><div class="lbl">Protein</div></div>
      <div class="ring tap" data-a="tab" data-k="fuel"><div class="wrap">${ring(w / T.water, "#1E8BFF", "#7BE0FF")}<div class="val"><div><b>${fwater(w)}</b><span>${wUnit()}</span></div></div></div><div class="lbl">Water</div></div>
    </div>
    <div class="qadd" style="margin-top:16px">
      ${[8, 16, 24].map((oz) => `<button class="btn sm" data-a="water" data-oz="${oz}" style="color:var(--water2)">${ic("drop")} +${fwater(oz)}</button>`).join("")}
    </div>
  </div>
  ${ins.length ? `<div class="card glow" style="--glow:rgba(183,148,255,.16)"><h2><span class="sparkle">${ic("spark")}</span> Coach</h2>${ins.map((x) => `<div class="insight ${x.a ? "tap" : ""}" ${x.a ? `data-a="${x.a}"` : ""}><div class="ic" style="color:${x.c}">${ic(x.i)}</div><div class="grow"><b>${x.b}</b><span>${x.s}</span></div>${x.a ? `<div class="mute" style="align-self:center">${ic("chev")}</div>` : ""}</div>`).join("")}</div>` : ""}
  <button class="btn block" data-a="addFood" style="margin-bottom:10px">${ic("plus")} Log food</button>`;
}

// ═════════════ TRAIN ═════════════
function vTrain() {
  if (S.active) return vWorkout();
  const recent = [...S.sessions].reverse().slice(0, 6);
  return `
  <div class="hdr"><div><div class="eyebrow">Your program</div><h1>Train</h1></div><div class="row" style="gap:8px"><button class="iconbtn" data-a="platesAny">${plateIcon}</button><button class="iconbtn" data-a="newRoutine">${ic("plus")}</button></div></div>
  ${S.routines.length ? S.routines.map((r) => `
    <div class="card" style="padding:16px">
      <div class="row"><span class="dot" style="background:${r.color || "#FF6B35"};box-shadow:0 0 12px ${r.color || "#FF6B35"}"></span><b class="grow" style="font-size:18px">${esc(r.name)}</b>
      <button class="iconbtn" data-a="editRoutine" data-id="${r.id}" style="width:34px;height:34px">${ic("edit")}</button></div>
      <div class="dim small" style="margin:8px 0 14px">${r.exercises.map((e) => EX[e.exId]?.name).filter(Boolean).join(" · ") || "No exercises yet"}</div>
      <button class="btn primary block sm" data-a="startRoutine" data-id="${r.id}" style="height:44px">${ic("play")} Start</button>
    </div>`).join("") : `<div class="card"><div class="empty">${ic("dumbbell")}No routines yet. Load a proven template:</div>
      <button class="btn block primary" data-a="loadTemplates" data-set="ppl" style="margin-bottom:8px">Push / Pull / Legs</button>
      <button class="btn block" data-a="loadTemplates" data-set="fb">Full Body Starter</button></div>`}
  <button class="btn block" data-a="startEmpty" style="margin-bottom:6px">${ic("bolt")} Quick empty workout</button>
  ${S.routines.length ? `<button class="btn block ghost small dim" data-a="loadTemplatesMenu">Add a template routine</button>` : ""}
  <div class="section-title">Recent sessions</div>
  ${recent.length ? `<div class="card">${recent.map((s) => {
    const vol = sum(s.entries.flatMap((e) => e.sets.filter((x) => x.done).map((x) => (x.w || 0) * x.r)));
    return `<div class="list-item tap" data-a="viewSession" data-id="${s.id}"><div class="grow"><b>${esc(s.name)}</b><div class="dim small">${fmtDate(s.end)} · ${dur(s.end - s.start)} · ${Math.round(toD(vol)).toLocaleString()} ${U()} volume</div></div>${s.prs ? `<span class="pill" style="color:var(--ember2)">${ic("trophy")} ${s.prs}</span>` : ""}<span class="mute">${ic("chev")}</span></div>`;
  }).join("")}</div>` : `<div class="card empty">Your completed workouts show up here.</div>`}`;
}
function makeEntry(exId, cfg) {
  const c = { sets: cfg.sets || 3, repMin: cfg.repMin || 8, repMax: cfg.repMax || 12, rest: cfg.rest || defaultRest(exId), ssNext: !!cfg.ssNext };
  const sg = suggest(exId, c), ex = EX[exId];
  const e = { exId, cfg: c, sug: sg, sets: Array.from({ length: c.sets }, (_, i) => ({ w: sg.w ?? (sg.last ? Math.max(...sg.last.map((s) => s.w || 0)) : ""), r: "", tr: sg.reps[i] ?? c.repMin, rpe: "", done: false })) };
  if ((S.prefs?.autoWarm ?? true) && ex.kind === "compound" && ex.equip === "Barbell") addWarmups(e);
  return e;
}
const defaultRest = (exId) => (EX[exId].kind === "compound" ? 150 : 75);
function startWorkout(routine) {
  S.active = { id: uid(), routineId: routine?.id || null, name: routine?.name || "Workout", start: Date.now(), entries: (routine?.exercises || []).map((e) => makeEntry(e.exId, e)) };
  save(); tab = "train"; render();
}
function prevFor(exId, i) {
  const h = history(exId, 1)[0]; if (!h) return "—";
  const s = h.sets[i] || h.sets[h.sets.length - 1];
  return `${fw(s.w)}×${s.r}`;
}
function vWorkout() {
  const A = S.active;
  const work = (e) => e.sets.filter((s) => !s.warm);
  const done = sum(A.entries.map((e) => work(e).filter((s) => s.done).length)), total = sum(A.entries.map((e) => work(e).length));
  const ssLabel = {}; let g = 0;
  A.entries.forEach((e, i) => { const prev = A.entries[i - 1]; if (e.cfg.ssNext && !(prev && prev.cfg.ssNext)) g++; if (e.cfg.ssNext || (prev && prev.cfg.ssNext)) ssLabel[i] = String.fromCharCode(64 + g); });
  return `
  <div class="wk-hdr"><div class="row between"><div><div class="eyebrow dim small" id="wkclock">${dur(Date.now() - A.start)} · ${done}/${total} sets</div><h1>${esc(A.name)}</h1></div>
  <div class="row" style="gap:8px"><button class="iconbtn" data-a="platesAny" title="Plate calculator">${plateIcon}</button><button class="btn primary sm" data-a="finish">Finish</button></div></div>
  <div class="bar" style="margin-top:10px;height:4px"><i style="width:${total ? (done / total) * 100 : 0}%;background:linear-gradient(90deg,var(--ember),var(--ember2))"></i></div></div>
  ${A.entries.map((e, ei) => {
    const ex = EX[e.exId], sg = e.sug, note = S.exSet?.[e.exId]?.note, ss = ssLabel[ei];
    let wi = 0;
    return `<div class="excard-log ${ss ? "ss" : ""} ${e.cfg.ssNext ? "ss-next" : ""}">
      ${ss ? `<div class="ss-tag">Superset ${ss}${e.cfg.ssNext ? " · no rest, go straight to the next exercise" : ""}</div>` : ""}
      <div class="top"><div class="thumb tap" data-a="exDetail" data-id="${ex.id}">${figureSVG(ex, 1)}</div>
        <div class="grow tap" data-a="exDetail" data-id="${ex.id}"><b>${ex.name}</b><span class="dim small">${e.cfg.sets} × ${e.cfg.repMin}–${e.cfg.repMax} · rest ${Math.round(e.cfg.rest / 60 * 10) / 10}m</span></div>
        ${ex.equip === "Barbell" ? `<button class="iconbtn" style="width:34px;height:34px" data-a="plates" data-ei="${ei}" title="Plates">${plateIcon}</button>` : ""}
        <button class="iconbtn" style="width:34px;height:34px" data-a="entryMenu" data-ei="${ei}">${ic("edit")}</button></div>
      ${note ? `<div class="note tap" data-a="entryMenu" data-ei="${ei}">${ic("edit")}<span>${esc(note)}</span></div>` : ""}
      <div class="coachtip ${sg.type}">${ic(sg.type === "increase" ? "trend" : sg.type === "deload" ? "alert" : sg.type === "new" ? "info" : "spark")}<div><b>${sg.title}.</b> ${sg.msg}</div></div>
      <table class="sets"><tr><th>Set</th><th>Last</th><th>${U()}</th><th>Reps</th><th>RPE</th><th></th></tr>
      ${e.sets.map((s, si) => `<tr class="${s.done ? "done" : ""} ${s.warm ? "warm" : ""}" data-row="${ei}-${si}">
        <td><span class="setn">${s.warm ? "W" : ++wi}</span></td><td class="prev">${s.warm ? "warm-up" : prevFor(e.exId, wi - 1)}</td>
        <td><input inputmode="decimal" data-i="w" data-ei="${ei}" data-si="${si}" value="${s.w === "" || s.w == null ? "" : fw(s.w)}" placeholder="0"></td>
        <td><input inputmode="numeric" data-i="r" data-ei="${ei}" data-si="${si}" value="${s.r}" placeholder="${s.tr}"></td>
        <td style="width:52px">${s.warm ? "" : `<select data-i="rpe" data-ei="${ei}" data-si="${si}"><option value="">–</option>${[6, 7, 8, 9, 10].map((v) => `<option ${+s.rpe === v ? "selected" : ""}>${v}</option>`).join("")}</select>`}</td>
        <td style="width:46px"><button class="check" data-a="checkSet" data-ei="${ei}" data-si="${si}">${ic("check")}</button></td></tr>`).join("")}
      </table>
      <div class="row" style="margin-top:6px"><button class="btn sm grow" data-a="addSet" data-ei="${ei}">${ic("plus")} Set</button>${e.sets.some((s) => s.warm) || ex.equip === "Bodyweight" ? "" : `<button class="btn sm" data-a="warmups" data-ei="${ei}">Warm-up</button>`}<button class="btn sm" data-a="removeSet" data-ei="${ei}">${ic("trash")}</button></div>
    </div>`;
  }).join("")}
  <button class="btn block" data-a="pickExercise" data-mode="workout" style="margin-bottom:10px">${ic("plus")} Add exercise</button>
  <button class="btn block ghost danger" data-a="discard">Discard workout</button>
  <p class="mute small" style="text-align:center;margin-top:14px">RPE = how hard the set felt (10 = nothing left). Optional, but it makes the coach sharper. Warm-up sets (W) don't count toward progress.</p>`;
}
const plateIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12h20"/><rect x="5" y="6" width="3" height="12" rx="1"/><rect x="16" y="6" width="3" height="12" rx="1"/><rect x="9" y="8.5" width="2" height="7" rx="1"/><rect x="13" y="8.5" width="2" height="7" rx="1"/></svg>`;
function checkSet(ei, si) {
  const e = S.active.entries[ei], s = e.sets[si];
  if (!s.done) {
    if (s.r === "" || s.r == null) s.r = s.tr;
    s.r = +s.r; s.w = s.w === "" ? 0 : +s.w;
    s.done = true;
    // propagate weight to following undone sets if they're empty or same as old
    if (!s.warm) for (let j = si + 1; j < e.sets.length; j++) if (!e.sets[j].done && (e.sets[j].w === "" || e.sets[j].w == null)) e.sets[j].w = s.w;
    const nextEx = S.active.entries[ei + 1];
    if (s.warm) startRest(60);
    else if (e.cfg.ssNext && nextEx) { S.rest = null; toast(`Superset → ${EX[nextEx.exId].name}`); }
    else startRest(e.cfg.rest);
    const best = history(e.exId, 50).flatMap((h) => h.sets).reduce((m, x) => Math.max(m, e1rm(x.w || 0, x.r)), 0);
    if (!s.warm && best > 0 && e1rm(s.w, s.r) > best && s.w > 0) toast(`${ic("trophy")} New PR on ${EX[e.exId].name}!`);
  } else s.done = false;
  save(); render(true);
  const row = $(`[data-row="${ei}-${si}"]`); row?.classList.add("pop");
}
function finishWorkout() {
  const A = S.active;
  A.entries.forEach((e) => (e.sets = e.sets.filter((s) => s.done && !s.warm)));
  A.entries = A.entries.filter((e) => e.sets.length);
  if (!A.entries.length) { toast("No completed sets — workout discarded"); S.active = null; save(); return render(); }
  A.end = Date.now();
  // PRs
  let prs = [];
  for (const e of A.entries) {
    const prev = history(e.exId, 100, A.id).flatMap((h) => h.sets).reduce((m, x) => Math.max(m, e1rm(x.w || 0, x.r)), 0);
    const b = bestSet(e.sets);
    if (prev > 0 && e1rm(b.w || 0, b.r) > prev) prs.push({ exId: e.exId, set: b });
  }
  A.prs = prs.length;
  const sess = { id: A.id, routineId: A.routineId, name: A.name, start: A.start, end: A.end, prs: A.prs, entries: A.entries.map((e) => ({ exId: e.exId, cfg: e.cfg, sets: e.sets.map(({ w, r, rpe, done }) => ({ w, r, rpe, done })) })) };
  S.sessions.push(sess); S.active = null; S.rest = null; save();
  render();
  summarySheet(sess, prs);
}
function summarySheet(sess, prs = []) {
  const vol = sum(sess.entries.flatMap((e) => e.sets.map((s) => (s.w || 0) * s.r)));
  const sets = sum(sess.entries.map((e) => e.sets.length));
  const next = sess.entries.map((e) => ({ e, s: suggest(e.exId, e.cfg) }));
  openSheet("Workout complete", `
    <div class="hero" style="text-align:center"><div class="eyebrow">${fmtDate(sess.end)}</div><h3>${esc(sess.name)}</h3><p>Great work. Every logged rep teaches the coach.</p></div>
    <div class="stats"><div class="stat"><b>${dur(sess.end - sess.start)}</b><span>Time</span></div><div class="stat"><b>${sets}</b><span>Sets</span></div><div class="stat"><b>${Math.round(toD(vol) / 100) / 10}k</b><span>${U()} volume</span></div></div>
    ${prs.length ? `<div class="card glow"><h2>${ic("trophy")} Personal records</h2>${prs.map((p) => `<div class="list-item"><b class="grow">${EX[p.exId].name}</b><span class="num" style="color:var(--ember2)">${fwu(p.set.w)} × ${p.set.r}</span></div>`).join("")}</div>` : ""}
    <div class="card"><h2>${ic("spark")} Next session plan</h2>${next.map(({ e, s }) => `<div class="list-item"><div class="grow"><b>${EX[e.exId].name}</b><div class="small dim">${s.title}</div></div><span class="num" style="color:${s.type === "increase" ? "var(--good)" : s.type === "deload" ? "var(--bad)" : "var(--dim)"}">${s.w != null ? fwu(s.w) : "—"}</span></div>`).join("")}</div>
    <div class="card" id="debrief"><h2><span class="sparkle">${ic("spark")}</span> AI debrief</h2><div class="ai-out dim small">Get a quick coach's read on this session — what went well and what to push next time.</div>
    <button class="btn block sm" style="margin-top:12px" data-a="aiDebrief" data-id="${sess.id}">Ask the AI coach</button></div>
    <button class="btn primary block" data-a="closeSheet">Done</button>`);
}

// ═════════════ LIBRARY ═════════════
function filteredEx() {
  const f = libFilter, q = f.q.trim().toLowerCase(), G = GROUPS.find((g) => g.id === f.g);
  return EXERCISES.filter((e) => (!q || e.name.toLowerCase().includes(q) || e.primary.some((m) => MUSCLES[m].toLowerCase().includes(q)))
    && (f.g === "all" || e.primary.some((m) => G.muscles.includes(m)))
    && (f.eq === "all" || e.equip === f.eq) && (!f.fav || S.favorites.includes(e.id)));
}
const tintFor = (e) => ({ chest: "255,107,53", lats: "61,184,255", traps: "61,184,255", lowerback: "61,184,255", reardelts: "61,184,255", delts: "255,181,71", biceps: "183,148,255", triceps: "183,148,255", forearms: "183,148,255", quads: "124,255,107", hams: "124,255,107", glutes: "124,255,107", calves: "124,255,107", abs: "255,126,182", obliques: "255,126,182" }[e.primary[0]] || "255,107,53");
function exGrid(list, mode = "") {
  return `<div class="grid">${list.map((e) => `<button class="excard" data-a="${mode ? "pickEx" : "exDetail"}" data-id="${e.id}" data-mode="${mode}" style="--tint:rgba(${tintFor(e)},.2)">
    <div class="fig">${figureSVG(e, 0.6)}</div>
    <div class="meta"><b>${e.name}</b><span>${e.primary.map((m) => MUSCLES[m]).join(", ")} · ${e.equip}</span></div>
    ${mode ? "" : `<span class="star ${S.favorites.includes(e.id) ? "on" : ""}" data-a="fav" data-id="${e.id}">${ic("star")}</span>`}
  </button>`).join("")}</div>`;
}
function libControls(mode = "") {
  const f = libFilter;
  return `<div class="search">${ic("search")}<input data-i="libq" data-mode="${mode}" placeholder="Search ${EXERCISES.length} exercises or muscles" value="${esc(f.q)}"></div>
  <div class="chips"><button class="chip ${f.fav ? "on" : ""}" data-a="libFav" data-mode="${mode}">${ic("star")} Go-tos</button><button class="chip ${f.g === "all" ? "on" : ""}" data-a="libG" data-g="all" data-mode="${mode}">All</button>${GROUPS.map((g) => `<button class="chip ${f.g === g.id ? "on" : ""}" data-a="libG" data-g="${g.id}" data-mode="${mode}">${g.label}</button>`).join("")}</div>
  <div class="chips">${["all", "Barbell", "Dumbbell", "Cable", "Machine", "Bodyweight", "Kettlebell"].map((q) => `<button class="chip ${f.eq === q ? "on" : ""}" data-a="libEq" data-eq="${q}" data-mode="${mode}">${q === "all" ? "Any equipment" : q}</button>`).join("")}</div>`;
}
function vLibrary() {
  const list = filteredEx();
  return `<div class="hdr"><div><div class="eyebrow">Exercise glossary</div><h1>Library</h1></div></div>
  ${libControls()}
  <div id="libgrid">${list.length ? exGrid(list) : `<div class="empty">${ic("search")}No matches.${libFilter.fav ? " Tap the ☆ on any exercise to make it a go-to." : ""}</div>`}</div>`;
}
function refreshLib(mode) {
  const list = filteredEx();
  const tgt = mode ? $("#pickgrid") : $("#libgrid");
  if (tgt) tgt.innerHTML = list.length ? exGrid(list, mode) : `<div class="empty">No matches.</div>`;
  startAnim();
}
function exDetail(id) {
  const e = EX[id], h = history(id, 12).reverse();
  const best = h.length ? bestSet(h.flatMap((x) => x.sets)) : null;
  const pts = h.filter((x) => sessionE1(x.sets) > 0).map((x) => ({ x: x.t, y: toD(sessionE1(x.sets)) }));
  openSheet(e.name, `
    <div class="demo" style="--tint:rgba(${tintFor(e)},.3)"><span class="pill tag">${ic("play")} Form demo</span><span class="pill tag2">${e.equip}</span><div data-anim="${e.id}"></div></div>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:16px">${e.primary.map((m) => `<span class="pill" style="background:rgba(255,107,53,.15);color:var(--ember2)">${MUSCLES[m]}</span>`).join("")}${e.secondary.map((m) => `<span class="pill">${MUSCLES[m]}</span>`).join("")}<span class="pill">${e.kind === "compound" ? "Compound" : "Isolation"}</span></div>
    <div class="section-title" style="margin-top:4px">Step by step</div>
    <ol class="steps">${e.steps.map((s, i) => `<li class="${i === 0 ? "on" : ""} tap" data-a="step" data-i="${i}"><span class="n">${i + 1}</span><span>${s}</span></li>`).join("")}</ol>
    <div class="row" style="margin:4px 0 16px"><button class="btn sm grow" data-a="stepPrev">${ic("chevL")} Back</button><button class="btn sm grow primary" data-a="stepNext">Next step ${ic("chev")}</button></div>
    <div class="tips"><div class="tip"><h4 style="color:var(--good)">${ic("check")} Cues</h4>${e.cues.map((c) => `<p>${c}</p>`).join("")}</div><div class="tip"><h4 style="color:var(--bad)">${ic("x")} Avoid</h4>${e.mistakes.map((c) => `<p>${c}</p>`).join("")}</div></div>
    <div class="section-title">Muscles worked</div>
    <div class="card"><div class="musclemap">${muscleSVG("front", e.primary, e.secondary)}${muscleSVG("back", e.primary, e.secondary)}</div><div class="legend"><span><i style="background:var(--ember)"></i>Primary</span><span><i style="background:rgba(255,181,71,.38)"></i>Secondary</span></div></div>
    ${h.length ? `<div class="section-title">Your progress</div><div class="card"><div class="row between" style="margin-bottom:8px"><span class="dim small">Estimated 1-rep max</span><b class="num">${best ? fwu(e1rm(best.w || 0, best.r)) : "—"}</b></div>${lineChart(pts, { color: "#FF6B35" })}<div class="dim small" style="margin-top:8px">Best set: ${best ? `${fwu(best.w)} × ${best.r}` : "—"} · Next increment: +${incFor(e)} ${U()}</div></div>` : ""}
    <div class="section-title">Your settings</div>
    <div class="card"><div class="two"><div class="field" style="margin:0"><label>Weight jump (${U()})</label><input inputmode="decimal" data-i="exinc" data-id="${id}" value="${S.exSet?.[id]?.inc ? fw(S.exSet[id].inc) : ""}" placeholder="${incFor(e)} (auto)"></div>
      ${e.equip === "Barbell" ? `<button class="btn" style="align-self:end" data-a="platesAny">${plateIcon} Plates</button>` : "<div></div>"}</div>
      <div class="field" style="margin:12px 0 0"><label>Note (seat height, grip, cues…)</label><textarea data-i="exnote" data-id="${id}" placeholder="e.g. Seat on 4, grip on the rings">${esc(S.exSet?.[id]?.note || "")}</textarea></div>
      <p class="mute small" style="margin:8px 0 0">Set the jump to match your gym's smallest step (e.g. 2.5 with microplates, 5 for dumbbells that go up by 5 each).</p></div>
    <div class="two" style="margin-top:14px"><button class="btn ${S.favorites.includes(id) ? "" : "primary"}" data-a="fav" data-id="${id}" data-refresh="1">${ic("star")} ${S.favorites.includes(id) ? "Go-to ✓" : "Make go-to"}</button><button class="btn" data-a="addToRoutineMenu" data-id="${id}">${ic("plus")} Routine</button></div>
  `, { id: "ex" });
}
function setStep(i) {
  const lis = $$(".steps li", sheetBody()); if (!lis.length) return;
  const n = clamp(i, 0, lis.length - 1);
  lis.forEach((l, j) => l.classList.toggle("on", j === n));
  lis[n].scrollIntoView({ block: "nearest", behavior: "smooth" });
}
const curStep = () => $$(".steps li", sheetBody()).findIndex((l) => l.classList.contains("on"));

function pickExerciseSheet(mode, rid) {
  libFilter = { q: "", g: "all", eq: "all", fav: S.favorites.length > 0 };
  pickCtx = { mode, rid };
  openSheet("Add exercise", `${libControls("pick")}<div id="pickgrid">${exGrid(filteredEx(), "pick")}</div>`, { full: true, onClose: () => (libFilter = { q: "", g: "all", eq: "all", fav: false }) });
}
let pickCtx = null;

// ═════════════ Routine editor ═════════════
const COLORS = ["#FF6B35", "#3DB8FF", "#7CFF6B", "#B794FF", "#FFD15C", "#FF7EB6"];
function routineEditor(id) {
  const r = S.routines.find((x) => x.id === id);
  const body = `
    <div class="field"><label>Name</label><input data-i="rname" data-id="${id}" value="${esc(r.name)}"></div>
    <div class="row" style="gap:10px;margin-bottom:16px">${COLORS.map((c) => `<button data-a="rcolor" data-id="${id}" data-c="${c}" style="width:34px;height:34px;border-radius:50%;background:${c};${r.color === c ? "box-shadow:0 0 0 3px #07070A,0 0 0 5px " + c : ""}"></button>`).join("")}</div>
    <div id="rlist">${r.exercises.map((e, i) => `<div class="card" style="padding:14px">
      <div class="row"><div class="thumb" style="width:40px;height:40px;border-radius:12px;background:var(--bg2);display:grid;place-items:center">${figureSVG(EX[e.exId], 1).replace('class="figure ', 'style="height:36px;width:auto" class="figure ')}</div><b class="grow">${EX[e.exId].name}</b>
      <button class="iconbtn" style="width:32px;height:32px" data-a="rmove" data-id="${id}" data-i="${i}" data-d="-1">${ic("up")}</button>
      <button class="iconbtn" style="width:32px;height:32px" data-a="rmove" data-id="${id}" data-i="${i}" data-d="1">${ic("down")}</button>
      <button class="iconbtn" style="width:32px;height:32px;color:var(--bad)" data-a="rdel" data-id="${id}" data-i="${i}">${ic("trash")}</button></div>
      <div class="three" style="margin-top:10px">
        <div class="field" style="margin:0"><label>Sets</label><input inputmode="numeric" data-i="rcfg" data-k="sets" data-id="${id}" data-x="${i}" value="${e.sets}"></div>
        <div class="field" style="margin:0"><label>Min reps</label><input inputmode="numeric" data-i="rcfg" data-k="repMin" data-id="${id}" data-x="${i}" value="${e.repMin}"></div>
        <div class="field" style="margin:0"><label>Max reps</label><input inputmode="numeric" data-i="rcfg" data-k="repMax" data-id="${id}" data-x="${i}" value="${e.repMax}"></div>
      </div>
      <div class="field" style="margin:10px 0 0"><label>Rest (seconds)</label><input inputmode="numeric" data-i="rcfg" data-k="rest" data-id="${id}" data-x="${i}" value="${e.rest || defaultRest(e.exId)}"></div>
    </div>${i < r.exercises.length - 1 ? `<button class="sslink ${e.ssNext ? "on" : ""}" data-a="rss" data-id="${id}" data-i="${i}">${e.ssNext ? "⛓ Superset — tap to unlink" : "+ Superset with next"}</button>` : ""}`).join("") || `<div class="empty">No exercises yet.</div>`}</div>
    <button class="btn block primary" data-a="pickExercise" data-mode="routine" data-id="${id}" style="margin-bottom:10px">${ic("plus")} Add exercise</button>
    <p class="dim small">The coach uses <b>double progression</b>: work within your rep range, and once you hit the max reps on every set, it tells you to add weight.</p>
    <button class="btn block ghost danger" data-a="rdelete" data-id="${id}">Delete routine</button>`;
  if (sheetStack.length && sheetStack[sheetStack.length - 1].sh.dataset.sheet === "routine") { sheetBody().innerHTML = body; startAnim(); }
  else openSheet("Edit routine", body, { full: true, id: "routine", onClose: () => render(true) });
}
function loadTemplates(set) {
  const pick = set === "ppl" ? TEMPLATES.slice(0, 3) : set === "fb" ? [TEMPLATES[3]] : TEMPLATES.filter((t) => t.name === set);
  for (const t of pick) S.routines.push({ id: uid(), name: t.name, color: t.color, exercises: t.ex.map(([exId, sets, repMin, repMax]) => ({ exId, sets, repMin, repMax, rest: defaultRest(exId) })) });
  save();
}

// ═════════════ Rest timer ═════════════
let audioCtx;
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.18, 0.36].forEach((d, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = i === 2 ? 1320 : 880; o.connect(g); g.connect(audioCtx.destination);
      const t = audioCtx.currentTime + d; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.start(t); o.stop(t + 0.16);
    });
  } catch {}
}
function startRest(sec) {
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch {}
  S.rest = { end: Date.now() + sec * 1000, dur: sec, fired: false }; save(); renderRest();
}
function renderRest() {
  let el = $(".restpill");
  if (!S.rest || !S.active) { el?.remove(); return; }
  if (!el) { el = document.createElement("div"); el.className = "restpill"; document.body.appendChild(el); }
  const left = Math.max(0, Math.ceil((S.rest.end - Date.now()) / 1000));
  el.innerHTML = `<span class="mute">${ic("timer")}</span><span class="t">${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}</span><button data-a="rest" data-d="-15">−15</button><button data-a="rest" data-d="15">+15</button><button data-a="rest" data-d="0">${ic("x")}</button>`;
  $("svg", el).style.cssText = "width:18px;height:18px";
  $$("button svg", el).forEach((s) => (s.style.cssText = "width:14px;height:14px"));
}
setInterval(() => {
  if (S.rest && S.active) {
    const left = S.rest.end - Date.now();
    const t = $(".restpill .t");
    if (t) { const s = Math.max(0, Math.ceil(left / 1000)); t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
    if (left <= 0 && !S.rest.fired) { S.rest.fired = true; beep(); $(".restpill")?.classList.add("doneflash"); toast("Rest's up — next set 💪"); setTimeout(() => { S.rest = null; save(); renderRest(); }, 3200); }
  }
  const c = $("#wkclock"); if (c && S.active) c.textContent = c.textContent.replace(/^[^·]+/, dur(Date.now() - S.active.start) + " ");
}, 250);

// ═════════════ FUEL ═════════════
function vFuel() {
  const T = targets(), k = fuelDay, tot = dayTotals(k), w = waterOz(k), list = dayFood(k);
  const isToday = k === dkey();
  const label = isToday ? "Today" : k === addDays(dkey(), -1) ? "Yesterday" : fmtDate(k + "T12:00:00");
  const macro = (n, v, t, c) => `<div class="macro"><div class="row between"><span>${n}</span><span class="num dim">${Math.round(v)} / ${t} g</span></div><div class="bar"><i style="width:${clamp(v / t, 0, 1) * 100}%;background:${c}"></i></div></div>`;
  const adv = calorieAdvice();
  return `
  <div class="hdr"><div><div class="eyebrow">Bulk fuel · ${PACE[S.profile.pace].l}</div><h1>Fuel</h1></div>
  <div class="row" style="gap:6px"><button class="iconbtn" data-a="day" data-d="-1">${ic("chevL")}</button><button class="iconbtn" data-a="day" data-d="1" ${isToday ? 'style="opacity:.3" disabled' : ""}>${ic("chev")}</button></div></div>
  <div class="section-title" style="margin-top:-8px">${label}</div>
  <div class="card glow" style="--glow:rgba(124,255,107,.14)">
    <div class="row" style="gap:18px"><div style="position:relative">${ring(tot.kcal / T.kcal, "#4ADE80", "#BEF264", 128, 13)}<div class="ring val" style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><b class="num" style="font-size:26px;font-weight:800;display:block">${tot.kcal.toLocaleString()}</b><span class="dim small">of ${T.kcal.toLocaleString()}</span></div></div></div>
    <div class="grow"><div class="dim small">${tot.kcal >= T.kcal ? "Target hit — growth mode on" : "Left to eat"}</div><div class="num" style="font-size:34px;font-weight:800;line-height:1.1">${Math.max(0, T.kcal - tot.kcal).toLocaleString()}<span class="dim" style="font-size:15px"> kcal</span></div><div class="dim small" style="margin-top:4px">Maintenance ≈ ${T.tdee.toLocaleString()} · surplus +${T.kcal - T.tdee}</div></div></div>
    ${macro("Protein", tot.p, T.protein, "linear-gradient(90deg,#8B5CF6,#C4B5FD)")}${macro("Carbs", tot.c, T.carbs, "linear-gradient(90deg,#F59E0B,#FDE68A)")}${macro("Fat", tot.f, T.fat, "linear-gradient(90deg,#EC4899,#FBCFE8)")}
  </div>
  ${mealIdeasCard()}
  ${adv ? `<div class="card" style="border-color:rgba(251,191,36,.35)"><h2 style="color:var(--warn)">${ic("scale")} Smart calorie adjustment</h2><p class="dim small" style="margin:0 0 12px">${adv.msg} Suggested change: <b style="color:var(--text)">${adv.delta > 0 ? "+" : ""}${adv.delta} kcal/day</b>.</p><button class="btn sm block" data-a="applyAdjust">Apply</button></div>` : ""}
  <div class="card glow" style="--glow:rgba(61,184,255,.18)">
    <h2>${ic("drop")} Water <span class="sub">${Math.round((w / T.water) * 100)}%</span></h2>
    <div class="row" style="gap:18px;align-items:center"><div class="glass"><div class="fill" style="height:${clamp(w / T.water, 0, 1) * 100}%"></div></div>
    <div class="grow"><div class="num" style="font-size:34px;font-weight:800">${fwater(w)}<span class="dim" style="font-size:15px"> / ${fwater(T.water)} ${wUnit()}</span></div><div class="dim small" style="margin-bottom:12px">${w >= T.water ? "Fully hydrated 💧" : `${fwater(T.water - w)} ${wUnit()} to go`}${S.sessions.some((s) => dkey(s.end) === dkey()) && isToday ? " · +16 oz for training" : ""}</div>
    <div class="qadd">${[8, 16, 32].map((oz) => `<button class="btn sm water" data-a="water" data-oz="${oz}">+${fwater(oz)}</button>`).join("")}</div>
    <button class="btn sm ghost dim block" data-a="water" data-oz="-8" style="margin-top:6px">Undo ${fwater(8)} ${wUnit()}</button></div></div>
  </div>
  <div class="card"><h2>${ic("flame")} Food log <span class="sub">${list.length} items</span></h2>
    ${list.length ? list.map((f) => `<div class="food"><div class="grow"><b>${esc(f.name)}</b><span>P ${Math.round(f.p)} · C ${Math.round(f.c)} · F ${Math.round(f.f)}</span></div><span class="kc">${f.kcal}</span><button class="iconbtn" style="width:32px;height:32px;color:var(--mute)" data-a="delFood" data-id="${f.id}">${ic("x")}</button></div>`).join("") : `<div class="empty">Nothing logged ${isToday ? "yet today" : "this day"}.</div>`}
    <button class="btn primary block" data-a="addFood" style="margin-top:12px">${ic("plus")} Add food</button>
  </div>
  <div class="card"><h2>${ic("info")} Bulking playbook</h2>
    <div class="list-item"><div class="grow small dim"><b style="color:var(--text)">Eat 4–5 times a day.</b> Big appetite isn't required when meals are spread out.</div></div>
    <div class="list-item"><div class="grow small dim"><b style="color:var(--text)">Drink your calories.</b> Whole milk, smoothies and shakes are the easiest surplus.</div></div>
    <div class="list-item"><div class="grow small dim"><b style="color:var(--text)">Protein every meal.</b> ${Math.round(T.protein / 4)} g × 4 meals hits your ${T.protein} g target.</div></div>
    <div class="list-item"><div class="grow small dim"><b style="color:var(--text)">Weigh daily, judge weekly.</b> The coach uses your 3-week trend, not one day's number.</div></div>
  </div>`;
}
function addFoodSheet() {
  const recents = [];
  const seen = new Set();
  for (const k of Object.keys(S.food).sort().reverse()) for (const f of S.food[k]) if (!seen.has(f.name) && recents.length < 8) { seen.add(f.name); recents.push([f.name, f.kcal, Math.round(f.p), Math.round(f.c), Math.round(f.f)]); }
  const all = [...S.customFoods.map((f) => [f.name, f.kcal, f.p, f.c, f.f]), ...FOODS];
  const item = foodRow;
  openSheet("Add food", `
    <div class="seg" style="margin-bottom:14px"><button class="on" data-a="foodTab" data-t="quick">Quick add</button><button data-a="foodTab" data-t="custom">Custom</button></div>
    <div id="ft-quick">
      <div class="two" style="margin-bottom:12px"><button class="btn" data-a="scan">${barcodeIcon} Scan</button><label class="btn" style="position:relative;color:var(--protein)">${ic("spark")} Snap meal<input type="file" accept="image/*" capture="environment" data-i="mealphoto" style="position:absolute;inset:0;opacity:0"></label></div>
      <div class="search">${ic("search")}<input data-i="foodq" placeholder="Search any food or brand"></div>
      <div id="offres"></div>
      ${recents.length ? `<div class="section-title" style="margin-top:4px">Recent</div><div class="card" style="padding:4px 16px">${recents.map(item).join("")}</div>` : ""}
      <div class="section-title">Bulking staples</div><div class="card" style="padding:4px 16px" id="foodlist">${all.map(item).join("")}</div>
    </div>
    <div id="ft-custom" style="display:none">
      <div class="field"><label>Food name</label><input id="cf-name" placeholder="e.g. Mom's rice & beans"></div>
      <div class="two"><div class="field"><label>Calories</label><input id="cf-kcal" inputmode="numeric" placeholder="0"></div><div class="field"><label>Protein (g)</label><input id="cf-p" inputmode="decimal" placeholder="0"></div></div>
      <div class="two"><div class="field"><label>Carbs (g)</label><input id="cf-c" inputmode="decimal" placeholder="0"></div><div class="field"><label>Fat (g)</label><input id="cf-f" inputmode="decimal" placeholder="0"></div></div>
      <div class="field"><label>Servings</label><input id="cf-sv" inputmode="decimal" value="1"></div>
      <label class="row small dim" style="margin:0 0 16px 4px"><input type="checkbox" id="cf-save" checked style="width:18px;height:18px"> Save to my foods</label>
      <button class="btn primary block" data-a="saveCustomFood">Add to log</button>
    </div>`);
}
function logFood(f, servings = 1) {
  (S.food[fuelDay] ||= []).push({ id: uid(), name: servings !== 1 ? `${f[0]} ×${servings}` : f[0], kcal: Math.round(f[1] * servings), p: f[2] * servings, c: f[3] * servings, f: f[4] * servings, t: Date.now() });
  save();
}

// ═════════════ PROGRESS ═════════════
function vProgress() {
  const g = gainRate(), p = PACE[S.profile.pace];
  const wpts = S.weights.slice(-60).map((w) => ({ x: new Date(w.d + "T12:00:00").getTime(), y: toD(w.lb) }));
  const usedEx = [...new Set(S.sessions.flatMap((s) => s.entries.map((e) => e.exId)))];
  if (!chartEx || !usedEx.includes(chartEx)) chartEx = usedEx.find((x) => ["bench", "squat", "deadlift", "ohp"].includes(x)) || usedEx[0];
  const sp = chartEx ? history(chartEx, 30).reverse().map((h) => ({ x: h.t, y: toD(sessionE1(h.sets)) })).filter((x) => x.y > 0) : [];
  const totalVol = sum(S.sessions.flatMap((s) => s.entries.flatMap((e) => e.sets.map((x) => (x.w || 0) * x.r))));
  const start = S.weights[0]?.lb ?? S.profile.weightLb;
  const prs = usedEx.map((id) => { const b = bestSet(history(id, 200).flatMap((h) => h.sets)); return { id, b, e: e1rm(b.w || 0, b.r) }; }).filter((x) => x.e > 0).sort((a, b) => b.e - a.e).slice(0, 8);
  const rateC = !g ? "var(--dim)" : g.perWeek < p.lo ? "var(--warn)" : g.perWeek > p.hi + 0.15 ? "var(--bad)" : "var(--good)";
  return `
  <div class="hdr"><div><div class="eyebrow">The long game</div><h1>Progress</h1></div><button class="iconbtn" data-a="settings">${ic("gear")}</button></div>
  <div class="stats"><div class="stat"><b>${S.sessions.length}</b><span>Workouts</span></div><div class="stat"><b style="color:${curWeight() - start >= 0 ? "var(--good)" : "var(--bad)"}">${curWeight() - start >= 0 ? "+" : ""}${fw(curWeight() - start)}</b><span>${U()} gained</span></div><div class="stat"><b>${Math.round(toD(totalVol) / 1000)}k</b><span>${U()} lifted</span></div></div>
  ${recapCard()}
  <div class="card"><h2>${ic("scale")} Body weight <span class="sub">${fwu(curWeight())}</span></h2>
    ${lineChart(wpts, { color: "#7CFF6B" })}
    <div class="row between" style="margin-top:12px"><div><div class="dim small">Gain rate (3-wk trend)</div><b class="num" style="color:${rateC}">${g ? `${g.perWeek >= 0 ? "+" : ""}${g.perWeek.toFixed(2)} lb/wk` : "Need ~1 week of weigh-ins"}</b><div class="mute small">Target ${p.lo}–${p.hi} lb/wk</div></div>
    <button class="btn sm primary" data-a="logWeight">${ic("plus")} Log</button></div>
  </div>
  ${bodyCard()}
  <div class="card"><h2>${ic("trend")} Strength <span class="sub">est. 1RM</span></h2>
    ${usedEx.length ? `<div class="chips" style="margin-bottom:10px">${usedEx.map((id) => `<button class="chip ${chartEx === id ? "on" : ""}" data-a="chartEx" data-id="${id}">${EX[id].name}</button>`).join("")}</div>${lineChart(sp, { color: "#FF6B35" })}` : `<div class="empty">Finish a workout to start tracking strength.</div>`}
  </div>
  ${volumeCard()}
  ${calendarCard()}
  ${prs.length ? `<div class="card"><h2>${ic("trophy")} Personal bests</h2>${prs.map((x) => `<div class="list-item tap" data-a="exDetail" data-id="${x.id}"><div class="grow"><b>${EX[x.id].name}</b><div class="dim small">${fwu(x.b.w)} × ${x.b.r}</div></div><span class="num" style="color:var(--ember2);font-weight:800">${fwu(x.e)}</span></div>`).join("")}</div>` : ""}
  <div class="card glow" style="--glow:rgba(183,148,255,.2)"><h2><span class="sparkle">${ic("spark")}</span> AI Coach</h2>
    ${S.ai.key ? `<div class="chips" style="margin-bottom:10px">${["Review my last 2 weeks", "Am I eating enough to grow?", "Should I deload?", "Build me a 4-day plan"].map((q) => `<button class="chip" data-a="aiAsk" data-q="${esc(q)}">${q}</button>`).join("")}</div>
      <div class="field" style="margin-bottom:10px"><textarea id="aiq" placeholder="Ask anything about your training or diet…"></textarea></div>
      <button class="btn primary block sm" data-a="aiAsk">Ask coach</button><div id="aiout" class="ai-out" style="margin-top:14px">${S.ai.log.length ? md(S.ai.log[S.ai.log.length - 1].a) : ""}</div>`
    : `<p class="dim small" style="margin:0 0 12px">The built-in coach already runs on-device. Connect Claude for deeper, conversational coaching that reads your whole training and nutrition history.</p><button class="btn block sm" data-a="settings">Connect AI coach</button>`}
  </div>`;
}

// ═════════════ AI (Claude) ═════════════
function md(t) {
  const lines = esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").split("\n");
  let out = "", inList = false;
  for (const l of lines) {
    const m = l.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/);
    if (m) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${m[1]}</li>`; }
    else { if (inList) { out += "</ul>"; inList = false; } if (l.replace(/^#+\s*/, "").trim()) out += `<p>${l.replace(/^#+\s*/, "")}</p>`; }
  }
  return out + (inList ? "</ul>" : "");
}
function aiContext() {
  const p = S.profile, T = targets(), g = gainRate();
  const days = Array.from({ length: 14 }, (_, i) => addDays(dkey(), -i));
  const logged = days.filter((d) => dayFood(d).length);
  const avg = (fn) => (logged.length ? Math.round(sum(logged.map(fn)) / logged.length) : 0);
  const sess = S.sessions.slice(-12).map((s) => `${dkey(s.end)} ${s.name}: ` + s.entries.map((e) => `${EX[e.exId].name} ${e.sets.map((x) => `${fw(x.w)}x${x.r}${x.rpe ? "@" + x.rpe : ""}`).join(",")}`).join("; ")).join("\n");
  return `ATHLETE: ${p.sex === "m" ? "male" : "female"}, ${p.age}y, ${Math.floor(p.heightIn / 12)}'${p.heightIn % 12}", current ${fwu(curWeight())} (started ${fwu(S.weights[0]?.lb ?? p.weightLb)}). Goal: ${PACE[p.pace].l} (${PACE[p.pace].lo}-${PACE[p.pace].hi} lb/wk). Trains ~${p.days}x/week. Units: ${U()}.
TARGETS: ${T.kcal} kcal, ${T.protein}g protein, ${T.carbs}g carbs, ${T.fat}g fat, water ${fwater(T.water)} ${wUnit()}.
LAST 14 DAYS NUTRITION: ${logged.length} days logged; avg ${avg((d) => dayTotals(d).kcal)} kcal, ${avg((d) => dayTotals(d).p)}g protein. Avg water ${fwater(Math.round(sum(days.map((d) => waterOz(d))) / 14))} ${wUnit()}.
WEIGHT TREND: ${g ? g.perWeek.toFixed(2) + " lb/week over " + Math.round(g.span) + " days" : "not enough data"}.
ROUTINES: ${S.routines.map((r) => `${r.name} [${r.exercises.map((e) => `${EX[e.exId].name} ${e.sets}x${e.repMin}-${e.repMax}`).join(", ")}]`).join(" | ") || "none"}
RECENT SESSIONS (weight x reps @RPE):
${sess || "none yet"}`;
}
let AnthropicMod = null;
async function askClaude(question, outEl) {
  if (!S.ai.key) { toast("Add your Claude API key in Settings"); return; }
  outEl.innerHTML = `<div class="shimmer" style="width:90%"></div><div class="shimmer" style="width:75%"></div><div class="shimmer" style="width:82%"></div>`;
  try {
    AnthropicMod ||= (await import("https://esm.sh/@anthropic-ai/sdk")).default;
    const client = new AnthropicMod({ apiKey: S.ai.key, dangerouslyAllowBrowser: true });
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: `You are FORGE Coach, an expert strength & hypertrophy coach and sports nutritionist inside a workout-tracking app. The athlete is bulking (trying to GAIN weight and muscle). Use their real logged data below. Be direct, specific and encouraging, like a great coach texting their athlete: name exact weights, reps, foods and calorie numbers. Base progression advice on progressive overload (double progression, RPE). Keep answers under 220 words, use short paragraphs or bullets, no headings. You are not a doctor; flag pain or injury to a professional.\n\n${aiContext()}`,
      messages: [...S.ai.log.slice(-3).flatMap((x) => [{ role: "user", content: x.q }, { role: "assistant", content: x.a }]), { role: "user", content: question }],
    });
    if (response.stop_reason === "refusal") { outEl.innerHTML = `<p class="dim">The coach couldn't answer that one. Try rephrasing.</p>`; return; }
    const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
    S.ai.log.push({ q: question, a: text, t: Date.now() }); S.ai.log = S.ai.log.slice(-20); save();
    outEl.innerHTML = md(text);
  } catch (err) {
    const A = AnthropicMod;
    let msg = "Couldn't reach the coach. Check your connection.";
    if (A && err instanceof A.AuthenticationError) msg = "That API key was rejected. Re-check it in Settings.";
    else if (A && err instanceof A.RateLimitError) msg = "Rate limited — try again in a minute.";
    else if (A && err instanceof A.APIStatusError) msg = `API error (${err.status}): ${esc(err.message).slice(0, 160)}`;
    outEl.innerHTML = `<p style="color:var(--bad)">${msg}</p>`;
  }
}

// ═════════════ Settings / onboarding ═════════════
function profileForm(p) {
  const ft = Math.floor((p.heightIn || 70) / 12), inch = (p.heightIn || 70) % 12;
  return `
    <div class="field"><label>First name</label><input id="pf-name" value="${esc(p.name || "")}" placeholder="What should the coach call you?"></div>
    <div class="field"><label>Sex (for calorie math)</label><div class="seg" id="pf-sex">${[["m", "Male"], ["f", "Female"]].map(([v, l]) => `<button class="${(p.sex || "m") === v ? "on" : ""}" data-a="seg" data-v="${v}">${l}</button>`).join("")}</div></div>
    <div class="three"><div class="field"><label>Age</label><input id="pf-age" inputmode="numeric" value="${p.age || ""}" placeholder="e.g. 28"></div><div class="field"><label>Height ft</label><input id="pf-ft" inputmode="numeric" value="${ft}"></div><div class="field"><label>in</label><input id="pf-in" inputmode="numeric" value="${inch}"></div></div>
    <div class="field"><label>Units for lifting & body weight</label><div class="seg" id="pf-units">${["lb", "kg"].map((v) => `<button class="${(p.units || "lb") === v ? "on" : ""}" data-a="seg" data-v="${v}">${v}</button>`).join("")}</div></div>
    <div class="field"><label>Current body weight (${p.units || "lb"})</label><input id="pf-w" inputmode="decimal" value="${p.weightLb ? fw(p.weightLb) : ""}" placeholder="e.g. 165"><div id="pf-w-err" class="err"></div></div>
    <div class="field"><label>Training days per week</label><div class="seg" id="pf-days">${[3, 4, 5, 6].map((v) => `<button class="${(p.days || 4) === v ? "on" : ""}" data-a="seg" data-v="${v}">${v}</button>`).join("")}</div></div>
    <div class="field"><label>Daily activity</label>${ACT.map((a) => `<button class="opt ${Math.abs((p.activity || 1.55) - a.v) < 0.01 ? "on" : ""}" data-a="opt" data-g="act" data-v="${a.v}"><b>${a.l}</b></button>`).join("")}</div>
    <div class="field"><label>Bulk pace</label>${Object.entries(PACE).map(([k, v]) => `<button class="opt ${(p.pace || "steady") === k ? "on" : ""}" data-a="opt" data-g="pace" data-v="${k}"><b>${v.l}</b><span>${v.d}</span></button>`).join("")}</div>`;
}
function readProfile(root) {
  const seg = (id) => $(`#${id} .on`, root)?.dataset.v;
  const opt = (g) => $(`.opt.on[data-g="${g}"]`, root)?.dataset.v;
  const units = seg("pf-units") || "lb";
  const wRaw = parseFloat($("#pf-w", root).value);
  return {
    name: $("#pf-name", root).value.trim(), sex: seg("pf-sex") || "m", age: parseInt($("#pf-age", root).value) || 28,
    heightIn: (parseInt($("#pf-ft", root).value) || 5) * 12 + (parseInt($("#pf-in", root).value) || 0),
    units, weightLb: units === "kg" ? wRaw * LB : wRaw, days: +(seg("pf-days") || 4), activity: +(opt("act") || 1.55), pace: opt("pace") || "steady",
  };
}
function onboarding() {
  const sh = openSheet("Welcome to FORGE", `
    <div class="hero" style="--c1:#2A1408"><div class="eyebrow">Your bulk starts here</div><h3>Get stronger every week.</h3><p>Log lifts and the coach tells you exactly when to add weight. Calories, protein and water are tuned for gaining.</p></div>
    ${/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone ? `<div class="note" style="margin-bottom:14px"><b>Tip:</b> install first. Tap Share → <b>Add to Home Screen</b>, then set up from the new icon. Safari and the Home Screen app keep separate data.</div>` : ""}
    ${profileForm({})}
    <div class="field"><label>Starter program</label>
      <button class="opt on" data-a="opt" data-g="tpl" data-v="ppl"><b>Push / Pull / Legs</b><span>Classic hypertrophy split · 3–6 days/week</span></button>
      <button class="opt" data-a="opt" data-g="tpl" data-v="fb"><b>Full Body Starter</b><span>Great if you're new or training 3x/week</span></button>
      <button class="opt" data-a="opt" data-g="tpl" data-v="none"><b>I'll build my own</b><span>Start from the exercise library</span></button></div>
    <button class="btn primary block" data-a="finishOnboard">Let's go ${ic("chev")}</button>`, { full: true });
  $(".sh-hdr .iconbtn", sh).remove();
}
function settingsSheet() {
  openSheet("Settings", `
    ${profileForm(S.profile)}
    <button class="btn primary block" data-a="saveProfile" style="margin-bottom:22px">Save profile</button>
    <div class="section-title">Training</div>
    <div class="card"><div class="field"><label>Empty barbell weight (${U()})</label><input inputmode="decimal" data-i="barw" value="${fw(barLb())}"></div>
    <button class="toggle ${(S.prefs?.autoWarm ?? true) ? "on" : ""}" data-a="togglePref" data-k="autoWarm"><span><b>Auto warm-up sets</b><br><span class="dim small">Adds ramp-up sets to barbell compound lifts</span></span><i></i></button></div>
    <div class="section-title">AI coach (Claude)</div>
    <div class="card"><p class="dim small" style="margin:0 0 12px">Paste a Claude API key from <b>console.anthropic.com</b> to unlock the conversational coach. It's stored only on this phone and sent only to Anthropic. Usage is billed to your Anthropic account (a few cents per question).</p>
    <div class="field"><label>API key</label><input id="ai-key" type="password" autocomplete="off" value="${esc(S.ai.key)}" placeholder="sk-ant-…"></div>
    <button class="btn block sm" data-a="saveKey">Save key</button></div>
    <div class="section-title">Data</div>
    <div class="card"><p class="dim small" style="margin:0 0 12px">Everything is saved on this phone. Back up weekly — pick "Save to Files" › iCloud Drive.${S.lastBackup ? ` Last backup: ${fmtDate(S.lastBackup)}.` : ""}</p>
    <div class="two"><button class="btn sm" data-a="backup">Back up now</button><label class="btn sm" style="position:relative">Import<input type="file" accept=".json" data-i="import" style="position:absolute;inset:0;opacity:0"></label></div>
    <button class="btn block sm ghost danger" data-a="reset" style="margin-top:10px">Erase all data</button></div>
    <p class="mute small" style="text-align:center">FORGE · progressive overload coach</p>`, { full: true });
}

// ═════════════ Actions ═════════════
const A = {
  goProgress: () => { tab = "progress"; render(); $("#main").scrollTop = 0; },
  tab: (el) => { tab = el.dataset.k; closeAllSheets(); render(); $("#main").scrollTop = 0; },
  closeSheet: () => closeSheet(),
  settings: () => settingsSheet(),
  water: (el) => { const k = tab === "fuel" ? fuelDay : dkey(); S.water[k] = Math.max(0, (S.water[k] || 0) + +el.dataset.oz); save(); render(true); if (+el.dataset.oz > 0 && S.water[k] >= targets().water && S.water[k] - el.dataset.oz < targets().water) toast("💧 Water goal hit!"); },
  startRoutine: (el) => { if (S.active && !confirm("A workout is already in progress. Replace it?")) return; startWorkout(S.routines.find((r) => r.id === el.dataset.id)); },
  startEmpty: () => startWorkout(null),
  loadTemplates: (el) => { loadTemplates(el.dataset.set); render(); },
  loadTemplatesMenu: () => openSheet("Add template", TEMPLATES.map((t) => `<button class="opt" data-a="addTpl" data-n="${t.name}"><b><span class="dot" style="display:inline-block;background:${t.color};margin-right:8px"></span>${t.name}</b><span>${t.ex.map(([id]) => EX[id].name).join(" · ")}</span></button>`).join("")),
  addTpl: (el) => { loadTemplates(el.dataset.n); closeSheet(); render(); toast("Routine added"); },
  newRoutine: () => { const r = { id: uid(), name: "New routine", color: COLORS[S.routines.length % COLORS.length], exercises: [] }; S.routines.push(r); save(); routineEditor(r.id); },
  editRoutine: (el) => routineEditor(el.dataset.id),
  rcolor: (el) => { S.routines.find((r) => r.id === el.dataset.id).color = el.dataset.c; save(); routineEditor(el.dataset.id); },
  rmove: (el) => { const r = S.routines.find((x) => x.id === el.dataset.id), i = +el.dataset.i, j = i + +el.dataset.d; if (j < 0 || j >= r.exercises.length) return; [r.exercises[i], r.exercises[j]] = [r.exercises[j], r.exercises[i]]; save(); routineEditor(r.id); },
  rdel: (el) => { const r = S.routines.find((x) => x.id === el.dataset.id); r.exercises.splice(+el.dataset.i, 1); save(); routineEditor(r.id); },
  rdelete: (el) => { if (!confirm("Delete this routine? Your past workouts are kept.")) return; S.routines = S.routines.filter((r) => r.id !== el.dataset.id); save(); closeSheet(); },
  pickExercise: (el) => pickExerciseSheet(el.dataset.mode, el.dataset.id),
  pickEx: (el) => {
    const id = el.dataset.id, ex = EX[id];
    const cfg = { sets: 3, repMin: ex.kind === "compound" ? 6 : 10, repMax: ex.kind === "compound" ? 10 : 15, rest: defaultRest(id) };
    if (pickCtx.mode === "workout") { S.active.entries.push(makeEntry(id, cfg)); save(); closeSheet(); render(true); toast(`Added ${ex.name}`); }
    else if (pickCtx.mode === "routine") { S.routines.find((r) => r.id === pickCtx.rid).exercises.push({ exId: id, ...cfg }); save(); closeSheet(); routineEditor(pickCtx.rid); toast(`Added ${ex.name}`); }
  },
  addToRoutineMenu: (el) => {
    if (!S.routines.length) return toast("Create a routine first (Train tab)");
    openSheet("Add to routine", S.routines.map((r) => `<button class="opt" data-a="addToRoutine" data-id="${el.dataset.id}" data-r="${r.id}"><b>${esc(r.name)}</b><span>${r.exercises.length} exercises</span></button>`).join("") + (S.active ? `<button class="opt" data-a="addToRoutine" data-id="${el.dataset.id}" data-r="active"><b>Current workout</b><span>${esc(S.active.name)}</span></button>` : ""));
  },
  addToRoutine: (el) => {
    const id = el.dataset.id, ex = EX[id], cfg = { sets: 3, repMin: ex.kind === "compound" ? 6 : 10, repMax: ex.kind === "compound" ? 10 : 15, rest: defaultRest(id) };
    if (el.dataset.r === "active") S.active.entries.push(makeEntry(id, cfg));
    else S.routines.find((r) => r.id === el.dataset.r).exercises.push({ exId: id, ...cfg });
    save(); closeSheet(); toast(`${ex.name} added`); render(true);
  },
  checkSet: (el) => checkSet(+el.dataset.ei, +el.dataset.si),
  addSet: (el) => { const e = S.active.entries[+el.dataset.ei], l = e.sets[e.sets.length - 1]; e.sets.push({ w: l ? l.w : "", r: "", tr: l ? l.tr : e.cfg.repMin, rpe: "", done: false }); save(); render(true); },
  removeSet: (el) => { const e = S.active.entries[+el.dataset.ei]; if (e.sets.length > 1) e.sets.pop(); save(); render(true); },
  entryMenu: (el) => {
    const ei = +el.dataset.ei, e = S.active.entries[ei];
    openSheet(EX[e.exId].name, `
      <div class="three"><div class="field"><label>Min reps</label><input inputmode="numeric" id="em-min" value="${e.cfg.repMin}"></div><div class="field"><label>Max reps</label><input inputmode="numeric" id="em-max" value="${e.cfg.repMax}"></div><div class="field"><label>Rest (s)</label><input inputmode="numeric" id="em-rest" value="${e.cfg.rest}"></div></div>
      <div class="two"><div class="field"><label>Weight jump (${U()})</label><input inputmode="decimal" data-i="exinc" data-id="${e.exId}" value="${S.exSet?.[e.exId]?.inc ? fw(S.exSet[e.exId].inc) : ""}" placeholder="${incFor(EX[e.exId])} (auto)"></div><div></div></div>
      <div class="field"><label>Note</label><textarea data-i="exnote" data-id="${e.exId}" placeholder="Seat height, grip, cues…">${esc(S.exSet?.[e.exId]?.note || "")}</textarea></div>
      <button class="btn primary block" data-a="entrySave" data-ei="${ei}" style="margin-bottom:10px">Save</button>
      ${ei < S.active.entries.length - 1 ? `<button class="btn block sm" data-a="ssToggle" data-ei="${ei}" style="margin-bottom:10px">${e.cfg.ssNext ? "Remove superset" : `Superset with ${EX[S.active.entries[ei + 1].exId].name}`}</button>` : ""}
      <div class="two" style="margin-bottom:10px"><button class="btn sm" data-a="entryMove" data-ei="${ei}" data-d="-1">${ic("up")} Move up</button><button class="btn sm" data-a="entryMove" data-ei="${ei}" data-d="1">${ic("down")} Move down</button></div>
      <button class="btn block sm" data-a="exDetail" data-id="${e.exId}" style="margin-bottom:10px">View form guide</button>
      <button class="btn block ghost danger" data-a="entryDel" data-ei="${ei}">Remove exercise</button>`);
  },
  entrySave: (el) => { const e = S.active.entries[+el.dataset.ei]; e.cfg.repMin = +$("#em-min").value || e.cfg.repMin; e.cfg.repMax = Math.max(e.cfg.repMin, +$("#em-max").value || e.cfg.repMax); e.cfg.rest = +$("#em-rest").value || e.cfg.rest; const sg = suggest(e.exId, { ...e.cfg, sets: e.sets.length }); e.sug = sg; e.sets.forEach((s, i) => !s.done && (s.tr = sg.reps[i] ?? e.cfg.repMin)); save(); closeSheet(); render(true); },
  entryMove: (el) => { const a = S.active.entries, i = +el.dataset.ei, j = i + +el.dataset.d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); closeSheet(); render(true); },
  entryDel: (el) => { S.active.entries.splice(+el.dataset.ei, 1); save(); closeSheet(); render(true); },
  finish: () => { const open = sum(S.active.entries.map((e) => e.sets.filter((s) => !s.done && !s.warm).length)); if (open && !confirm(`${open} set${open > 1 ? "s" : ""} not checked off. Finish anyway? (Unchecked sets are dropped.)`)) return; finishWorkout(); },
  discard: () => { if (confirm("Discard this workout? Nothing will be saved.")) { S.active = null; S.rest = null; save(); render(); } },
  rest: (el) => { const d = +el.dataset.d; if (!d) S.rest = null; else S.rest.end = Math.max(Date.now(), S.rest.end + d * 1000); S.rest && (S.rest.fired = false); save(); renderRest(); },
  viewSession: (el) => {
    const s = S.sessions.find((x) => x.id === el.dataset.id);
    openSheet(esc(s.name), `<div class="dim small" style="margin-bottom:12px">${fmtDate(s.end)} · ${dur(s.end - s.start)}</div>${s.entries.map((e) => `<div class="card" style="padding:14px"><b>${EX[e.exId].name}</b><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">${e.sets.map((x) => `<span class="pill num">${fw(x.w)} × ${x.r}${x.rpe ? ` @${x.rpe}` : ""}</span>`).join("")}</div></div>`).join("")}
      <button class="btn block ghost danger" data-a="delSession" data-id="${s.id}">Delete workout</button>`);
  },
  delSession: (el) => { if (!confirm("Delete this workout from history?")) return; S.sessions = S.sessions.filter((s) => s.id !== el.dataset.id); save(); closeSheet(); render(true); },
  exDetail: (el) => exDetail(el.dataset.id),
  fav: (el, ev) => {
    ev.stopPropagation();
    const id = el.dataset.id, i = S.favorites.indexOf(id);
    i >= 0 ? S.favorites.splice(i, 1) : S.favorites.push(id); save();
    toast(i >= 0 ? "Removed from go-tos" : `${ic("star")} Added to your go-tos`);
    if (el.dataset.refresh) { closeSheet(); setTimeout(() => exDetail(id), 50); }
    if (tab === "library") refreshLib("");
  },
  libG: (el) => { libFilter.g = el.dataset.g; reLibControls(el.dataset.mode); },
  libEq: (el) => { libFilter.eq = el.dataset.eq; reLibControls(el.dataset.mode); },
  libFav: (el) => { libFilter.fav = !libFilter.fav; reLibControls(el.dataset.mode); },
  step: (el) => setStep(+el.dataset.i),
  stepNext: () => setStep(curStep() + 1),
  stepPrev: () => setStep(curStep() - 1),
  day: (el) => { const n = addDays(fuelDay, +el.dataset.d); if (n > dkey()) return; fuelDay = n; render(true); },
  addFood: () => { if (tab !== "fuel") fuelDay = dkey(); addFoodSheet(); },
  foodTab: (el) => { $$(".seg button", sheetBody()).forEach((b) => b.classList.toggle("on", b === el)); $("#ft-quick").style.display = el.dataset.t === "quick" ? "" : "none"; $("#ft-custom").style.display = el.dataset.t === "custom" ? "" : "none"; },
  quickFood: (el) => portionSheet(JSON.parse(el.dataset.f)),
  saveCustomFood: () => {
    const name = $("#cf-name").value.trim(), kcal = +$("#cf-kcal").value;
    if (!name || !kcal) return toast("Add a name and calories");
    const f = [name, kcal, +$("#cf-p").value || 0, +$("#cf-c").value || 0, +$("#cf-f").value || 0], sv = +$("#cf-sv").value || 1;
    if ($("#cf-save").checked && !S.customFoods.some((x) => x.name === name)) S.customFoods.unshift({ name, kcal: f[1], p: f[2], c: f[3], f: f[4] });
    logFood(f, sv); closeSheet(); render(true); toast(`Logged ${esc(name)}`);
  },
  delFood: (el) => { S.food[fuelDay] = dayFood(fuelDay).filter((f) => f.id !== el.dataset.id); save(); render(true); },
  applyAdjust: () => { const a = calorieAdvice(); if (!a) return; S.calAdjust = (S.calAdjust || 0) + a.delta; S.lastAdjust = Date.now(); save(); render(true); toast(`Daily target now ${targets().kcal.toLocaleString()} kcal`); },
  logWeight: () => {
    openSheet("Log body weight", `<div class="field"><label>Weight (${U()})</label><input id="lw" inputmode="decimal" value="${fw(curWeight())}" style="font-size:28px;height:64px;text-align:center;font-weight:800"></div><p class="dim small">Best taken in the morning, after the bathroom, before eating.</p><button class="btn primary block" data-a="saveWeight">Save</button>`);
    setTimeout(() => $("#lw")?.select(), 400);
  },
  saveWeight: () => {
    const v = parseFloat($("#lw").value); if (!v) return;
    const lb = fromD(v), k = dkey(); S.weights = S.weights.filter((w) => w.d !== k); S.weights.push({ d: k, lb }); S.weights.sort((a, b) => a.d.localeCompare(b.d));
    save(); closeSheet(); render(true); toast("Weight logged");
  },
  chartEx: (el) => { chartEx = el.dataset.id; render(true); },
  seg: (el) => { $$("button", el.parentElement).forEach((b) => b.classList.toggle("on", b === el)); },
  opt: (el) => { $$(`.opt[data-g="${el.dataset.g}"]`, el.closest(".sh-body")).forEach((b) => b.classList.toggle("on", b === el)); },
  finishOnboard: (el) => {
    const root = el.closest(".sh-body"), p = readProfile(root), w = $("#pf-w", root);
    if (!p.weightLb || p.weightLb < 60) {
      w.classList.add("bad"); w.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => w.focus(), 350);
      $("#pf-w-err", root).textContent = "Type your body weight here. The grey number is only an example.";
      return;
    }
    S.profile = p; S.weights = [{ d: dkey(), lb: p.weightLb }];
    const tpl = $('.opt.on[data-g="tpl"]', root)?.dataset.v;
    if (tpl && tpl !== "none") loadTemplates(tpl);
    save(); closeAllSheets(); render(); toast(`Targets set: ${targets().kcal.toLocaleString()} kcal · ${targets().protein} g protein`);
  },
  saveProfile: (el) => {
    const p = readProfile(el.closest(".sh-body"));
    const oldW = curWeight();
    S.profile = { ...S.profile, ...p, weightLb: S.profile.weightLb };
    if (p.weightLb && Math.abs(p.weightLb - oldW) > 0.2) { const k = dkey(); S.weights = S.weights.filter((w) => w.d !== k); S.weights.push({ d: k, lb: p.weightLb }); }
    save(); closeSheet(); render(); toast("Profile saved");
  },
  saveKey: () => { S.ai.key = $("#ai-key").value.trim(); save(); toast(S.ai.key ? "AI coach connected" : "Key removed"); },
  aiAsk: (el) => { const q = el.dataset.q || $("#aiq")?.value.trim(); if (!q) return; if ($("#aiq")) $("#aiq").value = ""; askClaude(q, $("#aiout")); },
  aiDebrief: (el) => {
    const s = S.sessions.find((x) => x.id === el.dataset.id);
    const out = $("#debrief .ai-out"); out.classList.remove("dim", "small"); el.remove();
    askClaude(`I just finished "${s.name}" (${dur(s.end - s.start)}). Give me a short debrief: what went well, anything that looks off (reps falling off, RPE too high, volume), and exact targets for next time.`, out);
  },
  export: () => {
    const blob = new Blob([JSON.stringify({ ...S, ai: { ...S.ai, key: "" } }, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `forge-backup-${dkey()}.json`; a.click();
  },
  reset: () => { if (confirm("Erase ALL workouts, food logs and settings? This can't be undone.") && confirm("Really erase everything?")) { localStorage.removeItem(KEY); window.clearMirror ? clearMirror().finally(() => location.reload()) : location.reload(); } },
};
function reLibControls(mode) {
  if (mode === "pick") { const b = sheetBody(); const html = libControls("pick"); const tmp = document.createElement("div"); tmp.innerHTML = html; $$(".chips", b).forEach((c, i) => c.replaceWith($$(".chips", tmp)[i])); refreshLib("pick"); }
  else render(true);
}

document.addEventListener("click", (ev) => {
  const el = ev.target.closest("[data-a]");
  if (!el || el.disabled) return;
  const fn = A[el.dataset.a];
  if (fn) { ev.preventDefault(); fn(el, ev); }
});
document.addEventListener("input", (ev) => {
  const el = ev.target, k = el.dataset?.i; if (!k) return;
  if ((k === "w" || k === "r" || k === "rpe") && S.active) {
    const s = S.active.entries[+el.dataset.ei].sets[+el.dataset.si];
    const v = el.value.trim();
    if (k === "w") s.w = v === "" ? "" : fromD(parseFloat(v) || 0);
    if (k === "r") s.r = v === "" ? "" : parseInt(v) || 0;
    if (k === "rpe") s.rpe = v;
    save();
  } else if (k === "libq") { libFilter.q = el.value; refreshLib(el.dataset.mode === "pick" ? "pick" : ""); }
  else if (k === "foodq") { const q = el.value.toLowerCase(); $$("#foodlist .food").forEach((f) => (f.style.display = f.textContent.toLowerCase().includes(q) ? "" : "none")); offSearch(el.value); }
  else if (k === "rname") { S.routines.find((r) => r.id === el.dataset.id).name = el.value; save(); }
  else if (k === "rcfg") { const r = S.routines.find((x) => x.id === el.dataset.id); r.exercises[+el.dataset.x][el.dataset.k] = parseInt(el.value) || 0; save(); }
});
document.addEventListener("change", (ev) => {
  const el = ev.target;
  if (el.dataset?.i === "import" && el.files[0]) {
    el.files[0].text().then(async (t) => { try { const d = JSON.parse(t); if (!d.v) throw 0; const key = S.ai.key, photos = d.photos || []; delete d.photos; S = Object.assign(blank(), d); S.ai.key = key; save(); for (const p of photos) await idb.put(p); closeAllSheets(); render(); toast("Backup restored"); } catch { toast("That file isn't a FORGE backup"); } });
  }
  if (el.dataset?.i === "rcfg") { const r = S.routines.find((x) => x.id === el.dataset.id), e = r.exercises[+el.dataset.x]; e.sets = clamp(e.sets || 1, 1, 10); e.repMin = clamp(e.repMin || 1, 1, 100); e.repMax = Math.max(e.repMin, e.repMax || e.repMin); save(); }
});
// refresh when returning to the app (new day, rest timer, etc.)
document.addEventListener("visibilitychange", () => { if (!document.hidden && !sheetStack.length) render(true); });

// ═════════════ Boot ═════════════
function boot() {
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
}
