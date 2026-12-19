import assert from "node:assert/strict";
import fs from "node:fs";
import { simulate, parseRoster, submitA06, compactA06 } from "./engine.mjs";
const roster=parseRoster(fs.readFileSync("wiki/double-ridge-roster.md","utf8"));
const load=p=>JSON.parse(fs.readFileSync(new URL(p, import.meta.url),"utf8"));
const cfg=load("./config.json"), initial=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],"utf8")):load("./checkpoint.json");
assert.equal(initial.minute,38520,"this regression is pinned to the 28th morning");
const cash=s=>Object.values(s.parallel.purse).reduce((a,b)=>a+b,0)+Object.values(s.parallel.funds).reduce((a,b)=>a+b,0)+s.parallel.escrow;
function trial(config, seed=initial.parallel.seed, edit=()=>{}) {
 let state=structuredClone(initial), events=[];
 state.parallel.seed=seed;
 edit(state);
 for(let i=0;i<7;i++){
  submitA06(state,state.parallel.extra.a06.offers.map(x=>({id:x.id,skip:true,reason:"후속 규칙 검증용 별도 실행"})));
  const r=simulate(state,roster,config,1);
  events.push(...r.events);
  assert.equal(cash(r.state),cash(initial));
  assert.equal(Object.keys(r.state.people).length,60);
  state=compactA06(r.state);
 }
 return {events,state,outcomes:state.parallel.extra.a06.followups};
}
const a=trial(cfg);
assert.deepEqual(a,trial(cfg));
assert.equal(a.outcomes.music.status,"declined");
assert.notEqual(a.outcomes.music.choices.H29,a.outcomes.music.choices.S19);
assert.equal(a.outcomes.music.dice,null);
assert.equal(a.outcomes.carrier.accepted,true);
assert.equal(a.events.filter(e=>e.kind==="지난 합주 재시도").length,1);
assert.equal(a.events.filter(e=>e.kind==="이전 배분 경험이 반영된 운반 선택").length,1);
assert.equal(a.state.parallel.extra.a06.sceneFacts.find(x=>x.id==="focus-26-S25").status,"declined");
const none=trial({...cfg,a06:{...cfg.a06,followups:undefined}});
assert.equal(none.outcomes,undefined);
const noEvidence=trial(cfg,initial.parallel.seed,s=>{
 s.parallel.extra.a06.sceneFacts=s.parallel.extra.a06.sceneFacts.filter(x=>x.id!=="focus-25-S19");
 s.parallel.extra.a06.people.S25.observed=[];
});
assert.equal(noEvidence.outcomes,undefined);
const refusal=structuredClone(cfg);refusal.a06.followups.carrier.acceptChance=0;
const b=trial(refusal);
assert.equal(b.outcomes.carrier.accepted,false);
assert.ok(b.events.some(e=>e.t===b.outcomes.carrier.t&&e.kind==="운반 제안 거절"));
assert.ok(!b.events.some(e=>e.t===b.outcomes.carrier.t&&e.kind==="실제 운반 계약"&&e.actors.includes("S25")));
const consent=structuredClone(cfg);consent.a06.followups.music.chances={H29:1,S19:1};
const d=trial(consent);
assert.equal(d.outcomes.music.dice.length,2);
assert.ok(!d.events.some(e=>e.t===d.outcomes.music.t&&e.kind==="음악 연습"));
console.log("PASS: deterministic replay, source gates, independent consent, cargo refusal, no duplicate practice, conservation");
