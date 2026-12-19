
function parseRoster(markdown){
 return Object.fromEntries(markdown.split("\n").filter(l=>/^\| [HS]\d\d \|/.test(l)).map(l=>{const [id,n,job,goal,k,...powers]=l.slice(1,-1).split("|").map(x=>x.trim());return[id,{name:n.split(" · ")[0],job,goal,known:+k.split("/")[0],powers:powers.map(x=>x.replace(/\*\*/g,""))}]}));
}
function initA06(state){
 const m=state.parallel,people={};
 for(const [id,p] of Object.entries(state.people)){
  const visited=new Set([p.zone,m.extra.life[id].lastMeal].filter(z=>["U","V"].includes(z)));
  people[id]={visited:[...visited],misses:0,failStreak:0,observed:[],lastMeal:m.extra.life[id].lastMeal,credit:3,lastFocus:0,lastTalk:-99,lastEvent:0};
 }
 return {version:6,people,offers:[],plans:[],meetings:[],sceneFacts:[],foodTalks:[],claims:[],issueLinks:[],mealDays:[],serial:0,focusLog:[]};
}
function scheduleA06(state,events,roster){
 const m=state.parallel,q=m.extra.a06,day=m.day-1,ids=Object.keys(state.people);
 const meaningful=events.filter(e=>!["식량 부족","생업보다 식량 확인","배분 경로 확인","스포트라이트 기회 미성립"].includes(e.kind));
 const exceptional=new Set(["아궁이의 재","배분 경험의 사회적 반응","서사 스포트라이트","약속한 만남","하역 시험의 조건","빈 상자 하역 시험","운반 제안 거절","시라의 기술 전수","개인 작업 계약","개인 물자 거래","명부를 통한 실제 소개","음악 연습"]);
 const queue=[];
 for(const id of ids){
  const p=q.people[id],mine=meaningful.filter(e=>e.actors.includes(id));
  p.credit=Math.min(12,p.credit+1+(mine.some(e=>exceptional.has(e.kind))?1:0));
  if(mine.length)p.lastEvent=day;
  if(p.credit<3||p.lastFocus&&day-p.lastFocus<3||q.plans.some(x=>x.focus===id&&x.status==="planned"))continue;
  const goalPressure=p.failStreak>=2?2:0;
  const ignored=p.lastFocus?Math.min(3,Math.floor((day-p.lastFocus)/3)):3;
  const special=mine.filter(e=>exceptional.has(e.kind)).length;
  const overdue=day-(p.lastFocus||24);const score=p.credit+Math.min(3,special*2)+ignored+goalPressure+(overdue>=15?100+overdue:0);
  const tie=((Math.imul((id.charCodeAt(0)*100+Number(id.slice(1)))^m.seed,2654435761)>>>0)%1000)/1000;
  queue.push({id,score:score+tie,mine});
 }
 const room=Math.max(0,Math.min(2,6-q.plans.filter(x=>x.status==="planned").length));
 const ranked=queue.sort((a,b)=>b.score-a.score),chosen=[];
 for(const x of ranked){
  if(chosen.length>=room)break;
  const last=x.mine.at(-1);
  if(last&&chosen.some(y=>{const z=y.mine.at(-1);return z&&z.t===last.t&&z.kind===last.kind&&z.actors.join(":")===last.actors.join(":");}))continue;
  chosen.push(x);
 }
 q.offers=chosen.map(x=>({id:"focus-"+day+"-"+x.id,focus:x.id,day,score:Math.floor(x.score),reason:x.mine.length?"실제 행동에서 이어지는 선택 기회":"장기간 소외된 목적·생활을 살필 기회",events:x.mine.slice(-4).map(e=>({t:e.t,kind:e.kind,actors:e.actors,detail:e.detail}))}));
}
function submitA06(state,decisions){
 const m=state.parallel,q=m.extra.a06;if(!q)throw Error("A06 not started");
 if(!Array.isArray(decisions)||decisions.length!==q.offers.length)throw Error("one decision per offer");
 const validZones=["A","B","C","D","E","F","G","K","L","U","V","W"],seen=new Set();
 const str=(x,max=700)=>typeof x==="string"&&x.trim().length>0&&x.length<=max;
 for(const offer of q.offers){
  const d=decisions.find(x=>x.id===offer.id);if(!d||seen.has(d.id))throw Error("missing focus decision");seen.add(d.id);
  const p=q.people[offer.focus];p.credit=Math.max(0,p.credit-3);p.lastFocus=offer.day;
  if(d.skip){if(!str(d.reason))throw Error("skip needs reason");q.focusLog.push({id:offer.id,focus:offer.focus,day:offer.day,status:"skipped",reason:d.reason});continue;}
  const actors=d.actors;
  if(!Array.isArray(actors)||actors.length<1||actors.length>3||new Set(actors).size!==actors.length||!actors.includes(offer.focus)||actors.some(id=>!state.people[id]))throw Error("actors");
  if(!validZones.includes(d.zone)||!str(d.label,90)||!str(d.reason)||!str(d.accepted)||!str(d.declined)||!str(d.evidence))throw Error("scene fields");
  for(const id of actors)if(typeof d.chances?.[id]!=="number"||d.chances[id]<0||d.chances[id]>1)throw Error("independent choice probability");
  const ef=d.effect??{type:"observe"};if(!["observe","conversation","request","meeting","pay","disclose","ability"].includes(ef.type))throw Error("effect");
  if(["conversation","request","meeting","pay","disclose"].includes(ef.type)&&actors.length<2)throw Error("counterpart");
  if(ef.type==="request"&&(actors.length!==2||!str(ef.issue,120)))throw Error("request");
  if(ef.type==="meeting"&&(!validZones.includes(ef.zone)||![0,1,2].includes(ef.slot)||![1,2,3].includes(ef.after)||!str(ef.label,200)))throw Error("meeting");
  if(ef.type==="pay"&&(!actors.includes(ef.from)||!actors.includes(ef.to)||ef.from===ef.to||!Number.isFinite(ef.n)||ef.n<=0||ef.n>3))throw Error("pay");
  if(["ability","disclose"].includes(ef.type)&&(!actors.includes(ef.actor)||!Number.isInteger(ef.power)||ef.power<1||ef.power>state.people[ef.actor].known||!str(ef.condition)))throw Error("known power condition");
  if(ef.type==="ability"&&(!Number.isInteger(ef.threshold)||ef.threshold<2||ef.threshold>12||!str(d.failed)))throw Error("ability roll");
  const requires=d.requires??[],minPurse=d.minPurse??[];
  if(!Array.isArray(requires)||requires.some(x=>!actors.includes(x.actor)||!str(x.fact,150))||!Array.isArray(minPurse)||minPurse.some(x=>!actors.includes(x.actor)||!Number.isFinite(x.n)||x.n<0))throw Error("preconditions");
  if(d.slot!==undefined&&d.slot!==null&&![0,1,2].includes(d.slot))throw Error("slot");
  q.plans.push({id:offer.id,focus:offer.focus,actors,zone:d.zone,slot:d.slot??null,label:d.label,reason:d.reason,evidence:d.evidence,chances:d.chances,accepted:d.accepted,declined:d.declined,failed:d.failed??"",effect:ef,requires,minPurse,day:m.day,expires:m.day+1,status:"planned"});
  q.focusLog.push({id:offer.id,focus:offer.focus,day:offer.day,status:"allocated",reason:d.reason});
 }
 q.offers=[];
 return state;
}
function compactA06(state){
 const s=JSON.parse(JSON.stringify(state));s.parallel.events=[];s.parallel.shifts=[];return s;
}
function briefA06(result,roster,cfg){
 const {state,daily,events}=result,m=state.parallel,q=m.extra.a06,n=id=>roster[id]?.name??id;
 const cash=Object.values(m.purse).reduce((a,b)=>a+b,0)+Object.values(m.funds).reduce((a,b)=>a+b,0)+m.escrow;
 const notable=events.filter(e=>!e.routine&&!["이동","야간 이동","식량 부족","식사 자리 이동","생업보다 식량 확인","배분 경로 확인"].includes(e.kind));
 const describe=id=>({id,name:n(id),job:roster[id].job,goal:roster[id].goal,known:state.people[id].known,powers:roster[id].powers.slice(0,state.people[id].known),zone:state.people[id].zone,profile:cfg.profiles[id],purse:m.purse[id],needs:m.needs[id],facts:state.people[id].facts.slice(-8),experience:q.people[id].observed.slice(-3)});
 return {minute:state.minute,day:m.day,seed:m.seed,known:Object.values(state.people).reduce((a,b)=>a+b.known,0),cash,stocks:m.stocks,daily,mealDays:daily.length?q.mealDays.slice(-daily.length):[],claims:q.claims.slice(-8),events:notable.map(e=>({t:e.t,kind:e.kind,actors:e.actors.map(n),ids:e.actors,detail:e.detail,choices:e.choices,dice:e.dice,status:e.status,type:e.type})),plans:q.plans.filter(x=>x.status==="planned"||x.t>=state.minute-2880).map(x=>({id:x.id,focus:x.focus,status:x.status,t:x.t,label:x.label,choices:x.choices})),offers:q.offers.map(o=>{const related=new Set(o.events.flatMap(e=>e.actors));for(const key of Object.keys(m.ties))if(key.split(":").includes(o.focus))key.split(":").forEach(id=>related.add(id));related.delete(o.focus);return {...o,person:describe(o.focus),contacts:[...related].slice(0,4).map(describe),coLocated:Object.keys(state.people).filter(id=>id!==o.focus&&state.people[id].zone===state.people[o.focus].zone).slice(0,5).map(id=>({id,name:n(id),goal:roster[id].goal,profile:cfg.profiles[id]}))};})};
}

function simulate(state,roster,cfg,days=cfg.days){
 const p=state.people,ids=Object.keys(p),C=cfg.initial;
 let m=state.parallel;
 if(!m){m=state.parallel={version:1,seed:cfg.seed,day:3,purse:{},goods:{},work:{},needs:{},ties:{},debts:{H:C.oldDebtEachSide,S:C.oldDebtEachSide,glass:C.glassRemaining},funds:{H:C.stationH,S:C.stationS},stocks:{E:C.food,U:C.localFoodU,V:C.localFoodV},repair:{survey:false,timber:0,installed:false,pass:"기존 회피"},loan:{allowed:false,holder:null,returned:true},notices:[],escrow:0,search:{H07:0,H14:0},searchStopped:{},cashflow:[],contracts:[],events:[],daily:[],shifts:[],revision:{debt:0,repair:0,tool:0},last:{},requests:{},privateSettled:false,observations:{},knownGoals:{}};
 for(const id of ids){m.purse[id]=C.purse;m.work[id]=0;m.needs[id]={hunger:0,rest:0};m.knownGoals[id]=[];if(cfg.goods[id])m.goods[id]=3;}
 // Previously established relationships, not a general trust score.
 m.ties["H11:S25"]={shared:"운반 동료",count:2};m.ties["H29:S19"]={shared:"음악 친구",count:2};
 }
 m.extra??={version:2,orders:{},tradeOrders:{},foodLoads:{},foodFlow:[],shortages:{},warehouse:{requests:0,refusals:0,lastRequest:0,report:false,petition:false,opinion:{},accessDispute:"미결",incident:null},life:{},injuries:{},glimpse:{},notes:[],demand:{},projects:{}};
 for(const id of ids){m.extra.life[id]??={paid:0,realWork:0,offers:0,chosen:0,shortage:0,lastMeal:null,goalSteps:0};}
 m.extra.logistics??={orders:{},funded:[],donations:[],completed:[],declined:[],guardNotes:[],worksite:{seen:false,plan:false},relationTrial:{status:"untried"}};
 const lg=m.extra.logistics;
 m.extra.a04??={version:4,foodReserve:0,pledges:{},support:[],spending:[],trial:{status:"unplanned",invited:[],consent:[],result:null},guardRest:false,brokerMeetings:[],skill:{},observation:{}};
 const v4=m.extra.a04;
 const v5=m.extra.a05??={version:5,stay:null,trip:null,lesson:null,restDays:[]};
 const v6=m.extra.a06??=initA06(state);
 if(v6.offers.length)throw Error("resolve spotlight offers before advancing");
 const inOrder=id=>!!lg.orders[id]?.status?.match(/funded|loaded/);

 const start=m.day,baseEvents=m.events.length;
 function rng(){let x=m.seed>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;m.seed=x>>>0;return m.seed/4294967296}
 const pick=a=>a[Math.floor(rng()*a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const record=(kind,actors,detail,extra={})=>m.events.push({t:state.minute,kind,actors,detail,...extra});
 const assert=(x,s)=>{if(!x)throw Error(s)};
 const where=id=>p[id].zone;
 const edges=["AB","AE","AG","BC","BD","CG","DE","EF","BX","XY","XZ","YU","ZV","BW","CW","FL","GK"];
 function distance(a,b){const q=[[a,0]],seen=new Set([a]);while(q.length){const [z,d]=q.shift();if(z===b)return d;for(const edge of edges)if(edge.includes(z)){const w=edge[0]===z?edge[1]:edge[0];if(!seen.has(w)){seen.add(w);q.push([w,d+(edge==="YU"||edge==="ZV"?20:2)])}}}throw Error("unknown zone "+a+" "+b)}
 let busy,active;
 function same(actors,z){return actors.every(id=>p[id]&&where(id)===z)}
 function free(actors){return new Set(actors).size===actors.length&&actors.every(id=>!busy.has(id))}
 function use(actors,z,kind,detail,extra={}){if(!same(actors,z)||!free(actors))return false;for(const id of actors){busy.add(id);active.add(id);p[id].activity=kind;m.work[id]++}record(kind,actors,detail,{z,...extra});return true}
 function fact(ids,f){for(const id of ids)if(!p[id].facts.includes(f))p[id].facts.push(f)}
 function tie(a,b,shared){const k=[a,b].sort().join(":");const q=m.ties[k]??{shared,count:0};q.count++;q.shared=shared;m.ties[k]=q}
 function money(from,to,n,why){const wallet=x=>x==="fundH"||x==="fundS"?[m.funds,x.at(-1)]:x==="escrow"?[m,"escrow"]:[m.purse,x];const [a,k]=wallet(from),[b,l]=wallet(to);assert(Number.isFinite(a[k])&&Number.isFinite(b[l])&&a[k]>=n&&n>=0,"balance "+from);a[k]-=n;b[l]+=n;m.cashflow.push({t:state.minute,from,to,n,why})}
 function roll(){const a=1+Math.floor(rng()*6),b=1+Math.floor(rng()*6);return {a,b,n:a+b}}
 function knows(id,f){return p[id].facts.includes(f)}
 function announce(z,actors,f,detail){const present=ids.filter(id=>where(id)===z&&id!==actors[0]);fact([...actors,...present],f);record("현장 공개",actors,detail,{z,recipients:present})}
 function change(key,value){state.objects[key]=value}
 // All movements are generated from a fixed individual profile, immediate local knowledge,
 // individual goals, and a separate decision draw. No actor is moved to make a selected outcome happen.
 function destination(id,slot,day){
 const [a,b,role]=cfg.profiles[id];const here=where(id),poor=m.purse[id]<=2,home=cfg.knownTrade[id]|| (id[0]==="H"?"V":"U");
 const fx=m.extra;
 if(fx.foodLoads[id])return "E";
 if(lg.orders[id]?.status==="funded")return cfg.foodCarry[id];
 if(id==="S18"&&m.needs[id].rest>=2)return slot===0?"E":"K";
 const promised=v6.meetings.find(q=>q.status==="planned"&&q.day===day&&q.slot===slot&&q.actors.includes(id));
 if(promised&&!inOrder(id))return promised.zone;
 const st=v5.stay?.members?.[id];
 if(st&&day>=st.start&&day<st.end&&!inOrder(id))return "V";
 const tr=v5.trip;
 if(tr?.status==="agreed"&&tr.due===day&&["H09","H16"].includes(id)&&slot===0)return "B";
 if(tr?.status==="walking"&&tr.due===day&&["H09","H16"].includes(id)&&slot===1)return "U";

 if(id==="S14"&&lg.worksite.seen&&!lg.worksite.plan&&slot===0)return "C";
 if(id==="S14"&&lg.worksite.plan&&v4.trial.status==="unplanned"&&slot===1)return "D";
 if(v4.trial.status==="invited"&&v4.trial.invited.includes(id)&&slot===0)return "B";
 if(v4.trial.status==="agreed"&&v4.trial.consent.includes(id)&&slot===1&&day>=v4.trial.due)return "B";
 if(id==="S20"&&slot===2&&v4.foodReserve<1)return "E";
 if(["H21","S06"].includes(id)&&lg.relationTrial.status==="untried"&&slot===2&&day%2===0&&m.needs[id].hunger<3)return "D";
 
 if(lg.orders[id]?.status==="funded")return cfg.foodCarry[id];
 // A past conversation is an invitation, not an already funded order.
 if(id==="S20"&&slot===0)return "E";
 if(id==="H23"&&slot===0&&m.needs[id].hunger<3)return "C";
 if(slot===0&&cfg.foodCarry[id]&&knows(id,"recast_food_offer")&&(!lg.orders[id]||lg.orders[id].status==="done")&&m.stocks.E<30)return "E";
 if(id==="S18"&&m.needs[id].rest>=2)return slot===0?"E":slot===1?"W":"K";
 if(slot===2&&m.needs[id].hunger>=3&&!["H01","S01","S18","S20","H09","H29","S19"].includes(id)&&!lg.orders[id]?.status?.includes("funded"))return home;
 
 if(fx.injuries[id]?.open)return slot===0?"E":home;
 // Hunger only uses personal experience, not knowledge of a distant stock.
 if(m.needs[id].hunger>=2&&slot===0&&!["H01","S01","S11","S18","H07","H14"].includes(id)){
  if(cfg.foodCarry[id]&&m.purse[id]<=3)return cfg.foodCarry[id];
  return fx.life[id].lastMeal==="E"?home:(here==="U"||here==="V"?here:"E");
 }
 if(cfg.foodCarry[id]&&slot===1&&knows(id,"recast_food_offer")&&m.purse[id]<=4)return cfg.foodCarry[id];
 if(cfg.foodCarry[id]&&slot===2&&m.needs[id].hunger>=1&&!knows(id,"recast_food_offer")&&rng()<.55)return "E";
 if(id==="S02"&&slot===1&&!m.loan.allowed&&m.extra.warehouse.refusals<3)return "W";
 if(id==="S02"&&slot===2&&m.extra.warehouse.refusals>=2&&!m.extra.warehouse.report)return "D";
 if(id==="S02"&&slot===0&&m.extra.warehouse.refusals>=2&&m.extra.warehouse.report&&!m.extra.warehouse.petition)return "U";
 if(id==="H01"&&slot===1&&m.extra.warehouse.refusals<3)return "W";
 if(id==="H34"&&slot===1&&m.extra.warehouse.refusals<3)return "W";
 if(id==="H06"&&slot===0&&m.extra.warehouse.report&&!m.extra.warehouse.petition&&rng()<.35)return "U";
 if((id==="H07"||id==="H14")&&!m.searchStopped[id])return cfg.search[id].place;
 if((id==="H07"||id==="H14")&&m.searchStopped[id])return slot===0?home:"D";
 if(id==="H11"||id==="S25"){if(slot===0&&m.debts.H+m.debts.S>0&&day%2===1)return "A";if(slot===1&&m.debts.glass>0&&day%2===1)return "G";return rng()<.7?"D":"V"}
 if(id==="H01")return slot===1&&rng()<.7?"W":"A";
 if(id==="S01")return slot===2&&rng()<.4?"U":"A";
 if(id==="S02")return slot===1&&knows(id,"recast_loan_open")?"W":slot===2&&rng()<.4?"A":"G";
 if(id==="H34")return slot===1&&rng()<.8?"W":"A";
 if(id==="S18")return slot===1?"W":"B";
 if(id==="H18"||id==="H25")return slot===0&&rng()<.55?"B":home;
 if(id==="H06")return slot===1&&rng()<.45?"G":"D";
 if(id==="H19"||id==="S17")return slot===0?"A":slot===1?"B":"D";
 if(id==="H08")return slot===1?"G":rng()<.8?"G":"D";
 if(["H12","S09","S24","H23","H15","H24","S14","H32"].includes(id)&&!m.repair.installed){
  if(slot===0&&rng()<.75)return "C";
  if(slot===1&&(knows(id,"recast_repair_paid")||id==="H12"||id==="S09")&&rng()<.8)return "C";
 }
 if(id==="S14"&&lg.worksite.seen&&!lg.worksite.plan&&slot===0)return "C";
 if(id==="S24"&&!lg.worksite.seen&&!m.repair.installed&&slot===2)return "G";
 if(id==="S11")return slot===0?"A":slot===1?"D":m.repair.timber&&!knows("S24","recast_repair_paid")?"C":"G";
 if(id==="S24"&&slot===2&&m.repair.timber&&m.last.install===undefined)return "C";
 if(id==="H29"||id==="S19")return slot===2?"F":rng()<.6?a:b;
 if(id==="S20"||id==="H09")return slot===2?"E":a;
 if(id==="H31")return slot===2||m.needs.S18.rest>=2&&slot===0?"E":rng()<.75?"E":"B";
 if(role==="trade"||role==="craft"||role==="labor"||role==="route"){
  let w=poor?.72:.58;return rng()<w?a:b;
 }
 return rng()<.76?a:b;
 }
 // Free means one activity per work block. Offers require a real co-located counterparty.
 function doProjects(slot,day){
 const A="A";
 // Debts: each representative chooses whether to pay from separately tracked common funds.
 // One proposal each day only when worker or recorder is present, no repeated 2d6 diplomacy.
 if(slot===0&&same(["H01","S01","S11"],A)&&free(["H01","S01","S11"])&&(m.debts.H+m.debts.S)>0&&m.last.debt!==day){
  const labor=["H11","S25"].filter(id=>where(id)===A&&!busy.has(id));
  if((labor.length||m.last.debt===undefined)&&(m.funds.H>1||m.funds.S>1)){
   m.last.debt=day;let offers={};
   for(const side of ["H","S"]){let n=Math.min(m.debts[side],Math.max(0,m.funds[side]-1),2);if(rng()<.28)n=0;offers[side]=n;if(n){money("fund"+side,"escrow",n,"첫날 운반 일당");m.debts[side]-=n}}
   use(["H01","S01","S11"],A,"첫날 일당 처리",`옛길 ${offers.H}, 새역 ${offers.S} 단위를 로엠에게 맡김. 이미 진 채무를 기록하고 별도 지급한다.`,{offers});fact(["H01","S01","S11"],"recast_wage_offer");m.revision.debt++;
   change("laborpay",`모델상 옛길 미납 ${m.debts.H}, 새역 미납 ${m.debts.S}, 미전달 ${m.escrow}`);
  }
 }
 // Recorder has the envelope; workers must be there. Equal pair share; not an instantaneous payment.
 for(const z of ["A","D","G"])if(m.escrow>=2&&same(["S11","H11","S25"],z)&&free(["S11","H11","S25"])){
  let n=Math.floor(m.escrow/2);money("escrow","H11",n,"첫날 일당 실제 전달");money("escrow","S25",n,"첫날 일당 실제 전달");use(["S11","H11","S25"],z,"일당 실제 수령",`두 친구가 각 ${n} 단위를 실제 받았다.`,{n});tie("H11","S25","공동 일당 수령");fact(["S11","H11","S25"],"recast_wage_received");change("laborpay",`모델상 옛길 미납 ${m.debts.H}, 새역 미납 ${m.debts.S}, 미전달 ${m.escrow}`);break;
 }
 // Original damage and liability remain uncertain; the agreement is a new compromise, not a factual attribution.
 if(m.debts.glass&&same(["H08","H11","S25"],"G")&&free(["H08","H11","S25"])&&m.last.glass!==day){
  m.last.glass=day;const n=Math.min(m.debts.glass,m.purse.H08);const accept=n===m.debts.glass&&n>0&&rng()<.62;
  if(accept){money("H08","H11",n/2,"개인 유리 계약 정산");money("H08","S25",n/2,"개인 유리 계약 정산");m.debts.glass=0;m.privateSettled=true;change("new_job","잔금 합의 및 지급 완료; 손상 책임 미확정");change("contract_book","첫 개인 계약 정산 완료");}
  use(["H08","H11","S25"],"G","유리 계약 정산",accept?"타렌은 남은 삯을 지급하고 두 노동자는 손상 원인을 단정하지 않은 채 계약을 끝냈다.":"타렌과 노동자들이 손상 책임 및 지급 범위에서 갈렸다. 계약은 남는다.",{accepted:accept});if(accept)for(const x of ["H11","S25"])tie("H08",x,"개인 계약 정산");
 }
 // Technical survey: senses reveal observations only, not physical repairs or political agreement.
 if(!m.repair.survey&&same(["H12","S09","S24"],"C")&&free(["H12","S09","S24"])){
  use(["H12","S09","S24"],"C","문턱과 우회 조사","이벤은 손댄 돌의 균열 방향을, 나빈은 두드린 돌의 울림 단절을 확인한다. 마론은 이미 잘린 목재의 결을 살핀다. 원래 균열을 접속할 조건은 없다. 새 목재와 별도 지지가 필요하다.",{powers:[["S09",1],["H12",2],["S24",2]]});m.repair.survey=true;m.revision.repair++;fact(["H12","S09","S24"],"recast_survey");change("work","새 지지 설계 조건 확인");
 }
 // Report is only transmitted by a co-located messenger and later explicitly at A.
 for(const z of ["C","G","D"])if(m.repair.survey&&!knows("S11","recast_survey")&&same(["S11","H12"],z)&&free(["S11","H12"])){
  use(["S11","H12"],z,"수선 조건 전달","나빈이 조사 결과와 새 목재 필요를 로엠에게 전한다.");fact(["S11"],"recast_survey");
 }
 if(m.repair.survey&&knows("S11","recast_survey")&&same(["H01","S01","S11"],A)&&free(["H01","S01","S11"])&&!m.repair.approved&&m.last.repair!==day){
  m.last.repair=day;const affordable=m.funds.H>=2&&m.funds.S>=2;
  const approve=affordable&&rng()<.72;
  if(approve){money("fundH","S11",2,"새 목재와 수선 비용");money("fundS","S11",2,"새 목재와 수선 비용");m.repair.approved=true; m.repair.cash=4;fact(["H01","S01","S11"],"recast_repair_paid");change("repair_funds","새 수선 비용 별도 공동 승인");}
  use(["H01","S01","S11"],A,"수선비 결정",approve?"각각 2단위를 내어 로엠에게 맡긴다.":"새 지출 부담 또는 자금 부족으로 수선 착수는 승인하지 않는다.",{affordable,approved:approve});
 }
 if(m.repair.approved&&m.repair.timber===0&&same(["S11","H05"],"D")&&free(["S11","H05"])&&m.goods.H05>=1&&m.repair.cash>=2){
  money("S11","H05",2,"새 목재");m.repair.cash-=2;m.goods.H05--;m.repair.timber=1;use(["S11","H05"],"D","새 목재 구매","리온이 새 목재 한 작업분을 인도하고 값을 받는다. 기존 가공 목재는 별도다.");fact(["S11","H05"],"recast_wood");tie("S11","H05","목재 거래");
 }
 for(const z of ["G","C","D"])if(m.repair.timber&&!knows("S24","recast_repair_paid")&&same(["S11","S24"],z)&&free(["S11","S24"])){
  use(["S11","S24"],z,"수선 발주","로엠이 새 목재 구매와 수선 비용의 지급 조건을 마론에게 직접 알린다.");fact(["S24"],"recast_repair_paid");
 }
 if(m.repair.timber&&knows("S24","recast_repair_paid")&&!m.repair.installed&&same(["H12","S09","S24"],"C")&&free(["H12","S09","S24"])&&m.last.install===undefined&&m.repair.cash>=2){
  m.last.install=day;const d=roll();let outcome=d.n>=10?"사람 우회 통행 가능; 수레는 별도 검증":d.n>=7?"부분 지지, 기존 회피 유지":"맞음새 부족, 가공 목재 보관";
  m.repair.installed=d.n>=10;m.repair.pass=outcome;if(m.repair.cash>=2){money("S11","H12",.75,"지지 작업 일당");money("S11","S24",.75,"지지 작업 일당");money("S11","S09",.5,"지지 작업 일당");m.repair.cash-=2;}
  use(["H12","S09","S24"],"C","우회 지지 작업",outcome,{dice:[d.a,d.b],powers:[["S09",1],["S24",1]],note:"균열 확인과 손에 닿은 틀의 변형 방지; 지면 안정성까지 보장하지 않음"});change("threshold",outcome);change("work",outcome);fact(["H12","S09","S24"],"recast_support_observed");
 }
 // Warehouse issue only on a relevant local encounter, not a daily mandatory council vote.
 if(slot===1&&same(["H01","H34","S18","S02"],"W")&&free(["H01","H34","S18","S02"])&&!m.loan.allowed&&m.extra.warehouse.lastRequest!==day&&m.extra.warehouse.refusals<3){
 const q=m.extra.warehouse;q.lastRequest=day;q.requests++;
 // Applicant wants actual work; key holder prioritizes control, auditor asks for evidence,
 // guard chooses contract-respecting access. These separate choice policies are experimental.
 const holderAllows=rng()<.33,applicantInsists=rng()<(.22+.16*q.refusals),guardAllows=rng()<.65;
 q.opinion={holderAllows,applicantInsists,guardAllows};
 let detail;
 if(holderAllows){m.loan.allowed=true;detail="하렌은 공동 소유권 인정과 개별 대여를 구분하여 반환 기록 조건으로 죔틀 사용을 허용한다.";fact(["H01","H34","S18","S02"],"recast_loan_open");change("tool_use","개별 대여 허용; 영구 관리 명의 미결");}
 else{q.refusals++;detail="하렌은 열쇠와 관리 책임을 이유로 메론의 개별 대여 요구를 거절한다. 비엔은 기존 계약과 실제 반환 기록을 구분해 말한다.";change("tool_use","대여 요구 거절; 관리 명의 미결");
 if(applicantInsists&&!guardAllows){const d=roll();if(d.n<=5){q.incident={day,who:"S02",kind:"문 앞에서 밀리는 중 손등 찰과상",dice:[d.a,d.b]};m.extra.injuries.S02={open:true,since:day};p.S02.status="손등 찰과상";detail+=" 메론이 들어가려 하고 비엔이 문을 닫으려는 중 손등을 긁힌다. 둘은 움직임을 멈춘다.";record("신체 충돌",["S02","S18"],detail,{z:"W",dice:[d.a,d.b]});}else detail+=" 메론은 들어가려다 비엔과 말이 격해지지만 실제 신체 접촉은 발생하지 않는다.";}
 }
 use(["H01","H34","S18","S02"],"W","개별 공구 접근 결정",detail,{choices:q.opinion});fact(["H01","H34","S18","S02"],"recast_access_attempt_"+q.requests);
 }
 // A disappointed applicant can pursue an independent local workshop rather than repeat the same request.
 if(m.extra.warehouse.refusals>=2&&!m.extra.warehouse.report&&where("S02")==="D"&&!busy.has("S02")){
 const candidate=shuffle(["S06","S15","S16","S12","S04","H06"].filter(id=>where(id)==="D"&&!busy.has(id)))[0];
 if(candidate){use(["S02",candidate],"D","대안 창고 의논","메론이 공용 공구 대여 거절과 자기 작업틀을 설명한다. 상대는 기존 역과 별개인 공동 작업 자리를 알아볼 수 있다고 답한다.");m.extra.warehouse.report=true;fact(["S02",candidate],"recast_alternate_proposal");tie("S02",candidate,"대안 작업 장소 의견 교환");}
 }
 if(m.extra.warehouse.report&&!m.extra.warehouse.petition&&where("S02")==="U"&&!busy.has("S02")){
 const candidates=shuffle(["S05","S06","S12","S13","S16","S22"].filter(id=>where(id)==="U"&&!busy.has(id)));
 const c=candidates[0];if(c){const accepted=rng()<.55;use(["S02",c],"U","외부 작업 자리 제안",accepted?"메론이 개인 작업틀을 쓸 별도 공간을 찾겠다고 설명하고 상대는 장터 자리를 함께 알아보기로 한다.":"상대는 자기 생업이 있어 새 작업 자리에는 참여하지 않겠다고 한다.",{accepted});m.extra.warehouse.petition=true;m.extra.warehouse.accessDispute=accepted?"독립 작업 자리 탐색":"대안 참여 거절";if(accepted)tie("S02",c,"독립 작업 장소 탐색");}}
 if(m.extra.injuries.S02?.open&&same(["S02","H31"],"E")&&free(["S02","H31"])){
 use(["S02","H31"],"E","찰과상 확인과 지혈","에마가 작은 상처의 가장자리를 맞붙여 지혈한다. 메론은 아직 손을 아껴 쓴다.",{powers:[["H31",1]]});m.extra.injuries.S02.open=false;p.S02.status="찰과상 지혈; 회복 확인 필요";
 }
 // The condition can be learned by a real same-place conversation.
 if(m.loan.allowed&&!knows("S02","recast_loan_open")&&same(["H34","S02"],"A")&&free(["H34","S02"])){
  use(["H34","S02"],"A","공구 사용 조건 전달","바엘이 현장 합의 내용을 메론에게 설명한다.");fact(["S02"],"recast_loan_open");
 }
 if(m.loan.allowed&&!m.loan.holder&&same(["H01","S02","S18"],"W")&&free(["H01","S02","S18"])&&m.last.borrow!==day){
  m.last.borrow=day;m.loan.holder="S02";m.loan.returned=false;use(["H01","S02","S18"],"W","공구 대여","메론은 실제 죔틀 하나를 빌리고 반환 책임을 진다.");change("loan","메론 대여 중");
 }
 if(m.loan.holder==="S02"&&slot===1&&same(["H01","S02","S18"],"W")&&m.last.borrow!==day&&free(["H01","S02","S18"])){
  m.loan.holder=null;m.loan.returned=true;use(["H01","S02","S18"],"W","공구 반환","빌린 공구를 실제 반환한다. 손상 여부는 별도 관찰한다.");change("loan","반환");
 }
 // Market matching: each party has its own balance and an actual available lot.
 // Orders are paid at the kitchen, carried physically, and completed at the kitchen.
// Model stocks are public allocation lots, not an assertion of ownership over all village food.
 for(const id of Object.keys(cfg.foodCarry)){
  const z=cfg.foodCarry[id],o=lg.orders[id];
  if(m.extra.foodLoads[id]&&where(id)==="E"&&free([id])){
   const n=m.extra.foodLoads[id].n;m.stocks.E+=n;delete m.extra.foodLoads[id];o.status="done";
   use([id],"E","식량 운반 완료",`${roster[id].name}이 ${n}인분을 실제 부엌에 인도했다.`);
   m.extra.foodFlow.push({t:state.minute,id,from:z,to:"E",n});lg.completed.push({id,n,t:state.minute});m.extra.life[id].realWork++;continue;
  }
  if(o?.status==="funded"&&where(id)===z&&free([id])&&m.stocks[z]>=12){
   const n=cfg.rules.foodTransfer;m.stocks[z]-=n;m.extra.foodLoads[id]={n,from:z};o.status="loaded";
   use([id],z,"식량 인수",`${roster[id].name}이 공개 배분 몫에서 ${n}인분을 인수했다. 현지 몫 6인분 이상을 남긴다.`);
  }
 }
 if(where("S20")==="E"&&!busy.has("S20")&&m.stocks.E<30){
  // Local voluntary contributions, one donor per day, actually present. No automatic levy.
  const donor=shuffle(ids.filter(id=>id!=="S20"&&where(id)==="E"&&!busy.has(id)&&m.purse[id]>=3&&(v6.people[id].withholdUntil??0)<=day&&lg.donations.every(x=>x.id!==id||x.day!==day)))[0];
  if(donor&&rng()<.65){money(donor,"S20",.5,"공동 부엌 운반비 자발적 분담");v4.foodReserve+=.5;lg.donations.push({day,id:donor,n:.5});use([donor],"E","공동 식량 운반비 분담",`${roster[donor].name}은 운반비 0.5 모형 단위를 누에에게 맡긴다. 식량 우선권을 사는 것은 아니다.`,{recipient:"S20"});}
  const carrier=shuffle(Object.keys(cfg.foodCarry).filter(id=>where(id)==="E"&&!busy.has(id)&&(!lg.orders[id]||lg.orders[id].status==="done")&&!(v5.stay?.members?.[id]&&day>=v5.stay.members[id].start&&day<v5.stay.members[id].end)))[0];
  if(carrier&&m.purse.S20>=1){
   // Willingness is separate from solvency; an experienced well-paid carrier may accept.
   const follow=cfg.a06.followups?.carrier;
   const earlier=follow&&carrier===follow.actor&&day>=follow.from&&day<=follow.through
    &&!v6.followups?.carrier&&v6.people[carrier].observed.some(x=>x.zone==="E"&&x.t===follow.observedAt)
    &&v6.foodTalks.some(x=>x.t===follow.talkAt&&x.zone==="E"&&x.type==="compare"&&[x.from,x.to].includes(carrier));
   const chance=earlier?follow.acceptChance:.8, yes=rng()<chance;
   if(earlier){
    (v6.followups??={}).carrier={t:state.minute,actor:carrier,observedAt:follow.observedAt,talkAt:follow.talkAt,chance,accepted:yes};
    record("이전 배분 경험이 반영된 운반 선택",["S20",carrier],yes?"티온은 배분 실패를 기억하지만 이번 운반 일감은 맡는다. 식사 몫은 보장되지 않는다.":"티온은 배분 몫을 못 받았던 경험을 감안해 이번 운반을 맡지 않는다. 누에에게 항의한 것으로 기록하지 않는다.",{z:"E",status:yes?"accepted":"declined"});
   }
   if(yes){money("S20",carrier,1,"식량 운반 선급");const earmark=Math.min(1,v4.foodReserve);v4.foodReserve-=earmark;v4.spending.push({t:state.minute,carrier,earmark,private:1-earmark});lg.orders[carrier]={status:"funded",t:state.minute};lg.funded.push({id:carrier,t:state.minute});fact([carrier],"recast_food_offer");use(["S20",carrier],"E","실제 운반 계약",`누에와 ${roster[carrier].name}이 6인분 운반에 동의하고 품삯 1단위를 먼저 지급한다.`);tie("S20",carrier,"식량 운반 계약");}
   else{use(["S20",carrier],"E","운반 제안 거절",`${roster[carrier].name}은 이번 운반을 맡지 않기로 한다.`);lg.declined.push({id:carrier,t:state.minute});}
  }
 }
 // Care and a less dangerous working schedule.
 if(m.needs.S18.rest>=2&&same(["S18","H31"],"E")&&free(["S18","H31"])&&!lg.guardNotes.length){
  use(["S18","H31"],"E","밤 근무와 피로","에마는 비엔이 밤을 너무 자주 샜다는 말을 듣고 휴식을 권한다. 상처가 없는 몸에 이어짐을 사용하지 않는다.");lg.guardNotes.push({t:state.minute});fact(["S18"],"rest_requested");
 }
 // The failed threshold work is not simply rolled again. A different, modest use is proposed.
 if(!lg.worksite.seen&&!m.repair.installed&&same(["S24","S14"],"G")&&free(["S24","S14"])){
  use(["S24","S14"],"G","실패한 지지와 빈 공간","마론은 지지 작업이 실패한 상태를 오엘에게 설명한다. 오엘은 수레를 통과시키는 대신 기존 공방 옆에서 짐을 나누는 방안을 알아보자고 한다. 사람이 들어 있는 방에는 빈집을 쓰지 않는다.");lg.worksite.seen=true;fact(["S14"],"recast_transfer_idea");tie("S24","S14","운반 방식 재검토");
 }
 if(lg.worksite.seen&&!lg.worksite.plan&&same(["S14","H23"],"C")&&free(["S14","H23"])){
  use(["S14","H23"],"C","별도 하역 자리 조사","카넨은 눈앞에 보이는 지면의 거리와 경사를 가늠하고 오엘은 먼지 흐름을 관찰한다. 수레를 넘기는 허가나 안전을 확정하지 않고 별도 하역 후보를 기록한다.",{powers:[["H23",1],["S14",2]]});lg.worksite.plan=true;fact(["S14","H23"],"recast_transfer_survey");tie("S14","H23","하역 후보 조사");
 }
 
// A separate approach to feeding the station: the contributor can choose a capped repeat commitment.
 if(where("S20")==="E"&&!busy.has("S20")&&v4.foodReserve<2){
  const d=shuffle(ids.filter(id=>id!=="S20"&&where(id)==="E"&&!busy.has(id)&&m.purse[id]>=4&&(v6.people[id].withholdUntil??0)<=day&&lg.donations.some(x=>x.id===id)&&!v4.pledges[id]))[0];
  if(d){
   const yes=rng()<.6;
   use(["S20",d],"E","운반비 약속의 선택",yes?`${roster[d].name}은 누에 혼자 운반비를 지지 않도록 한 번 더 1단위를 맡기기로 한다. 그 이상이나 공동역 소유권은 약속하지 않는다.`:`${roster[d].name}은 자기 돈이 필요하다며 정기적 분담을 거절한다.`,{accepted:yes});
   v4.pledges[d]=yes?"paid":"declined";
   if(yes){money(d,"S20",1,"운반비 추가 위탁");v4.foodReserve+=1;v4.support.push({id:d,n:1,t:state.minute});tie("S20",d,"운반비 실제 분담");}
  }
 }
 // Once the survey has actually occurred, Oel seeks a carrier in the market.
 if(lg.worksite.plan&&v4.trial.status==="unplanned"&&same(["S14","S06"],"D")&&free(["S14","S06"])){
  const worker=shuffle(["H11","S25","S13","H30"].filter(id=>where(id)==="D"&&!busy.has(id)&&!lg.orders[id]?.status?.match(/funded|loaded/)))[0];
  if(worker&&rng()<.8){
   use(["S14","S06",worker],"D","하역 시험 제안","오엘은 균열을 넘지 않는 하역 후보를 설명한다. 모엔은 자기 빈 직물 상자 두 개를 빌릴 수 있는지 검토하고 운반인은 시험 삯의 조건을 묻는다. 세 사람은 다음 아침 앞마당에서 실제 짐과 경로를 확인하기로 한다.");
   v4.trial.status="invited";v4.trial.invited=["S14","S06",worker];fact(v4.trial.invited,"a04_transfer_meet");
  }
 }
 if(v4.trial.status==="invited"&&same(v4.trial.invited,"B")&&free(v4.trial.invited)){
  const [architect,merchant,worker]=v4.trial.invited;
  const merchantOK=m.purse[merchant]>=2&&rng()<.7,workerOK=rng()<.8,architectOK=rng()<.85;
  use(v4.trial.invited,"B","하역 시험의 조건",merchantOK&&workerOK&&architectOK?"빈 상자 두 개를 기존 앞마당의 평평한 자리에서 내려 짧은 거리만 손으로 옮긴다. 실제 교역 짐이나 사람이 불안정한 문턱을 넘지 않는다. 모엔은 시험 삯 1단위를 부담한다.":"비용·시간·안전 중 하나가 맞지 않아 시험하지 않기로 한다.",{choices:{merchantOK,workerOK,architectOK}});
  if(merchantOK&&workerOK&&architectOK){money(merchant,worker,1,"빈 상자 하역 시험 선급");v4.trial.consent=[...v4.trial.invited];v4.trial.status="agreed";v4.trial.due=day;}
  else v4.trial.status="declined";
 }
 if(v4.trial.status==="agreed"&&same(v4.trial.consent,"B")&&free(v4.trial.consent)){
  const [architect,merchant,worker]=v4.trial.consent;
  const d=roll(),out=d.n>=10?"success":d.n>=7?"partial":"failure";
  const line=out==="success"?"빈 상자 두 개를 수레에서 내려 안정된 지면 위에서 짧은 거리로 옮겼다. 기존 균열은 건드리지 않았다.":out==="partial"?"상자 하나를 옮겼지만 두 번째 상자를 다루는 공간이 좁아 중지했다.":"사람과 수레의 움직임이 엇갈려 시험을 중단했다. 상자는 비어 있고 다친 사람은 없다.";
  const power=worker==="H11"?"미엘은 몸에 닿은 상자의 압력을 바닥으로 분산했다. ":worker==="S25"?"티온은 자기 몸의 움직임을 바깥에서 보는 듯 느끼며 자세를 확인했다. ":worker==="S13"?"나루엔은 두 발을 바닥에 붙인 동안 미끄러지지 않게 했다. ":"";
  use(v4.trial.consent,"B","빈 상자 하역 시험",power+line,{dice:[d.a,d.b],outcome:out});
  v4.trial.status="completed";v4.trial.result=out;change("transfer_trial",line+" 실제 적재·새 통행권은 미검증");
  tie(architect,merchant,"하역 시험");tie(merchant,worker,"하역 시험 계약");
 }
 // Broker links independent willing people only after the parties' wishes are actually recorded.
 if(where("H06")==="D"&&!busy.has("H06")){
  const employer=shuffle(["H03","H05","S06","S15","H08"].filter(id=>where(id)==="D"&&!busy.has(id)&&m.purse[id]>=3&&m.goods[id]>0&&v4.brokerMeetings.filter(x=>x.employer===id&&x.accepted).length<2))[0];
  const worker=shuffle(["H11","S25","H26","S13","H30"].filter(id=>where(id)==="D"&&!busy.has(id)&&m.knownGoals.H06.includes(id)&&id!==employer&&!inOrder(id)&&!(v5.stay?.members?.[id]&&day>=v5.stay.members[id].start&&day<v5.stay.members[id].end)&&!v4.brokerMeetings.some(x=>x.employer===employer&&x.worker===id)))[0];
  if(employer&&worker){
   const yes=rng()<.7&&rng()<.8;use(["H06",employer,worker],"D","명부를 통한 실제 소개",yes?`${roster[employer].name}과 ${roster[worker].name}은 상품 묶음 정리 작업을 계약한다. 에란은 당사자의 동의로 작업과 지급만 기록한다.`:"소개를 받았으나 일거리 조건이 맞지 않아 계약을 맺지 않는다.",{accepted:yes});
   v4.brokerMeetings.push({t:state.minute,employer,worker,accepted:yes});
   if(yes){m.extra.life[worker].paid++;m.extra.life[worker].realWork++;m.extra.life[employer].goalSteps++;money(employer,worker,1,"명부 소개 상품 정리");m.contracts.push({t:state.minute,worker,client:employer,label:"상품 묶음 정리",paid:1});tie(employer,worker,"명부 소개 계약");}
  }
 }
 const pairs=shuffle(cfg.tradePairs);
 for(const [seller,buyer,good] of pairs){const z=where(seller);if(!["D","U","V"].includes(z)||where(buyer)!==z||!free([seller,buyer])||!m.goods[seller]||m.purse[buyer]<2)continue;
  const order=seller+":"+buyer+":"+good;if((m.extra.tradeOrders[order]||0)>=cfg.demand.perPair)continue;
 if(rng()<.50){m.extra.tradeOrders[order]=(m.extra.tradeOrders[order]||0)+1;money(buyer,seller,1,"거래 "+good);m.extra.life[seller].paid++;m.extra.life[buyer].goalSteps++;m.goods[seller]--;m.goods[buyer]=(m.goods[buyer]||0)+1;use([seller,buyer],z,"개인 물자 거래",`${roster[seller].name}의 ${good} 한 묶음을 ${roster[buyer].name}이 사들인다.`,{good,amount:1});tie(seller,buyer,"물자 거래");}}
 // Individual work offers compete with other uses of the same time.
 for(const [worker,client,label] of shuffle(cfg.craftPairs)){const z=where(worker),key=worker+":"+client+":"+label;if(!["G","D","U","V","E","F","A"].includes(z)||where(client)!==z||!free([worker,client])||m.purse[client]<2||(m.extra.orders[key]||0)>=cfg.demand.perPair)continue;
  m.extra.life[worker].offers++;
  const willingWorker=rng()< (m.purse[worker]<=3?.85:.65),willingClient=rng()<.65;
  if(!willingWorker||!willingClient)continue;
  m.extra.orders[key]=(m.extra.orders[key]||0)+1;m.extra.life[worker].paid++;m.extra.life[worker].realWork++;m.extra.life[client].goalSteps++;
  money(client,worker,1,label);
  const abilityNotes={H21:"마른 가죽 가장자리를 맞대어 이음새로 붙였다.",H27:"젖은 흙을 만져 마를 때 휘는 방향을 먼저 살폈다.",S16:"실제 재단 작업에서는 눈으로 잰 크기를 참고했다.",H15:"얇은 금속판을 손으로 눌러 물받이 모양을 잡았다.",S03:"고른 두 색과 어울리는 제삼의 색을 떠올렸다.",H17:"실을 손으로 만져 묶인 실의 장력을 구별했다.",H23:"실제로 눈앞에 보이는 지면의 길이와 경사를 파악했다."};
  // Only attach a power where the contracted object matches its precise condition.
  const validPower=(worker==="H21"&&label.includes("가죽"))||(worker==="H27"&&label.includes("그릇"))||(worker==="H15"&&label.includes("물받이"))||(worker==="S03"&&label.includes("배색"))||(worker==="H17"&&label.includes("천의 가장자리"));
  const note=validPower?abilityNotes[worker]:"";
  use([worker,client],z,"개인 작업 계약",`${label}. ${roster[client].name} → ${roster[worker].name}: 의뢰·작업·지급. ${note}`,validPower?{powers:[[worker,1]]}:{});m.contracts.push({t:state.minute,worker,client,label,paid:1});tie(worker,client,label);}
 // Broker cannot magically know abilities; a person must choose to speak, and no private ability is disclosed.
 if(where("H06")==="D"&&!busy.has("H06")){
  const candidate=shuffle(ids.filter(id=>where(id)==="D"&&!busy.has(id)&&id!=="H06"&&!m.knownGoals.H06.includes(id)&&["labor","route","craft"].includes(cfg.profiles[id][2])))[0];
  if(candidate&&rng()<.7){use(["H06",candidate],"D","희망 계약 기록",`${roster[candidate].name}이 자기 일거리 희망을 자발적으로 말한다. 에란은 능력이 아니라 희망 조건만 기록한다.`);m.knownGoals.H06.push(candidate);tie("H06",candidate,"개인 계약 희망 상담");}}
 // Map work: previously traversed roads only; no new geography discovered by fiat.
 if(slot!==0&&same(["H16","S21"],"D")&&free(["H16","S21"])&&!m.last.map){
  use(["H16","S21"],"D","이미 걸은 길의 기록","여온은 지나간 길의 자기 표식을 기억하고, 레온은 실제 걸은 길을 자기 지도에 남긴다. 두 사람은 기존 회피 안내를 표시한다.",{powers:[["H16",1],["S21",1]]});m.last.map=day;tie("H16","S21","통행 안내 협력");change("route_map","이미 걸은 길 및 회피 안내 지도 작성");
 }
 // Music has genuine two pitches; first manifestation and later self-confirmation are distinct.
 if(same(["H29","S19"],"F")&&free(["H29","S19"])&&slot===2){
  const follow=cfg.a06.followups?.music;
  const source=follow&&day>=follow.from&&day<=follow.through&&!v6.followups?.music
   &&p.H29.known>=1&&p.S19.known>=1&&["H29","S19"].every(id=>knows(id,"a06_scene_"+follow.origin))
   &&v6.sceneFacts.find(x=>x.id===follow.origin&&x.status==="accepted"&&x.actors.length===2&&["H29","S19"].every(id=>x.actors.includes(id)));
  if(source){
   const actors=["H29","S19"],choices=Object.fromEntries(actors.map(id=>[id,rng()<follow.chances[id]]));
   const consent=Object.values(choices).every(Boolean),d=consent?roll():null;
   const status=!consent?"declined":d.n>=follow.threshold?"repeated":"not_repeated";
   const outcome={origin:source.id,t:state.minute,choices,status,dice:d?[d.a,d.b]:null};
   (v6.followups??={}).music=outcome;
   const details={declined:"두 사람이 이전 합주를 다시 시도할지 따로 정한다. 둘의 뜻이 맞지 않아 평소 연습으로 돌아간다.",repeated:"마이가 실제 친 현의 울림을 한 박자 뒤 되살리고, 하문이 실제로 들은 두 음 사이를 자기 목소리로 낸다. 한 번 더 박자가 맞았다. 새 능력이나 연주 약속은 생기지 않는다.",not_repeated:"두 사람이 앞서 맞췄던 방식에 다시 동의했지만, 이번에는 울림과 목소리의 박자가 맞지 않았다."};
   if(consent)use(actors,"F","지난 합주 재시도",details[status],outcome);
   else record("지난 합주 재시도",actors,details[status],{z:"F",...outcome});
  }
  if(free(["H29","S19"])){
   const d=roll();let detail="두 친구가 서로 높이가 다른 현과 노래를 맞춘다. 마이는 자신이 친 현의 한 박자 뒤 울림을 되살려 비교한다.";
   if(p.S19.known===0&&d.n>=10){if(m.observations.musicSign){p.S19.known=1;detail+=" 하문은 두 음 사이의 음높이를 머릿속에서 조합하는 일을 다른 음으로 재현하고 스스로 확인한다.";fact(["S19","H29"],"recast_between_found");change("between_note","하문 첫불: 두 음 사이");}else{m.observations.musicSign=true;detail+=" 하문에게 중간 음높이가 떠오르지만 자신의 능력인지 모른다.";}}
   use(["H29","S19"],"F","음악 연습",detail,{dice:[d.a,d.b],powers:[["H29",1]]});tie("H29","S19","음악 친구");
  }
 }
 // Some life choices are not contracts. Each scene has a real motive, a specific local counterpart, and a bounded occurrence.
 const personal=[
 ["H07","S05","U","짐승 돌봄에 복귀","보민은 공개 교역 마당에서 동생을 기다리는 대신 데린의 우리 손질을 도우며 생업을 다시 생각한다."],
 ["H14","H22","V","장식 작업 재개","두아는 짝의 소식을 기다리는 데만 시간을 쓰지 않고 누라와 가게 장식에 관해 이야기한다."],
 ["H26","S10","E","다른 선택을 생각하다","페린은 누나의 결정을 기다리지만 사엘린과 자기 일거리도 알아보는 문제를 이야기한다."],
 ["H09","H19","D","먼곳의 이야기","소린은 배달원 아민이 직접 다녀온 길에 대해 묻는다. 아민은 실제 다녔던 역 주변 길만 이야기한다."],
 ["H33","S04","E","그림자와 이야기","오디가 자기 그림자 끝을 조금 움직여 이야기에 맞는 작은 무늬를 만든다. 가온은 그것을 보고 이야기를 바꾼다."],
 ["S08","H17","G","그림과 직물","셀라는 다린이 실제 짠 천의 무늬를 그리고 자기 그림에서 선 하나를 지운다. 다른 사람의 미발견 능력은 들여다보지 않는다."],
 ["H18","H25","V","가족과 일당의 선택","비르는 가족 때문에 야간 근무를 줄이고 싶다고 말한다. 아로는 약을 살 비용이 필요하다고 답한다. 둘은 실제 근무 조건을 따져 본다."],
 ["S21","H23","D","각자의 지도","레온은 걸어 본 길의 형태와 카넨이 눈으로 직접 가늠할 수 있는 거리의 차이를 구분해 이야기한다."],
 ["S03","H27","G","색과 흙","네아는 자기가 고른 두 색과 어울리는 새 색을 떠올리고 헤라는 실제 만진 젖은 흙의 건조 방향을 살핀다. 서로의 기예를 바꾸어 주지는 않는다."],
 ["S22","H20","D","약재 약속의 확인","하엘은 약재를 운반할 다음 약속을 확인하고 레하는 실제 보관할 작은 밀폐 용기만 따로 살핀다."],
 ["H04","H10","A","자기 기록과 인정","나엘은 자신이 필사한 부분을 보여주며 기여자를 남기기를 청한다. 헤움은 직접 기억하는 사건의 순서와 읽은 기록을 구별한다."],
 ["S23","S26","A","두 원본의 문구","에누가 두 사본의 다른 글자를 직접 확인하고 사온은 참석자들이 동의하는 범위와 그렇지 않은 범위를 나눈다. 원본의 진위가 밝혀진 것은 아니다."],
 ["H28","H34","A","감사와 공동 재산","오벨은 실제 센 합계만 확인하고 바엘은 열쇠 권한과 물건 상태가 다른 문제라고 말한다."],
 ["S01","S04","D","대표와 이야기꾼","가온은 마을 사람들이 왜 역을 공동 재산으로 보아야 하는지 이야기를 하고 이르안은 자발적인 동의가 없다면 이를 자기 뜻으로 대신할 수 없다고 말한다."]
 ];
 for(const [a,b,z,label,detail] of shuffle(personal)){const key=a+":"+b+":"+label;if(m.extra.projects[key]||!same([a,b],z)||!free([a,b])||rng()>=.6)continue;
 if((a==="H07"||a==="H14")&&!m.searchStopped[a])continue;
 if(use([a,b],z,label,detail)){m.extra.projects[key]=true;m.extra.life[a].goalSteps++;m.extra.life[b].goalSteps++;tie(a,b,label);}
 }
 // Actual latent experience at the bakery, not a discovery awarded for a job.
 if(where("H09")==="E"&&!busy.has("H09")&&p.H09.known===1&&slot===0&&rng()<.38){
 const d=roll();let detail="소린은 아궁이 재에서 아직 열이 남은 자리를 살핀다.";
 if(d.n>=10){if(m.extra.glimpse.H09){p.H09.known=2;detail+=" 겉보기와 달리 아직 열이 남은 지점을 다른 재에서도 눈으로 알아보고 스스로 확인한다.";}else{m.extra.glimpse.H09=1;detail+=" 재 아래 특정한 곳에서 설명하기 힘든 열의 위치가 눈에 떠오른다. 아직 능력으로 확인하지 못한다.";}}
 use(["H09"],"E","아궁이의 재",detail,{dice:[d.a,d.b]});
 }
 // Regional candidate for tying: the same cord and its users' prior contact are explicit.
 if(lg.relationTrial.status==="untried"&&same(["H21","S06"],"D")&&free(["H21","S06"])&&m.ties["H21:S06"]?.count>=2){
  const d=roll();const ok=d.n>=7;lg.relationTrial={status:ok?"temporary_hold":"no_effect",t:state.minute,actors:["H21","S06"],dice:[d.a,d.b]};
  use(["H21","S06"],"D","줄과 매듭의 사이",ok?"호란과 모엔은 이전에 여러 차례 손질한 수레끈을 다시 만진다. 풀리려는 매듭을 잠시 붙들어 보았고 호란의 손에 실제 당김이 남았다. 손을 떼고 평소 매듭으로 다시 고정했다.":"호란과 모엔은 손질해 온 수레끈의 풀리려는 매듭을 붙들어 보지만 지속되지 않는다. 평소 방식으로 다시 묶었다.",{dice:[d.a,d.b],relation:"건너별 지역 가안; 두 사람이 반복해서 손질한 수레끈, 잠시 붙듦, 손의 당김 또는 무효. 고유 능력과 별개"});
  if(ok)lg.relationTrial.cost="손에 남은 당김; 작업을 멈추고 정상 매듭 사용";
 }
 // Search: no person or location outside the locked roster is manufactured as a result.
 for(const id of ["H07","H14"]){const q=cfg.search[id];if(!m.searchStopped[id]&&where(id)===q.place&&!busy.has(id)&&slot===0){
  m.search[id]++;use([id],q.place,"개인적인 소식 찾기",`${q.target}의 소식을 찾아 자신이 아는 공개 교역 마당으로 왔다. 명부 밖 상대와의 접촉은 관측되지 않았다. ${m.search[id]}번째 확인.`);if(m.search[id]>=q.limit){m.searchStopped[id]=true;change(id==="H07"?"bom_search":"dua_search","현재 공개 교역 마당에서 기다리기 중단; 상대 소재 미확인");record("탐색 중단",[id],"기다리기를 계속하면 생업을 놓치므로 이 방식의 확인을 중단한다. 상대의 실제 소재는 미정.",{z:q.place});}}
 }
 }

 function lifeChoices(slot,day){
  if(!v5.stay&&m.purse.H11>=8&&m.purse.S25>=8&&!inOrder("H11")&&!inOrder("S25")){
   for(const z of ["D","V"])if(same(["H11","S25"],z)&&free(["H11","S25"])){
    const a=rng()<.75,b=rng()<.5,members={};
    if(a)members.H11={start:day+1,end:day+3,arrived:false,reviewed:false};
    if(b)members.S25={start:day+1,end:day+3,arrived:false,reviewed:false};
    v5.stay={t:state.minute,members,choices:{H11:a,S25:b}};
    use(["H11","S25"],z,"친구와 다른 생활 선택","미엘과 티온은 일을 계속할지 서부 공개 교역 마당에 이틀 머물지 각자 결정한다. 미엘 "+(a?"머무름":"기존 일정")+", 티온 "+(b?"머무름":"기존 일정")+". 집을 떠나는 최종 목적지는 아직 정하지 않았다.",{choices:{H11:a,S25:b}});
    tie("H11","S25","친구와 저축 계획");break;
   }
  }
  for(const [id,q] of Object.entries(v5.stay?.members||{})){
   if(day>=q.start&&day<q.end&&where(id)==="V"&&free([id])&&!q.arrived){
    q.arrived=true;q.arrival=state.minute;use([id],"V","서부 생활권 체류 시작",roster[id].name+"은 기존 공개 교역 마당에 도착했다. 당분간 역을 오가는 일감 대신 이곳에서 시간을 보내기로 했다.");
   }
   if(day===q.end-1&&q.arrived&&!q.reviewed&&slot===2&&where(id)==="V"&&free([id])){
    q.reviewed=true;const extend=rng()<(id==="H11"?.55:.35);if(extend)q.end+=3;
    use([id],"V","체류 후 선택",roster[id].name+(extend?"은 3일 더 머물기로 한다.":"은 이틀 체류를 마치고 평소 일정으로 돌아가기로 한다."),{extend});q.extend=extend;q.reviewT=state.minute;
   }
  }
  if(!v5.trip&&m.purse.H09>=3&&m.needs.H09.hunger<3&&m.needs.H16.hunger<3){
   for(const z of ["D","E"])if(same(["H09","H16"],z)&&free(["H09","H16"])){
    const a=rng()<.65,b=rng()<.7;v5.trip={status:a&&b?"agreed":"declined",due:day+1,t:state.minute,choices:{H09:a,H16:b}};
    use(["H09","H16"],z,"소린의 바깥길 제안",a&&b?"소린이 동쪽 교역 마당까지 걸어 보고 싶다고 말한다. 여온은 이미 걸은 길을 안내하고 도착하면 1단위를 받기로 한다.":"소린과 여온은 동쪽 길을 이야기하지만 이번에는 동행 조건이 맞지 않았다.",{choices:{H09:a,H16:b}});break;
   }
  }
  const tr=v5.trip;
  if(tr?.status==="agreed"&&day===tr.due&&slot===0){
   if(same(["H09","H16"],"B")&&free(["H09","H16"])&&m.needs.H09.hunger<3&&m.needs.H16.hunger<3&&m.purse.H09>=3){
    use(["H09","H16"],"B","동쪽 길 출발","소린과 여온은 기존 길을 따라 동쪽 생활권으로 걸어간다. 여온은 자기가 걸었던 길의 표식을 알아본다.",{powers:[["H16",1]]});tr.status="walking";
   }else{tr.status="cancelled";record("동행 불발",["H09","H16"],"기존 약속·추적 식량 몫 또는 비용 때문에 실제 출발하지 못했다.");}
  }
  if(tr?.status==="walking"&&day===tr.due&&slot===1){
   if(same(["H09","H16"],"U")&&free(["H09","H16"])&&m.purse.H09>=1){
    money("H09","H16",1,"동쪽 공개 교역 마당 안내");use(["H09","H16"],"U","소린의 첫 동쪽 길","두 사람은 이미 존재하던 동쪽 공개 교역 마당에 도착한다. 소린은 처음으로 이곳까지 직접 걸어 본 경험을 얻고 여온은 안내 삯을 받는다.");tr.status="done";tr.arrived=state.minute;tie("H09","H16","실제 동쪽 길 동행");m.extra.life.H09.goalSteps++;
   }else{tr.status="interrupted";record("동행 중단",["H09","H16"],"도착과 안내 지급 조건이 동시에 충족되지 않았다.");}
  }
  if(!v5.lesson&&same(["H24","H02"],"G")&&free(["H24","H02"])){
   const a=rng()<.8,b=rng()<.7;v5.lesson={t:state.minute,accepted:a&&b,choices:{H24:a,H02:b}};
   use(["H24","H02"],"G","시라의 기술 전수",a&&b?"시라는 기존 나무 연결부의 형태를 설명하고 세밀은 자신이 직접 그린 도면의 빈 부분에서 가능한 연결 형태를 떠올린다. 실제 공용 문턱 수리는 아니다.":"시라가 연결부 도면을 같이 살피자고 제안하지만 두 사람의 시간과 목적이 맞지 않았다.",a&&b?{powers:[["H02",1]]}:{});
   if(a&&b){tie("H24","H02","목공 도면 전수");m.extra.life.H24.goalSteps++;m.extra.life.H02.goalSteps++;}
  }
  if(slot===1&&where("S18")==="K"&&m.needs.S18.rest>=2&&free(["S18"])&&!v5.restDays.includes(day)){
   v5.restDays.push(day);use(["S18"],"K","비엔의 실제 낮 휴식","비엔은 창고 근무 대신 공동 숙소에서 쉰다. 대체 근무자는 관측되지 않았다.");
  }
 }


 function a06FoodDialogue(slot,day){
  // A shared firsthand experience can become a relationship, an open claim or a disagreement.
  const qs=v6.people;
  // A claim does not disappear merely because its originator ate today. Actual replies persist.
  for(const claim of v6.claims.filter(x=>x.status==="open"&&state.minute-x.t>=1440&&x.zone==="E")){
   const {from:id,to:target}=claim,z=where(id);
   if(!target||!same([id,target],z)||!free([id,target])||!["E","D","A"].includes(z)||claim.lastReplyDay===day)continue;
   if(rng()>=.65)continue;
   claim.lastReplyDay=day;
   const answer=rng(),type=answer<.35?"answered":answer<.65?"deferred":"refused";
   const detail=roster[id].name+"은 앞서 제기했던 배분 방식 검토 요청의 답을 "+roster[target].name+"에게 다시 묻는다. "+({answered:"상대는 자기가 아는 배분 절차와 한계를 설명한다. 요청을 답변 완료로 기록하되 실제 규칙은 바뀌지 않는다.",deferred:"상대는 지금은 답을 내놓지 못한다고 말한다. 요청은 열린 상태로 남는다.",refused:"상대는 현재 방식의 변경을 검토할 의사가 없다고 답한다. 당사자 사이에 실제 이견이 남는다."})[type];
   if(use([id,target],z,"미결 배분 요청의 답변",detail,{type,claim:claim.id})){
    claim.replies??=[];claim.replies.push({t:state.minute,type});
    if(type!=="deferred")claim.status=type;
    v6.issueLinks.push({t:state.minute,from:id,to:target,issue:claim.id,type});
    if(type==="refused"&&lg.donations.some(x=>x.id===id)&&rng()<.55){
     qs[id].withholdUntil=day+3;record("운반비 분담 보류",[id],"자신의 배분 요청이 거절되어 당분간 추가 운반비 분담을 하지 않기로 했다.",{until:day+3});}
    return;
   }
  }
  const candidates=shuffle(ids.filter(id=>!busy.has(id)&&qs[id].failStreak>=1&&qs[id].observed.some(x=>x.day>=day-3)&&day-(qs[id].lastTalk??-99)>=3));
  for(const id of candidates){
   const z=where(id),q=qs[id],own=q.observed.filter(x=>x.day>=day-3).at(-1);
   if(!["E","D","A","U","V","G"].includes(z))continue;
   const peer=shuffle(ids.filter(j=>j!==id&&where(j)===z&&!busy.has(j)&&day-(qs[j].lastTalk??-99)>=3&&qs[j].observed.some(x=>x.zone===own.zone&&x.day>=day-3)))[0];
   const organizer=own.zone==="E"&&id!=="S20"&&where("S20")===z&&!busy.has("S20")&&(z==="E"||lg.donations.some(x=>x.id===id)||lg.orders[id])?"S20":null;
   const target=organizer&&rng()<.5?organizer:peer;
   if(!target)continue;
   const key=[id,target].sort().join(":")+":"+own.zone;
   if(v6.foodTalks.some(x=>x.key===key&&day-x.day<6))continue;
   const want=rng()<(q.failStreak>=2?.8:.5);
   if(!want)continue;
   const response=rng(),type=target===organizer?(response<.5?"request_open":response<.8?"explained":"disagree"):(response<.55?"compare":response<.8?"decline":"disagree");
   const detail=roster[id].name+"은 "+own.zone+"에서 배분 몫을 받지 못한 자기 경험을 "+roster[target].name+"에게 말한다. "+({request_open:"상대는 배분 방법을 다시 살펴보자는 요청을 듣고 미결로 남긴다. 새 식량·규칙은 생기지 않았다.",explained:"상대는 자기에게 알려진 범위만 설명한다. 불만이 해소됐는지는 미정.",compare:"상대도 자신이 겪은 배분 실패를 이야기한다. 서로의 경험을 알게 되지만 공동 행동은 아직 정하지 않는다.",decline:"상대는 지금 함께 문제를 논의하지 않겠다고 답한다.",disagree:"상대는 같은 경험이 있더라도 배분 문제의 우선순위에 동의하지 않는다. 고의적 배제나 폭력은 발생하지 않았다."})[type];
   if(use([id,target],z,"배분 경험의 사회적 반응",detail,{type,observedZone:own.zone})){
    q.lastTalk=day;qs[target].lastTalk=day;const entry={key,t:state.minute,day,from:id,to:target,zone:own.zone,type};v6.foodTalks.push(entry);
    if(type==="request_open")v6.claims.push({id:"food-"+state.minute+"-"+id,from:id,to:target,issue:"배분 방식 검토",zone:own.zone,status:"open",t:state.minute});
    if(type==="compare"||type==="request_open"||type==="disagree")v6.issueLinks.push({t:state.minute,from:id,to:target,issue:"배분:"+own.zone,type});
    if(type==="compare"){
     const learned=qs[target].lastMeal;if(["U","V"].includes(learned)&&qs[target].visited.includes(learned)&&!q.visited.includes(learned)){
      // Heard of a route, not firsthand visit; new access requires an actual walk.
      q.heardRoutes??=[];if(!q.heardRoutes.includes(learned))q.heardRoutes.push(learned);
     }
    }
    fact([id,target],"a06_food_experience_"+state.minute+"_"+id);
    break;
   }
  }
 }
 function a06Scenes(slot,day){
  for(const q of v6.meetings.filter(x=>x.status==="planned"&&x.day===day&&x.slot===slot)){
   if(same(q.actors,q.zone)&&free(q.actors)){
    use(q.actors,q.zone,"약속한 만남",q.label,{origin:q.origin});q.status="met";
    fact(q.actors,"a06_meeting_"+q.origin);
   }
  }
  for(const q of v6.plans.filter(x=>x.status==="planned"&&x.day<=day&&x.expires>=day)){
   if(!same(q.actors,q.zone)||!free(q.actors)||q.actors.some(inOrder))continue;
   if(q.actors.some(id=>v4.trial.status==="agreed"&&v4.trial.consent.includes(id)&&day>=v4.trial.due||v4.trial.status==="invited"&&v4.trial.invited.includes(id)&&slot===0||v5.trip?.status==="agreed"&&v5.trip.due===day&&["H09","H16"].includes(id)||v5.trip?.status==="walking"&&["H09","H16"].includes(id)||m.loan.holder===id&&slot===1&&where(id)==="W"||id==="S18"&&m.needs[id].rest>=2&&slot===1))continue;
   if(q.slot!==null&&slot!==q.slot)continue;
   if(q.requires.some(x=>!knows(x.actor,x.fact)))continue;
   if(q.minPurse.some(x=>m.purse[x.actor]<x.n))continue;
   const choices=Object.fromEntries(q.actors.map(id=>[id,rng()<q.chances[id]]));
   q.choices=choices;q.t=state.minute;
   const yes=Object.values(choices).every(Boolean);
   let detail=yes?q.accepted:q.declined,kind="서사 스포트라이트",dice=null;
   const ef=q.effect;
   if(yes){
    if(ef.type==="ability"){
     if(p[ef.actor].known<ef.power)throw Error("unknown power");
     const d=roll();dice=[d.a,d.b];detail=d.n>=ef.threshold?q.accepted:q.failed;q.status=d.n>=ef.threshold?"accepted":"failed";
    }else if(ef.type==="pay"){
     if(m.purse[ef.from]-(ef.from==="S20"?v4.foodReserve:0)<ef.n){q.status="blocked";record("스포트라이트 조건 불충족",q.actors,"실제 자유자금이 부족하여 지출하지 않았다.",{plan:q.id,routine:true});continue;}
     money(ef.from,ef.to,ef.n,"스포트라이트: "+q.label);q.status="accepted";
    }else if(ef.type==="disclose"){
     if(p[ef.actor].known<ef.power)throw Error("unknown power");fact(q.actors.filter(id=>id!==ef.actor),"a06_shared_"+ef.actor+"_"+ef.power);q.status="accepted";
    }else if(ef.type==="meeting"){
     v6.meetings.push({origin:q.id,actors:[...q.actors],day:day+ef.after,slot:ef.slot,zone:ef.zone,label:ef.label,status:"planned"});q.status="accepted";
    }else if(ef.type==="request"){
     v6.claims.push({id:q.id,from:q.focus,to:q.actors.find(id=>id!==q.focus),issue:ef.issue,zone:q.zone,status:"open",t:state.minute});q.status="accepted";
    }else q.status="accepted";
   }else q.status="declined";
   use(q.actors,q.zone,kind,q.label+" — "+detail,{plan:q.id,choices,dice,status:q.status});
   fact(q.actors,"a06_scene_"+q.id);
   v6.sceneFacts.push({id:q.id,t:state.minute,actors:q.actors,zone:q.zone,status:q.status,detail,effect:q.status==="accepted"?ef:{type:"none"}});
   // Only an accepted scene with a particular interaction changes that relationship.
   if(q.actors.length===2&&q.status==="accepted"&&ef.type!=="observe")v6.issueLinks.push({t:state.minute,from:q.focus,to:q.actors.find(x=>x!==q.focus),issue:q.label,type:ef.type});
  }
 }

 function mundane(id,slot,day){
 if(busy.has(id))return;const z=where(id),[a,b,role]=cfg.profiles[id];const n=m.needs[id];let label,detail;
 // ordinary tasks have no success roll; specific resource-consuming acts do not invent anonymous counterparties.
 if(role==="food"&&["E","U","V"].includes(z)&&slot===0){
  m.stocks[z]=(m.stocks[z]||0)+3;label="식량 마련";detail="기존 생업으로 식량 3인분을 준비한다. 재료의 세부 공급자는 모형 외부이며 가안이다.";
 }else if(role==="guard"&&z==="B"){label="통행 근무";detail="출입구를 살피고 실제 출입을 막지 않는다.";}
 else if(role==="trade"&&cfg.goods[id]&&["D","U","V"].includes(z)){label="거래 준비";detail="자기 상품 재고와 거래 자리를 정리한다. 계약이 없으면 매출은 발생하지 않는다.";}
 else if(role==="search"){label=id==="H07"?"짐승 돌봄 준비":"장식 작업 준비";detail=m.searchStopped[id]?"상대의 소재가 확인되지 않아 기다림에 전 시간을 쓰지 않고 자기 생업을 준비한다.":"상대의 소식을 기다리는 시간과 자기 생업을 구분한다.";} 
 else if(role==="care"){label="돌봄 준비";detail="자기 역할에 맞는 돌봄과 휴식 자리를 마련한다. 실제 환자나 상대를 임의로 생성하지 않는다.";}
 else if(role==="courier"){label="전언 일감 대기";detail="실제 맡은 서신이 없으면 이동을 강행하지 않고 일거리를 알아본다.";}
 else if(role==="admin"||role==="scribe"){label="개별 기록과 업무";detail="자신의 장부나 기록을 정리한다. 다른 사람의 동의나 문서 진위를 자동으로 정하지 않는다.";}
 else if(role==="craft"||role==="repair"){label="개인 작업 준비";detail="자기 작업 공간과 도구를 정리하거나 이미 하던 작업을 준비한다. 새 공용 지출을 일으키지 않는다.";}
 else if(role==="labor"){label="일거리 탐색";detail="일거리 조건을 살피고 계약이 없으면 일을 맡았다고 세지 않는다.";}
 else if(role==="art"||role==="music"||role==="story"){label="개인 연습과 표현";detail="자기 그림·노래·이야기 활동을 한다. 판매나 새 능력 발견은 자동 성립하지 않는다.";}
 else{label="개인 일정";detail="자기 생업과 다음 이동을 준비한다.";}
 use([id],z,label,detail,{routine:true});
 }
 for(let day=start;day<start+days;day++){
  const dstart=m.events.length,dayStart=state.minute;active=new Set();let zones={};
  for(let slot=0;slot<3;slot++){
   const t=dayStart+[180,420,720][slot],dt=t-state.minute;state.minute=t;busy=new Set();
   for(const id of shuffle(ids)){const to=destination(id,slot,day),from=where(id);if(to!==from){assert(distance(from,to)<=dt,"travel "+id);p[id].zone=to;p[id].activity="이동";record("이동",[id],from+"→"+to,{from,to});if(["U","V"].includes(to)&&!v6.people[id].visited.includes(to))v6.people[id].visited.push(to);}}
   // A valid focus proposal competes for a real available encounter, after existing commitments.
   // A spotlight can replace routine practice, but not a hard existing obligation.
   a06Scenes(slot,day);
   doProjects(slot,day);
   lifeChoices(slot,day);
   a06FoodDialogue(slot,day);
   for(const id of ids){if(!busy.has(id)&&m.needs[id].hunger>=3&&slot===2&&cfg.profiles[id][2]!=="food"&&rng()<.35){use([id],where(id),"배분 경로 확인","추적 배분에 실패한 경험 때문에 이번 시간에는 다른 식사 방법을 알아본다. 실제 식량 확보는 아직 미확정.",{routine:true});}else mundane(id,slot,day);}
   assert(busy.size===ids.length,"unhandled actor");
   m.shifts.push({t,active:busy.size,events:m.events.length-dstart});
  }
  // A06: tracked allocation, not physiology. One actual portion at most; one optional alternate known site.
  const mealSeen={E:[],U:[],V:[]},unfed=[];
  const access=(id,z)=>z==="E"||v6.people[id].visited.includes(z)||v6.people[id].heardRoutes?.includes(z);
  function noteVisit(id,z){const q=v6.people[id];if(["U","V"].includes(z)&&!q.visited.includes(z))q.visited.push(z);}
  function mealMove(id,to){const from=where(id);if(from!==to){assert(distance(from,to)<=60,"meal trip");p[id].zone=to;record("식사 자리 이동",[id],from+"→"+to,{from,to,routine:true});}noteVisit(id,to);}
  function mealTry(id,z){const q=v6.people[id];mealMove(id,z);mealSeen[z].push(id);
   if(m.stocks[z]>0){m.stocks[z]--;q.lastMeal=z;return true;}
   q.observed.push({day,t:state.minute,zone:z,kind:"배분 몫 소진"});q.observed=q.observed.slice(-12);return false;
  }
  // A person's first choice uses current location, known routes and prior personal experience, not distant inventory.
  state.minute=dayStart+900;
  for(const id of shuffle(ids)){
   const q=v6.people[id],home=cfg.knownTrade[id]||(id[0]==="H"?"V":"U"),here=where(id);
   noteVisit(id,here);
   let z=["U","V"].includes(here)?here:"E";
   if(z==="E"&&m.needs[id].hunger>=2&&access(id,home)&&!inOrder(id)&&rng()<.65)z=home;
   let ok=mealTry(id,z);
   if(!ok&&!inOrder(id)){
    const alternatives=["E","U","V"].filter(w=>w!==z&&access(id,w)&&distance(z,w)<=60);
    if(alternatives.length&&rng()<.55){
     const alt=alternatives.includes(home)?home:alternatives.includes("E")?"E":pick(alternatives);
     ok=mealTry(id,alt);
    }
   }
   if(ok){q.failStreak=0;m.needs[id].hunger=Math.max(0,m.needs[id].hunger-1);m.extra.life[id].lastMeal=q.lastMeal;}
   else{q.failStreak++;q.misses++;m.needs[id].hunger++;m.extra.life[id].shortage++;unfed.push(id);record("식량 부족",[id],"오늘 접근해 본 추적 배분 몫을 얻지 못했다. 실제 식사·영양·고의적 배제는 확정하지 않는다.",{z:where(id)});}
  }
  v6.mealDays.push({day,unfed:unfed.length,visits:Object.fromEntries(Object.entries(mealSeen).map(([z,a])=>[z,a.length]))});
  // No one automatically knows what happened at the other market.
  // Local stock replenishment is a fixed external inflow assumption; no named actor or trade is invented.
  for(const z of ["E","U","V"])m.stocks[z]+=z==="E"?12:10;
  let k=0,l=0;for(const id of shuffle(ids)){const from=where(id);let to=from;
   if(!["U","V"].includes(from)){if(["H18","H25","S18"].includes(id)&&from==="B"&&m.needs[id].rest<2&&rng()<.6)to="B";else if(k<18){k++;to="K"}else if(l<18){l++;to="L"}else to=id[0]==="H"?"V":"U";}
   if(to!==from){assert(distance(from,to)<=720,"night travel");p[id].zone=to;record("야간 이동",[id],from+"→"+to,{from,to});}
   m.needs[id].rest=to==="B"?m.needs[id].rest+1:Math.max(0,m.needs[id].rest-1);p[id].activity=to==="B"?"야간 근무":"야간 휴식";
  }
  state.minute=dayStart+1440;state.environment.light="다음 날 새벽";
  for(const id of ids){assert(p[id].known<=3&&m.purse[id]>=0,"person invariant");zones[where(id)]=(zones[where(id)]||0)+1}
  assert(Object.keys(p).length===ids.length&&k<=18&&l<=18,"population/capacity");assert(Object.values(m.stocks).every(x=>x>=0)&&Object.values(m.goods).every(x=>x>=0),"stock conservation");assert(v4.foodReserve>=0&&v4.foodReserve<=m.purse.S20+1e-9,"earmarked reserve");
  const events=m.events.slice(dstart),substantive=events.filter(x=>!x.routine&&!["이동","야간 이동","식량 부족","식사 자리 이동","생업보다 식량 확인","배분 경로 확인"].includes(x.kind));
  for(const q of v6.plans)if(q.status==="planned"&&q.expires<=day){q.status="not_met";record("스포트라이트 기회 미성립",[q.focus],"실제 만남·조건이 성립하지 않아 실행하지 않았다.",{plan:q.id,routine:true});}
  for(const q of v6.meetings)if(q.status==="planned"&&q.day<=day)q.status="not_met";
  m.daily.push({day,minute:state.minute,active:active.size,shortages:events.filter(x=>x.kind==="식량 부족").length,substantiveActors:[...new Set(substantive.flatMap(x=>x.actors))].length,substantive:substantive.length,routines:events.filter(x=>x.routine).length,moves:events.filter(x=>x.kind==="이동"||x.kind==="야간 이동").length,known:ids.reduce((s,id)=>s+p[id].known,0),outside:(zones.U||0)+(zones.V||0),zones,stocks:{...m.stocks},funds:{...m.funds},debts:{...m.debts},escrow:m.escrow});
  m.day=day+1;
  scheduleA06(state,substantive,roster);
  if(v6.offers.length&&day<start+days-1)break;
 }
 state.objects.meeting="개별 생활·거래·현안 병렬 진행";state.objects.wage=`모델 잔여 채무 H ${m.debts.H}, S ${m.debts.S}, 미전달 ${m.escrow}`;state.objects.registry="개인 일거리 희망 기록: "+m.knownGoals.H06.map(id=>roster[id].name).join("·");
 // All physical/financial claims remain candidate-model facts, not canon.
 return {state,events:m.events.slice(baseEvents),daily:m.daily.filter(d=>d.day>=start)}
}
function personA06(state,roster,cfg,id){
 if(!state.people[id])throw Error("unknown actor");
 const p=state.people[id],m=state.parallel,q=m.extra.a06;
 return {id,...roster[id],known:p.known,knownPowers:roster[id].powers.slice(0,p.known),latentPowers:roster[id].powers.slice(p.known),zone:p.zone,purse:m.purse[id],needs:m.needs[id],profile:cfg.profiles[id],facts:p.facts,experience:q?.people[id],ties:Object.entries(m.ties).filter(([k])=>k.split(":").includes(id)),claims:q?.claims.filter(x=>x.from===id||x.to===id),scenes:q?.sceneFacts.filter(x=>x.actors.includes(id))};
}
export {simulate,parseRoster,submitA06,compactA06,briefA06,initA06,personA06};
