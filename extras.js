/* FORGE — extras: food search/scan/AI photo, meal ideas, plate calculator, warm-ups,
   weekly muscle volume, calendar, weekly recap, body tracking, backups. Loaded after app.js. */
"use strict";

// ═════════════ Photos store (IndexedDB — localStorage is too small for images) ═════════════
const idb = {
  _db: null,
  open() {
    return (this._db ||= new Promise((res, rej) => {
      const r = indexedDB.open("forge", 2);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains("photos")) db.createObjectStore("photos", { keyPath: "id" });
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
      };
      r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); this._db = null; }; res(r.result); };
      r.onerror = () => { this._db = null; rej(r.error); };
      r.onblocked = () => { this._db = null; rej(new Error("blocked")); };
    }));
  },
  async tx(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction("photos", mode); const q = fn(t.objectStore("photos")); t.oncomplete = () => res(q?.result); t.onerror = () => rej(t.error); }); },
  async all() { return ((await this.tx("readonly", (s) => s.getAll())) || []).sort((a, b) => a.t - b.t); },
  put(o) { return this.tx("readwrite", (s) => s.put(o)); },
  del(id) { return this.tx("readwrite", (s) => s.delete(id)); },
  async kv(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction("kv", mode); const q = fn(t.objectStore("kv")); t.oncomplete = () => res(q?.result); t.onerror = () => rej(t.error); }); },
};
// Mirror of the localStorage save, written shortly after each change.
let mirrorT;
window.mirrorState = (j) => { clearTimeout(mirrorT); mirrorT = setTimeout(() => idb.kv("readwrite", (s) => s.put(j, "state")).catch(() => {}), 400); };
window.clearMirror = () => idb.kv("readwrite", (s) => s.delete("state")).catch(() => {});
function resizeImage(file, max = 1024, q = 0.82) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", q));
    };
    img.onerror = rej; img.src = url;
  });
}

// ═════════════ Food: portions, search, barcode, AI photo, meal ideas ═════════════
// food tuple: [name, kcal, protein, carbs, fat, servingLabel?, gramsPerServing?]
let portionFood = null;
function portionSheet(f) {
  portionFood = f;
  const per = f[5] ? `per ${esc(f[5])}` : "per serving";
  openSheet(esc(f[0]), `
    <div class="card" style="padding:16px"><div class="row between"><span class="dim small">${per}</span><b class="num" style="font-size:22px">${f[1]} kcal</b></div>
      <div class="three" style="margin-top:12px;text-align:center">
        <div><b class="num" style="color:var(--protein)">${f[2]}g</b><div class="mute small">Protein</div></div>
        <div><b class="num" style="color:var(--carb)">${f[3]}g</b><div class="mute small">Carbs</div></div>
        <div><b class="num" style="color:var(--fat)">${f[4]}g</b><div class="mute small">Fat</div></div></div></div>
    <details class="fix" ${f[7] ? "open" : ""}><summary>${f[7] ? `<span style="color:var(--warn)">${ic("alert")} These database numbers don't add up — check the label</span>` : "Edit values"}</summary>
      <div class="two" style="margin-top:10px">${[["kcal", 1, "Calories"], ["p", 2, "Protein g"], ["c", 3, "Carbs g"], ["f", 4, "Fat g"]].map(([k, i, l]) => `<div class="field"><label>${l}</label><input id="pe-${k}" inputmode="decimal" value="${f[i]}"></div>`).join("")}</div></details>
    <div class="section-title" style="margin-top:6px">How much?</div>
    <div class="portions">${[0.5, 1, 1.5, 2, 3].map((x) => `<button class="btn ${x === 1 ? "primary" : ""}" data-a="logPortion" data-x="${x}">${x}×</button>`).join("")}</div>
    <div class="two" style="margin-top:12px">
      <div class="field"><label>Servings</label><input id="pt-x" inputmode="decimal" placeholder="1.25"></div>
      ${f[6] ? `<div class="field"><label>Or grams</label><input id="pt-g" inputmode="decimal" placeholder="${Math.round(f[6])}"></div>` : "<div></div>"}
    </div>
    <button class="btn block" data-a="logPortion">Log amount</button>`);
}
function logPortion(x) {
  let f = portionFood; if (!f) return;
  if ($("#pe-kcal")) f = [f[0], +$("#pe-kcal").value || 0, +$("#pe-p").value || 0, +$("#pe-c").value || 0, +$("#pe-f").value || 0];
  if (!x) { const g = parseFloat($("#pt-g")?.value); x = g && f[6] ? g / f[6] : parseFloat($("#pt-x").value); }
  if (!x || x <= 0) return toast("Enter an amount");
  x = Math.round(x * 100) / 100;
  logFood(f, x); closeAllSheets(); render(true);
  toast(`Logged ${esc(f[0]).slice(0, 28)} · ${Math.round(f[1] * x)} kcal`);
}

const OFF_FIELDS = "product_name,brands,nutriments,serving_quantity,serving_size,code";
function offToFood(p, lenient = false) {
  const n = p.nutriments || {}, brand = String((Array.isArray(p.brands) ? p.brands[0] : (p.brands || "").split(",")[0]) || "").replace(/^[a-z]{2}:/, "");
  // reject physically impossible or self-contradicting entries (user-submitted data)
  const k100 = +n["energy-kcal_100g"], P = +n.proteins_100g || 0, C = +n.carbohydrates_100g || 0, F = +n.fat_100g || 0;
  let suspect = k100 > 900 || P + C + F > 101;
  if (k100 > 30 && P + C + F > 0) { const est = 4 * P + 4 * C + 9 * F; if (Math.abs(est - k100) / k100 > 0.4) suspect = true; }
  if (suspect && !lenient) return null;
  const pname = (p.product_name || "").replace(/\s+/g, " ").trim();
  if (!pname) return null;
  const name = brand && !pname.toLowerCase().includes(String(brand).toLowerCase()) ? `${pname} · ${brand}` : pname;
  const sq = +p.serving_quantity;
  let val, label, grams;
  if (n["energy-kcal_serving"] != null && sq) { val = (k) => +n[k + "_serving"] || 0; grams = sq; label = `serving (${Math.round(sq)} g)`; }
  else if (n["energy-kcal_100g"] != null && sq && sq < 1500) { val = (k) => ((+n[k + "_100g"] || 0) * sq) / 100; grams = sq; label = `serving (${Math.round(sq)} g)`; }
  else if (n["energy-kcal_100g"] != null) { val = (k) => +n[k + "_100g"] || 0; grams = 100; label = "100 g"; }
  else return null;
  const g = (k) => Math.round(val(k) * 10) / 10;
  const out = [name, Math.round(val("energy-kcal")), g("proteins"), g("carbohydrates"), g("fat"), label, grams];
  if (suspect) out.push(1);
  return out;
}
let offAbort = null, offTimer = null;
function offSearch(q) {
  clearTimeout(offTimer);
  const box = $("#offres"); if (!box) return;
  if (q.trim().length < 3) { box.innerHTML = ""; return; }
  box.innerHTML = `<div class="section-title">Searching food database…</div><div class="shimmer"></div><div class="shimmer" style="width:70%"></div>`;
  offTimer = setTimeout(async () => {
    offAbort?.abort(); offAbort = new AbortController();
    try {
      const r = await fetch(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(q)}&page_size=30&fields=${OFF_FIELDS}`, { signal: offAbort.signal });
      if (!r.ok) throw new Error(r.status);
      const seenN = new Set();
      const foods = ((await r.json()).hits || []).map((p) => offToFood(p)).filter((f) => f && !seenN.has(f[0].toLowerCase()) && seenN.add(f[0].toLowerCase())).filter((f) => f && f[1] > 0).slice(0, 15);
      if (!$("#offres")) return;
      $("#offres").innerHTML = foods.length ? `<div class="section-title">From the food database</div><div class="card" style="padding:4px 16px">${foods.map(foodRow).join("")}</div>` : `<div class="empty small">No database matches. Try a brand name, or use Custom.</div>`;
    } catch (e) { if (e.name !== "AbortError" && $("#offres")) $("#offres").innerHTML = `<div class="empty small">Can't reach the food database (offline?).</div>`; }
  }, 650);
}
const foodRow = (f) => `<button class="food tap" style="width:100%;text-align:left" data-a="quickFood" data-f='${esc(JSON.stringify(f))}'><div class="grow"><b>${esc(f[0])}</b><span>${f[5] ? esc(f[5]) + " · " : ""}P ${f[2]} · C ${f[3]} · F ${f[4]}</span></div><span class="kc">${f[1]}</span><span style="color:var(--ember)">${ic("plus")}</span></button>`;

// barcode scanning — native BarcodeDetector where available, ZXing otherwise
let scanCtl = null;
function stopScan() { try { scanCtl?.stop(); } catch {} scanCtl = null; const v = $("#scanv"); v?.srcObject?.getTracks?.().forEach((t) => t.stop()); }
async function scanSheet() {
  openSheet("Scan barcode", `
    <div class="scanbox"><video id="scanv" playsinline muted autoplay></video><div class="scanframe"></div><div class="scanline"></div></div>
    <p class="dim small" id="scanmsg" style="text-align:center">Starting camera…</p>
    <div class="field"><label>Or type the barcode number</label><input id="bc-manual" inputmode="numeric" placeholder="e.g. 0737628064502"></div>
    <button class="btn block" data-a="bcLookup">Look up</button>`, { full: true, onClose: stopScan });
  try {
    const { BrowserMultiFormatReader } = await import("https://esm.sh/@zxing/browser@0.1.5");
    const reader = new BrowserMultiFormatReader();
    scanCtl = await reader.decodeFromConstraints({ video: { facingMode: "environment" } }, $("#scanv"), (res, err, ctl) => {
      if (res) { ctl.stop(); scanCtl = null; lookupBarcode(res.getText()); }
    });
    if ($("#scanmsg")) $("#scanmsg").textContent = "Point the camera at the barcode";
  } catch (e) {
    if ($("#scanmsg")) $("#scanmsg").innerHTML = `Camera unavailable${e?.name === "NotAllowedError" ? " — allow camera access in Settings › Safari" : ""}. Type the number below instead.`;
  }
}
async function lookupBarcode(code) {
  code = String(code).replace(/\D/g, "");
  if (!code) return;
  if ($("#scanmsg")) $("#scanmsg").textContent = `Looking up ${code}…`;
  try {
    const j = await (await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${OFF_FIELDS}`)).json();
    const f = j.status === 1 && offToFood(j.product, true);
    if (!f) { if ($("#scanmsg")) $("#scanmsg").textContent = "Not in the database. Add it under Custom."; toast("Product not found"); return; }
    stopScan(); closeSheet(); setTimeout(() => portionSheet(f), 200);
  } catch { toast("Lookup failed — check your connection"); }
}

// Claude helpers
async function claudeClient() {
  AnthropicMod ||= (await import("https://esm.sh/@anthropic-ai/sdk")).default;
  return new AnthropicMod({ apiKey: S.ai.key, dangerouslyAllowBrowser: true });
}
function claudeErr(err) {
  const A = AnthropicMod;
  if (A && err instanceof A.AuthenticationError) return "That API key was rejected. Re-check it in Settings.";
  if (A && err instanceof A.RateLimitError) return "Rate limited — try again in a minute.";
  if (A && err instanceof A.APIStatusError) return `API error (${err.status}).`;
  return "Couldn't reach the AI. Check your connection.";
}
const MEAL_SCHEMA = {
  type: "object", additionalProperties: false, required: ["items", "note"],
  properties: {
    note: { type: "string" },
    items: { type: "array", items: { type: "object", additionalProperties: false, required: ["name", "kcal", "protein", "carbs", "fat"],
      properties: { name: { type: "string" }, kcal: { type: "integer" }, protein: { type: "number" }, carbs: { type: "number" }, fat: { type: "number" } } } },
  },
};
let mealItems = [];
async function analyzeMeal(file) {
  if (!S.ai.key) { toast("Connect the AI coach in Settings first"); return settingsSheet(); }
  closeAllSheets();
  const data = await resizeImage(file, 1024, 0.8);
  openSheet("Meal scan", `<img src="${data}" class="mealimg"><div id="mealout"><div class="section-title">Estimating calories…</div><div class="shimmer"></div><div class="shimmer" style="width:80%"></div><div class="shimmer" style="width:60%"></div></div>`);
  try {
    const client = await claudeClient();
    const r = await client.beta.messages.create({
      model: "claude-opus-5-5", max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      output_config: { effort: "low", format: { type: "json_schema", schema: MEAL_SCHEMA } },
      system: "You are a sports nutritionist estimating the food in a photo for a calorie tracker. List each distinct food with a realistic portion in its name (e.g. 'White rice, ~1.5 cups'). Estimate calories and macros for the visible portion; when unsure, lean toward typical restaurant/home portions, not small ones. The note is one short sentence on accuracy or anything to double-check (oil, sauces).",
      messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: data.split(",")[1] } }, { type: "text", text: "Estimate this meal." }] }],
    });
    if (r.stop_reason === "refusal") throw new Error("refusal");
    const j = JSON.parse(r.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
    mealItems = j.items.map((x) => [x.name, x.kcal, Math.round(x.protein), Math.round(x.carbs), Math.round(x.fat)]);
    renderMealItems(j.note);
  } catch (e) {
    $("#mealout").innerHTML = `<p style="color:var(--bad)">${e.message === "refusal" ? "Couldn't analyze that photo." : claudeErr(e)}</p>`;
  }
}
function renderMealItems(note) {
  const box = $("#mealout"); if (!box) return;
  const tot = mealItems.reduce((a, f) => [a[0] + f[1], a[1] + f[2]], [0, 0]);
  box.innerHTML = `<div class="card" style="padding:4px 16px">${mealItems.map((f, i) => `<div class="food"><div class="grow"><b>${esc(f[0])}</b><span>P ${f[2]} · C ${f[3]} · F ${f[4]}</span></div><span class="kc">${f[1]}</span><button class="iconbtn" style="width:30px;height:30px;color:var(--mute)" data-a="mealDrop" data-i="${i}">${ic("x")}</button></div>`).join("") || `<div class="empty">No items.</div>`}</div>
    ${note ? `<p class="dim small">${esc(note)}</p>` : ""}
    <div class="portions" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px">${[0.75, 1, 1.25].map((x) => `<button class="btn sm ${x === 1 ? "primary" : ""}" data-a="mealLog" data-x="${x}">${x === 1 ? "Log" : x === 0.75 ? "Less −25%" : "More +25%"}</button>`).join("")}</div>
    <p class="mute small" style="text-align:center">Total ≈ ${tot[0]} kcal · ${tot[1]} g protein. AI estimates can be off by 20%+.</p>`;
}

// "What should I eat?" — combos of foods you already eat that fit what's left
function recentFoods(n = 12) {
  const out = [], seen = new Set();
  for (const k of Object.keys(S.food).sort().reverse()) for (const f of [...S.food[k]].reverse()) {
    const base = f.name.replace(/ ×[\d.]+$/, "");
    if (!seen.has(base) && out.length < n && !/ ×[\d.]+$/.test(f.name)) { seen.add(base); out.push([f.name, f.kcal, Math.round(f.p), Math.round(f.c), Math.round(f.f)]); }
  }
  return out;
}
function mealIdeas() {
  const T = targets(), tot = dayTotals(fuelDay), rem = T.kcal - tot.kcal, prem = T.protein - tot.p;
  if (rem < 250 || fuelDay !== dkey()) return null;
  const h = new Date().getHours(), left = h < 10 ? 4 : h < 14 ? 3 : h < 18 ? 2 : 1;
  const target = clamp(rem / left, 300, 1300), ptarget = Math.max(0, prem / left);
  const seen = new Set(), pool = [];
  for (const f of [...recentFoods(), ...S.customFoods.map((x) => [x.name, x.kcal, x.p, x.c, x.f]), ...FOODS]) if (!seen.has(f[0]) && f[1] > 40) { seen.add(f[0]); pool.push(f); }
  const P = pool.slice(0, 36), cands = [], mine = new Set([...recentFoods(), ...S.customFoods.map((x) => [x.name])].map((f) => f[0]));
  // closeness to the meal target, enough protein, fewer items, and a strong preference for foods you actually eat
  const score = (items) => { const k = sum(items.map((f) => f[1])), p = sum(items.map((f) => f[2])); return Math.abs(k - target) / target + (ptarget > 10 ? 0.9 * Math.max(0, ptarget - p) / ptarget : 0) + 0.06 * items.length - 0.12 * items.filter((f) => mine.has(f[0])).length; };
  for (let i = 0; i < P.length; i++) { cands.push([P[i]]); for (let j = i + 1; j < P.length; j++) { cands.push([P[i], P[j]]); for (let k = j + 1; k < P.length; k++) cands.push([P[i], P[j], P[k]]); } }
  cands.forEach((c) => (c.s = score(c))); cands.sort((a, b) => a.s - b.s);
  const picks = [], used = new Set();
  for (const c of cands) { if (c.some((f) => used.has(f[0]))) continue; picks.push(c); c.forEach((f) => used.add(f[0])); if (picks.length === 3) break; }
  return { target: Math.round(target), ptarget: Math.round(ptarget), left, rem, picks };
}
function mealIdeasCard() {
  const m = mealIdeas(); if (!m) return "";
  return `<div class="card glow" style="--glow:rgba(124,255,107,.12)"><h2>${ic("spark")} What to eat next <span class="sub">~${m.target} kcal · ${m.ptarget} g P</span></h2>
    <p class="dim small" style="margin:-4px 0 6px">${m.rem.toLocaleString()} kcal left across ~${m.left} meal${m.left > 1 ? "s" : ""}. Built from foods you eat:</p>
    ${m.picks.map((c, i) => `<div class="list-item"><div class="grow"><b class="small">${c.map((f) => esc(f[0])).join(" + ")}</b><div class="dim small">${sum(c.map((f) => f[1]))} kcal · ${Math.round(sum(c.map((f) => f[2])))} g protein</div></div><button class="btn sm" data-a="logIdea" data-f='${esc(JSON.stringify(c.map((f) => f.slice(0, 5))))}'>Log</button></div>`).join("")}
  </div>`;
}

// ═════════════ Plate calculator ═════════════
const PLATES = { lb: [45, 35, 25, 10, 5, 2.5], kg: [25, 20, 15, 10, 5, 2.5, 1.25] };
const PLATE_COL = ["#E5484D", "#3E8BFF", "#F5C542", "#36C275", "#ECECF1", "#8A8A99", "#C9CDD6"];
const barLb = () => S.prefs?.barLb ?? (U() === "kg" ? 20 * LB : 45);
function platesFor(totalD) {
  const bar = r05(toD(barLb())), side = (totalD - bar) / 2, list = PLATES[U()];
  let rem = side; const out = [];
  if (side < 0) return { bar, side, out, left: side };
  for (const p of list) while (rem >= p - 1e-9) { out.push(p); rem -= p; }
  return { bar, side, out, left: Math.round(rem * 100) / 100 };
}
function plateViz(out) {
  const list = PLATES[U()];
  let x = 18;
  const plates = out.map((p) => { const i = list.indexOf(p), h = 30 + (1 - i / list.length) * 70, w = p >= (U() === "kg" ? 15 : 25) ? 13 : 9; const r = `<rect x="${x}" y="${60 - h / 2}" width="${w}" height="${h}" rx="3" fill="${PLATE_COL[i]}"/>`; x += w + 2; return r; }).join("");
  return `<svg viewBox="0 0 260 120" class="chart"><rect x="0" y="54" width="18" height="12" rx="2" fill="#6A6A78"/><rect x="${x}" y="56" width="${250 - x}" height="8" rx="3" fill="#4A4A58"/><rect x="14" y="40" width="5" height="40" rx="2" fill="#8A8A99"/>${plates}</svg>`;
}
function plateSheet(lb) {
  openSheet("Plate calculator", `<div class="field"><label>Total weight (${U()})</label><input id="pc-w" inputmode="decimal" value="${lb ? fw(lb) : ""}" data-i="plates" style="font-size:26px;height:60px;text-align:center;font-weight:800"></div><div id="pc-out"></div>
    <p class="mute small">Bar = ${fw(barLb())} ${U()} (change in Settings). Plates listed are for <b>each side</b>.</p>`);
  renderPlates();
}
function renderPlates() {
  const w = parseFloat($("#pc-w")?.value), out = $("#pc-out"); if (!out) return;
  if (!w) { out.innerHTML = ""; return; }
  const r = platesFor(w);
  out.innerHTML = r.side < 0 ? `<div class="empty">That's lighter than the bar (${r.bar} ${U()}).</div>` : `<div class="card">${plateViz(r.out)}
    <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:10px">${r.out.length ? r.out.map((p) => `<span class="pill num" style="color:var(--text)">${p}</span>`).join("") : `<span class="dim small">Empty bar</span>`}</div>
    <div class="dim small" style="margin-top:8px">${r.side} ${U()} per side${r.left ? ` · <span style="color:var(--warn)">${r.left} ${U()} can't be loaded per side — round to ${fw(fromD(w - r.left * 2))}</span>` : ""}</div></div>`;
}

// ═════════════ Warm-up sets ═════════════
function warmupsFor(exId, wLb) {
  const ex = EX[exId]; if (!wLb || wLb <= 0) return [];
  if (ex.equip === "Barbell") {
    const bar = barLb(), out = [];
    if (wLb >= bar * 1.6) out.push([bar, 10]);
    [[0.5, 8], [0.7, 5], [0.85, 3]].forEach(([p, r]) => { const w = roundPlate(wLb * p); if (w > bar && w < wLb && (wLb > bar * 2 || p < 0.8)) out.push([w, r]); });
    return out;
  }
  if (["Dumbbell", "Kettlebell", "Machine", "Cable"].includes(ex.equip)) return [[roundPlate(wLb * 0.5), 10], [roundPlate(wLb * 0.75), 5]].filter(([w]) => w > 0);
  return [];
}
function addWarmups(entry) {
  if (entry.sets.some((s) => s.warm)) return false;
  const w = +(entry.sets.find((s) => !s.warm && s.w !== "")?.w || 0);
  const ws = warmupsFor(entry.exId, w); if (!ws.length) return false;
  entry.sets.unshift(...ws.map(([w, r]) => ({ w, r: "", tr: r, rpe: "", done: false, warm: true })));
  return true;
}

// ═════════════ Weekly muscle volume ═════════════
const VOL = [["chest", "Chest", 10, 20], ["lats", "Back", 10, 20], ["delts", "Shoulders", 8, 16], ["reardelts", "Rear delts", 6, 14], ["traps", "Traps", 4, 12], ["biceps", "Biceps", 8, 16], ["triceps", "Triceps", 8, 16], ["quads", "Quads", 10, 20], ["hams", "Hamstrings", 8, 16], ["glutes", "Glutes", 8, 16], ["calves", "Calves", 6, 14], ["abs", "Abs", 6, 14]];
function weekStart(offset = 0) { const n = new Date(), d = (n.getDay() + 6) % 7, s = new Date(n); s.setHours(0, 0, 0, 0); s.setDate(s.getDate() - d - offset * 7); return s.getTime(); }
function weekVolume(offset = 0) {
  const a = weekStart(offset), b = a + 7 * 864e5, v = {};
  const add = (exId, n) => { const ex = EX[exId]; if (!ex) return; ex.primary.forEach((m) => (v[m] = (v[m] || 0) + n)); ex.secondary.forEach((m) => (v[m] = (v[m] || 0) + n * 0.5)); };
  S.sessions.filter((s) => s.end >= a && s.end < b).forEach((s) => s.entries.forEach((e) => add(e.exId, e.sets.filter((x) => !x.warm).length)));
  if (offset === 0 && S.active) S.active.entries.forEach((e) => add(e.exId, e.sets.filter((x) => x.done && !x.warm).length));
  return v;
}
function volumeCard(compact = false) {
  const v = weekVolume(), maxX = 24;
  const rows = VOL.map(([m, l, lo, hi]) => {
    const n = Math.round((v[m] || 0) * 2) / 2, c = n < lo ? "var(--warn)" : n > hi * 1.3 ? "var(--bad)" : "var(--good)";
    return `<div class="volrow"><span class="small">${l}</span><div class="voltrack"><i class="zone" style="left:${(lo / maxX) * 100}%;width:${((hi - lo) / maxX) * 100}%"></i><i class="fill" style="width:${Math.min(100, (n / maxX) * 100)}%;background:${c}"></i></div><b class="num small" style="color:${c}">${n}</b></div>`;
  }).join("");
  return `<div class="card"><h2>${ic("dumbbell")} Sets per muscle <span class="sub">this week</span></h2>${rows}
    <p class="mute small" style="margin:10px 0 0">Shaded band = the 10–20 hard-set sweet spot for growth (smaller muscles need fewer). Secondary muscles count as half a set.</p></div>`;
}
function laggingMuscles() {
  const day = (new Date().getDay() + 6) % 7; if (day < 3) return [];
  const v = weekVolume(), frac = (day + 1) / 7;
  return VOL.filter(([m, , lo]) => lo >= 8 && (v[m] || 0) < lo * frac * 0.6).map(([m, l]) => [l, Math.round(v[m] || 0)]);
}

// ═════════════ Calendar heat map + weekly recap ═════════════
function calendarCard() {
  const weeks = 13, start = weekStart(weeks - 1), byDay = {};
  for (const s of S.sessions) { const k = dkey(s.end); byDay[k] = (byDay[k] || 0) + sum(s.entries.flatMap((e) => e.sets.map((x) => (x.w || 0) * x.r))) + 1; }
  const max = Math.max(1, ...Object.values(byDay)), today = dkey();
  let cells = "";
  for (let w = 0; w < weeks; w++) for (let d = 0; d < 7; d++) {
    const k = dkey(start + (w * 7 + d) * 864e5 + 3600e3), v = byDay[k], fut = k > today;
    const a = v ? 0.35 + 0.65 * (v / max) : 0;
    cells += `<rect x="${w * 22}" y="${d * 22}" width="18" height="18" rx="5" fill="${v ? `rgba(255,107,53,${a.toFixed(2)})` : fut ? "transparent" : "#1C1C25"}" ${k === today ? 'stroke="#FFB547" stroke-width="1.5"' : ""}/>`;
  }
  const n = Object.keys(byDay).filter((k) => k >= dkey(start)).length;
  return `<div class="card"><h2>${ic("timer")} Consistency <span class="sub">${n} workouts · 13 weeks</span></h2>
    <svg viewBox="-24 0 310 156" class="chart">${["M", "", "W", "", "F", "", "S"].map((l, i) => `<text x="-8" y="${i * 22 + 13}" text-anchor="end" font-size="10" fill="#5E5E6A">${l}</text>`).join("")}${cells}</svg></div>`;
}
function weekRecap(offset = 1) {
  const a = weekStart(offset), b = a + 7 * 864e5;
  const ss = S.sessions.filter((s) => s.end >= a && s.end < b);
  const days = Array.from({ length: 7 }, (_, i) => dkey(a + i * 864e5 + 3600e3));
  const logged = days.filter((d) => dayFood(d).length);
  const ws = S.weights.filter((w) => w.d >= days[0] && w.d <= days[6]);
  const prevW = S.weights.filter((w) => w.d < days[0]).pop();
  return {
    workouts: ss.length, prs: sum(ss.map((s) => s.prs || 0)),
    volume: sum(ss.flatMap((s) => s.entries.flatMap((e) => e.sets.map((x) => (x.w || 0) * x.r)))),
    kcal: logged.length ? Math.round(sum(logged.map((d) => dayTotals(d).kcal)) / logged.length) : null,
    protein: logged.length ? Math.round(sum(logged.map((d) => dayTotals(d).p)) / logged.length) : null,
    logged: logged.length, waterDays: days.filter((d) => waterOz(d) >= targets().water * 0.95).length,
    dW: ws.length && (prevW || ws.length > 1) ? ws[ws.length - 1].lb - (prevW ? prevW.lb : ws[0].lb) : null,
  };
}
function recapCard() {
  const r = weekRecap(1), T = targets();
  if (!r.workouts && !r.logged) return "";
  const st = (v, l, c = "") => `<div class="stat"><b style="${c}">${v}</b><span>${l}</span></div>`;
  return `<div class="card glow" style="--glow:rgba(255,181,71,.16)"><h2>${ic("trophy")} Last week</h2>
    <div class="stats" style="margin-bottom:8px">${st(`${r.workouts}/${S.profile.days || 4}`, "Workouts", r.workouts >= (S.profile.days || 4) ? "color:var(--good)" : "")}${st(r.prs, "PRs", r.prs ? "color:var(--ember2)" : "")}${st(r.dW == null ? "—" : `${r.dW >= 0 ? "+" : ""}${fw(r.dW)}`, "Body wt", r.dW > 0 ? "color:var(--good)" : "")}</div>
    <div class="stats" style="margin:0">${st(r.kcal == null ? "—" : r.kcal.toLocaleString(), "Avg kcal", r.kcal != null && r.kcal < T.kcal * 0.9 ? "color:var(--warn)" : "")}${st(r.protein == null ? "—" : r.protein + "g", "Avg protein")}${st(`${r.waterDays}/7`, "Water days")}</div>
    <p class="dim small" style="margin:10px 0 0">${recapLine(r, T)}</p></div>`;
}
function recapLine(r, T) {
  if (r.kcal != null && r.kcal < T.kcal * 0.9) return `You averaged ${(T.kcal - r.kcal).toLocaleString()} kcal under target. Close that gap first: growth needs the surplus.`;
  if (r.workouts < (S.profile.days || 4)) return `${(S.profile.days || 4) - r.workouts} workout${(S.profile.days || 4) - r.workouts > 1 ? "s" : ""} short of your plan. Consistency beats intensity.`;
  if (r.dW != null && r.dW <= 0) return "Training and eating are on point but the scale didn't move — the coach will suggest more calories once the trend confirms it.";
  return "Solid week. Same plan, a little heavier this week.";
}

// ═════════════ Body measurements & progress photos ═════════════
const MEAS = [["arms", "Arms"], ["chest", "Chest"], ["waist", "Waist"], ["thighs", "Thighs"]];
const lenU = () => (U() === "kg" ? "cm" : "in");
const toL = (inch) => (U() === "kg" ? inch * 2.54 : inch);
const fromL = (v) => (U() === "kg" ? v / 2.54 : v);
const fl = (inch) => (inch == null ? "—" : (Math.round(toL(inch) * 10) / 10).toString());
function bodyCard() {
  const M = S.measures || [], first = M[0], last = M[M.length - 1];
  let verdict = "";
  if (first && last && first !== last && last.arms && last.waist && first.arms && first.waist) {
    const da = last.arms - first.arms, dw = last.waist - first.waist;
    verdict = dw > da * 2 && dw > 0.75 ? `<p class="small" style="color:var(--warn);margin:10px 0 0">Waist is growing much faster than arms — consider the lean-bulk pace.</p>` : da > 0 ? `<p class="small" style="color:var(--good);margin:10px 0 0">Arms up ${fl(da)} ${lenU()} with waist ${dw >= 0 ? "+" : ""}${fl(dw)} — quality gains.</p>` : "";
  }
  return `<div class="card"><h2>${ic("scale")} Body <span class="sub">${last ? fmtDate(last.d + "T12:00:00") : "measurements & photos"}</span></h2>
    ${last ? `<div class="stats" style="grid-template-columns:repeat(4,1fr);margin-bottom:0">${MEAS.map(([k, l]) => { const d = first && last[k] != null && first[k] != null ? last[k] - first[k] : 0; return `<div class="stat" style="padding:10px 8px"><b style="font-size:18px">${fl(last[k])}</b><span>${l}</span>${d ? `<div class="small" style="color:${(k === "waist") === d > 0 ? "var(--warn)" : "var(--good)"}">${d > 0 ? "+" : ""}${fl(d)}</div>` : ""}</div>`; }).join("")}</div>${verdict}` : `<p class="dim small" style="margin:0">On a bulk the scale can't tell muscle from fat. Measure every 2–4 weeks: arms and chest should grow faster than your waist.</p>`}
    <div id="photogrid" class="photogrid"></div>
    <div class="two" style="margin-top:12px"><button class="btn sm" data-a="measure">${ic("plus")} Measure</button><label class="btn sm" style="position:relative">${ic("plus")} Photo<input type="file" accept="image/*" data-i="progphoto" style="position:absolute;inset:0;opacity:0"></label></div>
  </div>`;
}
async function fillPhotos() {
  const g = $("#photogrid"); if (!g) return;
  const ps = await idb.all().catch(() => []);
  if (!$("#photogrid")) return;
  g.innerHTML = ps.length ? ps.slice(-6).reverse().map((p) => `<button class="tap" data-a="viewPhoto" data-id="${p.id}"><img src="${p.data}"><span>${new Date(p.t).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span></button>`).join("") + (ps.length > 1 ? `<button class="tap cmp" data-a="comparePhotos">Compare<br>first vs latest</button>` : "") : "";
}

// ═════════════ Backups ═════════════
async function backupNow() {
  const photos = await idb.all().catch(() => []);
  const blob = new Blob([JSON.stringify({ ...S, ai: { ...S.ai, key: "" }, rest: null, photos })], { type: "application/json" });
  const name = `forge-backup-${dkey()}.json`, file = new File([blob], name, { type: "application/json" });
  let ok = true;
  if (navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], title: "FORGE backup" }); } catch (e) { if (e.name === "AbortError") ok = false; else download(blob, name); }
  } else download(blob, name);
  if (ok) { S.lastBackup = Date.now(); save(); toast("Backup saved"); render(true); }
}
function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); }
function needsBackup() {
  const first = S.weights[0]?.d; if (!first) return false;
  const age = Date.now() - new Date(first + "T12:00:00").getTime();
  return age > 6 * 864e5 && (!S.lastBackup || Date.now() - S.lastBackup > 7 * 864e5);
}

// ═════════════ Actions ═════════════
Object.assign(A, {
  logPortion: (el) => logPortion(+el.dataset.x || 0),
  scan: () => scanSheet(),
  bcLookup: () => lookupBarcode($("#bc-manual").value),
  mealDrop: (el) => { mealItems.splice(+el.dataset.i, 1); renderMealItems(); },
  mealLog: (el) => { const x = +el.dataset.x; mealItems.forEach((f) => logFood([`${f[0]}${x !== 1 ? ` (${x === 0.75 ? "smaller" : "bigger"})` : ""}`, Math.round(f[1] * x), Math.round(f[2] * x), Math.round(f[3] * x), Math.round(f[4] * x)])); closeAllSheets(); render(true); toast(`Logged ${mealItems.length} items`); },
  logIdea: (el) => { const items = JSON.parse(el.dataset.f); items.forEach((f) => logFood(f)); render(true); toast(`Logged ${sum(items.map((f) => f[1]))} kcal`); },
  plates: (el) => { const e = S.active?.entries[+el.dataset.ei]; const w = e ? +(e.sets.find((s) => !s.warm && !s.done && s.w !== "")?.w || e.sets.find((s) => !s.warm)?.w || 0) : 0; plateSheet(w); },
  platesAny: () => plateSheet(0),
  warmups: (el) => { const e = S.active.entries[+el.dataset.ei]; if (!addWarmups(e)) return toast(e.sets.some((s) => s.warm) ? "Warm-ups already added" : "Enter a working weight first"); save(); render(true); toast("Warm-up sets added"); },
  measure: () => {
    const last = (S.measures || []).slice(-1)[0] || {};
    openSheet("Measurements", `<p class="dim small" style="margin-top:0">Measure relaxed, same time of day. Arms = flexed, widest point.</p>
      <div class="two">${MEAS.map(([k, l]) => `<div class="field"><label>${l} (${lenU()})</label><input id="ms-${k}" inputmode="decimal" placeholder="${last[k] ? fl(last[k]) : ""}"></div>`).join("")}</div>
      <button class="btn primary block" data-a="saveMeasure">Save</button>`);
  },
  saveMeasure: () => {
    const o = { d: dkey() }; let any = false;
    for (const [k] of MEAS) { const v = parseFloat($(`#ms-${k}`).value); if (v) { o[k] = fromL(v); any = true; } }
    if (!any) return toast("Enter at least one measurement");
    S.measures = (S.measures || []).filter((m) => m.d !== o.d); S.measures.push(o); S.measures.sort((a, b) => a.d.localeCompare(b.d));
    save(); closeSheet(); render(true); toast("Measurements saved");
  },
  viewPhoto: async (el) => {
    const p = (await idb.all()).find((x) => x.id === el.dataset.id); if (!p) return;
    openSheet(fmtDate(p.t), `<img src="${p.data}" class="mealimg" style="max-height:62vh;object-fit:contain"><button class="btn block ghost danger" data-a="delPhoto" data-id="${p.id}">Delete photo</button>`);
  },
  delPhoto: async (el) => { if (!confirm("Delete this photo?")) return; await idb.del(el.dataset.id); closeSheet(); fillPhotos(); },
  comparePhotos: async () => {
    const ps = await idb.all(); if (ps.length < 2) return;
    const a = ps[0], b = ps[ps.length - 1], wAt = (t) => { const k = dkey(t); const w = [...S.weights].reverse().find((x) => x.d <= k) || S.weights[0]; return w ? fwu(w.lb) : ""; };
    openSheet("Then vs now", `<div class="compare"><figure><img src="${a.data}"><figcaption>${fmtDate(a.t)}<br><b>${wAt(a.t)}</b></figcaption></figure><figure><img src="${b.data}"><figcaption>${fmtDate(b.t)}<br><b>${wAt(b.t)}</b></figcaption></figure></div>`);
  },
  backup: () => backupNow(),
  ssToggle: (el) => { const e = S.active.entries[+el.dataset.ei]; e.cfg.ssNext = !e.cfg.ssNext; save(); closeSheet(); render(true); toast(e.cfg.ssNext ? "Superset with the next exercise" : "Superset removed"); },
  rss: (el) => { const r = S.routines.find((x) => x.id === el.dataset.id), e = r.exercises[+el.dataset.i]; e.ssNext = !e.ssNext; save(); routineEditor(r.id); },
  togglePref: (el) => { S.prefs = { ...(S.prefs || {}), [el.dataset.k]: !(S.prefs?.[el.dataset.k] ?? true) }; save(); el.classList.toggle("on"); },
});

document.addEventListener("input", (ev) => {
  const el = ev.target, k = el.dataset?.i; if (!k) return;
  if (k === "plates") renderPlates();
  if (k === "exnote") { exSet(el.dataset.id).note = el.value; save(); }
  if (k === "exinc") { const v = parseFloat(el.value); exSet(el.dataset.id).inc = v > 0 ? fromD(v) : undefined; save(); }
  if (k === "barw") { const v = parseFloat(el.value); S.prefs = { ...(S.prefs || {}), barLb: v > 0 ? fromD(v) : undefined }; save(); }
});
document.addEventListener("change", async (ev) => {
  const el = ev.target, k = el.dataset?.i; if (!k || !el.files?.[0]) return;
  const f = el.files[0]; el.value = "";
  if (k === "mealphoto") analyzeMeal(f);
  if (k === "progphoto") { const data = await resizeImage(f, 1100, 0.8); await idb.put({ id: uid(), t: Date.now(), data }); toast("Progress photo saved"); fillPhotos(); }
});
const exSet = (id) => ((S.exSet ||= {})[id] ||= {});

// Start: if localStorage was wiped but the mirror survived, restore it first. Ask Safari to keep our data.
(async () => {
  if (!localStorage.getItem(KEY)) {
    try {
      // never let a slow or blocked database hold up the app: give it 1.5 s at most
      const j = await Promise.race([idb.kv("readonly", (s) => s.get("state")), new Promise((r) => setTimeout(r, 1500))]);
      if (j) { S = Object.assign(blank(), JSON.parse(j)); try { localStorage.setItem(KEY, j); } catch {} }
    } catch {}
  } else mirrorState(localStorage.getItem(KEY));
  boot();
  navigator.storage?.persist?.().catch(() => {});
})();
document.addEventListener("input", (e) => { if (e.target.id === "pf-w") { e.target.classList.remove("bad"); const er = $("#pf-w-err"); if (er) er.textContent = ""; } });
