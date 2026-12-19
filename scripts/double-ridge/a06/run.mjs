// Run from repository root: node scripts/double-ridge/a06/run.mjs [--state path] [--decisions path] [--out path]
import fs from "node:fs";
import {simulate,parseRoster,submitA06,compactA06,briefA06} from "./engine.mjs";
const arg=n=>{const i=process.argv.indexOf(n);return i<0?null:process.argv[i+1]};
const load=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const state=load(arg("--state")||"scripts/double-ridge/a06/checkpoint.json"), cfg=load("scripts/double-ridge/a06/config.json"), roster=parseRoster(fs.readFileSync("wiki/double-ridge-roster.md","utf8"));
if(arg("--decisions"))submitA06(state,load(arg("--decisions")));
const result=simulate(state,roster,cfg,1);
if(arg("--out"))fs.writeFileSync(arg("--out"),JSON.stringify(compactA06(result.state))+"\
");
console.log(JSON.stringify(briefA06(result,roster,cfg),null,2));
