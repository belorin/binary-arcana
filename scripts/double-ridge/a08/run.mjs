#!/usr/bin/env node
// A08 CLI. 저장소 루트에서 실행한다.
//   node scripts/double-ridge/a08/run.mjs init                     # A07 state.json에서 start.json 생성(기질 굴림 포함)
//   node scripts/double-ridge/a08/run.mjs agenda                   # 오늘의 압력·원한·충돌·검토 깃발
//   node scripts/double-ridge/a08/run.mjs person S20
//   node scripts/double-ridge/a08/run.mjs traits                   # 굴린 기질 표
//   node scripts/double-ridge/a08/run.mjs trial trials/t1-day37.json  # 정본에 넣지 않는 시험판
//   node scripts/double-ridge/a08/run.mjs preview days/day-37.json
//   node scripts/double-ridge/a08/run.mjs day days/day-37.json
//   node scripts/double-ridge/a08/run.mjs replay
import fs from "node:fs";
import path from "node:path";
import { read, initA08, applyDay, agenda, person, total } from "./engine.mjs";

const dir = path.dirname(new URL(import.meta.url).pathname);
const lock = read(path.join(dir, "lock.json"));
const a07lock = read(path.join(dir, "../a07/lock.json"));
Object.assign(lock, { clock: a07lock.clock, zones: a07lock.zones, station: a07lock.station, zoneNames: a07lock.zoneNames });
const S = path.join(dir, "state.json"), START = path.join(dir, "start.json");
const write = (p, o) => fs.writeFileSync(p, JSON.stringify(o, null, 1) + "\n");
const [cmd, arg, arg2] = process.argv.slice(2);
const fmtChecks = r => r.checks.map(c => `${c.who}/${c.kind} ${c.dice.join("+")}${c.mod ? (c.mod > 0 ? "+" : "") + c.mod : ""}=${c.total} ${c.band ? "→" + c.band : `vs ${c.dc} ${c.pass ? "통과" : "실패"}`}${c.result ? " " + c.result : ""}`).join(" | ");

function report(s, day) {
  for (const r of s.log.filter(r => r.day === day)) console.log(`${r.id} ${r.title}${r.public ? " [공개]" : ""} :: ${fmtChecks(r)}${r.harm ? " 원한:" + r.harm.map(h => `${h[0]}→${h[1]}(${h[2]})`).join(",") : ""}${r.injuries ? " 부상:" + r.injuries.map(i => i[0] + ":" + i[1]).join(",") : ""}`);
  const b = s.bias.find(x => x.day === day);
  console.log("선택:", JSON.stringify(b), "| 밤:", JSON.stringify(s.daily.at(-1).night), "| 돈", total(s));
}

if (cmd === "init") {
  const s = initA08(read(path.join(dir, "../a07/state.json")), lock);
  write(START, s); write(S, s);
  console.log(`A08 start: day ${s.day}, 돈 ${total(s)}, 유리 진상 굴림 ${s.secret.glass.dice}`);
} else if (cmd === "traits") {
  const s = read(arg ? path.resolve(dir, arg) : S);
  for (const [id, p] of Object.entries(s.people)) if (p.traits) console.log(id, p.name, Object.entries(p.traits).map(([k, v]) => k + v).join(" "), p.zone, p.stakes.map(x => x.id + ":" + x.p).join(" "), p.grudges.map(g => "→" + g.against + g.g).join(" "));
} else if (cmd === "agenda") {
  const a = agenda(read(S), lock, +(arg || 18));
  console.log(`day ${a.day} | 원한 총량 옛길→새역 ${a.side.H.toFixed(1)} · 새역→옛길 ${a.side.S.toFixed(1)} | 눈 ${a.snow ? a.snow.day : "아직"}`);
  for (const r of a.rows) console.log(`${r.id} ${r.p.name} @${r.p.zone} [${r.top?.id} ${r.top?.p}] 원한${r.hostile.toFixed(1)} ${Object.entries(r.p.traits).map(([k, v]) => k[0] + v).join("")} $${r.p.purse} 부상${r.p.injury}`);
  console.log("충돌:"); for (const [k, v] of a.collisions.slice(0, 10)) console.log("  " + k + ": " + v.join(" "));
  console.log("원한:", a.grudgePairs.join(" "));
  console.log("폭발 위험(원한+편÷2)×과감÷3 상위:", [...a.rows].sort((x, y) => y.blast - x.blast).slice(0, 10).map(r => `${r.id}${r.p.name}:${r.blast}`).join(" "));
  console.log("오늘 검토할 깃발:", a.flags.length, [...new Set(a.flags.map(f => f.cause))].join(","));
} else if (cmd === "person") {
  console.log(JSON.stringify(person(read(S), arg), null, 1));
} else if (cmd === "trial" || cmd === "preview") {
  const base = read(arg2 ? path.resolve(dir, arg2) : S), dec = read(path.resolve(dir, arg));
  // 시험판은 정본과 다른 난수열을 쓴다(정본 판정을 미리 보지 않도록). preview는 정본과 같은 난수열이다.
  if (cmd === "trial") base.rng = (base.rng ^ 0x7e57) >>> 0;
  applyDay(base, dec, lock); report(base, dec.day);
  if (cmd === "trial") { fs.mkdirSync(path.join(dir, "trials"), { recursive: true }); write(path.join(dir, "trials", path.basename(arg).replace(".json", ".out.json")), base); }
} else if (cmd === "day") {
  const s = read(S), dec = read(path.resolve(dir, arg));
  applyDay(s, dec, lock); write(S, s); report(s, dec.day);
} else if (cmd === "replay") {
  let s = read(START);
  const days = fs.readdirSync(path.join(dir, "days")).filter(f => /^day-\d+\.json$/.test(f)).sort();
  for (const f of days) applyDay(s, read(path.join(dir, "days", f)), lock);
  if (arg === "--write") write(S, s);
  const same = JSON.stringify(s) === JSON.stringify(read(S));
  console.log(same ? `재현 일치: ${days.length}일, day ${s.day}` : "재현 불일치"); if (!same) process.exit(1);
} else console.log("명령: init | traits | agenda | person ID | trial FILE | preview FILE | day FILE | replay");
