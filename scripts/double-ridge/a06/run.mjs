// Repository root. Default: inspect pending offers or advance one day. --out is opt-in, never writes checkpoint by default.
import fs from "node:fs";
import {simulate,parseRoster,submitA06,compactA06,briefA06,personA06} from "./engine.mjs";
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const load=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const state=load(arg("--state")||"scripts/double-ridge/a06/checkpoint.json"), cfg=load("scripts/double-ridge/a06/config.json"), roster=parseRoster(fs.readFileSync("wiki/double-ridge-roster.md","utf8"));
if(arg("--person")){
 console.log(JSON.stringify(personA06(state,roster,cfg,arg("--person")),null,2));
}else{
 if(arg("--decisions"))submitA06(state,load(arg("--decisions")));
 const inspect=process.argv.includes("--inspect")||state.parallel.extra.a06?.offers.length&&!arg("--decisions");
 const result=inspect?{state,events:[],daily:[]}:simulate(state,roster,cfg,1);
 if(arg("--out")&&!inspect)fs.writeFileSync(arg("--out"),JSON.stringify(compactA06(result.state))+"\n");
 console.log(JSON.stringify(briefA06(result,roster,cfg),null,2));
}
