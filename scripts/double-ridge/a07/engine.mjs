// A07 — 걸린 것·흔적·이유 있는 의지·세계의 시계.
// 계산기는 돈·위치·발견·압력·시계·주사위만 다룬다. 사람의 뜻은 결정 파일의 이유로만 들어온다.
import fs from "node:fs";

export const read = p => JSON.parse(fs.readFileSync(p, "utf8"));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const round = x => Math.round(x * 100) / 100;

// ---- 난수: mulberry32, 상태는 state.rng에 보존 ----
export function rng(state) {
  let t = (state.rng += 0x6d2b79f5) >>> 0;
  state.rng = t;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const die = s => 1 + Math.floor(rng(s) * 6);
export const roll2 = s => { const a = die(s), b = die(s); return { a, b, n: a + b }; };

// ---- 명부 파싱 ----
export function parseRoster(md) {
  const out = {};
  for (const line of md.split("\n")) {
    const m = /^\| ([HS]\d\d) \| (.+?) · (\d+) \| (.+?) \| (.+?) \| (\d)\/(\d) \| (.+?) \| (.+?) \| (.+?) \|$/.exec(line);
    if (!m) continue;
    const clean = s => s.replace(/\*\*/g, "").trim();
    out[m[1]] = { name: m[2], age: +m[3], job: m[4], goal: m[5], abilities: [clean(m[8]), clean(m[9]), clean(m[10])] };
  }
  return out;
}

// ---- 시작 상태 ----
export function initState(a06, rosterMd, lock) {
  const roster = parseRoster(rosterMd);
  const P = a06.parallel;
  const s = { version: 7, minute: a06.minute, day: P.day, rng: (P.seed ^ 0xa07a07) >>> 0, people: {}, funds: { ...P.funds },
    external: { in: 0, out: 0, ledger: [] }, objects: {}, ties: {}, knowledge: {}, clockLog: [], log: [], daily: [], secret: {} };
  for (const [id, p] of Object.entries(a06.people)) {
    const r = roster[id];
    if (!r) continue;
    s.people[id] = { name: r.name, age: r.age, side: id[0], job: r.job, goal: r.goal, zone: p.zone, status: "정상",
      purse: P.purse[id] ?? 0, known: p.known, glimpse: id === "H09" ? [] : [], abilities: r.abilities,
      stakes: (lock.stakes[id] || []).map(x => ({ ...x, touched: -1 })), residue: [] };
    for (const text of lock.residueSeeds[id] || []) s.people[id].residue.push({ day: P.day - 1, text, stake: null, d: 0, seed: true });
  }
  for (const r of lock.pastReasons.items) s.people[r.id].residue.push({ day: P.day - 1, text: `${r.when}: ${r.reason}`, stake: null, d: 0, seed: true, reason: true });
  for (const [k, v] of Object.entries(P.ties)) s.ties[k] = { shared: v.shared, count: v.count, notes: [] };
  s.objects = {
    legacy: { ...a06.objects },
    kitchen: { fund: P.extra.a04?.foodReserve ?? 0, delivered: 150 },
    wages: { ...P.debts },
    threshold: { stage: 0, cracksSeen: false },
    caravan: { status: "away", arriveDay: null, leaveDay: null, goods: 8, deal: null, companions: [] },
    warehouse: { key: "H01", note: a06.objects.warehouse },
    contract: { status: a06.objects.contract }
  };
  s.plans = lock.plans.map(x => ({ ...x, status: "open" }));
  // 시작 전에 굴려 두는 시계: 상단 도착일과 첫눈. 진행자 기록에만 둔다.
  const c = die(s); s.objects.caravan.arriveDay = 32 + Math.ceil(c / 2); s.objects.caravan.leaveDay = s.objects.caravan.arriveDay + 1;
  s.secret.snowDay = 38 + die(s);
  s.secret.rolls = { caravanDie: c, snow: s.secret.snowDay };
  s.startMoney = total(s);
  return s;
}

export function total(s) {
  let t = s.funds.H + s.funds.S + (s.objects?.kitchen?.fund ?? 0);
  for (const v of Object.values(s.objects?.boxes ?? {})) t += v;
  for (const p of Object.values(s.people)) t += p.purse;
  return round(t);
}

// ---- 압력 ----
function touch(s, objects, amount, why, filter = () => true) {
  const hits = [];
  for (const [id, p] of Object.entries(s.people)) {
    if (p.zone === "R" || !filter(id, p)) continue;
    for (const st of p.stakes) {
      const add = objects[st.objects.find(o => objects[o] !== undefined)] ?? 0;
      if (!add) continue;
      st.p = round(clamp(st.p + add * amount, 0, 10)); hits.push(`${id}.${st.id}+${round(add * amount)}`);
    }
  }
  s.clockLog.push({ day: s.day, minute: s.minute, why, hits });
}
const atStation = (lock) => (id, p) => lock.station.includes(p.zone);

// ---- 결정 적용 ----
export function applyDay(s, dec, lock) {
  if (dec.day !== s.day) throw new Error(`결정 파일의 날 ${dec.day} ≠ 상태의 날 ${s.day}`);
  const before = total(s) + s.external.out - s.external.in;
  const dayStart = s.minute;
  const scenes = [...dec.scenes].sort((a, b) => a.t - b.t);
  for (const sc of scenes) applyScene(s, sc, lock, dayStart);
  for (const q of dec.quiet || []) for (const id of q.ids) if (!s.people[id]) throw new Error("quiet: 없는 사람 " + id);
  for (const pl of s.plans) if (pl.status === "open" && pl.until <= s.day && !(dec.planResults || {})[pl.id]) throw new Error(`계획 ${pl.id}의 기한이 오늘이다. planResults에 결과와 이유를 적을 것`);
  for (const [id, r] of Object.entries(dec.planResults || {})) { const pl = s.plans.find(x => x.id === id); pl.status = r.status; pl.note2 = r.reason; }
  endOfDay(s, lock, dec);
  const after = total(s) + s.external.out - s.external.in;
  if (Math.abs(after - before) > 1e-9) throw new Error(`돈 보존 실패 ${before} → ${after}`);
  return s;
}

function need(cond, msg) { if (!cond) throw new Error(msg); }

function applyScene(s, sc, lock, dayStart) {
  need(sc.id && sc.title && sc.zone && Array.isArray(sc.actors) && sc.actors.length, "장면 필수 필드 누락: " + sc.id);
  need(lock.zones.includes(sc.zone), "모르는 구역 " + sc.zone);
  need(sc.t >= dayStart && sc.t < dayStart + 1440, `${sc.id}: 시각이 오늘 밖이다`);
  for (const id of sc.actors) {
    const p = s.people[id]; need(p, `${sc.id}: 없는 사람 ${id}`); need(p.zone !== "R", `${sc.id}: ${id}는 이미 떠났다`);
  }
  for (const ch of sc.choices || []) {
    need(sc.actors.includes(ch.who), `${sc.id}: 선택자 ${ch.who}가 장면에 없다`);
    need(ch.choice && ch.reason && ch.reason.length >= 8, `${sc.id}: ${ch.who}의 선택에 이유가 없다`);
  }
  const rec = { day: s.day, t: sc.t, id: sc.id, zone: sc.zone, title: sc.title, actors: sc.actors, beats: sc.beats, choices: sc.choices || [], checks: [], residue: [] };
  const got = new Set();
  const eff = (e) => applyEffects(s, e || {}, sc, rec, got, lock);
  for (const id of sc.actors) s.people[id].zone = sc.zone;
  eff(sc.effects);
  for (const ck of sc.checks || []) {
    const p = s.people[ck.who]; need(p && sc.actors.includes(ck.who), `${sc.id}: 판정자 ${ck.who}`);
    need(["ability", "skill", "world", "discover"].includes(ck.kind), `${sc.id}: 판정 종류 ${ck.kind}`);
    need(Number.isInteger(ck.dc), `${sc.id}: dc 필요`);
    const mod = ck.mod ?? 0; need(!mod || ck.modWhy, `${sc.id}: 보정 ${mod}의 근거(modWhy)가 없다`);
    need(ck.what, `${sc.id}: 판정 대상(what) 서술 필요`);
    if (ck.kind === "ability") need(ck.ability >= 1 && ck.ability <= p.known, `${sc.id}: ${ck.who}는 능력 ${ck.ability}를 발견하지 않았다`);
    if (ck.kind === "discover") { need(ck.ability === p.known + 1, `${sc.id}: 발견은 순서대로 (${ck.who} 다음은 ${p.known + 1})`); need(ck.condition, `${sc.id}: 발견 조건 서술 필요`); }
    const d = roll2(s), n = d.n + mod, pass = n >= ck.dc;
    const r = { id: ck.id, who: ck.who, kind: ck.kind, ability: ck.ability ?? null, what: ck.what, dice: [d.a, d.b], mod, total: n, dc: ck.dc, pass };
    if (ck.kind === "discover" && pass) {
      if (p.glimpse.includes(ck.ability)) { p.known = ck.ability; p.glimpse = p.glimpse.filter(x => x !== ck.ability); r.result = "자기 확인"; }
      else { p.glimpse.push(ck.ability); r.result = "징후"; }
    }
    rec.checks.push(r);
    eff((sc.on || {})[`${ck.id}:${pass ? "pass" : "fail"}`]);
  }
  for (const id of sc.actors) need(got.has(id), `${sc.id}: ${id}에게 흔적이 남지 않았다 (모든 참가자는 흔적을 남긴다)`);
  s.log.push(rec);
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
    need(n > 0 && why, `${sc.id}: 돈 이동에 양수와 이유 필요`);
    const A = account(s, from), B = account(s, to);
    if (A) { need(A.get() + 1e-9 >= n, `${sc.id}: ${from}의 돈 ${A.get()} < ${n}`); A.set(round(A.get() - n)); } else { s.external.in = round(s.external.in + n); }
    if (B) B.set(round(B.get() + n)); else s.external.out = round(s.external.out + n);
    if (!A || !B) s.external.ledger.push({ day: s.day, from, to, n, why });
    (rec.money ??= []).push([from, to, n, why]);
  }
  for (const [id, z] of e.move || []) { need(lock.zones.includes(z), "구역 " + z); s.people[id].zone = z; }
  for (const [id, text, stakeId, d] of e.residue || []) {
    const p = s.people[id]; need(p, `${sc.id}: 흔적 대상 ${id}`); need(text && text.length >= 6, `${sc.id}: 흔적 문장`);
    need(typeof d === "number" && d >= -5 && d <= 5, `${sc.id}: 흔적 압력 변화는 -5..5`);
    if (stakeId) { const st = p.stakes.find(x => x.id === stakeId); need(st, `${sc.id}: ${id}에게 걸린 것 ${stakeId} 없음`); st.p = round(clamp(st.p + d, 0, 10)); st.touched = s.day; }
    p.residue.push({ day: s.day, t: sc.t, scene: sc.id, text, stake: stakeId, d });
    rec.residue.push([id, text, stakeId, d]); got.add(id);
  }
  for (const [id, stakeId, patch] of e.stake || []) {
    const st = s.people[id].stakes.find(x => x.id === stakeId); need(st, `${sc.id}: 걸린 것 ${id}.${stakeId}`);
    Object.assign(st, JSON.parse(JSON.stringify(patch))); st.touched = s.day; (rec.stakeChanges ??= []).push([id, stakeId, patch]);
  }
  for (const [id, st] of e.addStake || []) { need(st.id && st.want && st.gap && st.objects, `${sc.id}: 새 걸린 것 필드`); s.people[id].stakes.push({ rate: 0.3, talents: [], ...JSON.parse(JSON.stringify(st)), touched: s.day }); (rec.stakeChanges ??= []).push([id, st.id, { new: st.want }]); }
  for (const [id, stakeId, why] of e.dropStake || []) { const p = s.people[id]; p.stakes = p.stakes.filter(x => x.id !== stakeId); (rec.stakeChanges ??= []).push([id, stakeId, { dropped: why }]); }
  for (const [path, value] of e.object || []) {
    const keys = path.split("."); let o = s.objects; while (keys.length > 1) o = o[keys.shift()] ??= {};
    const v = JSON.parse(JSON.stringify(value));
    o[keys[0]] = v; (rec.objects ??= []).push([path, JSON.parse(JSON.stringify(value))]);
  }
  for (const [id, topic] of e.inform || []) { (s.knowledge[topic] ??= []); if (!s.knowledge[topic].includes(id)) s.knowledge[topic].push(id); }
  for (const [a, b, text] of e.tie || []) { const k = [a, b].sort().join(":"); s.ties[k] ??= { shared: text, count: 0, notes: [] }; s.ties[k].count++; s.ties[k].notes.push({ day: s.day, text }); }
  for (const [id, status] of e.status || []) s.people[id].status = status;
}

// ---- 하루의 끝: 밤의 시계, 압력의 흐름, 새벽의 시계 ----
function endOfDay(s, lock, dec) {
  const C = lock.clock;
  // 압력: 다뤄지지 않은 걸린 것은 제 속도로 무거워진다.
  for (const p of Object.values(s.people)) {
    if (p.zone === "R") continue;
    for (const st of p.stakes) {
      if (st.touched === s.day) continue;
      let add = st.rate;
      for (const o of st.objects) if (C.snow.touchDaily[o]) { add += C.snow.touchDaily[o]; break; }
      st.p = round(clamp(st.p + add, 0, 10));
    }
  }
  // 상단의 떠남
  const cv = s.objects.caravan;
  if (cv.status === "arrived" && s.day === cv.leaveDay) {
    cv.status = "gone";
    cv.goodsTo = cv.deal ? "역 창고 맡김" : "동쪽 생활권 마을 창고";
    for (const id of ["X01", "X02", ...cv.companions]) {
      const p = s.people[id]; if (!p) continue;
      p.zone = "R"; p.status = id.startsWith("X") ? "동쪽으로 돌아감" : "상단과 함께 동쪽으로 떠남";
      if (id.startsWith("X") && p.purse > 0) { s.external.out = round(s.external.out + p.purse); s.external.ledger.push({ day: s.day, from: id, to: "EXT", n: p.purse, why: "상단이 가지고 떠남" }); p.purse = 0; }
    }
    s.clockLog.push({ day: s.day, why: `상단 떠남, 짐: ${cv.goodsTo}, 동행 ${cv.companions.join(",") || "없음"}` });
  }
  // 밤: 된서리와 문턱돌
  const dcF = C.frost.dc.find(([a, b]) => s.day >= a && s.day <= b)[2];
  const f = roll2(s), frost = f.n >= dcF;
  const night = { day: s.day, frost: { dice: [f.a, f.b], dc: dcF, frost } };
  if (frost) {
    touch(s, C.frost.touch, 1, "된서리");
    if (s.objects.threshold.stage >= 0 && s.objects.threshold.stage < 2) {
      const t = roll2(s); night.threshold = { dice: [t.a, t.b], dc: C.threshold.dc, advance: t.n >= C.threshold.dc, from: s.objects.threshold.stage };
      if (night.threshold.advance) { s.objects.threshold.stage++; touch(s, C.threshold.touch, 1, "문턱돌 균열 진행", atStation(lock)); }
    }
  }
  s.daily.push({ day: s.day, night, scenes: dec.scenes.length, money: total(s), extIn: s.external.in, extOut: s.external.out,
    present: Object.values(s.people).filter(p => p.zone !== "R").length });
  // 새벽
  s.day += 1; s.minute += 1440;
  // 소문: 전날까지 역에서 알려진 상단 소식이 생활권으로 퍼진다.
  if (cv.status === "arrived" || cv.status === "gone") {
    const k = (s.knowledge.caravan ??= []);
    const newly = Object.entries(s.people).filter(([id, p]) => p.zone !== "R" && !k.includes(id) && !id.startsWith("X")).map(([id]) => id);
    if (newly.length && s.day - cv.arriveDay >= C.caravan.rumorDelay) { k.push(...newly); touch(s, C.caravan.touch, 1, "상단 소문이 생활권에 닿음", id => newly.includes(id)); }
  }
  if (cv.status === "away" && s.day === cv.arriveDay) arriveCaravan(s, lock);
  if (s.day === s.secret.snowDay) { s.objects.snow = { day: s.day, roadsClosed: true }; touch(s, { home: 3, road: 3, leave: 3, far: 2 }, 1, "첫눈, 고개가 닫힘"); }
}

export function arriveCaravan(s, lock) {
  const C = lock.clock.caravan, cv = s.objects.caravan;
  cv.status = "arrived"; cv.arrivedAt = s.minute + 240;
  for (const [id, o] of Object.entries(lock.outsiders)) {
    s.people[id] = { name: o.name, age: o.age, side: "X", job: o.job, goal: o.goal, zone: "B", status: "정상", purse: 0, known: o.known, glimpse: [], abilities: o.abilities,
      stakes: id === "X01"
        ? [{ id: "store", want: "여덟 짐짝을 봄까지 마른 방에 맡긴다", gap: "열쇠를 가졌거나 방을 보증할 사람과 글로 된 약속이 필요하다. 내일 오후에는 떠나야 한다.", p: 6, rate: 1, objects: ["warehouse", "key", "contract"], talents: [1, 2], touched: -1 }]
        : [{ id: "ownname", want: "이 길에서 자기 이름으로 짐을 맡는 날을 앞당긴다", gap: "아직 고람의 길잡이일 뿐이다.", p: 4, rate: 0.3, objects: ["road", "outside"], talents: [1], touched: -1 }],
      residue: [] };
  }
  s.people.X01.purse = C.purse; s.external.in = round(s.external.in + C.purse);
  s.external.ledger.push({ day: s.day, from: "EXT", to: "X01", n: C.purse, why: "상단 도착: 고람의 지갑" });
  const k = (s.knowledge.caravan ??= []);
  for (const [id, p] of Object.entries(s.people)) if (lock.station.includes(p.zone) && !k.includes(id)) k.push(id);
  touch(s, C.touch, 1, "상단 도착 (역에 있는 사람)", atStation(lock));
}

// ---- 의제: 누구에게 오늘이 무거운가 ----
export function agenda(s, lock, n = 14) {
  const group = z => (lock.station.includes(z) ? "역" : z);
  const rows = Object.entries(s.people).filter(([, p]) => p.zone !== "R").map(([id, p]) => {
    const top = [...p.stakes].sort((a, b) => b.p - a.p)[0];
    return { id, name: p.name, zone: p.zone, g: group(p.zone), p: top ? top.p : 0, stake: top, purse: p.purse, known: p.known };
  }).sort((a, b) => b.p - a.p);
  const byObj = {};
  for (const r of rows) for (const st of s.people[r.id].stakes) if (st.p >= 5) for (const o of st.objects) (byObj[`${o}@${r.g}`] ??= []).push(`${r.id}${r.name}(${st.p})`);
  const collisions = Object.entries(byObj).filter(([, v]) => v.length >= 2).sort((a, b) => b[1].length - a[1].length);
  return { day: s.day, minute: s.minute, top: rows.slice(0, n), collisions, plans: s.plans.filter(p => p.status === "open"),
    threshold: s.objects.threshold, caravan: s.objects.caravan, clock: s.clockLog.filter(c => c.day >= s.day - 1) };
}

export function person(s, id) {
  const p = s.people[id];
  return { id, ...p, abilities: p.abilities.map((a, i) => (i < p.known ? "● " : p.glimpse.includes(i + 1) ? "◐ " : "○ ") + a), residue: p.residue.slice(-8) };
}
