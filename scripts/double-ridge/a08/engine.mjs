// A08 — 욕망 먼저, 굴린 기질, 쌓이는 원한, 아는 만큼의 세계, 기록자 진행자.
// A07 상태를 이어받는다. 계산기는 돈·위치·발견·압력·원한·지식·시계·주사위·부상만 다룬다.
// 사람의 뜻은 결정 파일의 이유로만 들어오고, 덜 하는 선택은 기질·지갑·지식으로 검증된다.
import fs from "node:fs";

export const read = p => JSON.parse(fs.readFileSync(p, "utf8"));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const round = x => Math.round(x * 100) / 100;
const clone = x => JSON.parse(JSON.stringify(x));
function need(cond, msg) { if (!cond) throw new Error(msg); }

// ---- 난수 ----
export function rng(state) {
  let t = (state.rng += 0x6d2b79f5) >>> 0;
  state.rng = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const die = s => 1 + Math.floor(rng(s) * 6);
export const roll2 = s => { const a = die(s), b = die(s); return { a, b, n: a + b }; };

export function total(s) {
  let t = s.funds.H + s.funds.S + (s.objects?.kitchen?.fund ?? 0);
  for (const v of Object.values(s.objects?.boxes ?? {})) t += v;
  for (const p of Object.values(s.people)) t += p.purse;
  return round(t);
}
const sideOf = id => id[0];
const present = p => !["R"].includes(p.zone);

// ---- A07 → A08 ----
export function initA08(a07, lock) {
  const s = clone(a07);
  s.version = 8; s.a08Start = { day: s.day, minute: s.minute };
  s.log = []; s.clockLog = []; s.bias = []; s.flags = []; s.pendingRumors = [];
  const tr = { rng: (a07.rng ^ 0xa08a08) >>> 0 };
  const ids = Object.keys(s.people).filter(id => /^[HS]\d\d$/.test(id)).sort((a, b) => (a[0] === b[0] ? a.localeCompare(b) : a[0] === "H" ? -1 : 1));
  for (const id of ids) {
    const p = s.people[id];
    p.traits = Object.fromEntries(lock.traits.keys.map(k => [k, die(tr)]));
    p.grudges = []; p.injury = 0;
  }
  for (const [id, p] of Object.entries(s.people)) if (!p.traits) { p.traits = null; p.grudges = []; p.injury = 0; }
  const g = roll2(tr);
  s.secret.glass = { dice: [g.a, g.b], truth: g.n <= 5 ? "운반 중 미엘·티온의 실수" : g.n <= 8 ? "처음부터 포장이 허술했음(타렌 쪽 책임)" : "창고 보관 중 다른 짐에 눌림(창고 관리 책임)" };
  for (const it of lock.staleReviews.items) {
    const st = s.people[it.id].stakes.find(x => x.id === it.stake); need(st, "stale " + it.id);
    Object.assign(st, clone(it.patch));
  }
  for (const it of lock.grudgeSeeds.items) s.people[it.id].grudges.push({ against: it.against, g: it.g, text: it.text, day: s.day - 1, seed: true });
  for (const id of ids) {
    const p = s.people[id], f = lock.factions[sideOf(id)];
    if (p.zone !== "R" && p.traits.연대 >= 4) p.stakes.push({ id: "side", want: f.want, gap: "편의 걸린 것. 원한이 상대 편을 향하면 무거워진다.", p: p.traits.연대 - 1, rate: 0.1, objects: f.objects, talents: [], touched: -1, faction: true });
  }
  for (const [k, text] of Object.entries(lock.power.publicKnown)) {
    const topic = "power:" + k; s.knowledge[topic] = Object.keys(s.people).filter(id => s.people[id].zone !== "R" && !id.startsWith("X"));
  }
  s.startMoney8 = total(s);
  return s;
}

// ---- 하루 ----
export function applyDay(s, dec, lock) {
  need(dec.day === s.day, `결정 파일의 날 ${dec.day} ≠ 상태의 날 ${s.day}`);
  if (lock.patch1 && s.day === lock.patch1.fromDay) applyPatch1(s, lock.patch1.fromDay);
  if (lock.patch2 && s.day === lock.patch2.fromDay && !s.patch2) {
    s.patch2 = { fromDay: lock.patch2.fromDay };
    for (const [id, p] of Object.entries(s.people)) if (p.traits) p.hunger = (lock.patch2.initialHunger || {})[id] ?? 0;
    s.objects.kitchen.portions = lock.patch2.initialPortions ?? 0;
  }
  const before = total(s) + s.external.out - s.external.in;
  const dayStart = s.minute;
  const stats = { full: 0, less: 0, kinds: {} };
  for (const sc of [...dec.scenes].sort((a, b) => a.t - b.t)) applyScene(s, sc, lock, dayStart, stats);
  // 갱신 의무: 오늘 생긴 깃발은 모두 검토되어야 한다.
  const reviewed = new Set();
  for (const r of dec.reviews || []) {
    need(r.note && r.note.length >= 6, "검토에는 근거가 필요하다");
    for (const id of r.ids) reviewed.add(`${id}.${r.stake ?? "*"}`);
    for (const [id, stakeId, patch] of r.patches || []) {
      const st = s.people[id].stakes.find(x => x.id === stakeId); need(st, `검토 ${id}.${stakeId}`);
      Object.assign(st, clone(patch)); st.touched = s.day; reviewed.add(`${id}.${stakeId}`);
    }
  }
  const touchedToday = f => s.people[f.id].stakes.find(x => x.id === f.stake)?.touched === s.day;
  const open = s.flags.filter(f => f.day === s.day && !touchedToday(f) && !reviewed.has(`${f.id}.${f.stake}`) && !reviewed.has(`${f.id}.*`));
  need(!open.length, "검토되지 않은 걸린 것: " + open.slice(0, 12).map(f => `${f.id}.${f.stake}(${f.cause})`).join(", ") + (open.length > 12 ? ` 외 ${open.length - 12}` : ""));
  for (const pl of s.plans) if (pl.status === "open" && pl.until <= s.day && !(dec.planResults || {})[pl.id]) need(false, `계획 ${pl.id} 기한`);
  for (const [id, r] of Object.entries(dec.planResults || {})) { const pl = s.plans.find(x => x.id === id); if (pl) { pl.status = r.status; pl.note2 = r.reason; } }
  for (const pl of dec.newPlans || []) s.plans.push({ ...clone(pl), status: "open" });
  const ratio = stats.full + stats.less ? stats.less / (stats.full + stats.less) : 0;
  const warn = ratio > 0.5;
  if (warn) need(dec.biasNote && dec.biasNote.length >= 10, `타협 편향 경고: 절제한 선택 ${stats.less}/${stats.full + stats.less}. biasNote에 이유를 적을 것`);
  s.bias.push({ day: s.day, ...stats, ratio: round(ratio), warn, note: dec.biasNote ?? null });
  endOfDay(s, lock, dec);
  const after = total(s) + s.external.out - s.external.in;
  need(Math.abs(after - before) < 1e-9, `돈 보존 실패 ${before} → ${after}`);
  return s;
}

const hungerOf = p => p.hunger ?? 0;
const sideP = p => p.stakes.find(x => x.faction)?.p ?? 0;
const RESTRAINT = {
  // A08.2: 굶주림이 깊어질수록 위험을 이유로 덜 할 수 있는 문턱이 낮아진다. 굶주림 3 이상이면 의리·체면도 이유가 되지 못한다.
  "위험": (p) => p.traits && p.traits.과감 <= 3 - Math.max(0, hungerOf(p) - 1),
  "의리": (p, r, s, id) => p.traits && p.traits.연대 >= 4 && r.for && hungerOf(p) < 3 && !(sideP(p) >= 8 && [].concat(r.for).some(f => (f.length === 1 ? f : f[0]) !== id[0])),
  "비용": (p, r) => typeof r.cost === "number" && r.cost > p.purse,
  "정보": (p, r, s, id) => r.unknown && !(s.knowledge[r.unknown] || []).includes(id),
  "체면": (p) => p.traits && p.traits.체면 <= 2 && hungerOf(p) < 3
};

function applyScene(s, sc, lock, dayStart, stats) {
  need(sc.id && sc.title && sc.zone && Array.isArray(sc.actors) && sc.actors.length, "장면 필수 필드 누락: " + sc.id);
  need(lock.zones.includes(sc.zone), "모르는 구역 " + sc.zone);
  need(sc.t >= dayStart && sc.t < dayStart + 1440, `${sc.id}: 시각이 오늘 밖이다`);
  for (const id of sc.actors) {
    const p = s.people[id]; need(p, `${sc.id}: 없는 사람 ${id}`); need(p.zone !== "R", `${sc.id}: ${id}는 떠났다`);
    need(p.injury < 3, `${sc.id}: ${id}는 위중하거나 죽어 움직일 수 없다`);
  }
  const expanded = [];
  for (const ch of sc.choices || []) for (const who of [].concat(ch.who)) expanded.push({ ...ch, who });
  for (const ch of expanded) {
    const p = s.people[ch.who];
    need(sc.actors.includes(ch.who), `${sc.id}: 선택자 ${ch.who}가 장면에 없다`);
    need(ch.choice && ch.reason && ch.reason.length >= 8, `${sc.id}: ${ch.who}의 선택에 이유가 없다`);
    need(ch.full && ch.full.length >= 4, `${sc.id}: ${ch.who}의 욕망이 끝까지 원하는 행동(full)이 없다`);
    need(["full", "less"].includes(ch.level), `${sc.id}: ${ch.who}의 level은 full 또는 less`);
    if (s.patch2 && s.day >= s.patch2.fromDay && p.traits) {
      // A08.2: full은 그 사람의 가장 무거운 걸린 것(2 이내)에서 나와야 한다. 편의 무게와 굶주림도 걸린 것이다.
      const top = Math.max(...p.stakes.map(x => x.p));
      const st = p.stakes.find(x => x.id === ch.basis);
      need(st, `${sc.id}: ${ch.who}의 선택 근거(basis) 걸린 것이 없다 (가진 것: ${p.stakes.map(x => x.id + ":" + x.p).join(", ")})`);
      need(st.p >= top - 2, `${sc.id}: ${ch.who}의 basis '${ch.basis}'(${st.p})는 가장 무거운 걸린 것(${top})보다 2 넘게 가볍다`);
    }
    if (ch.level === "less") {
      const r = ch.restraint; need(r && RESTRAINT[r.kind], `${sc.id}: ${ch.who}가 덜 한 이유(restraint)의 종류가 없다`);
      need(RESTRAINT[r.kind](p, r, s, ch.who), `${sc.id}: ${ch.who}의 절제 '${r.kind}'가 기질·지갑·지식과 맞지 않는다 (기질 ${JSON.stringify(p.traits)}, 지갑 ${p.purse})`);
      need(r.why && r.why.length >= 6, `${sc.id}: ${ch.who}의 절제 근거 서술`);
      stats.less++; stats.kinds[r.kind] = (stats.kinds[r.kind] || 0) + 1;
    } else stats.full++;
  }
  const rec = { day: s.day, t: sc.t, id: sc.id, zone: sc.zone, title: sc.title, actors: sc.actors, public: !!sc.public, beats: sc.beats, choices: sc.choices || [], checks: [], residue: [] };
  const got = new Set();
  for (const id of sc.actors) s.people[id].zone = sc.zone;
  const eff = e => applyEffects(s, e || {}, sc, rec, got, lock);
  eff(sc.effects);
  for (const ck of sc.checks || []) {
    const p = s.people[ck.who]; need(p && sc.actors.includes(ck.who), `${sc.id}: 판정자 ${ck.who}`);
    need(["ability", "skill", "world", "discover", "fight"].includes(ck.kind), `${sc.id}: 판정 종류 ${ck.kind}`);
    need(Number.isInteger(ck.dc) || ck.bands, `${sc.id}: dc 또는 bands 필요`);
    const mod = ck.mod ?? 0; need(!mod || ck.modWhy, `${sc.id}: 보정 ${mod}의 근거(modWhy)가 없다`);
    need(ck.what, `${sc.id}: 판정 대상(what)`);
    if (ck.kind === "ability" || (ck.kind === "fight" && ck.ability)) need(ck.ability >= 1 && ck.ability <= p.known, `${sc.id}: ${ck.who}는 능력 ${ck.ability}를 발견하지 않았다`);
    if (ck.kind === "discover") { need(ck.ability === p.known + 1, `${sc.id}: 발견은 순서대로`); need(ck.condition, `${sc.id}: 발견 조건`); }
    const injMod = (p.injury >= 2 && ["skill", "fight"].includes(ck.kind) ? -2 : 0) + (hungerOf(p) >= 3 && ["skill", "fight"].includes(ck.kind) ? -1 : 0);
    const d = roll2(s), n = d.n + mod + injMod, pass = ck.bands ? null : n >= ck.dc;
    const r = { id: ck.id, who: ck.who, kind: ck.kind, ability: ck.ability ?? null, what: ck.what, dice: [d.a, d.b], mod: mod + injMod, total: n, dc: ck.dc, pass };
    if (ck.kind === "discover" && pass) {
      if (p.glimpse.includes(ck.ability)) { p.known = ck.ability; p.glimpse = p.glimpse.filter(x => x !== ck.ability); r.result = "자기 확인"; }
      else { p.glimpse.push(ck.ability); r.result = "징후"; }
    }
    if (ck.bands) { const b = ck.bands.find(([lo, hi]) => n >= lo && n <= hi); need(b, `${sc.id}: ${n}에 맞는 band가 없다`); r.band = b[2]; }
    rec.checks.push(r);
    eff((sc.on || {})[`${ck.id}:${ck.bands ? r.band : pass ? "pass" : "fail"}`]);
  }
  for (const id of sc.actors) need(got.has(id), `${sc.id}: ${id}에게 흔적이 남지 않았다`);
  if (sc.public) spreadPublic(s, sc, lock);
  s.log.push(rec);
}

const OBJ_TAGS = { threshold: ["threshold"], warehouse: ["warehouse", "key"], key: ["key", "warehouse"], caravan: ["outside", "warehouse"], contract: ["contract"], kitchen: ["kitchen"], wages: ["wages"], roads: ["road"], boxes: ["commons", "warehouse"], stored: ["warehouse", "kitchen"], snow: ["road", "home", "leave"], workshop: ["workshop"] };

function flagStakes(s, root, ids, cause) {
  const tags = OBJ_TAGS[root]; if (!tags) return;
  for (const id of ids) {
    const p = s.people[id]; if (!p || p.zone === "R") continue;
    for (const st of p.stakes) {
      if (st.faction || st.touched === s.day || !st.objects.some(o => tags.includes(o))) continue;
      if (!s.flags.some(f => f.id === id && f.stake === st.id && f.day === s.day)) s.flags.push({ id, stake: st.id, day: s.day, cause });
    }
  }
}
const stationIds = (s, lock) => Object.entries(s.people).filter(([, p]) => lock.station.includes(p.zone)).map(([id]) => id);

function spreadPublic(s, sc, lock) {
  const ids = stationIds(s, lock);
  const k = (s.knowledge["scene:" + sc.id] ??= []);
  for (const id of ids) if (!k.includes(id)) k.push(id);
  for (const [path] of (sc._objects || [])) flagStakes(s, path.split(".")[0], ids, sc.id);
  for (const h of sc._harm || []) propagateHarm(s, h, ids, 1, sc.id);
  for (const t of sc._threat || []) propagateThreat(s, t, ids.filter(id => !sc.actors.includes(id)), 1, sc.id);
  for (const g of sc._gain || []) applyGain(s, g[0], g[1], ids.filter(id => !sc.actors.includes(id)), g[2], sc.id);
  s.pendingRumors.push({ scene: sc.id, day: s.day, objects: (sc._objects || []).map(o => o[0]), harm: sc._harm || [], threat: sc._threat || [], ...(sc._gain ? { gain: sc._gain } : {}) });
}

function propagateHarm(s, h, ids, mult, cause) {
  const [victim, against, g] = h, vs = sideOf(victim), as = against.length === 1 ? against : sideOf(against);
  if (vs === as || !["H", "S"].includes(vs) || !["H", "S"].includes(as)) return;
  for (const id of ids) {
    if (id === victim || sideOf(id) !== vs) continue;
    const p = s.people[id]; if (!p.traits || p.traits.연대 < 4) continue;
    const w = saturate(s, p, as, round(g * (p.traits.연대 - 3) / 3 * mult));
    if (w > 0) p.grudges.push({ against: as, g: w, text: `${s.people[victim].name}이(가) ${as === "H" ? "옛길" : "새역"} 쪽에게 당한 일(${cause})`, day: s.day, via: victim });
  }
}

// A08.1(40일부터): 간접 원한(소문·연대·위협)은 같은 편을 향해 포화된다. 직접 당한 해는 포화되지 않는다.
const capOf = p => Math.max(2, 2 + (p.traits.연대 - 3) * 1.5);
const secondhand = (p, side) => p.grudges.filter(g => (g.via || g.threat) && g.against === side).reduce((a, g) => a + g.g, 0);
function saturate(s, p, side, w) {
  if (!(s.patch1 && s.day >= s.patch1.fromDay)) return w;
  const room = Math.max(0, 1 - secondhand(p, side) / capOf(p));
  return round(w * room);
}
export function applyPatch1(s, fromDay) {
  if (s.patch1) return;
  s.patch1 = { fromDay, applied: s.day, scaled: [] };
  for (const [id, p] of Object.entries(s.people)) {
    if (!p.traits) continue;
    for (const side of ["H", "S"]) {
      const tot = secondhand(p, side), cap = capOf(p);
      if (tot > cap && tot > 0) { const k = cap / tot; for (const g of p.grudges) if ((g.via || g.threat) && g.against === side) g.g = round(g.g * k); s.patch1.scaled.push([id, side, round(tot), round(cap)]); }
    }
  }
}

function propagateThreat(s, t, ids, mult, cause) {
  const [from, to, g, text] = t;
  for (const id of ids) {
    if (sideOf(id) !== to) continue;
    const p = s.people[id]; if (!p.traits || p.traits.연대 < 4) continue;
    const w = saturate(s, p, from, round(g * (p.traits.연대 - 3) / 3 * mult));
    if (w > 0) p.grudges.push({ against: from, g: w, text: `${text} (${cause})`, day: s.day, threat: true });
  }
}

function applyGain(s, side, amount, ids, text, cause) {
  const other = side === "H" ? "S" : "H";
  for (const id of ids) {
    const p = s.people[id]; if (!p?.traits) continue;
    const st = p.stakes.find(x => x.faction); if (!st) continue;
    st.p = round(clamp(st.p + (sideOf(id) === side ? -amount * 0.5 : amount * 0.5), 0, 10));
  }
}

function account(s, k) {
  if (k === "fundH" || k === "fundS") return { get: () => s.funds[k[4]], set: v => (s.funds[k[4]] = v) };
  if (k === "kitchen") return { get: () => s.objects.kitchen.fund, set: v => (s.objects.kitchen.fund = v) };
  if (k === "EXT") return null;
  if (k.startsWith("box:")) { const b = (s.objects.boxes ??= {}); const n = k.slice(4); b[n] ??= 0; return { get: () => b[n], set: v => (b[n] = v) }; }
  const p = s.people[k]; need(p, "모르는 계정 " + k); return { get: () => p.purse, set: v => (p.purse = v) };
}

function applyEffects(s, e, sc, rec, got, lock) {
  for (const [from, to, n, why] of e.money || []) {
    need(n > 0 && why, `${sc.id}: 돈 이동`);
    const A = account(s, from), B = account(s, to);
    if (A) { need(A.get() + 1e-9 >= n, `${sc.id}: ${from}의 돈 ${A.get()} < ${n}`); A.set(round(A.get() - n)); } else s.external.in = round(s.external.in + n);
    if (B) B.set(round(B.get() + n)); else s.external.out = round(s.external.out + n);
    if (!A || !B) s.external.ledger.push({ day: s.day, from, to, n, why });
    (rec.money ??= []).push([from, to, n, why]);
  }
  for (const [id, z] of e.move || []) { need(lock.zones.includes(z), "구역 " + z); s.people[id].zone = z; }
  for (const [id, text, stakeId, d] of e.residue || []) {
    const p = s.people[id]; need(p, `${sc.id}: 흔적 대상 ${id}`); need(text && text.length >= 6, `${sc.id}: 흔적 문장`);
    need(typeof d === "number" && d >= -5 && d <= 5, `${sc.id}: 흔적 압력 변화 -5..5`);
    if (stakeId) { const st = p.stakes.find(x => x.id === stakeId); need(st, `${sc.id}: ${id}.${stakeId} 없음`); st.p = round(clamp(st.p + d, 0, 10)); st.touched = s.day; }
    p.residue.push({ day: s.day, t: sc.t, scene: sc.id, text, stake: stakeId, d });
    rec.residue.push([id, text, stakeId, d]); got.add(id);
  }
  for (const [victim, against, g, text] of e.harm || []) {
    const p = s.people[victim]; need(p && against && g > 0 && g <= 5 && text, `${sc.id}: harm 형식 [피해자, 대상(사람ID 또는 H/S/X), 무게, 문장]`);
    p.grudges.push({ against, g, text, day: s.day, scene: sc.id });
    (sc._harm ??= []).push([victim, against, g]); (rec.harm ??= []).push([victim, against, g, text]);
  }
  for (const [from, to, g, text] of e.threat || []) {
    need(["H", "S"].includes(from) && ["H", "S"].includes(to) && from !== to && g > 0 && g <= 5 && text, `${sc.id}: threat 형식 [위협한 편, 위협받는 편, 무게, 문장]`);
    (sc._threat ??= []).push([from, to, g, text]); (rec.threat ??= []).push([from, to, g, text]);
    propagateThreat(s, [from, to, g, text], sc.actors.filter(id => sideOf(id) === to), 1, sc.id);
  }
  for (const [side, amount, text] of e.gain || []) {
    // A08.2: 편의 득실. 얻은 편 사람(알게 된 사람)의 편 무게는 풀리고, 잃은 편은 조인다.
    need(["H", "S"].includes(side) && amount > 0 && text, `${sc.id}: gain [얻은 편, 크기, 문장]`);
    (sc._gain ??= []).push([side, amount, text]); (rec.gain ??= []).push([side, amount, text]);
    applyGain(s, side, amount, sc.actors, text, sc.id);
  }
  for (const [n, why] of e.portions || []) { s.objects.kitchen.portions = round((s.objects.kitchen.portions ?? 0) + n); need(s.objects.kitchen.portions >= 0 && why, `${sc.id}: portions`); (rec.portions ??= []).push([n, why]); }
  for (const [id, n, why] of e.eat || []) { const p = s.people[id]; p.hunger = Math.max(0, (p.hunger ?? 0) - n); (p.fedDay = s.day); (rec.eat ??= []).push([id, n, why]); }
  for (const [id, stakeId, delta, why] of e.pressure || []) {
    const st = s.people[id].stakes.find(x => x.id === stakeId); need(st && typeof delta === "number" && why, `${sc.id}: pressure ${id}.${stakeId}`);
    st.p = round(clamp(st.p + delta, 0, 10)); (rec.pressure ??= []).push([id, stakeId, delta, why]);
  }
  for (const [id, against, by, text] of e.forgive || []) {
    const p = s.people[id]; let left = by;
    for (const gr of p.grudges) if (gr.against === against && left > 0) { const t = Math.min(gr.g, left); gr.g = round(gr.g - t); left -= t; }
    p.grudges = p.grudges.filter(x => x.g > 0.05); (rec.forgive ??= []).push([id, against, by, text]);
  }
  for (const [id, level, text] of e.injure || []) {
    const p = s.people[id]; need(level >= 0 && level <= 4 && text, `${sc.id}: injure`);
    p.injury = Math.max(p.injury, level); if (level >= 4) { p.status = "사망"; p.zone = "R"; }
    (rec.injuries ??= []).push([id, level, text]);
  }
  for (const [id, level, text] of e.setInjury || []) { const p = s.people[id]; need(level >= 0 && level < 4 && text, `${sc.id}: setInjury`); p.injury = level; (rec.injuries ??= []).push([id, level, text]); }
  for (const [id, stakeId, patch] of e.stake || []) {
    const st = s.people[id].stakes.find(x => x.id === stakeId); need(st, `${sc.id}: 걸린 것 ${id}.${stakeId}`);
    Object.assign(st, clone(patch)); st.touched = s.day; (rec.stakeChanges ??= []).push([id, stakeId, patch]);
  }
  for (const [id, st] of e.addStake || []) { need(st.id && st.want && st.gap && st.objects, `${sc.id}: 새 걸린 것`); s.people[id].stakes.push({ rate: 0.3, talents: [], ...clone(st), touched: s.day }); (rec.stakeChanges ??= []).push([id, st.id, { new: st.want }]); }
  for (const [id, stakeId, why] of e.dropStake || []) { const p = s.people[id]; p.stakes = p.stakes.filter(x => x.id !== stakeId); (rec.stakeChanges ??= []).push([id, stakeId, { dropped: why }]); }
  for (const [path, value] of e.object || []) {
    const keys = path.split("."); let o = s.objects; while (keys.length > 1) o = o[keys.shift()] ??= {};
    o[keys[0]] = clone(value); (rec.objects ??= []).push([path, clone(value)]); (sc._objects ??= []).push([path]);
    flagStakes(s, path.split(".")[0], sc.actors, sc.id);
  }
  for (const [id, topic] of e.inform || []) { (s.knowledge[topic] ??= []); if (!s.knowledge[topic].includes(id)) s.knowledge[topic].push(id); }
  for (const [a, b, text] of e.tie || []) { const k = [a, b].sort().join(":"); s.ties[k] ??= { shared: text, count: 0, notes: [] }; s.ties[k].count++; s.ties[k].notes.push({ day: s.day, text }); }
  for (const [id, status] of e.status || []) s.people[id].status = status;
}

// ---- A08.2 끼니: 생활권(U·V)에서 밤을 나는 사람은 집에서 먹는다. 역에서 밤을 나는 사람은 부엌 몫이나 자기 돈으로 먹는다.
// 부엌 몫은 dec.kitchen.order(누에가 정한 순서)대로, 없으면 돈이 모자란 사람부터 나간다. 돈으로 사 먹는 값은 생활권 마을로 나간다(외부).
function feed(s, lock, dec) {
  const price = s.objects.snow ? round(1 / 3) : round(1 / 6);
  const k = s.objects.kitchen; k.portions ??= 0;
  const log = { price, kitchen: [], bought: [], hungry: [], home: 0 };
  const station = Object.entries(s.people).filter(([id, p]) => p.zone !== "R" && p.traits && !["U", "V", "Y", "Z"].includes(p.zone));
  for (const [id, p] of Object.entries(s.people)) if (p.zone !== "R" && p.traits && ["U", "V"].includes(p.zone)) { if (p.fedDay !== s.day) p.hunger = Math.max(0, (p.hunger ?? 0) - 1); log.home++; }
  const policy = dec.kitchen || {};
  const excluded = id => policy.exclude && [].concat(policy.exclude).includes(id[0]);
  const order = [...(policy.order || []), ...station.map(([id]) => id).sort((a, b) => s.people[a].purse - s.people[b].purse)].filter((v, i, a) => a.indexOf(v) === i);
  const fed = new Set(Object.entries(s.people).filter(([, p]) => p.fedDay === s.day).map(([id]) => id));
  for (const id of order) {
    const p = s.people[id]; if (!p || fed.has(id) || p.zone === "R" || ["U", "V", "Y", "Z"].includes(p.zone) || !p.traits) continue;
    if ((policy.blockade || []).includes(id)) { p.hunger = (p.hunger ?? 0) + 1; log.hungry.push(id + ":" + p.hunger + "(포위)"); continue; }
    if (k.portions >= 1 && !excluded(id) && (policy.order?.includes(id) || p.purse < price)) { k.portions = round(k.portions - 1); p.hunger = Math.max(0, (p.hunger ?? 0) - 1); fed.add(id); log.kitchen.push(id); continue; }
    if (p.purse + 1e-9 >= price) { p.purse = round(p.purse - price); s.external.out = round(s.external.out + price); p.hunger = Math.max(0, (p.hunger ?? 0) - 1); fed.add(id); log.bought.push(id); continue; }
    if (k.portions >= 1 && !excluded(id)) { k.portions = round(k.portions - 1); p.hunger = Math.max(0, (p.hunger ?? 0) - 1); fed.add(id); log.kitchen.push(id); continue; }
    p.hunger = (p.hunger ?? 0) + 1; log.hungry.push(id + ":" + p.hunger);
  }
  // 굶주림 2부터는 먹는 것이 걸린 것이 된다.
  for (const [, p] of Object.entries(s.people)) {
    if (!p.traits || p.zone === "R") continue;
    const st = p.stakes.find(x => x.id === "food");
    if ((p.hunger ?? 0) >= 2) { const v = Math.min(10, 3 * p.hunger); if (st) st.p = v; else p.stakes.push({ id: "food", want: "먹는다", gap: "역에서 밤을 나는데 돈도 부엌 몫도 없다.", p: v, rate: 0, objects: ["kitchen", "stored"], talents: [], touched: -1, hungerStake: true }); }
    else if (st) p.stakes = p.stakes.filter(x => x.id !== "food");
  }
  return log;
}

// ---- 하루의 끝 ----
function endOfDay(s, lock, dec) {
  const C = lock.clock;
  for (const p of Object.values(s.people)) {
    if (p.zone === "R") continue;
    // 원한의 엷어짐
    if (p.traits && s.patch1 && s.day >= s.patch1.fromDay) {
      // A08.1: 엷어짐은 원한 항목마다가 아니라 대상마다 (6-원한)×0.15이며, 그 대상을 향한 항목들에 비례해 나뉜다.
      const byT = {}; for (const g of p.grudges) (byT[g.against] ??= []).push(g);
      for (const list of Object.values(byT)) { const tot = list.reduce((a, g) => a + g.g, 0); const dec = Math.min(tot, (6 - p.traits.원한) * 0.15); for (const g of list) g.g = round(g.g - dec * g.g / tot); }
    } else if (p.traits) for (const g of p.grudges) g.g = round(Math.max(0, g.g - (6 - p.traits.원한) * 0.15));
    p.grudges = p.grudges.filter(g => g.g > 0.05);
    const towardOther = p.grudges.filter(g => { const t = g.against.length === 1 ? g.against : sideOf(g.against); return t !== sideOf(Object.keys(s.people).find(k => s.people[k] === p)); }).reduce((a, g) => a + g.g, 0);
    for (const st of p.stakes) {
      if (st.touched === s.day || st.hungerStake) continue;
      let add = st.rate;
      for (const o of st.objects) if (C.snow.touchDaily[o] && !s.objects.snow) { add += C.snow.touchDaily[o]; break; }
      if (st.faction) add += round(towardOther * 0.2);
      st.p = round(clamp(st.p + add, 0, 10));
    }
  }
  if (s.patch2 && s.day >= s.patch2.fromDay) {
    const night = dec.night || {};
    for (const [id, p] of Object.entries(s.people)) {
      if (!p.traits || ["R", "Y", "Z"].includes(p.zone)) continue;
      if (night[id]) { need(lock.zones.includes(night[id]), "night 구역"); p.zone = night[id]; } else if (lock.patch2.home[id]) p.zone = lock.patch2.home[id];
    }
  }
  const meals = s.patch2 && s.day >= s.patch2.fromDay ? feed(s, lock, dec) : null;
  const dcF = C.frost.dc.find(([a, b]) => s.day >= a && s.day <= b)[2];
  const f = roll2(s), frost = f.n >= dcF;
  const night = { day: s.day, frost: { dice: [f.a, f.b], dc: dcF, frost } }; if (meals) night.meals = meals;
  s.daily.push({ day: s.day, night, scenes: dec.scenes.length, money: total(s), extIn: s.external.in, extOut: s.external.out,
    present: Object.values(s.people).filter(p => p.zone !== "R").length });
  s.day += 1; s.minute += 1440;
  // 새벽: 소문이 생활권에 닿는다. 해를 입은 일의 소문은 굴림에 따라 부푼다.
  const rumorIds = Object.entries(s.people).filter(([, p]) => ["U", "V"].includes(p.zone)).map(([id]) => id);
  for (const r of s.pendingRumors.filter(r => r.day === s.day - 1)) {
    const k = (s.knowledge["scene:" + r.scene] ??= []); for (const id of rumorIds) if (!k.includes(id)) k.push(id);
    for (const path of r.objects) flagStakes(s, path.split(".")[0], rumorIds, "소문:" + r.scene);
    if (r.harm.length || (r.threat || []).length) {
      const d = roll2(s), mult = d.n <= 4 ? 1.5 : 1; r.distortion = { dice: [d.a, d.b], mult };
      for (const h of r.harm) propagateHarm(s, h, rumorIds, mult, "소문:" + r.scene);
      for (const t of r.threat || []) propagateThreat(s, t, rumorIds, mult, "소문:" + r.scene);
    }
    for (const g of r.gain || []) applyGain(s, g[0], g[1], rumorIds, g[2], "소문:" + r.scene);
  }
  s.flags = s.flags.filter(f => f.day >= s.day);
  if (s.day === s.secret.snowDay) {
    s.objects.snow = { day: s.day, roadsClosed: true, note: lock.winter.afterSnow };
    for (const p of Object.values(s.people)) if (p.zone !== "R") for (const st of p.stakes) if (st.objects.some(o => ["home", "road", "leave", "far"].includes(o))) st.p = round(clamp(st.p + 2, 0, 10));
    flagStakes(s, "snow", Object.keys(s.people), "첫눈");
    s.clockLog.push({ day: s.day, why: "첫눈, 고개가 닫힘" });
  }
}

// ---- 의제 ----
export function agenda(s, lock, n = 16) {
  const group = z => (lock.station.includes(z) ? "역" : z);
  const rows = Object.entries(s.people).filter(([, p]) => p.zone !== "R" && p.traits).map(([id, p]) => {
    const top = [...p.stakes].sort((a, b) => b.p - a.p)[0];
    const hostile = p.grudges.reduce((a, g) => a + g.g, 0);
    const side = p.stakes.find(x => x.faction)?.p ?? 0;
    const blast = round((hostile + side / 2) * p.traits.과감 / 3);
    return { id, p, top, hostile, blast, score: (top?.p ?? 0) + hostile * 0.8 };
  }).sort((a, b) => b.score - a.score);
  const byObj = {};
  for (const r of rows) for (const st of r.p.stakes) if (st.p >= 5) for (const o of st.objects) (byObj[`${o}@${group(r.p.zone)}`] ??= []).push(`${r.id}${r.p.name}(${st.p})`);
  const grudgePairs = [];
  for (const r of rows) for (const g of r.p.grudges) if (g.g >= 1) grudgePairs.push(`${r.id}${r.p.name}→${g.against}(${round(g.g)})`);
  const side = { H: 0, S: 0 };
  for (const r of rows) for (const g of r.p.grudges) { const t = g.against.length === 1 ? g.against : sideOf(g.against); if (t !== sideOf(r.id) && side[sideOf(r.id)] !== undefined) side[sideOf(r.id)] += g.g; }
  return { day: s.day, minute: s.minute, rows: rows.slice(0, n), collisions: Object.entries(byObj).filter(([, v]) => v.length >= 2).sort((a, b) => b[1].length - a[1].length), grudgePairs, side, snow: s.objects.snow ?? null, flags: s.flags.filter(f => f.day === s.day) };
}

export function person(s, id) {
  const p = s.people[id];
  return { id, ...p, abilities: p.abilities.map((a, i) => (i < p.known ? "● " : p.glimpse.includes(i + 1) ? "◐ " : "○ ") + a), residue: p.residue.slice(-6) };
}
