#!/usr/bin/env node
// A07 CLI. 저장소 루트에서 실행한다.
//   node scripts/double-ridge/a07/run.mjs init                # A06 31일 체크포인트에서 start.json 생성
//   node scripts/double-ridge/a07/run.mjs agenda              # 오늘 무거운 사람과 충돌 후보
//   node scripts/double-ridge/a07/run.mjs person S20          # 한 사람
//   node scripts/double-ridge/a07/run.mjs day days/day-31.json  # 하루 적용 → state.json
//   node scripts/double-ridge/a07/run.mjs replay              # start.json + days/*로 state.json 재현 검사
import fs from "node:fs";
import path from "node:path";
import { read, initState, applyDay, agenda, person, total } from "./engine.mjs";

const dir = path.dirname(new URL(import.meta.url).pathname);
const lock = read(path.join(dir, "lock.json"));
const S = path.join(dir, "state.json"), START = path.join(dir, "start.json");
const write = (p, o) => fs.writeFileSync(p, JSON.stringify(o, null, 1) + "\n");
const [cmd, arg] = process.argv.slice(2);

if (cmd === "init") {
  const a06 = read(path.join(dir, "../a06/checkpoint.json"));
  const roster = fs.readFileSync(path.join(dir, "../../../wiki/double-ridge-roster.md"), "utf8");
  const s = initState(a06, roster, lock);
  write(START, s); write(S, s);
  console.log(`start: day ${s.day}, minute ${s.minute}, 사람 ${Object.keys(s.people).length}, 돈 ${total(s)}`);
} else if (cmd === "agenda") {
  const a = agenda(read(S), lock, +(arg || 16));
  console.log(`day ${a.day} minute ${a.minute} | 문턱 단계 ${a.threshold.stage} | 상단 ${a.caravan.status} (${a.caravan.arriveDay}~${a.caravan.leaveDay})`);
  for (const r of a.top) console.log(`${r.id} ${r.name} @${r.zone} p${r.p} [${r.stake?.id}] ${r.stake?.want} {${r.stake?.objects.join(",")}} $${r.purse} k${r.known}`);
  console.log("충돌:"); for (const [k, v] of a.collisions.slice(0, 12)) console.log(`  ${k}: ${v.join(" ")}`);
  console.log("계획:", a.plans.map(p => `${p.id}~${p.until}`).join(" "));
  for (const c of a.clock) console.log("시계:", c.day, c.why, (c.hits || []).length);
} else if (cmd === "person") {
  console.log(JSON.stringify(person(read(S), arg), null, 1));
} else if (cmd === "day") {
  const s = read(S), dec = read(path.resolve(dir, arg));
  applyDay(s, dec, lock); write(S, s);
  const today = s.log.filter(r => r.day === dec.day);
  for (const r of today) console.log(`${r.id} ${r.title} :: ` + r.checks.map(c => `${c.who}/${c.kind} ${c.dice.join("+")}${c.mod ? (c.mod > 0 ? "+" : "") + c.mod : ""}=${c.total} vs ${c.dc} ${c.pass ? "통과" : "실패"}${c.result ? " " + c.result : ""}`).join(" | "));
  console.log("밤:", JSON.stringify(s.daily.at(-1).night), "돈", total(s), "외부", s.external.in, s.external.out);
} else if (cmd === "preview") {
  // 상태를 저장하지 않고 하루를 미리 적용해 앞 장면의 판정 결과만 본다. 같은 시드·순서이므로 저장 실행과 같은 결과가 나온다.
  const s = read(S), dec = read(path.resolve(dir, arg));
  applyDay(s, dec, lock);
  for (const r of s.log.filter(r => r.day === dec.day)) console.log(`${r.id} :: ` + r.checks.map(c => `${c.who}/${c.kind} ${c.dice.join("+")}${c.mod ? (c.mod > 0 ? "+" : "") + c.mod : ""}=${c.total} vs ${c.dc} ${c.pass ? "통과" : "실패"}${c.result ? " " + c.result : ""}`).join(" | "));
} else if (cmd === "replay") {
  let s = read(START);
  const days = fs.readdirSync(path.join(dir, "days")).filter(f => /^day-\d+\.json$/.test(f)).sort();
  for (const f of days) applyDay(s, read(path.join(dir, "days", f)), lock);
  if (arg === "--write") write(S, s);
  const same = JSON.stringify(s) === JSON.stringify(read(S));
  console.log(same ? `재현 일치: ${days.length}일, day ${s.day}` : "재현 불일치");
  if (!same) process.exit(1);
} else {
  console.log("명령: init | agenda | person ID | day FILE | replay");
}
