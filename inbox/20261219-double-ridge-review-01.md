---
message: story: 두등 열째 날 운영 검토 및 개작
---

=== FILE wiki/double-ridge-review-01.md ===
# 두등 공동역 — 열째 날 운영 검토와 개작

> 진행자용 · 정본 미채택. 셋째 날 오전 6시(+2520)부터 열째 날 오전 6시(+12600)까지 다른 진행자가 작성한 S10~S16을 검토하였다. 기존 사건, 난수, 발견, 인원, 부상 및 정치적 결과는 취소하지 않는다.

## 실제 검증

계산 장부의 +2520분 시작 상태와 각 구간의 추가 객체·행동 선언·주사위 눈을 최신 실행 함수(개작 전)에 넣어 재실행했다. 일곱 구간의 종료 상태 전체(개인 위치, 발견, 활동, 지식, 신체, 객체 및 지속 작업)가 저장 JSON과 일치했고 실제 난수 60개(30회 판정)를 빠짐없이 소비했다. 숙소 K·L 상한도 일치했다. 이는 실행 기록의 재현성 검증이며 최초 난수의 공정성이나 세계의 모든 인과를 증명하는 것은 아니다.

| 기록 | 전체 추적 인원 | 실제 행위자 수(이동만 한 사람 제외, 정보 수신자 제외) | 판정 |
| --- | ---: | ---: | ---: |
| S10 셋째 날 | 60 | 47 | 8 |
| S11 넷째 날 | 63 | 52 | 5 |
| S12 다섯째 날 | 63 | 50 | 7 |
| S13 여섯째 날 | 63 | 51 | 4 |
| S14 일곱째 날 | 63 | 29 | 2 |
| S15 여덟째 날 | 63 | 31 | 2 |
| S16 아홉째 날 | 63 | 18 | 2 |

넷째 날의 몸싸움과 나루엔의 찰과상, 에마의 지혈, 고델의 견책 보고, 마을의 지출 거절과 이후 일부 지급, 하문의 자기 발견은 유지한다. 발견은 기존 60명 101개 및 합류 3명 6개, 총 107/189개다. 미등장 후보 4명은 인원 합계에 포함하지 않는다. 나루엔의 상태는 여전히 '찰과상 회복 중'으로 남아 있다. 이후 기록의 '부상 없음'은 새로운 부상 없음으로 읽어야 하며 회복 완료가 확인된 것은 아니다.

## 실제 장면의 정정

[S10](./double-ridge-s10.md)과 [S12](./double-ridge-s12.md)를 고쳤다. 마이의 두 번째 떨림은 동일 현의 울림을 한 박자 뒤 되풀이하므로 그 자체로 두 높이의 음을 제공하지 않는다. 서로 다른 두 현의 음높이와 반복 비교를 통해 하문이 머릿속에서 새 음높이를 조합하는 장면으로 정리했다. 실제 외부 소리 생성이나 타인에 의한 발견은 아니다.

리세의 셈 그물 및 오벨의 흩어진 수는 합계를 구하고 기억하는 데 쓰일 뿐 중복된 행을 자동 검출하지 않는다. 확인서의 항목 대조라는 최소 편집 가안을 명시했다. 이미 선택한 정산 결과는 보존하되 실제 운반 기록이 완전히 복원됐다고 과장하지 않는다. 고델의 무반응은 서명의 진위를 증명하지 않는다. 고델이 직접 서명을 받지 않았다는 것은 해당 판정에서 고른 진행자 설정이고, 인물이 실제 관찰한 것은 이름이 떠오르지 않았다는 점이다.

기존 장부에 기록된 보정 중 일부는 능력과 목표의 연결이 약하다. 특히 바엘의 흠집 판별이 공구 관리권의 동의에, 리세의 합산이 마을의 정치적 동의에 곧바로 +1을 주는 것은 지양한다. 이전 결과를 다시 굴리지는 않는다.

## 열째 날부터 달라지는 진행

시간 가속은 관측되지 않은 세계가 멈추는 것을 뜻하지 않는다. 매 24시간 이내에 추적 인물 모두의 생활 상태를 점검하되, 새 사건을 강제로 생성하지 않는다. 실제로 확인한 사건, 관습과 이전 행동에 근거한 일상의 지속, 관측하지 못한 상태를 구별한다. 특히 U·V 생활권의 인물을 며칠씩 '소식 찾는 중'으로 반복 저장하지 말고 목표에 맞는 관측 기회, 이동, 비용, 기한, 포기 가능성을 다룬다. 새 인물을 등장시키기 전 명부를 잠근다. 삶을 평가하는 기준을 회의 참석 여부로 삼지 않는다.

현안은 상태·행위자·다음 조건·기한·비용을 갖는 지속 사안으로 관리한다. 약속이 미뤄지면 재협상, 이탈, 생업의 변경, 물자 고갈 등 실제 결과를 따져야 한다. 같은 안건을 아침마다 새로운 이유 없이 반복 판정하지 않는다. 당사자의 입장이나 정보·자원·협상 범위가 바뀌었을 때만 다시 판정한다. 성공에 꼭 새 비용을 붙이거나 실패에 자동으로 전투를 붙이지 않는다.

다음 실행에서는 우선 (1) 창고 공구의 명의와 별개인 실제 사용 필요, (2) 남은 중복 운반분과 전달 지연, (3) 사람만 통행할 수 있는 우회 지지 및 수레 교역의 영향, (4) 외부 생활권의 보민·두아 및 일용직·상인의 생업, (5) 에란의 명부와 실제 새 일거리, (6) 나루엔의 회복 상태를 각각 검토한다. 이것들은 사건을 강제하는 목록이 아니다. 개인이 떠나거나 현안이 소멸할 수도 있다. 외부 생활권에서 같은 구역이라는 이유로 임의의 가족과 만나게 하지 않는다. 명부에 없는 주민과 제도적 회의의 결정자는 필요한 범위에서 먼저 설정한다.

## 능력과 사이

보정은 능력의 존재가 아니라 실제 작용을 기준으로 한다. 관측·제작·행동과 사회적 의사결정을 분리한다. 예를 들어 바엘은 흠집 유무라는 증거를 확정할 수 있지만 소유권이나 상대의 동의는 확정하지 못한다. 합산 능력은 수를 정확하게 더하는 데 쓰고, 줄별 대조는 실제 문서와 사람이 필요하다. 설득 보정은 구체적으로 어떤 저항이 어떻게 변하는지 설명해야 한다. 가온·이르안의 결속 능력도 의지를 빼앗지 않으며, 에란의 메타 정보는 동의 없는 능력 공개가 아니다. 사용할 수 없는 힘을 균형을 위해 억지로 쓰지 않는다.

[능력 셋](./three-gifts.md)의 보편적 사이와 고유 능력은 별개다. [개인의 재능과 관계적 마법](./magic-as-practice.md)과 [마법의 말과 감각](./magic-senses.md)의 관계·결·받는 자리·값·엮음을 참조하되, 건너별 지역의 구체적 실천을 무단 정본화하지 않는다. 기존 생업의 관계적 기예와 가까운 대상, 준비, 오래 유지한 관계 및 실패 조건을 실제 장면 전에 확인하고 필요한 지역 가안을 먼저 잠근다. 사이를 우호도 수치 하나나 모든 판정의 일괄 +1로 환원하지 않는다. 외부 사회의 식량·연료·교역·시설 유지 등도 능력·사이와 분리하여 필요한 만큼 다룬다.

## 실행 구조의 개작

최신 재개 장부의 실행 함수에 개인 상태 검토 시한, 지속 현안 재검토 기한, 보정 근거 검증, 숙소 수용 상한 검사를 추가하였다. 실제 판정 이전에 모순을 확인한다. `tick.review`는 `{ids:[...],kind:"routine"|"observed"|"unobserved"|"unchanged",note:"근거 또는 관측 한계"}` 배열이며, 인물마다 24시간 이내에 검토한다. 검토는 새로운 사건이나 지식을 자동 생성하지 않는다. `tick.followups`는 `{사안ID:{status:"open",next:정오기준분,note:"다음 확인 조건과 이유"}}` 또는 `{사안ID:{status:"closed",note:"종료 근거"}}`이다. 기한을 뛰어넘거나 도달했는데 검토하지 않으면 실행이 중단된다. 새로운 현안과 기한 자체는 서술자가 설정한다. `mod`가 0이 아니면 `modWhy`와 `use` 또는 `circumstance`가 필요하다. 능력 의미의 타당성은 여전히 질적 검토 대상이다. 63인 검토, 검토 누락, 기한 건너뜀, 기한 미처리, 근거 없는 보정, 숙소 초과를 테스트했다. 이전 함수와 기록은 그대로 보존한다.

지금 개작은 독립적인 자율 에이전트 엔진을 완성한 것이 아니다. 모든 상태를 시뮬레이션했다고 속이지 않기 위한 작은 실행 장치이며, 다음 실험에서는 반복 생활·작업 스케줄·관계와 채무의 변화를 구조화해 점차 자동화한다. 새로운 사건을 여기서 실행하지 않았으며 시계는 열째 날 오전 6시 그대로다.

=== END ===

=== MANIFEST double-ridge-review-01 ===
{"category":"롤플레잉","status":"진행자용 · 운영 개작 · 정본 미채택","summary":"S10~S16 재현 검사, 능력 해석 정정과 열째 날부터의 생활·현안·사이 운영 개선.","tags":["두등","시뮬레이션","검토","계산"],"related":["double-ridge-resume","double-ridge-engine","double-ridge-s10","double-ridge-s12","double-ridge-s16","three-gifts"],"aliases":[],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE wiki/double-ridge-resume.md ===
# 두등 공동역 분쟁 — 최신 재개 장부

> 진행자용 · 정본 미채택 · 정오 +12600분(열째 날 오전 6시). 이 문서와 [고정 능력 장부](./double-ridge-roster.md), [직전 사건](./double-ridge-s16.md)을 먼저 읽는다. 과거 난수와 상태는 [계산 장부](./double-ridge-engine.md)에 보존한다.

## 재개 원칙

기존 60인·180개 능력 유지, 발견 101개(H29·S19가 명부 대비 변경: 하문 첫불 "두 음 사이"). 넷째 날 합류한 3인(H35 고델·H36 투암·S27 리세)은 능력 장부의 「넷째 날 합류 인물」 절에 잠금했다(시뮬레이션 설정, 정본 미채택). 실행 함수의 roster는 기존 60인에 1, 새 인물에 {known:n}을 준다. 다섯째 날부터 판정마다 그 자리 인물이 찾은 능력을 검토해 사전 보정을 선언하고 근거를 적는다. 새 인물은 능력과 목적부터 잠근다. 전쟁·평화·능력 발현을 강제하지 않는다. 생활·관계·채무·약속 유지. 가변 시간, 작업 만기, 이동·지식 검증, 조건부 이동과 합류. W 창고, K·L 숙소 각 18자리, 넘치면 A 회의실, X 외곽 경계, U·V 생활권이며 자동 접촉 아님. 이전 판정 재굴림 금지. 출입 원칙 유지. 바깥 인물 명부(H37 세온·H38 마둔·S28 오레·S29 키아)를 잠가 두었고, 새 바깥 인물은 여기서만 등장한다. roster에 이 넷의 known을 함께 둔다. 평의회는 하렌의 단독 동원을 견책하고 바깥 동원을 금했으며 하렌은 공동 규칙으로 풀기로 받아들였다. 두 벌 장부 이 철 채택, 출납 보증 문구는 하렌 거절. 마을이 다툼 없는 새역 몫을 내 첫날 일당은 중복분 하나만 남음(상계안은 평의회 문의 중). 공용 공구 관리 명의 미결. 우회 지지는 사람만 통행. 공구 대여 중지. 셀라의 낯선 장면은 정본 검토 전까지 쓰지 않는다. 보민과 두아는 외곽에서 각자 소식을 찾으며 만남 미관측. 에란의 개인 지식과 자발적 기록 원칙 유지.


## 진행 원칙 요약

이 실험의 핵심 목적과 진행 원칙을 진행자용으로 줄인 것이다.

- **목적:** 정해진 역사를 연출하지 않는다. 사람을 배치하고 그 상호작용에서 역사가 생기는 것을 관찰한다. 평범한 하루가 이어져도 되고, 사소한 갈등이 커져도 된다.
- **능력:** 참가자의 능력과 목적은 시작 전에 설정하고 상황에 맞춰 바꾸지 않는다. 발견·숙련·실제 작용·타인의 인지를 구별한다. 사이는 능력과 따로 본다. 능력을 세계의 중심에 두지 않되, 실제로 일어난 마법적 상호작용은 깊게 묘사한다. 판정 보정은 그 자리에서 실제로 작용하는 찾은 능력에만 준다.
- **사람:** 세력의 부속품이 아니다. 식사·노동·휴식·가족·돈·약속·귀가를 가진 개인으로 다루고, 능력을 쓰지 않거나 명령을 거절하거나 떠날 수 있다.
- **시간과 공간:** 위치·행동·지식·관계·물건·계약·채무를 누적한다. 정보는 관찰과 전달로만 움직인다. 밀도가 낮으면 시간을 과감히 가속하고, 중요한 순간에는 다시 잘게 나눈다.
- **계산과 판단:** 시간·이동·위치·정보·발견 조건·물건·작업·채무·난수·인원·체크포인트는 코드로, 동기·관계·능력 작용·제도의 발생·의미·서술은 질적 판단으로 한다.
- **조작 금지:** 가능한 결과를 먼저 정하고 판정한다. 다시 굴리지 않는다. 확실한 일은 굴리지 않는다. 갈등을 억지로 넣지도, 파국을 피하려 인물을 지나치게 합리적으로 만들지도 않는다.
- **새 인물:** 시작 전 설정 원칙에 따라, 바깥 사람이 들어올 가능성이 있으면 미리 바깥 인물 명부를 잠가 두고 거기서만 등장시킨다. 넷째 날의 고델·투암·리세는 판정 전에 잠갔지만 시작 전 설정은 아닌 예외로 표시해 둔다.
- **기록과 보고:** 최신 재개 장부에서 잇고 과거를 다시 계산하지 않는다. 결과는 정사가 아니며, 새 가정과 정본 사실을 구분한다.


## 열째 날 개작 — 우선 적용

[운영 검토 및 개작](./double-ridge-review-01.md)을 먼저 읽는다. 위의 기존 원칙을 대체하는 것이 아니라 구체화한다. 특히 24시간마다 전원 상태 검토(관측·일상·미관측을 구별), 미결 현안의 다음 검토 기한, 실제 효과와 보정의 연결, 사이의 별도 적용을 지킨다. 나루엔의 회복 완료는 미확인이다. 기존 난수와 상태를 재굴림하지 않는다. 최신 실행 함수의 `reviewClock`과 `followups`는 다음 실행에서 초기화되는 진행 메타데이터이며 역사적 사실이 아니다. 첫 실행에서 미결 현안의 기한을 명시한다. 과거 +12600 상태는 그대로다.

## 최신 실행 함수

```javascript
function advance(state,roster,plan,rng=Math.random){
 const edges=["AB","AE","AG","BC","BD","CG","DE","EF","BX","XY","XZ","YU","ZV","BW","CW","FL","GK"],P=state.people,events=[],counts=[];
 function check(v,m){if(!v)throw Error(m)}
 function path(from,to){const q=[[from]],seen=new Set([from]);while(q.length){const p=q.shift(),v=p.at(-1);if(v===to)return p;for(const s of edges)if(s.includes(v)){const w=s[0]===v?s[1]:s[0];if(!seen.has(w)){seen.add(w);q.push([...p,w])}}}throw Error("unreachable")}
 const log=(t,kind,text,extra={})=>events.push({t,kind,text,...extra});
 for(const tick of plan){
  const dt=tick.t-state.minute;check(dt>0,"time");
  const due=Object.entries(state.tasks).filter(([id,q])=>q.status==="running"&&q.due<=tick.t);
  check(due.every(([id,q])=>q.due===tick.t),"skipped due event");
  for(const [id,q] of due){q.status="ready";log(tick.t,"due",q.label,{id})}
  if(tick.env){Object.assign(state.environment,tick.env);log(tick.t,"environment",JSON.stringify(tick.env))}
  const moved=new Set();
  // Review deadlines are not automatic outcomes. They require an explicit review, including an honest unobserved status.
  state.reviewClock??={};state.followups??={};
  for(const [id,p] of Object.entries(P))state.reviewClock[id]??=state.minute;
  for(const [id,when] of Object.entries(state.reviewClock))check(tick.t-when<=1440,"person review overdue "+id);
  for(const [id,q] of Object.entries(state.followups))if(q.status==="open")check(q.next>=tick.t,"missed followup "+id);
  for(const x of tick.review||[]){check(Array.isArray(x.ids)&&x.ids.length>0&&["routine","observed","unobserved","unchanged"].includes(x.kind)&&typeof x.note==="string"&&x.note.trim(),"review declaration");for(const id of x.ids){check(P[id],"review unknown "+id);state.reviewClock[id]=tick.t}log(tick.t,"review",x.note,{ids:x.ids,reviewKind:x.kind})}
  for(const [id,next] of Object.entries(tick.followups||{})){check(next&&["open","closed"].includes(next.status)&&typeof next.note==="string"&&next.note.trim()&&(next.status==="closed"||Number.isInteger(next.next)&&next.next>tick.t),"followup declaration "+id);state.followups[id]=next}
  for(const [id,q] of Object.entries(state.followups))if(q.status==="open")check(q.next>tick.t,"unreviewed due followup "+id);
  for(const j of tick.join||[]){if(j.if&&state.objects[j.if[0]]!==j.if[1])continue;check(roster[j.id]&&!P[j.id],"join "+j.id);P[j.id]={zone:j.z,known:roster[j.id].known,status:"정상",activity:j.why,facts:[...(j.facts||[])]};log(tick.t,"join",j.why,{id:j.id,z:j.z})}
  for(const [id,to,why,cond] of tick.m||[]){if(cond&&state.objects[cond[0]]!==cond[1])continue;const p=P[id];check(p&&!moved.has(id)&&p.zone!==to,"move "+id);const route=path(p.zone,to);check(route.slice(1).reduce((n,z,i)=>n+(["UY","VZ"].includes([route[i],z].sort().join(""))?20:2),0)<=dt,"travel "+id+" "+route.join("→"));check(!Object.values(state.tasks).some(q=>["running","ready"].includes(q.status)&&q.workers.includes(id)),"busy "+id);log(tick.t,"move",why,{id,route});p.zone=to;p.activity=why;moved.add(id)}
  for(const a of tick.a||[]){
   if(a.if&&state.objects[a.if[0]]!==a.if[1])continue;
   const actors=a.p.split(" "),recipients=a.r?a.r.split(" "):[],all=[...new Set([...actors,...recipients])];
   check(all.every(id=>P[id]?.zone===a.z),"locality "+a.id+" "+all.map(id=>id+P[id]?.zone).join(","));
   check(a.z!=="X"||all.length===1,"X is not a shared location");
   for(const [id,f] of a.req||[])check(P[id].facts.includes(f),"knowledge "+a.id+" "+id+" "+f);
   for(const [id,n] of a.use||[])check(actors.includes(id)&&P[id].known>=n,"ability "+a.id);
   if(a.exp)check(actors.includes(a.exp[0])&&P[a.exp[0]].known+1===a.exp[1],"latent");
   if(a.complete){const q=state.tasks[a.complete];check(q?.status==="ready"&&q.workers.every(id=>actors.includes(id)),"completion "+a.id);q.status="complete"}
   if(a.roll&&a.mod){check(Number.isInteger(a.mod)&&typeof a.modWhy==="string"&&a.modWhy.trim(),"modifier reason "+a.id);check((a.use||[]).length>0||typeof a.circumstance==="string"&&a.circumstance.trim(),"modifier source "+a.id)}
   let dice=null,key="certain";if(a.roll){dice=[1+Math.floor(rng()*6),1+Math.floor(rng()*6)];const n=dice[0]+dice[1]+(a.mod||0);key=n>=10?"success":n>=7?"partial":"failure"}
   const out=a.o[key];check(out,"result "+a.id+" "+key);
   Object.assign(state.objects,out.obj||{});
   for(const [ids,f] of out.fact||[])for(const id of ids.split(" ")){check(all.includes(id),"fact recipient "+id);if(!P[id].facts.includes(f))P[id].facts.push(f)}
   for(const [id,n] of out.discover||[]){check(a.exp?.[0]===id&&a.exp?.[1]===n&&P[id].known===n-1,"discovery");P[id].known=n}
   for(const [id,s] of out.status||[]){check(all.includes(id),"status");P[id].status=s}
   if(a.task){const q=a.task;check(!state.tasks[q.id]&&q.due>tick.t&&q.workers.every(id=>actors.includes(id)),"task");state.tasks[q.id]={...q,started:tick.t,status:"running"}}
   for(const id of actors)P[id].activity=a.id;
   log(tick.t,dice?"roll":"action",out.text,{id:a.id,z:a.z,actors,recipients,dice,mod:a.mod||0,key});
  }
  check(Object.values(state.tasks).every(q=>q.status!=="ready"),"unfinished due event");state.minute=tick.t;
  const c={};for(const p of Object.values(P))c[p.zone]=(c[p.zone]||0)+1;check(Object.keys(P).every(id=>roster[id])&&Object.values(c).reduce((s,n)=>s+n,0)===Object.keys(P).length,"population");
  check((c.K||0)<=18&&(c.L||0)<=18,"lodging capacity");
  for(const [id,p] of Object.entries(P))state.reviewClock[id]??=tick.t;
  counts.push({t:tick.t,dt,c,known:Object.values(P).reduce((s,p)=>s+p.known,0)})
 }
 return {state,events,counts}
}
```

## 최신 종료 상태

```json
{"minute":12600,"people":{"H01":{"zone":"A","known":2,"status":"정상","activity":"열째 날 새벽","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","room_question","issuer_dispute","note_split","key_request","door_pending","wood_approved","inventory_once","fix_no","next_joint","key_leave_request","key_haren","tools_unassigned","paid_none","tool_request","private_released","tool_yes","book_partial","loan_record","clamp_ok","loan_hold","agenda3","loan_denied","refit_report","stock_out3","ware_escalate","paid_none2","lease_log","outside_call","wood_no","wage_half","reports4","stock_out4","first_clash","outsiders_heard","day4_close","calm_rule","origin_ok","gap_line","sig_none","sshare_no","stock_out5","ledger_trial","haren_alone","day5_close","ledger_trial2","wood_yes","goderl_leaves","stock_out6","day6_close","ledger_two","rebuke_read","loan_denied3","offset_ask","tool_stall"]},"H02":{"zone":"G","known":1,"status":"정상","activity":"공방의 새벽","facts":["crack","lease_request","lease_partial","cold_warning","room_question","clamp_ok"]},"H03":{"zone":"V","known":3,"status":"정상","activity":"옛길 생활권에 닿은 말","facts":["interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question","news_call"]},"H04":{"zone":"L","known":1,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","copies","pay_yes","cold_warning","agenda3","gap_partial","day3_close","day6_close"]},"H05":{"zone":"V","known":2,"status":"정상","activity":"생활권 귀환","facts":["price","interim","market_voice","cold_warning","wood_offer","wood_quote","wood_transfer","wood_received","wood_order","wood_delivered"]},"H06":{"zone":"L","known":2,"status":"정상","activity":"숙소에서 밤 휴식","facts":["metaH07","cold_warning","workers_return","metaH11","new_job","private_released","job_partial","old_debt_distinct","book_partial","glass_damage","private_result_known","loan_hold","market3","registry_leon","glass_half","market4","market5","market6"]},"H07":{"zone":"U","known":2,"status":"정상","activity":"외곽의 보민","facts":["interim","wage_open","cold_now"]},"H08":{"zone":"G","known":3,"status":"정상","activity":"공방의 새벽","facts":["interim","wage_open","lease_request","lease_partial","cold_warning","room_question","key_request","door_pending","wood_offer","new_job","private_released","job_partial","book_partial","glass_damage","glass_half"]},"H09":{"zone":"E","known":1,"status":"정상","activity":"아침 식사 준비","facts":["cold_warning"]},"H10":{"zone":"L","known":2,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","copies","crack","pay_yes","receipt_partial","cold_warning","issuer_dispute","note_split","workers_return","agenda3","gap_partial","day3_close","origin_ok","sig_none","day6_close"]},"H11":{"zone":"V","known":2,"status":"정상","activity":"새역 몫 일부 전달","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes","workers_return","paid_none","new_job","private_released","job_partial","old_debt_distinct","book_partial","glass_damage","private_result_known","wage_news","paid_none2","glass_half","paid_half","wage_news3","wage_news4","wage_news5","paid_most"]},"H12":{"zone":"G","known":3,"status":"정상","activity":"공방의 새벽","facts":["crack","interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","repair_scope","wood_received","fix_no","refit_wood","wood_delivered","newwood_part"]},"H13":{"zone":"V","known":1,"status":"정상","activity":"귀가 생활권 도착","facts":["interim","cold_warning"]},"H14":{"zone":"V","known":0,"status":"정상","activity":"외곽의 두아","facts":["cold_warning"]},"H15":{"zone":"K","known":2,"status":"정상","activity":"숙소에서 밤 휴식","facts":["crack","lease_partial","cold_warning","repair_scope","wood_received","fix_no","refit_wood","wood_delivered","newwood_part"]},"H16":{"zone":"V","known":1,"status":"정상","activity":"생활권 귀환","facts":["interim","price","wage_open","fund_dispute","market_voice","cold_warning","door_pending","book_partial","market3","market4","market5","market6"]},"H17":{"zone":"L","known":2,"status":"정상","activity":"숙소에서 밤 휴식","facts":["cold_now"]},"H18":{"zone":"K","known":3,"status":"정상","activity":"교대 후 휴식","facts":["interim","avoid_threshold","cold_warning","arrive_seen"]},"H19":{"zone":"V","known":1,"status":"정상","activity":"생활권 귀환","facts":["interim","avoid_threshold","cold_warning","cold_now","room_question","door_pending","inventory_request","inventory_once","next_joint","clamp_ok","news_call","reports4"]},"H20":{"zone":"V","known":2,"status":"정상","activity":"생활권 귀환","facts":["interim","cold_warning","market3","market4","market5","market6"]},"H21":{"zone":"V","known":1,"status":"정상","activity":"생활권 도착","facts":["interim","cold_warning"]},"H22":{"zone":"V","known":1,"status":"정상","activity":"생활권 귀환","facts":["interim","cold_warning","market3","market4","market5","market6"]},"H23":{"zone":"K","known":3,"status":"정상","activity":"숙소에서 밤 휴식","facts":["crack","fund_dispute","lease_partial","cold_warning","refit_wood"]},"H24":{"zone":"G","known":2,"status":"정상","activity":"공방의 새벽","facts":["crack","lease_partial","cold_warning","repair_scope","wood_received","fix_no","clamp_ok","refit_wood","wood_delivered","newwood_part"]},"H25":{"zone":"V","known":1,"status":"정상","activity":"귀가 생활권 도착","facts":["interim","wage_open","fund_dispute","distinct_demands","avoid_threshold","repair_yes","cold_warning","door_pending","inventory_request","inventory_once","next_joint","key_checked","key_leave_request","key_haren"]},"H26":{"zone":"E","known":1,"status":"정상","activity":"아침 식사 준비","facts":["cold_warning"]},"H27":{"zone":"L","known":2,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","market_voice","cold_warning"]},"H28":{"zone":"L","known":1,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","cross_demands","receipt_partial","repair_yes","cold_warning","issuer_dispute","note_split","wood_approved","wood_received","fix_no","key_leave_request","workers_return","paid_none","agenda3","gap_partial","refit_report","ware_escalate","paid_none2","lease_log","day3_close","wood_no","wage_half","reports4","day4_close","gap_line","sshare_no","rise_view","day5_close","wood_yes","wood_delivered","offset_ask"]},"H29":{"zone":"F","known":1,"status":"정상","activity":"악기 자리로","facts":["echo","self_echo","cold_now","between_sign","between_found"]},"H30":{"zone":"V","known":1,"status":"정상","activity":"옛길 생활권에 닿은 말","facts":["interim","wage_open","fund_dispute","repair_yes","cold_now","room_question","news_call"]},"H31":{"zone":"L","known":3,"status":"정상","activity":"숙소에서 밤 휴식","facts":["cold_warning","clash_treated"]},"H32":{"zone":"V","known":2,"status":"정상","activity":"귀가 생활권 도착","facts":["interim","wage_open","repair_yes","cold_now"]},"H33":{"zone":"E","known":1,"status":"정상","activity":"저녁 식사","facts":["cold_warning"]},"H34":{"zone":"A","known":1,"status":"정상","activity":"열째 날 새벽","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","issuer_dispute","note_split","wood_approved","inventory_once","fix_no","next_joint","key_checked","key_leave_request","key_haren","tools_unassigned","paid_none","tool_request","private_released","tool_yes","book_partial","loan_record","clamp_ok","loan_hold","agenda3","loan_denied","stock_out3","ware_escalate","paid_none2","lease_log","outside_call","wood_no","wage_half","reports4","stock_out4","first_clash","outsiders_heard","day4_close","calm_rule","origin_ok","sig_none","stock_out5","ledger_trial","rise_view","day5_close","ledger_trial2","wood_yes","stock_out6","day6_close","ledger_two","loan_denied3","tool_stall"]},"S01":{"zone":"A","known":2,"status":"정상","activity":"열째 날 새벽","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","room_question","issuer_dispute","note_split","key_request","door_pending","wood_approved","inventory_once","fix_no","next_joint","key_leave_request","key_haren","tools_unassigned","paid_none","tool_request","tool_yes","book_partial","loan_record","clamp_ok","loan_hold","agenda3","loan_denied","refit_report","ware_escalate","paid_none2","lease_log","day3_close","outside_call","wood_no","wage_half","reports4","stock_out4","first_clash","outsiders_heard","day4_close","calm_rule","origin_ok","gap_line","sig_none","sshare_no","stock_out5","ledger_trial","rise_view","day5_close","ledger_trial2","wood_yes","goderl_leaves","rise_goes","vfund_no","stock_out6","day6_close","ledger_two","rebuke_read","loan_denied3","vfund_part","offset_ask","tool_stall"]},"S02":{"zone":"G","known":3,"status":"정상","activity":"공방의 새벽","facts":["interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question","key_request","door_pending","inventory_request","inventory_once","next_joint","key_haren","tools_unassigned","tool_request","private_released","tool_yes","loan_record","clamp_ok","loan_hold","loan_denied","stock_out3","ware_escalate","outside_call","reports4","stock_out4","first_clash","outsiders_heard","calm_rule","stock_out5","ledger_trial","rise_view","ledger_trial2","stock_out6","day6_close","ledger_two","loan_denied3","tool_stall"]},"S03":{"zone":"L","known":1,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","cold_warning"]},"S04":{"zone":"K","known":2,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","wage_open","fund_dispute","market_voice","distinct_demands","cross_demands","voice_partial","repair_request","repair_yes","cold_warning","door_pending","next_joint","book_partial","agenda3","ware_escalate","day3_close","outside_call","calm_rule"]},"S05":{"zone":"U","known":1,"status":"정상","activity":"마을의 두 번째 답","facts":["village_no","village_part"]},"S06":{"zone":"U","known":2,"status":"정상","activity":"생활권 귀환","facts":["interim","market_voice","cold_warning","inventory_request","market3","stock_out3","market4","stock_out4","market5","stock_out5"]},"S07":{"zone":"E","known":1,"status":"정상","activity":"아침 식사 준비","facts":["cold_warning"]},"S08":{"zone":"L","known":3,"status":"정상","activity":"숙소에서 밤 휴식","facts":["cold_now","market3","market4","market5","market6"]},"S09":{"zone":"G","known":2,"status":"정상","activity":"공방의 새벽","facts":["crack","interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","repair_scope","wood_received","fix_no","refit_wood","wood_delivered","newwood_part"]},"S10":{"zone":"L","known":1,"status":"정상","activity":"숙소에서 밤 휴식","facts":["cold_warning"]},"S11":{"zone":"A","known":2,"status":"정상","activity":"열째 날 새벽","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","distinct_demands","cross_demands","voice_partial","avoid_threshold","receipt_partial","repair_request","repair_yes","cold_now","note_split","door_pending","wood_offer","repair_scope","wood_quote","wood_approved","wood_transfer","wood_received","fix_no","next_joint","key_haren","workers_return","paid_none","tool_request","tool_yes","old_debt_distinct","book_partial","private_result_known","loan_hold","agenda3","loan_denied","gap_partial","refit_report","msg_wage","ware_escalate","paid_none2","day3_close","outside_call","wood_no","wage_half","paid_half","reports4","day4_close","gap_line","sshare_no","wage_news3","rise_view","day5_close","wood_yes","wood_order","wage_news4","vfund_no","wage_news5","vfund_part","paid_most","offset_ask"]},"S12":{"zone":"U","known":2,"status":"정상","activity":"마을의 두 번째 답","facts":["village_no","village_part"]},"S13":{"zone":"U","known":1,"status":"찰과상 회복 중","activity":"마을의 두 번째 답","facts":["interim","wage_open","fund_dispute","repair_yes","cold_now","news_call","arrive_seen","first_clash","clash_treated","calm_rule","rise_goes","village_no","village_part"]},"S14":{"zone":"K","known":3,"status":"정상","activity":"숙소에서 밤 휴식","facts":["crack","lease_request","lease_partial","cold_warning","room_question","lease_log"]},"S15":{"zone":"U","known":1,"status":"정상","activity":"생활권 귀환","facts":["interim","price","market_voice","cold_warning","door_pending","market3","market4","market5","market6"]},"S16":{"zone":"U","known":2,"status":"정상","activity":"마을의 두 번째 답","facts":["interim","cold_warning","news_call","arrive_seen","first_clash","outsiders_heard","calm_rule","rise_goes","village_no","village_part"]},"S17":{"zone":"L","known":1,"status":"정상","activity":"숙소에서 밤 휴식","facts":["interim","cold_warning","workers_return","msg_wage","wage_news","news_call","reports4"]},"S18":{"zone":"B","known":1,"status":"정상","activity":"새벽 근무","facts":["interim","wage_open","fund_dispute","distinct_demands","avoid_threshold","repair_yes","cold_warning","door_pending","inventory_request","inventory_once","next_joint","key_checked","key_haren","tools_unassigned","private_released","loan_record","clamp_ok","stock_out3"]},"S19":{"zone":"F","known":1,"status":"정상","activity":"악기 자리로","facts":["echo","witness_echo","cold_now","between_sign","between_found"]},"S20":{"zone":"E","known":2,"status":"정상","activity":"아침 식사 준비","facts":["cold_warning"]},"S21":{"zone":"U","known":1,"status":"정상","activity":"생활권 귀환","facts":["interim","market_voice","cold_warning","door_pending","book_partial","market3","registry_leon","market4","market5","market6"]},"S22":{"zone":"U","known":1,"status":"정상","activity":"마을의 두 번째 답","facts":["interim","cold_warning","news_call","village_no","village_part"]},"S23":{"zone":"A","known":3,"status":"정상","activity":"열째 날 새벽","facts":["interim","copies","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","cold_warning","issuer_dispute","note_split","inventory_once","next_joint","agenda3","gap_partial","ware_escalate","lease_log","day3_close","outside_call","wage_half","reports4","outsiders_heard","day4_close","calm_rule","origin_ok","sig_none","ledger_trial","rise_view","day5_close","ledger_trial2","vfund_no","day6_close","ledger_two","loan_denied3","vfund_part","tool_stall"]},"S24":{"zone":"G","known":2,"status":"정상","activity":"공방의 새벽","facts":["interim","crack","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question","repair_scope","wood_received","fix_no","refit_wood","refit_report","wood_no","wood_yes","wood_delivered","newwood_part"]},"S25":{"zone":"V","known":1,"status":"정상","activity":"새역 몫 일부 전달","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes","workers_return","paid_none","new_job","private_released","job_partial","old_debt_distinct","book_partial","glass_damage","private_result_known","wage_news","paid_none2","glass_half","paid_half","wage_news3","wage_news4","wage_news5","paid_most"]},"S26":{"zone":"A","known":2,"status":"정상","activity":"열째 날 새벽","facts":["interim","copies","wage_open","fund_dispute","pay_yes","lease_partial","cross_demands","voice_partial","repair_request","repair_yes","cold_warning","issuer_dispute","note_split","inventory_once","fix_no","next_joint","key_leave_request","key_haren","tools_unassigned","tool_request","tool_yes","book_partial","loan_hold","agenda3","loan_denied","ware_escalate","lease_log","day3_close","outside_call","wood_no","reports4","outsiders_heard","day4_close","calm_rule","origin_ok","sig_none","sshare_no","rise_view","day5_close","ledger_trial2","wood_yes","vfund_no","day6_close","ledger_two","rebuke_read","vfund_part","tool_stall"]},"S27":{"zone":"A","known":3,"status":"정상","activity":"회의실의 밤","facts":["summoned_village","news_call","arrive_seen","first_clash","outsiders_heard","calm_rule","gap_line","sshare_no","ledger_trial","rise_view","ledger_trial2","rise_goes","village_no","vfund_no","day6_close","ledger_two","village_part","vfund_part","offset_ask"]},"H35":{"zone":"A","known":2,"status":"정상","activity":"회의실의 밤","facts":["summoned_council","news_call","arrive_seen","first_clash","outsiders_heard","calm_rule","origin_ok","sig_none","tuam_paid","haren_alone","goderl_leaves","council_note","council_rebuke","rebuke_read"]},"H36":{"zone":"V","known":1,"status":"정상","activity":"평의회로","facts":["summoned_council","news_call","arrive_seen","first_clash","outsiders_heard","calm_rule","tuam_paid","council_note"]}},"objects":{"contract":"진위 미결; 고델 수령 서명 없음","threshold":"균열 유지; 사람만 우회 통행, 수레 회피","slab":"큰 돌판 운반 완료","work":"새 목재 우회 지지 부분 설치","wage":"부담 갈등 지속","passage":"기존 통행 유지","echo":"두 번째 울림의 자기 발견","pay":"운반 몫 대부분 지급","lease":"한 공방 임시 허가; 사용 시간 기록, 사용료 소급 예정","voice":"오늘만 의견 청취","meeting":"열째 날 아침 개회 대기; 원본 진위·영구 권한 미결","receipt":"공통 몫 확인서만 작성","repair":"당일 안전 수선 공동 부담","workshop":"느슨한 자재 정리 완료; 사용료 미결","weather":"찬바람 시작","shelter":"기존 공방 공간 공동 사용","note":"각자 책임분 별도 확인서","warehouse":"여섯째 날 오후 출납","door":"출납 때 양측 입회자만 문 안 출입","wood":"목재 인도·값 지급 완료","key":"하렌이 기존 권한으로 보관","cloth":"모엔에게 반환 완료","timbers":"가공 목재 보관","repair_marker":"등불 가까이 설치 완료","inventory":"이번 한 차례 입회","govern":"창고 이 철 두 벌 장부; 열쇠 하렌; 영구 권한 미결","lodging":"L·K 공동 숙소 각각 18자리","stock":"이 철 두 벌 장부 채택","night":"아홉째 날 찬 밤","nightwatch":"비엔·비르 교대 근무","laborpay":"첫날 일당 대부분 지급; 중복분 상계안 평의회 문의","labor_intent":"다른 일거리 탐색","private_fund":"타렌 개인 사업 자금, 공동역 회계와 분리","private_tools":"타렌 개인 수레·완충 천, 시라 개인 목공 도구","contract_book":"첫 개인 계약: 잔금 절반 합의로 종결","new_job":"잔금 절반 지급으로 종결","tool_use":"셋째 날 대여 불허","glass":"공방 도착, 포장 일부 손상","frame":"개인 작업틀 설치 완료","book_permission":"자발적 개인 계약만 허용, 공동 게시 불허","registry":"미엘·티온·레온의 자발적 일거리 희망 기록; 능력 비공개","clamp":"이상 없음","loan":"반환 완료; 점검 기록 이상 없음","glass_contents":"두 장 손상, 잔금 책임 논의","repair_funds":"새 목재 반반 부담 승인(여섯째 날)","loan_policy":"대여 중지 유지; 관리 명의 미결","threshold_plan":"보관 목재 부적합; 새 목재 필요(새 지출 미승인)","refit_go":"보류","between_note":"하문 스스로 확인; 첫불","tension":"평의회 견책 후 완화","outside":"양측이 바깥에 사람을 부름","wood_new":"인도·지급 완료(여섯째 날)","wage_carry":"전달 완료","origin_check":"고델 확인 완료","gap_line":"확인","tuam":"품삯 받고 귀가","council":"평의회 견책; 하렌 수용","village":"다툼 없는 몫만 받아 옴(여덟째 날)","council_reply":"평의회 견책 편지; 바깥 동원 금지"},"tasks":{"receipts":{"id":"receipts","label":"확인서 초안 작성 종료","due":82,"workers":["H28","H34","H10"],"started":62,"status":"complete"},"survey":{"id":"survey","label":"안전 작업 범위 조사 완료","due":170,"workers":["H12","S09","H15","H24","S24"],"started":150,"status":"complete"},"support":{"id":"support","label":"안전 작업 검토","due":270,"workers":["H12","H24","S09","S24","H15"],"started":240,"status":"complete"},"private_glass":{"id":"private_glass","label":"유리 상자 운반 확인","due":1380,"workers":["H11","S25","H08"],"started":1320,"status":"complete"},"frame_work":{"id":"frame_work","label":"작업틀 설치 및 공구 상태 확인","due":1680,"workers":["S02","H24","H02"],"started":1620,"status":"complete"},"refit_plan":{"id":"refit_plan","label":"보관 목재 재지지 설계","due":2640,"workers":["H12","S09","S24","H24","H23"],"started":2580,"status":"complete"},"newwood":{"id":"newwood","label":"새 목재로 우회 지지 설치","due":7380,"workers":["H12","S09","S24","H24","H15"],"started":7260,"status":"complete"}},"environment":{"wind":"찬바람이 잦아듦","temperature":"서늘한 아침","light":"열째 날 새벽"},"bonds":{"labor_friends":["H11","S25"],"music_friends":["H29","S19"]}}
```

=== END ===

=== MANIFEST double-ridge-resume ===
{"related+":["double-ridge-review-01"],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE wiki/double-ridge-s10.md ===
# 두등 공동역 분쟁 — 셋째 날 오전 6시부터 넷째 날 새벽 6시

> **제2회 역사 시뮬레이션 · 정본 미채택.** [직전 기록](./double-ridge-s09.md) +2520분에서 +3960분까지. 이 차례는 다른 진행자가 같은 함수·같은 장부로 이어받아 실행했다.

## 범위와 가정

셋째 날 하루와 그 밤을 한 차례로 실행했다. 실행 전에 객체 넷(재설계 상태, 착수 가능 여부, 하문의 사이음 관측, 긴장 상태)을 추가했다. 회의는 사온이 미결을 네 안건(공구 대여 재개, 첫날 운반 일당, 문턱 재수선, 창고 인수 요구)으로 나눠 다루고 원본 진위와 영구 계약권은 뒤로 미룬다는 가안으로 시작했다. 조건부 행동은 앞선 판정 결과에 따라서만 실행되며, 판정 11개까지의 모든 결과 조합(56,133가지)을 결정적 난수로 사전 검사한 뒤 실제 난수를 한 번만 썼다. 상인들의 하루 귀환, 숙소 배정(K 16명·L 17명), 야간 교대는 낮 행동의 위치에서 만들었다. 셀라의 낯선 장면은 정본 검토 전이라 쓰지 않았다. 하문의 첫 징후는 발견으로 세지 않는다. 화폐 단위와 금액은 여전히 정하지 않았다.

## 시간별 인원

| 시점 | 간격 | A | B | C | D | E | F | G | W | K | L | X | Y | Z | U | V | 발견 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| +2580 | 60 | 10 | 1 | 0 | 1 | 12 | 2 | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 9 | 15 | 100 |
| +2640 | 60 | 11 | 1 | 0 | 8 | 11 | 2 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 12 | 100 |
| +2700 | 60 | 13 | 1 | 0 | 8 | 10 | 2 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 12 | 100 |
| +2760 | 60 | 8 | 0 | 0 | 7 | 10 | 2 | 9 | 5 | 0 | 0 | 0 | 0 | 0 | 6 | 13 | 100 |
| +2880 | 120 | 11 | 1 | 0 | 8 | 12 | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 13 | 100 |
| +3000 | 120 | 13 | 1 | 0 | 8 | 10 | 2 | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 10 | 100 |
| +3120 | 120 | 12 | 1 | 0 | 11 | 10 | 2 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 10 | 100 |
| +3240 | 120 | 8 | 1 | 0 | 7 | 14 | 0 | 9 | 4 | 0 | 0 | 0 | 0 | 0 | 6 | 11 | 100 |
| +3420 | 180 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 16 | 17 | 0 | 0 | 0 | 9 | 14 | 100 |
| +3720 | 300 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 16 | 17 | 0 | 0 | 0 | 9 | 14 | 100 |
| +3960 | 240 | 6 | 1 | 0 | 0 | 5 | 2 | 7 | 0 | 5 | 11 | 0 | 0 | 0 | 9 | 14 | 100 |

## 사건과 판정

| 시점 | 장소·사건 | 행위자·판정 | 결과 |
| --- | --- | --- | --- |
| +2580 | environment | 환경 | {"light":"셋째 날 아침"} |
| +2580 | 이동 | H04 L→F→E→A | 아침 회의 기록 |
| +2580 | 이동 | H10 L→F→E→A | 아침 회의 기록 |
| +2580 | 이동 | H28 L→F→E→A | 아침 회의 장부 |
| +2580 | 이동 | S04 K→G→A | 아침 회의 참석 |
| +2580 | 이동 | H17 L→F→E | 아침 식사 |
| +2580 | 이동 | H27 L→F→E | 아침 식사 |
| +2580 | 이동 | H31 L→F→E | 아침 식사 |
| +2580 | 이동 | S03 L→F→E | 아침 식사 |
| +2580 | 이동 | S08 L→F→E | 아침 식사 |
| +2580 | 이동 | S10 L→F→E | 아침 식사 |
| +2580 | 이동 | S17 L→F→E | 아침 식사 |
| +2580 | 이동 | H15 K→G | 공방 아침 |
| +2580 | 이동 | H23 K→G | 공방 아침 |
| +2580 | 이동 | S14 K→G | 공방 아침 |
| +2580 | A 셋째 날 회의 개회 | H01, S01, H34, S11, S26, S23, H28, H10, H04, S04 | 사온은 지난 이틀의 미결을 갈라 네 안건으로 읽는다. 공구 대여 재개, 첫날 운반 일당, 문턱 재수선, 창고 인수 요구. 원본 진위와 영구 계약권은 오늘 순서의 맨 뒤로 미룬다. 누구도 이 순서가 권한 인정이라고 말하지 않는다. |
| +2580 | G 재지지 다시 보기 | H12, S09, S24, H24, H15, H23 | 첫날 실패한 지지물을 다시 본다. 카넨은 펼친 거리로 우회 통로 바닥의 길이와 경사를 다시 재고, 마론은 첫 결로 보관해 둔 가공 목재가 자라던 방향을 하나씩 짚는다. 라온은 곁에서 받침 덧판 자리를 본다. 한 시간 동안 설계만 한다. |
| +2580 | E 셋째 날 아침 식사 | S20, H09, H26, S07, H33, H17, H27, H31, S03, S08, S10, S17 | 누에가 저은 죽이 고르게 익는다. 소린은 겉이 단단한 빵을 내놓는다. 셀라는 그림 도구를 챙기며 오늘은 장터에 앉겠다고 한다. |
| +2580 | D 장터의 아침 | H06 | 에란은 개인 장부를 정리하고 장터에 올 상인들을 기다린다. 장부에는 당사자가 원한 조건만 적는다. |
| +2580 | B 출입구 아침 | S18 | 비엔은 아침 근무를 이어 간다. 밤사이 특별한 출입 요구는 없었다. |
| +2640 | due | refit_plan | 보관 목재 재지지 설계 |
| +2640 | 이동 | S02 G→A | 공구 대여 재개 요청 |
| +2640 | 이동 | H16 V→Z→X→B→D | 장터 장사 |
| +2640 | 이동 | H22 V→Z→X→B→D | 장터 장사 |
| +2640 | 이동 | H20 V→Z→X→B→D | 약재 거래 |
| +2640 | 이동 | S21 U→Y→X→B→D | 지도 장사 |
| +2640 | 이동 | S15 U→Y→X→B→D | 장터 장사 |
| +2640 | 이동 | S06 U→Y→X→B→D | 직물 거래와 창고 물건 |
| +2640 | 이동 | S08 E→D | 장터에서 그림 |
| +2640 | G 재지지 설계 결론 | H12, S09, S24, H24, H23, H15 / 2+3=5 | 보관 목재는 결 방향 때문에 하중을 받을 수 없다. 새 목재가 필요하다. 둘째 날까지의 공동부담 약속은 새 지출을 자동 승인하지 않으므로 오늘 착수는 없다. |
| +2640 | A 공구 대여 재개 여부 | H01, S01, H34, S26, S11, S02 / 4+1=5 | 하렌은 관리 명의가 정해지기 전에는 대여를 다시 열 수 없다고 한다. 이르안은 그것이 창고 인수 문제와 같은 뿌리라고 받는다. 대여 중지가 이어진다. |
| +2640 | A 일당 장부 다시 맞추기 | S11, H28, H10, H04, S23 / 6+3=9 | 두 확인서의 합과 오벨이 기억하는 합계가 다르다는 것은 확인된다. 어느 줄에서 어긋났는지는 원래 작업 기록이 부족해 짚지 못한다. |
| +2640 | F 두 줄 사이의 음 | S19 → H29 / 4+6=10 | 마이가 낮은 현을 치고 다른 높은 현을 이어 친다. 낮은 현의 울림이 한 박자 뒤 되돌아오자 하문은 두 높이를 다시 비교할 수 있었다. 그때 아무도 내지 않은 중간 높이의 음 하나가 머릿속에 떠오른다. 따라 불러 보니 두 음 사이에 든다. 하문은 귀가 좋아진 것인지 자기 안에서 나는 것인지 마이에게 묻는다. |
| +2640 | D 장터가 열림 | H06, H16, H22, H20, S21, S15, S06, S08 | 상인들은 창고에 맡긴 물건을 오늘도 꺼낼 수 있는지부터 묻는다. 에란은 원하는 사람의 일거리 희망만 받는다. 셀라는 그림을 펼친다. |
| +2700 | 이동 | S24 G→A | 재설계 결과 보고 |
| +2700 | 이동 | S17 E→A | 회의 심부름 대기 |
| +2700 | A 새 목재 문제 | S24, H01, S01, S11, H28 | 마론이 새 목재가 필요하다고 보고한다. 오벨은 둘째 날까지의 공동부담 약속이 오늘의 새 지출을 승인하지 않는다고 확인한다. 새 목재 구매는 별도 안건으로 넘긴다. |
| +2700 | A 전할 말 | S11, S17 | 로엠은 루멜에게 미엘과 티온을 찾아가 오늘 장부 대조 결과를 그대로 전해 달라고 부탁한다. 약속이나 액수는 덧붙이지 말라고 한다. |
| +2700 | G 공방의 오전 | H12, S09, H24, H15, H23, H08, H02, S14 | 장인들은 회의 결론을 기다리며 각자 일을 한다. 타렌은 손상된 유리 두 장을 따로 세워 둔다. 세밀은 지붕 도면의 빈칸을 들여다본다. |
| +2760 | 이동 | S24 A→G | 재지지 작업 |
| +2760 | 이동 | H01 A→B→W | 창고 아침 개방 |
| +2760 | 이동 | H34 A→B→W | 창고 출납 점검 |
| +2760 | 이동 | S02 A→B→W | 창고 출납 입회 |
| +2760 | 이동 | S18 B→W | 창고 출입 입회 |
| +2760 | 이동 | S06 D→B→W | 맡긴 직물 꺼내기 |
| +2760 | 이동 | S17 A→B→X→Z→V | 노동자에게 전언 |
| +2760 | G 목재 보관과 대기 | H12, S09, S24, H24 | 장인들은 가공 목재를 다시 보관한다. 회피 안내는 그대로 둔다. |
| +2760 | W 창고 아침 출납 | H01, H34, S18, S02, S06 | 하렌이 창고를 연다. 모엔은 기존 장부에 적힌 직물 한 꾸러미를 더 꺼낸다. 메론과 비엔이 입회하고 바엘이 출납을 적는다. |
| +2880 | 이동 | H01 W→B→A | 정오 회의 |
| +2880 | 이동 | H34 W→B→A | 정오 회의 |
| +2880 | 이동 | S02 W→B→A | 창고 안건 |
| +2880 | 이동 | S18 W→B | 출입구 근무 |
| +2880 | 이동 | S06 W→B→D | 장터 장사 |
| +2880 | 이동 | H29 F→E | 점심 |
| +2880 | 이동 | S19 F→E | 점심 |
| +2880 | A 창고 관리 방안 | H01, S01, H34, S26, S11, S04, S23, H28, S02 / 1+2=3 | 메론은 열쇠 문제를 새역 측 마을들에 직접 알리겠다고 말한다. 하렌은 그러면 평의회도 사람을 부르겠다고 답한다. 오늘은 이 안건을 더 다루지 않는다. 통행은 막지 않는다. |
| +2880 | V 전언을 들은 두 친구 | S17, H11, S25 | 루멜은 합계가 어긋난 것은 확인했지만 어디서인지는 모른다는 말을 전한다. 티온은 그래도 가서 직접 묻자고 한다. 두 친구는 오후에 유리 잔금과 함께 확인하러 가기로 한다. |
| +2880 | E 점심 | S20, H09, H26, S07, H33, H17, H27, H31, S03, S10, H29, S19 | 누에가 점심을 나눈다. 네아는 염색 자리를 오늘도 빌릴 수 있을지 사엘린과 이야기한다. |
| +2880 | D 장터의 낮 | H06, H16, H22, H20, S21, S15, S08, S06 | 레온은 지도 일거리를 원한다며 에란에게 희망 조건을 적게 한다. 능력은 밝히지 않는다. 셀라는 오가는 사람의 얼굴을 그리지만 그 사람을 들여다보는 일은 하지 않는다. |
| +2880 | U 외곽의 보민 | H07 | 보민은 동생 소식을 찾는 일을 이어 간다. 만남은 이 실험에서 아직 관측하지 않았다. |
| +2880 | V 외곽의 두아 | H14 | 두아는 짝의 소식을 찾는다. 만남은 미관측이다. |
| +3000 | 이동 | H11 V→Z→X→B→A | 일당 확인 |
| +3000 | 이동 | S25 V→Z→X→B→A | 일당 확인 |
| +3000 | 이동 | S17 V→Z→X→B→A | 전언 마치고 귀환 |
| +3000 | 이동 | S02 A→G | 빌린 공구로 작업 |
| +3000 | 이동 | H29 E→F | 오후 연습 |
| +3000 | 이동 | S19 E→F | 오후 연습 |
| +3000 | A 다시 해 보는 지급 | H11, S25, H01, S01, H28, H34, S11 / 4+1=5 | 이번에도 지급하지 못한다. 미엘은 셋째 날까지 맨손으로 돌아간다고 말하고 티온이 그 팔을 잡는다. |
| +3000 | F 오후의 현 | S19, H29 | 하문은 아침의 사이음을 다시 찾아보려 하지만 일부러 하면 들리지 않는다. 마이는 자기 현의 두 번째 울림도 처음엔 그랬다고 말한다. |
| +3120 | 이동 | H08 G→A→B→D | 유리 잔금 협의 |
| +3120 | 이동 | H11 A→B→D | 유리 잔금 협의 |
| +3120 | 이동 | S25 A→B→D | 유리 잔금 협의 |
| +3120 | 이동 | S14 G→A | 공방 사용료 안건 |
| +3120 | D 유리 잔금 | H08, H11, S25, H06 / 5+4=9 | 책임을 가리지 못한 채 잔금을 반으로 나눠 치르기로 한다. 에란은 그 합의만 적는다. |
| +3120 | A 공방 사용료 | H01, S01, H34, S26, S23, H28, S14 / 4+5=9 | 사용 시간만 기록하고 돈은 받지 않는다. 정해지면 거슬러 받기로 한다. |
| +3240 | environment | 환경 | {"light":"저녁","temperature":"서늘함"} |
| +3240 | 이동 | S02 G→C→W | 창고 저녁 확인 |
| +3240 | 이동 | H01 A→B→W | 창고 저녁 확인 |
| +3240 | 이동 | H34 A→B→W | 창고 저녁 확인 |
| +3240 | 이동 | S18 B→W | 창고 저녁 확인 |
| +3240 | 이동 | H18 V→Z→X→B | 야간 근무 |
| +3240 | 이동 | H11 D→B→X→Z→V | 귀가 |
| +3240 | 이동 | S25 D→B→X→Z→V | 귀가 |
| +3240 | 이동 | S17 A→E | 저녁 식사 |
| +3240 | 이동 | H08 D→B→A→G | 공방 정리 |
| +3240 | 이동 | H29 F→E | 저녁 식사 |
| +3240 | 이동 | S19 F→E | 저녁 식사 |
| +3240 | 이동 | S08 D→E | 저녁 식사 |
| +3240 | 이동 | S14 A→G | 공방 정리 |
| +3240 | W 창고 저녁 폐쇄 | H01, H34, S18, S02 | 하렌이 창고를 닫고 열쇠를 지닌다. 비엔은 야간 근무를 비르에게 넘긴다고 말한다. |
| +3240 | A 셋째 날 회의 마감 | S01, S26, S11, S23, H28, S04, H10, H04 | 사온이 오늘 정한 것과 미룬 것을 갈라 적는다. 원본 진위와 영구 계약권은 넷째 날로 넘긴다. 이르안은 오늘 회의가 처음으로 네 안건을 모두 다뤘다고 말한다. |
| +3240 | V 귀가한 두 친구 | H11, S25 | 두 친구는 오늘 받은 것과 못 받은 것을 각각 셈한다. 기존 채무와 새 계약을 섞지 않는다. |
| +3240 | B 첫 야간 근무 | H18 | 비르가 가족 곁에서 돌아와 밤 근무를 맡는다. 열쇠는 하렌에게 있다. |
| +3240 | E 저녁 식사 | S20, H09, H26, S07, H33, H17, H27, H31, S03, S10, S17, H29, S19, S08 | 누에가 저녁을 나눈다. 하문은 노래를 한 곡 하고 마이가 현을 맞춘다. |
| +3420 | environment | 환경 | {"light":"밤","temperature":"찬 밤"} |
| +3420 | 이동 | H01 W→C→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H02 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H04 A→E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H06 D→E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H08 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H09 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H10 A→E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H12 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H15 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H16 D→B→X→Z→V | 생활권 귀환 |
| +3420 | 이동 | H17 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H20 D→B→X→Z→V | 생활권 귀환 |
| +3420 | 이동 | H22 D→B→X→Z→V | 생활권 귀환 |
| +3420 | 이동 | H23 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H24 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | H26 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H27 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H28 A→E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H29 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H31 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | H34 W→C→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S01 A→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S02 W→C→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S03 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S04 A→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S06 D→B→X→Y→U | 생활권 귀환 |
| +3420 | 이동 | S07 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S08 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S09 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S10 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S11 A→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S14 G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S15 D→B→X→Y→U | 생활권 귀환 |
| +3420 | 이동 | S17 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S18 W→C→G→K | 숙소에서 밤 휴식 |
| +3420 | 이동 | S19 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S20 E→F→L | 숙소에서 밤 휴식 |
| +3420 | 이동 | S21 D→B→X→Y→U | 생활권 귀환 |
| +3420 | 이동 | S24 G→K | 숙소에서 밤 휴식 |
| +3420 | B 밤의 출입구 | H18 | 비르가 출입구를 지킨다. 비엔은 숙소에서 쉰다. 긴급 개방이 필요하면 하렌을 깨우기로 한 약속은 그대로다. |
| +3420 | A 회의실의 기록 | S23, S26 | 에누와 사온은 오늘의 기록을 각자 보관한다. 원본에는 손대지 않는다. |
| +3720 | 이동 | S18 K→G→A→B | 야간 교대 |
| +3720 | 이동 | H18 B→A→G→K | 교대 후 휴식 |
| +3720 | B 야간 교대 | S18 | 비엔이 근무를 이어받는다. 밤사이 보고된 출입 요구는 없다. |
| +3960 | environment | 환경 | {"light":"넷째 날 새벽","temperature":"서늘한 아침"} |
| +3960 | 이동 | H01 K→G→A | 넷째 날 회의 준비 |
| +3960 | 이동 | S01 K→G→A | 넷째 날 회의 준비 |
| +3960 | 이동 | H34 K→G→A | 넷째 날 회의 준비 |
| +3960 | 이동 | S11 K→G→A | 넷째 날 회의 준비 |
| +3960 | 이동 | H12 K→G | 아침 작업 준비 |
| +3960 | 이동 | S09 K→G | 아침 작업 준비 |
| +3960 | 이동 | S24 K→G | 아침 작업 준비 |
| +3960 | 이동 | H24 K→G | 아침 작업 준비 |
| +3960 | 이동 | H08 K→G | 아침 작업 준비 |
| +3960 | 이동 | S02 K→G | 아침 작업 준비 |
| +3960 | 이동 | H02 K→G | 아침 작업 준비 |
| +3960 | 이동 | S20 L→F→E | 아침 식사 준비 |
| +3960 | 이동 | H09 L→F→E | 아침 식사 준비 |
| +3960 | 이동 | H26 L→F→E | 아침 식사 준비 |
| +3960 | 이동 | S07 L→F→E | 아침 식사 준비 |
| +3960 | 이동 | H29 L→F | 악기 자리로 |
| +3960 | 이동 | S19 L→F | 악기 자리로 |
| +3960 | A 넷째 날 새벽 | H01, S01, H34, S11, S23, S26 | 양 대표와 기록자들이 다시 모인다. 전날 정한 것은 정한 대로, 미룬 것은 미룬 대로 두고 시작한다. 원본 진위와 영구 계약권이 오늘의 첫 안건으로 남아 있다. |
| +3960 | G 공방의 새벽 | H12, S09, S24, H24, H08, S02, H02 | 장인들은 문턱과 우회 통로를 먼저 살피고 각자 일을 준비한다. |
| +3960 | B 새벽 근무 | S18 | 비엔이 새벽 근무를 마무리한다. 밤사이 창고와 출입구에 이상은 보고되지 않았다. |

## 종료 상태

- contract: 진위 미결
- threshold: 균열 유지, 새벽 재확인; 회피 안내
- slab: 큰 돌판 운반 완료
- work: 지지 설치 불성립
- wage: 부담 갈등 지속
- passage: 기존 통행 유지
- echo: 두 번째 울림의 자기 발견
- pay: 운반 몫 확인
- lease: 한 공방 임시 허가; 사용 시간 기록, 사용료 소급 예정
- voice: 오늘만 의견 청취
- meeting: 넷째 날 아침 개회 대기; 원본 진위·영구 권한 미결
- receipt: 공통 몫 확인서만 작성
- repair: 당일 안전 수선 공동 부담
- workshop: 느슨한 자재 정리 완료; 사용료 미결
- weather: 찬바람 시작
- shelter: 기존 공방 공간 공동 사용
- note: 각자 책임분 별도 확인서
- warehouse: 셋째 날 저녁 폐쇄; 하렌 열쇠 보관
- door: 통행 유지; 양측이 바깥에 알리겠다고 함
- wood: 목재 인도·값 지급 완료
- key: 하렌이 기존 권한으로 보관
- cloth: 모엔에게 반환 완료
- timbers: 가공 목재 보관
- repair_marker: 등불 가까이 설치 완료
- inventory: 이번 한 차례 입회
- govern: 공동 입회 이행; 공용 공구 관리 및 영구 권한 미결
- lodging: L·K 공동 숙소 각각 18자리
- stock: 개인 물건 확인; 공용 공구 관리 명의 미기재
- night: 셋째 날 찬 밤
- nightwatch: 비르·비엔 교대 근무
- laborpay: 셋째 날에도 지급 불성립
- labor_intent: 다른 일거리 탐색
- private_fund: 타렌 개인 사업 자금, 공동역 회계와 분리
- private_tools: 타렌 개인 수레·완충 천, 시라 개인 목공 도구
- contract_book: 첫 개인 계약: 잔금 절반 합의로 종결
- new_job: 잔금 절반 지급으로 종결
- tool_use: 셋째 날 대여 불허
- glass: 공방 도착, 포장 일부 손상
- frame: 개인 작업틀 설치 완료
- book_permission: 자발적 개인 계약만 허용, 공동 게시 불허
- registry: 미엘·티온·레온의 자발적 일거리 희망 기록; 능력 비공개
- clamp: 이상 없음
- loan: 반환 완료; 점검 기록 이상 없음
- glass_contents: 두 장 손상, 잔금 책임 논의
- repair_funds: 새 목재 구매 별도 안건; 미승인
- loan_policy: 대여 중지 유지; 관리 명의 문제와 연결
- threshold_plan: 보관 목재 부적합; 새 목재 필요(새 지출 미승인)
- refit_go: 보류
- between_note: 징후 1회; 자기 머릿속 음인지 의문
- tension: 창고 문제로 바깥 동원 언급

60명 추적, 역 내부 37명, 외부 23명, 발견 100개. 사망·부상·무력 충돌 없음. 창고 인수 문제로 양측이 바깥에 알리겠다는 말이 나왔으나 실제 사람을 보낸 기록은 없다. 첫날 운반 일당, 새 목재 지출, 공용 공구 관리 명의, 원본 계약 진위, 영구 권한은 미결이다.

## 전원 장부

| ID | 이름 | 구역 | 발견 | 상태 | 활동 | 추적 사실 |
| --- | --- | --- | ---: | --- | --- | --- |
| H01 | 하렌 | A | 2 | 정상 | 넷째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, room_question, issuer_dispute, note_split, key_request, door_pending, wood_approved, inventory_once, fix_no, next_joint, key_leave_request, key_haren, tools_unassigned, paid_none, tool_request, private_released, tool_yes, book_partial, loan_record, clamp_ok, loan_hold, agenda3, loan_denied, refit_report, stock_out3, ware_escalate, paid_none2, lease_log |
| H02 | 세밀 | G | 1 | 정상 | 공방의 새벽 | crack, lease_request, lease_partial, cold_warning, room_question, clamp_ok |
| H03 | 오란 | V | 3 | 정상 | 생활권 귀환 | interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question |
| H04 | 나엘 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, copies, pay_yes, cold_warning, agenda3, gap_partial, day3_close |
| H05 | 리온 | V | 2 | 정상 | 귀가 생활권 도착 | price, interim, market_voice, cold_warning, wood_offer, wood_quote, wood_transfer, wood_received |
| H06 | 에란 | L | 2 | 정상 | 숙소에서 밤 휴식 | metaH07, cold_warning, workers_return, metaH11, new_job, private_released, job_partial, old_debt_distinct, book_partial, glass_damage, private_result_known, loan_hold, market3, registry_leon, glass_half |
| H07 | 보민 | U | 2 | 정상 | 외곽의 보민 | interim, wage_open, cold_now |
| H08 | 타렌 | G | 3 | 정상 | 공방의 새벽 | interim, wage_open, lease_request, lease_partial, cold_warning, room_question, key_request, door_pending, wood_offer, new_job, private_released, job_partial, book_partial, glass_damage, glass_half |
| H09 | 소린 | E | 1 | 정상 | 아침 식사 준비 | cold_warning |
| H10 | 헤움 | L | 2 | 정상 | 숙소에서 밤 휴식 | interim, copies, crack, pay_yes, receipt_partial, cold_warning, issuer_dispute, note_split, workers_return, agenda3, gap_partial, day3_close |
| H11 | 미엘 | V | 2 | 정상 | 귀가한 두 친구 | interim, wage_open, fund_dispute, pay_request, pay_yes, workers_return, paid_none, new_job, private_released, job_partial, old_debt_distinct, book_partial, glass_damage, private_result_known, wage_news, paid_none2, glass_half |
| H12 | 나빈 | G | 3 | 정상 | 공방의 새벽 | crack, interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, repair_scope, wood_received, fix_no, refit_wood |
| H13 | 에목 | V | 1 | 정상 | 귀가 생활권 도착 | interim, cold_warning |
| H14 | 두아 | V | 0 | 정상 | 외곽의 두아 | cold_warning |
| H15 | 라온 | K | 2 | 정상 | 숙소에서 밤 휴식 | crack, lease_partial, cold_warning, repair_scope, wood_received, fix_no, refit_wood |
| H16 | 여온 | V | 1 | 정상 | 생활권 귀환 | interim, price, wage_open, fund_dispute, market_voice, cold_warning, door_pending, book_partial, market3 |
| H17 | 다린 | L | 2 | 정상 | 숙소에서 밤 휴식 | cold_now |
| H18 | 비르 | K | 3 | 정상 | 교대 후 휴식 | interim, avoid_threshold, cold_warning |
| H19 | 아민 | V | 1 | 정상 | 생활권 귀환 | interim, avoid_threshold, cold_warning, cold_now, room_question, door_pending, inventory_request, inventory_once, next_joint, clamp_ok |
| H20 | 레하 | V | 2 | 정상 | 생활권 귀환 | interim, cold_warning, market3 |
| H21 | 호란 | V | 1 | 정상 | 생활권 도착 | interim, cold_warning |
| H22 | 누라 | V | 1 | 정상 | 생활권 귀환 | interim, cold_warning, market3 |
| H23 | 카넨 | K | 3 | 정상 | 숙소에서 밤 휴식 | crack, fund_dispute, lease_partial, cold_warning, refit_wood |
| H24 | 시라 | G | 2 | 정상 | 공방의 새벽 | crack, lease_partial, cold_warning, repair_scope, wood_received, fix_no, clamp_ok, refit_wood |
| H25 | 아로 | V | 1 | 정상 | 귀가 생활권 도착 | interim, wage_open, fund_dispute, distinct_demands, avoid_threshold, repair_yes, cold_warning, door_pending, inventory_request, inventory_once, next_joint, key_checked, key_leave_request, key_haren |
| H26 | 페린 | E | 1 | 정상 | 아침 식사 준비 | cold_warning |
| H27 | 헤라 | L | 2 | 정상 | 숙소에서 밤 휴식 | interim, market_voice, cold_warning |
| H28 | 오벨 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, cross_demands, receipt_partial, repair_yes, cold_warning, issuer_dispute, note_split, wood_approved, wood_received, fix_no, key_leave_request, workers_return, paid_none, agenda3, gap_partial, refit_report, ware_escalate, paid_none2, lease_log, day3_close |
| H29 | 마이 | F | 1 | 정상 | 악기 자리로 | echo, self_echo, cold_now, between_sign |
| H30 | 라빈 | V | 1 | 정상 | 생활권 귀환 | interim, wage_open, fund_dispute, repair_yes, cold_now, room_question |
| H31 | 에마 | L | 3 | 정상 | 숙소에서 밤 휴식 | cold_warning |
| H32 | 타움 | V | 2 | 정상 | 귀가 생활권 도착 | interim, wage_open, repair_yes, cold_now |
| H33 | 오디 | E | 1 | 정상 | 저녁 식사 | cold_warning |
| H34 | 바엘 | A | 1 | 정상 | 넷째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, issuer_dispute, note_split, wood_approved, inventory_once, fix_no, next_joint, key_checked, key_leave_request, key_haren, tools_unassigned, paid_none, tool_request, private_released, tool_yes, book_partial, loan_record, clamp_ok, loan_hold, agenda3, loan_denied, stock_out3, ware_escalate, paid_none2, lease_log |
| S01 | 이르안 | A | 2 | 정상 | 넷째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, room_question, issuer_dispute, note_split, key_request, door_pending, wood_approved, inventory_once, fix_no, next_joint, key_leave_request, key_haren, tools_unassigned, paid_none, tool_request, tool_yes, book_partial, loan_record, clamp_ok, loan_hold, agenda3, loan_denied, refit_report, ware_escalate, paid_none2, lease_log, day3_close |
| S02 | 메론 | G | 3 | 정상 | 공방의 새벽 | interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question, key_request, door_pending, inventory_request, inventory_once, next_joint, key_haren, tools_unassigned, tool_request, private_released, tool_yes, loan_record, clamp_ok, loan_hold, loan_denied, stock_out3, ware_escalate |
| S03 | 네아 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, cold_warning |
| S04 | 가온 | K | 2 | 정상 | 숙소에서 밤 휴식 | interim, wage_open, fund_dispute, market_voice, distinct_demands, cross_demands, voice_partial, repair_request, repair_yes, cold_warning, door_pending, next_joint, book_partial, agenda3, ware_escalate, day3_close |
| S05 | 데린 | U | 1 | 정상 | 가축 생활권 | — |
| S06 | 모엔 | U | 2 | 정상 | 생활권 귀환 | interim, market_voice, cold_warning, inventory_request, market3, stock_out3 |
| S07 | 파린 | E | 1 | 정상 | 아침 식사 준비 | cold_warning |
| S08 | 셀라 | L | 3 | 정상 | 숙소에서 밤 휴식 | cold_now, market3 |
| S09 | 이벤 | G | 2 | 정상 | 공방의 새벽 | crack, interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, repair_scope, wood_received, fix_no, refit_wood |
| S10 | 사엘린 | L | 1 | 정상 | 숙소에서 밤 휴식 | cold_warning |
| S11 | 로엠 | A | 2 | 정상 | 넷째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, distinct_demands, cross_demands, voice_partial, avoid_threshold, receipt_partial, repair_request, repair_yes, cold_now, note_split, door_pending, wood_offer, repair_scope, wood_quote, wood_approved, wood_transfer, wood_received, fix_no, next_joint, key_haren, workers_return, paid_none, tool_request, tool_yes, old_debt_distinct, book_partial, private_result_known, loan_hold, agenda3, loan_denied, gap_partial, refit_report, msg_wage, ware_escalate, paid_none2, day3_close |
| S12 | 노빈 | U | 2 | 정상 | 가축 생활권 | — |
| S13 | 나루엔 | U | 1 | 정상 | 개인 생활권 | interim, wage_open, fund_dispute, repair_yes, cold_now |
| S14 | 오엘 | K | 3 | 정상 | 숙소에서 밤 휴식 | crack, lease_request, lease_partial, cold_warning, room_question, lease_log |
| S15 | 베아 | U | 1 | 정상 | 생활권 귀환 | interim, price, market_voice, cold_warning, door_pending, market3 |
| S16 | 이마르 | U | 2 | 정상 | 생활권 도착 | interim, cold_warning |
| S17 | 루멜 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, cold_warning, workers_return, msg_wage, wage_news |
| S18 | 비엔 | B | 1 | 정상 | 새벽 근무 | interim, wage_open, fund_dispute, distinct_demands, avoid_threshold, repair_yes, cold_warning, door_pending, inventory_request, inventory_once, next_joint, key_checked, key_haren, tools_unassigned, private_released, loan_record, clamp_ok, stock_out3 |
| S19 | 하문 | F | 0 | 정상 | 악기 자리로 | echo, witness_echo, cold_now, between_sign |
| S20 | 누에 | E | 2 | 정상 | 아침 식사 준비 | cold_warning |
| S21 | 레온 | U | 1 | 정상 | 생활권 귀환 | interim, market_voice, cold_warning, door_pending, book_partial, market3, registry_leon |
| S22 | 하엘 | U | 1 | 정상 | 생활권 도착 | interim, cold_warning |
| S23 | 에누 | A | 3 | 정상 | 넷째 날 새벽 | interim, copies, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, cold_warning, issuer_dispute, note_split, inventory_once, next_joint, agenda3, gap_partial, ware_escalate, lease_log, day3_close |
| S24 | 마론 | G | 2 | 정상 | 공방의 새벽 | interim, crack, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question, repair_scope, wood_received, fix_no, refit_wood, refit_report |
| S25 | 티온 | V | 1 | 정상 | 귀가한 두 친구 | interim, wage_open, fund_dispute, pay_request, pay_yes, workers_return, paid_none, new_job, private_released, job_partial, old_debt_distinct, book_partial, glass_damage, private_result_known, wage_news, paid_none2, glass_half |
| S26 | 사온 | A | 2 | 정상 | 넷째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_yes, lease_partial, cross_demands, voice_partial, repair_request, repair_yes, cold_warning, issuer_dispute, note_split, inventory_once, fix_no, next_joint, key_leave_request, key_haren, tools_unassigned, tool_request, tool_yes, book_partial, loan_hold, agenda3, loan_denied, ware_escalate, lease_log, day3_close |


## 검토에 따른 장면 정정

[열째 날 운영 검토](./double-ridge-review-01.md)에 따라 +2640분의 음높이와 반복 울림의 묘사를 보완했다. 서로 다른 높이의 현 두 개는 기존 악기 장면의 편집 가안이며 주사위, 인물 지식, 발견 수와 사건 결과는 그대로다. 최초 실행 선언은 계산 장부에 보존한다.

=== END ===

=== MANIFEST double-ridge-s10 ===
{"related+":["double-ridge-review-01"],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE wiki/double-ridge-s12.md ===
# 두등 공동역 분쟁 — 다섯째 날 오전 6시부터 여섯째 날 새벽 6시

> **제2회 역사 시뮬레이션 · 정본 미채택.** [직전 기록](./double-ridge-s11.md) +5400분에서 +6840분까지.

## 범위와 가정

다섯째 날 하루와 그 밤을 한 차례로 실행했다. 실행 전에 객체 셋(원본 확인 허락, 차액의 줄 확인, 투암의 거취)을 추가했다. 이번 차례부터 판정마다 그 자리 인물이 이미 찾은 능력을 검토해, 결과에 직접 작용하는 능력이 있으면 실제 난수 전에 보정(+1·+2)을 선언했다. 보정 근거는 판정 옆에 적는다. 찾지 못한 능력은 보정에 쓰지 않는다. 고델의 손 판정은 고델이 원본 서명을 직접 받았는지라는 사실 자체를 정하는 판정이라 보정이 없다. 모든 판정 결과 조합(945가지)을 사전 검사한 뒤 실제 난수를 한 번만 썼다. 셀라의 낯선 장면은 정본 검토 전이라 쓰지 않았다. 화폐 단위와 금액은 여전히 정하지 않았다.

## 시간별 인원

| 시점 | 간격 | A | B | C | D | E | F | G | W | K | L | X | Y | Z | U | V | 발견 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| +5460 | 60 | 17 | 1 | 0 | 1 | 11 | 2 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 7 | 14 | 106 |
| +5520 | 60 | 17 | 1 | 0 | 8 | 10 | 2 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 4 | 11 | 107 |
| +5580 | 60 | 17 | 1 | 0 | 8 | 10 | 2 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 4 | 11 | 107 |
| +5640 | 60 | 15 | 1 | 0 | 8 | 10 | 2 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 4 | 13 | 107 |
| +5760 | 120 | 14 | 1 | 0 | 8 | 13 | 0 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 4 | 13 | 107 |
| +5880 | 120 | 10 | 1 | 0 | 7 | 10 | 2 | 9 | 7 | 1 | 0 | 0 | 0 | 0 | 4 | 12 | 107 |
| +6000 | 120 | 16 | 1 | 0 | 8 | 10 | 2 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 4 | 12 | 107 |
| +6120 | 120 | 16 | 1 | 0 | 7 | 15 | 0 | 7 | 0 | 1 | 0 | 0 | 0 | 0 | 4 | 12 | 107 |
| +6300 | 180 | 6 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 16 | 17 | 0 | 0 | 0 | 7 | 15 | 107 |
| +6600 | 300 | 6 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 17 | 16 | 0 | 0 | 0 | 7 | 15 | 107 |
| +6840 | 240 | 10 | 1 | 0 | 0 | 5 | 2 | 7 | 0 | 5 | 11 | 0 | 0 | 0 | 7 | 15 | 107 |

## 사건과 판정

| 시점 | 장소·사건 | 행위자·판정 | 결과 |
| --- | --- | --- | --- |
| +5460 | 이동 | S02 G→A | 몸싸움 뒤의 회의 |
| +5460 | 이동 | H04 L→F→E→A | 회의 기록 |
| +5460 | 이동 | H10 L→F→E→A | 회의 기록 |
| +5460 | 이동 | H28 L→F→E→A | 회의 장부 |
| +5460 | 이동 | S04 K→G→A | 회의 참석 |
| +5460 | 이동 | S17 L→F→E→A | 회의 심부름 |
| +5460 | 이동 | H06 L→F→E→D | 장터 장부 |
| +5460 | 이동 | H15 K→G | 공방 아침 |
| +5460 | 이동 | H23 K→G | 공방 아침 |
| +5460 | 이동 | S14 K→G | 공방 아침 |
| +5460 | 이동 | H17 L→F→E | 아침 식사 |
| +5460 | 이동 | H27 L→F→E | 아침 식사 |
| +5460 | 이동 | H31 L→F→E | 아침 식사 |
| +5460 | 이동 | S03 L→F→E | 아침 식사 |
| +5460 | 이동 | S08 L→F→E | 아침 식사 |
| +5460 | 이동 | S10 L→F→E | 아침 식사 |
| +5460 | A 몸싸움 뒤의 아침 | H01, S01, S02, S26, H34, H35, H36, S27, S13, S16, S04, S23 / 5+5+1=11 (사온 말의 갈피 +1) | 이르안이 어제 일을 사과도 탓도 아닌 말로 정리한다. 누구도 다치게 하려고 온 사람은 없었다. 사온이 겹치는 뜻과 갈리는 뜻을 나눠 적는다. 창고 문 안에는 출납 때 양측 입회자 말고 아무도 들어가지 않는다. 바깥에서 온 사람들은 회의를 지켜보되 대표로 말하지 않는다. 고델과 리세가 동의하고, 나루엔도 고개를 끄덕인다. |
| +5460 | G 공방의 아침 | H02, H08, H12, H24, S09, S24, H15, H23, S14 | 장인들은 우회 통로의 회피 안내를 확인한다. 이벤은 잔금으로 문턱 돌의 금을 다시 짚고, 어제와 방향이 같다고 말한다. |
| +5460 | E 다섯째 날 아침 식사 | S20, H09, H26, S07, H33, H17, H27, H31, S03, S08, S10 | 누에가 죽을 젓는다. 에마는 나루엔의 무릎이 덧나지 않았는지 이따 보겠다고 한다. |
| +5520 | 이동 | S18 K→G→A→B | 아침 근무 교대 |
| +5520 | 이동 | H18 B→A→G→K | 교대 후 휴식 |
| +5520 | 이동 | H16 V→Z→X→B→D | 장터 장사 |
| +5520 | 이동 | H22 V→Z→X→B→D | 장터 장사 |
| +5520 | 이동 | H20 V→Z→X→B→D | 약재 거래 |
| +5520 | 이동 | S21 U→Y→X→B→D | 지도 장사 |
| +5520 | 이동 | S15 U→Y→X→B→D | 장터 장사 |
| +5520 | 이동 | S06 U→Y→X→B→D | 직물 거래 |
| +5520 | 이동 | S08 E→D | 장터에서 그림 |
| +5520 | A 원본을 보여 줄지 | H01, S01, S26, S23, H10, H35, H34 / 4+2+1=7 (에누 여백의 말 +1) | 이르안은 평의회 사람이 평의회 계약을 확인하는 것은 공정하지 않다고 하면서도, 에누가 원본을 들고 양측이 보는 자리에서만 허락한다. |
| +5520 | A 리세의 셈 | S27, H28, S11, H01, S01 / 6+3+2=11 (리세 셈 그물 +1, 오벨 흩어진 수 +1) | 리세가 네 사람에게 각자 셌던 몫을 한꺼번에 불러 보라고 한다. 부른 수의 합을 오벨이 기억하는 합과 비교한다. 합계만으로는 어긋난 항목을 알 수 없어, 로엠과 두 대표가 확인서의 운반 항목을 하나씩 맞춰 본다. 그 결과 첫날 오후 운반 한 번이 평의회 쪽에 중복되고 새역 쪽에 누락되었다는 정산안을 채택한다. 이것은 당시 장부 대조에 따른 결론이며 실제 운반 원기록까지 완전하게 복원한 것은 아니다. |
| +5520 | F 사이음 세 번째 | S19, H29 / 6+5+1=12 (마이 두 번째 떨림 +1) | 마이가 서로 높이가 다른 두 현을 번갈아 치고, 한 현의 울림을 한 박자 뒤 되살려 비교할 기회를 준다. 하문의 머릿속에 두 음 사이의 새 음높이가 떠오른다. 서로 다른 현의 조합으로 바꿔도 중간 음을 떠올릴 수 있었다. 하문은 그것이 실제로 울린 외부 소리가 아니라 자신이 머릿속에서 조합한 음이라는 것을 스스로 확인한다. |
| +5520 | B 아침 교대 | S18 | 비엔이 출입구 근무를 이어받는다. |
| +5520 | D 장터의 다섯째 날 | H06, H16, H22, H20, S21, S15, S06, S08 | 상인들은 어제 창고 앞 일을 저마다 다르게 전한다. 누라는 손님이 줄까 걱정한다. 셀라는 그림을 펴지만 오늘은 사람 얼굴을 그리지 않는다. |
| +5580 | A 고델의 손 | H35, S23, H10, H01, S01, S26, H34 / 1+2=3 | 아무 이름도 떠오르지 않는다. 고델은 이 문서에서 자신이 직접 받은 서명을 확인하지 못했다고 말한다. 진행자의 판정으로 이번 원본은 고델이 직접 서명을 받은 문서가 아닌 것으로 정했지만, 등장인물이 능력의 무반응만으로 문서의 진위나 다른 수령자를 확정할 수는 없다. |
| +5580 | A 새역 몫 정산 | S01, S11, S26, H28, S27, H01 / 1+4+1=6 (사온 말의 갈피 +1) | 이르안은 마을 돈을 내려면 마을 사람들 동의가 필요하다고 한다. 리세는 그 자리에서 마을을 대신해 동의할 수 없다고 한다. |
| +5580 | A 투암의 품삯 | H35, H36 | 출입 원칙이 정해지자 고델은 투암에게 이틀 치 품삯을 치른다. 투암은 탈 없이 돌아가겠다고 한다. |
| +5640 | 이동 | S11 A→B→X→Z→V | 두 친구에게 소식 |
| +5640 | 이동 | H36 A→B→X→Z→V | 품삯 받고 귀가 |
| +5640 | G 공방과 목재 | H12, S09, S24, H24, H15, H23 | 새 목재가 막히자 장인들은 우회 통로를 쓸 수 있는 폭과 경사를 카넨의 측량으로 다시 적는다. 짐 없는 사람은 우회 통로 끝으로 돌아가라는 안내를 덧붙인다. |
| +5760 | 이동 | H29 F→E | 점심 |
| +5760 | 이동 | S19 F→E | 점심 |
| +5760 | 이동 | S13 A→E | 무릎 보이러 |
| +5760 | V 빈손의 소식 | S11, H11, S25 | 로엠은 원인은 찾았지만 새역 몫은 아직이라고 전한다. 미엘은 다음엔 원인보다 돈을 들고 오라고 웃지도 않고 말한다. |
| +5760 | E 무릎 살피기 | H31, S13 | 에마가 손 떨림을 멈추고 나루엔의 무릎을 살핀다. 덧나지 않았다. 나루엔은 걸을 수 있다. |
| +5760 | E 점심 | S20, H09, H26, S07, H33, H17, H27, H31, S03, S10, H29, S19, S13 | 누에가 점심을 나눈다. 나루엔은 새역 사람들 자리에서 먹지만 투암 이야기는 꺼내지 않는다. |
| +5760 | U 외곽의 보민 | H07 | 보민은 동생 소식을 찾는다. 만남은 아직 관측하지 않았다. |
| +5760 | V 외곽의 두아 | H14 | 두아는 짝의 소식을 찾는다. 만남은 미관측이다. |
| +5880 | 이동 | H01 A→B→W | 오후 창고 출납 |
| +5880 | 이동 | H34 A→B→W | 오후 창고 출납 |
| +5880 | 이동 | S02 A→B→W | 오후 창고 출납 |
| +5880 | 이동 | S01 A→B→W | 오후 창고 출납 |
| +5880 | 이동 | S27 A→B→W | 출납 장부 보기 |
| +5880 | 이동 | S23 A→B→W | 출납 장부 보기 |
| +5880 | 이동 | S06 D→B→W | 맡긴 직물 꺼내기 |
| +5880 | 이동 | S11 V→Z→X→B→A | 전달 마치고 귀환 |
| +5880 | 이동 | H29 E→F | 오후 연습 |
| +5880 | 이동 | S19 E→F | 오후 연습 |
| +5880 | 이동 | S13 E→A | 회의실로 |
| +5880 | W 창고 오후 출납 | H01, H34, S02, S01, S06 | 하렌이 창고를 연다. 출납 때 양측 입회자만 문 안에 든다는 아침 결정대로 메론과 이르안이 입회한다. 모엔은 장부에 적힌 직물을 꺼낸다. |
| +5880 | W 공동 출납 장부 | H01, S02, S27, H34, S01, S23 / 2+5+1=8 (에누 낱장의 다름 +1) | 두 벌 장부는 오늘 출납만 시험으로 적기로 한다. 이어 쓸지는 내일 정한다. |
| +6000 | 이동 | H01 W→B→A | 오후 회의 |
| +6000 | 이동 | H34 W→B→A | 오후 회의 |
| +6000 | 이동 | S02 W→B→A | 오후 회의 |
| +6000 | 이동 | S01 W→B→A | 오후 회의 |
| +6000 | 이동 | S27 W→B→A | 오후 회의 |
| +6000 | 이동 | S23 W→B→A | 오후 회의 |
| +6000 | 이동 | S06 W→B→D | 장터로 |
| +6000 | A 고델과 하렌 | H35, H01 | 고델은 넷째 날 바깥에 사람을 부른 것이 평의회 결정이었는지 하렌에게 묻는다. 하렌은 자기 판단이었다고 인정한다. 고델은 그 말을 평의회에 그대로 전하겠다고 한다. |
| +6000 | A 오후의 회의실 | S01, S26, S23, H28, S11, S27, S02, H34 | 사온이 오늘 바뀐 것을 갈라 적는다. 리세는 마을 물건이 막히지만 않으면 열쇠가 누구 손에 있든 상관없다고 말한다. 메론은 그 말을 듣고 한참 말이 없다. |
| +6120 | environment | 환경 | {"light":"저녁","temperature":"서늘함"} |
| +6120 | 이동 | H18 K→G→A→B | 야간 근무 |
| +6120 | 이동 | S18 B→A→G→K | 교대 후 휴식 |
| +6120 | 이동 | H08 G→A→E | 저녁 식사 |
| +6120 | 이동 | S24 G→A→E | 저녁 식사 |
| +6120 | 이동 | H29 F→E | 저녁 식사 |
| +6120 | 이동 | S19 F→E | 저녁 식사 |
| +6120 | 이동 | S08 D→E | 저녁 식사 |
| +6120 | B 저녁 교대 | H18 | 비르가 밤 근무를 맡는다. 열쇠는 하렌에게 있다. |
| +6120 | A 다섯째 날 회의 마감 | H01, S01, H34, S26, S23, H28, S11 | 사온이 오늘 정한 것과 미룬 것을 갈라 적는다. 새 목재와 영구 권한은 여섯째 날로 넘긴다. |
| +6120 | E 저녁 식사 | S20, H09, H26, S07, H33, H17, H27, H31, S03, S10, H08, S24, H29, S19, S08 | 누에가 저녁을 나눈다. |
| +6120 | E 하문의 노래 | S19, H29 | 하문은 저녁 노래 사이사이에 사이음을 넣는다. 마이만 그 음이 어디서 왔는지 안다. |
| +6300 | environment | 환경 | {"light":"밤","temperature":"찬 밤"} |
| +6300 | 이동 | H01 A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | H02 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | H04 A→E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H06 D→E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H08 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H09 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H10 A→E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H12 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | H15 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | H16 D→B→X→Z→V | 생활권 귀환 |
| +6300 | 이동 | H17 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H20 D→B→X→Z→V | 생활권 귀환 |
| +6300 | 이동 | H22 D→B→X→Z→V | 생활권 귀환 |
| +6300 | 이동 | H23 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | H24 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | H26 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H27 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H28 A→E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H29 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H31 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | H34 A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S01 A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S02 A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S03 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | S04 A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S06 D→B→X→Y→U | 생활권 귀환 |
| +6300 | 이동 | S07 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | S08 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | S09 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S10 E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | S11 A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S14 G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S15 D→B→X→Y→U | 생활권 귀환 |
| +6300 | 이동 | S17 A→E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | S18 K→G→A→E→F→L | 숙소에서 밤 휴식 |
| +6300 | 이동 | S19 E→A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S20 E→A→G→K | 숙소에서 밤 휴식 |
| +6300 | 이동 | S21 D→B→X→Y→U | 생활권 귀환 |
| +6300 | 이동 | S24 E→A→G→K | 숙소에서 밤 휴식 |
| +6300 | B 밤의 출입구 | H18 | 비르가 출입구를 지킨다. 긴급 개방이 필요하면 하렌을 깨우기로 한 약속은 그대로다. |
| +6300 | A 회의실의 밤 | S23, S26, S13, S16, S27, H35 | 에누와 사온은 기록을 보관한다. 바깥에서 온 사람들은 회의실 한쪽에서 잔다. 숙소 두 곳은 거의 찼다. |
| +6600 | 이동 | S18 L→F→E→A→B | 야간 교대 |
| +6600 | 이동 | H18 B→A→G→K | 교대 후 휴식 |
| +6600 | B 야간 교대 | S18 | 비엔이 근무를 이어받는다. 밤사이 보고된 출입 요구는 없다. |
| +6840 | environment | 환경 | {"light":"여섯째 날 새벽","temperature":"서늘한 아침"} |
| +6840 | 이동 | H01 K→G→A | 여섯째 날 회의 준비 |
| +6840 | 이동 | S01 K→G→A | 여섯째 날 회의 준비 |
| +6840 | 이동 | H34 K→G→A | 여섯째 날 회의 준비 |
| +6840 | 이동 | S11 K→G→A | 여섯째 날 회의 준비 |
| +6840 | 이동 | H12 K→G | 아침 작업 준비 |
| +6840 | 이동 | S09 K→G | 아침 작업 준비 |
| +6840 | 이동 | S24 K→G | 아침 작업 준비 |
| +6840 | 이동 | H24 K→G | 아침 작업 준비 |
| +6840 | 이동 | H08 L→F→E→A→G | 아침 작업 준비 |
| +6840 | 이동 | S02 K→G | 아침 작업 준비 |
| +6840 | 이동 | H02 K→G | 아침 작업 준비 |
| +6840 | 이동 | S20 K→G→A→E | 아침 식사 준비 |
| +6840 | 이동 | H09 L→F→E | 아침 식사 준비 |
| +6840 | 이동 | H26 L→F→E | 아침 식사 준비 |
| +6840 | 이동 | S07 L→F→E | 아침 식사 준비 |
| +6840 | 이동 | H29 L→F | 악기 자리로 |
| +6840 | 이동 | S19 K→G→A→E→F | 악기 자리로 |
| +6840 | A 여섯째 날 새벽 | H01, S01, H34, S11, S23, S26 | 양 대표와 기록자들이 다시 모인다. 어제 정한 것과 미룬 것을 그대로 두고 시작한다. 원본 진위와 영구 계약권은 여전히 남아 있다. |
| +6840 | G 공방의 새벽 | H12, S09, S24, H24, H08, S02, H02 | 장인들은 문턱과 우회 통로를 먼저 살피고 각자 일을 준비한다. |
| +6840 | B 새벽 근무 | S18 | 비엔이 새벽 근무를 마무리한다. 밤사이 창고와 출입구에 이상은 보고되지 않았다. |

## 종료 상태

- contract: 진위 미결; 고델 수령 서명 없음
- threshold: 균열 유지, 새벽 재확인; 회피 안내
- slab: 큰 돌판 운반 완료
- work: 지지 설치 불성립
- wage: 부담 갈등 지속
- passage: 기존 통행 유지
- echo: 두 번째 울림의 자기 발견
- pay: 운반 몫 일부 지급
- lease: 한 공방 임시 허가; 사용 시간 기록, 사용료 소급 예정
- voice: 오늘만 의견 청취
- meeting: 여섯째 날 아침 개회 대기; 새 목재·영구 권한 미결
- receipt: 공통 몫 확인서만 작성
- repair: 당일 안전 수선 공동 부담
- workshop: 느슨한 자재 정리 완료; 사용료 미결
- weather: 찬바람 시작
- shelter: 기존 공방 공간 공동 사용
- note: 각자 책임분 별도 확인서
- warehouse: 다섯째 날 오후 출납
- door: 출납 때 양측 입회자만 문 안 출입
- wood: 목재 인도·값 지급 완료
- key: 하렌이 기존 권한으로 보관
- cloth: 모엔에게 반환 완료
- timbers: 가공 목재 보관
- repair_marker: 등불 가까이 설치 완료
- inventory: 이번 한 차례 입회
- govern: 공동 입회 이행; 공용 공구 관리 및 영구 권한 미결
- lodging: L·K 공동 숙소 각각 18자리
- stock: 두 벌 장부 하루 시험
- night: 다섯째 날 찬 밤
- nightwatch: 비르·비엔 교대 근무
- laborpay: 평의회 책임분 지급; 차액 원인 확인, 새역 몫 미결
- labor_intent: 다른 일거리 탐색
- private_fund: 타렌 개인 사업 자금, 공동역 회계와 분리
- private_tools: 타렌 개인 수레·완충 천, 시라 개인 목공 도구
- contract_book: 첫 개인 계약: 잔금 절반 합의로 종결
- new_job: 잔금 절반 지급으로 종결
- tool_use: 셋째 날 대여 불허
- glass: 공방 도착, 포장 일부 손상
- frame: 개인 작업틀 설치 완료
- book_permission: 자발적 개인 계약만 허용, 공동 게시 불허
- registry: 미엘·티온·레온의 자발적 일거리 희망 기록; 능력 비공개
- clamp: 이상 없음
- loan: 반환 완료; 점검 기록 이상 없음
- glass_contents: 두 장 손상, 잔금 책임 논의
- repair_funds: 새 목재 미승인(넷째 날)
- loan_policy: 대여 중지 유지; 관리 명의 문제와 연결
- threshold_plan: 보관 목재 부적합; 새 목재 필요(새 지출 미승인)
- refit_go: 보류
- between_note: 하문 스스로 확인; 첫불
- tension: 몸싸움 뒤 출입 원칙 합의; 바깥 사람은 참관만
- outside: 양측이 바깥에 사람을 부름
- wood_new: 미주문
- wage_carry: 없음
- origin_check: 고델 확인 완료
- gap_line: 확인
- tuam: 품삯 받고 귀가
- council: 고델이 하렌 단독 판단 확인; 평의회 보고 예정

63명 추적, 역 내부 41명, 외부 22명, 발견 107개(기존 60명 101개: 하문 첫불, 새 3명 6개). 사망·새 부상·새 몸싸움 없음. 나루엔의 찰과상은 회복 중이다. 투암은 품삯을 받고 돌아갔다. 고델은 원본 서명을 직접 받은 적이 없어 진위는 그대로다. 새 목재 지출, 첫날 일당의 새역 몫, 공용 공구 관리 명의, 원본 계약 진위, 영구 권한은 미결이다.

## 전원 장부

| ID | 이름 | 구역 | 발견 | 상태 | 활동 | 추적 사실 |
| --- | --- | --- | ---: | --- | --- | --- |
| H01 | 하렌 | A | 2 | 정상 | 여섯째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, room_question, issuer_dispute, note_split, key_request, door_pending, wood_approved, inventory_once, fix_no, next_joint, key_leave_request, key_haren, tools_unassigned, paid_none, tool_request, private_released, tool_yes, book_partial, loan_record, clamp_ok, loan_hold, agenda3, loan_denied, refit_report, stock_out3, ware_escalate, paid_none2, lease_log, outside_call, wood_no, wage_half, reports4, stock_out4, first_clash, outsiders_heard, day4_close, calm_rule, origin_ok, gap_line, sig_none, sshare_no, stock_out5, ledger_trial, haren_alone, day5_close |
| H02 | 세밀 | G | 1 | 정상 | 공방의 새벽 | crack, lease_request, lease_partial, cold_warning, room_question, clamp_ok |
| H03 | 오란 | V | 3 | 정상 | 옛길 생활권에 닿은 말 | interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question, news_call |
| H04 | 나엘 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, copies, pay_yes, cold_warning, agenda3, gap_partial, day3_close |
| H05 | 리온 | V | 2 | 정상 | 귀가 생활권 도착 | price, interim, market_voice, cold_warning, wood_offer, wood_quote, wood_transfer, wood_received |
| H06 | 에란 | L | 2 | 정상 | 숙소에서 밤 휴식 | metaH07, cold_warning, workers_return, metaH11, new_job, private_released, job_partial, old_debt_distinct, book_partial, glass_damage, private_result_known, loan_hold, market3, registry_leon, glass_half, market4, market5 |
| H07 | 보민 | U | 2 | 정상 | 외곽의 보민 | interim, wage_open, cold_now |
| H08 | 타렌 | G | 3 | 정상 | 공방의 새벽 | interim, wage_open, lease_request, lease_partial, cold_warning, room_question, key_request, door_pending, wood_offer, new_job, private_released, job_partial, book_partial, glass_damage, glass_half |
| H09 | 소린 | E | 1 | 정상 | 아침 식사 준비 | cold_warning |
| H10 | 헤움 | L | 2 | 정상 | 숙소에서 밤 휴식 | interim, copies, crack, pay_yes, receipt_partial, cold_warning, issuer_dispute, note_split, workers_return, agenda3, gap_partial, day3_close, origin_ok, sig_none |
| H11 | 미엘 | V | 2 | 정상 | 빈손의 소식 | interim, wage_open, fund_dispute, pay_request, pay_yes, workers_return, paid_none, new_job, private_released, job_partial, old_debt_distinct, book_partial, glass_damage, private_result_known, wage_news, paid_none2, glass_half, paid_half, wage_news3 |
| H12 | 나빈 | G | 3 | 정상 | 공방의 새벽 | crack, interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, repair_scope, wood_received, fix_no, refit_wood |
| H13 | 에목 | V | 1 | 정상 | 귀가 생활권 도착 | interim, cold_warning |
| H14 | 두아 | V | 0 | 정상 | 외곽의 두아 | cold_warning |
| H15 | 라온 | K | 2 | 정상 | 숙소에서 밤 휴식 | crack, lease_partial, cold_warning, repair_scope, wood_received, fix_no, refit_wood |
| H16 | 여온 | V | 1 | 정상 | 생활권 귀환 | interim, price, wage_open, fund_dispute, market_voice, cold_warning, door_pending, book_partial, market3, market4, market5 |
| H17 | 다린 | L | 2 | 정상 | 숙소에서 밤 휴식 | cold_now |
| H18 | 비르 | K | 3 | 정상 | 교대 후 휴식 | interim, avoid_threshold, cold_warning, arrive_seen |
| H19 | 아민 | V | 1 | 정상 | 생활권 귀환 | interim, avoid_threshold, cold_warning, cold_now, room_question, door_pending, inventory_request, inventory_once, next_joint, clamp_ok, news_call, reports4 |
| H20 | 레하 | V | 2 | 정상 | 생활권 귀환 | interim, cold_warning, market3, market4, market5 |
| H21 | 호란 | V | 1 | 정상 | 생활권 도착 | interim, cold_warning |
| H22 | 누라 | V | 1 | 정상 | 생활권 귀환 | interim, cold_warning, market3, market4, market5 |
| H23 | 카넨 | K | 3 | 정상 | 숙소에서 밤 휴식 | crack, fund_dispute, lease_partial, cold_warning, refit_wood |
| H24 | 시라 | G | 2 | 정상 | 공방의 새벽 | crack, lease_partial, cold_warning, repair_scope, wood_received, fix_no, clamp_ok, refit_wood |
| H25 | 아로 | V | 1 | 정상 | 귀가 생활권 도착 | interim, wage_open, fund_dispute, distinct_demands, avoid_threshold, repair_yes, cold_warning, door_pending, inventory_request, inventory_once, next_joint, key_checked, key_leave_request, key_haren |
| H26 | 페린 | E | 1 | 정상 | 아침 식사 준비 | cold_warning |
| H27 | 헤라 | L | 2 | 정상 | 숙소에서 밤 휴식 | interim, market_voice, cold_warning |
| H28 | 오벨 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, cross_demands, receipt_partial, repair_yes, cold_warning, issuer_dispute, note_split, wood_approved, wood_received, fix_no, key_leave_request, workers_return, paid_none, agenda3, gap_partial, refit_report, ware_escalate, paid_none2, lease_log, day3_close, wood_no, wage_half, reports4, day4_close, gap_line, sshare_no, rise_view, day5_close |
| H29 | 마이 | F | 1 | 정상 | 악기 자리로 | echo, self_echo, cold_now, between_sign, between_found |
| H30 | 라빈 | V | 1 | 정상 | 옛길 생활권에 닿은 말 | interim, wage_open, fund_dispute, repair_yes, cold_now, room_question, news_call |
| H31 | 에마 | L | 3 | 정상 | 숙소에서 밤 휴식 | cold_warning, clash_treated |
| H32 | 타움 | V | 2 | 정상 | 귀가 생활권 도착 | interim, wage_open, repair_yes, cold_now |
| H33 | 오디 | E | 1 | 정상 | 저녁 식사 | cold_warning |
| H34 | 바엘 | A | 1 | 정상 | 여섯째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, issuer_dispute, note_split, wood_approved, inventory_once, fix_no, next_joint, key_checked, key_leave_request, key_haren, tools_unassigned, paid_none, tool_request, private_released, tool_yes, book_partial, loan_record, clamp_ok, loan_hold, agenda3, loan_denied, stock_out3, ware_escalate, paid_none2, lease_log, outside_call, wood_no, wage_half, reports4, stock_out4, first_clash, outsiders_heard, day4_close, calm_rule, origin_ok, sig_none, stock_out5, ledger_trial, rise_view, day5_close |
| S01 | 이르안 | A | 2 | 정상 | 여섯째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, room_question, issuer_dispute, note_split, key_request, door_pending, wood_approved, inventory_once, fix_no, next_joint, key_leave_request, key_haren, tools_unassigned, paid_none, tool_request, tool_yes, book_partial, loan_record, clamp_ok, loan_hold, agenda3, loan_denied, refit_report, ware_escalate, paid_none2, lease_log, day3_close, outside_call, wood_no, wage_half, reports4, stock_out4, first_clash, outsiders_heard, day4_close, calm_rule, origin_ok, gap_line, sig_none, sshare_no, stock_out5, ledger_trial, rise_view, day5_close |
| S02 | 메론 | G | 3 | 정상 | 공방의 새벽 | interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question, key_request, door_pending, inventory_request, inventory_once, next_joint, key_haren, tools_unassigned, tool_request, private_released, tool_yes, loan_record, clamp_ok, loan_hold, loan_denied, stock_out3, ware_escalate, outside_call, reports4, stock_out4, first_clash, outsiders_heard, calm_rule, stock_out5, ledger_trial, rise_view |
| S03 | 네아 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, cold_warning |
| S04 | 가온 | K | 2 | 정상 | 숙소에서 밤 휴식 | interim, wage_open, fund_dispute, market_voice, distinct_demands, cross_demands, voice_partial, repair_request, repair_yes, cold_warning, door_pending, next_joint, book_partial, agenda3, ware_escalate, day3_close, outside_call, calm_rule |
| S05 | 데린 | U | 1 | 정상 | 가축 생활권 | — |
| S06 | 모엔 | U | 2 | 정상 | 생활권 귀환 | interim, market_voice, cold_warning, inventory_request, market3, stock_out3, market4, stock_out4, market5, stock_out5 |
| S07 | 파린 | E | 1 | 정상 | 아침 식사 준비 | cold_warning |
| S08 | 셀라 | L | 3 | 정상 | 숙소에서 밤 휴식 | cold_now, market3, market4, market5 |
| S09 | 이벤 | G | 2 | 정상 | 공방의 새벽 | crack, interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, repair_scope, wood_received, fix_no, refit_wood |
| S10 | 사엘린 | L | 1 | 정상 | 숙소에서 밤 휴식 | cold_warning |
| S11 | 로엠 | A | 2 | 정상 | 여섯째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, distinct_demands, cross_demands, voice_partial, avoid_threshold, receipt_partial, repair_request, repair_yes, cold_now, note_split, door_pending, wood_offer, repair_scope, wood_quote, wood_approved, wood_transfer, wood_received, fix_no, next_joint, key_haren, workers_return, paid_none, tool_request, tool_yes, old_debt_distinct, book_partial, private_result_known, loan_hold, agenda3, loan_denied, gap_partial, refit_report, msg_wage, ware_escalate, paid_none2, day3_close, outside_call, wood_no, wage_half, paid_half, reports4, day4_close, gap_line, sshare_no, wage_news3, rise_view, day5_close |
| S12 | 노빈 | U | 2 | 정상 | 가축 생활권 | — |
| S13 | 나루엔 | A | 1 | 찰과상 회복 중 | 회의실의 밤 | interim, wage_open, fund_dispute, repair_yes, cold_now, news_call, arrive_seen, first_clash, clash_treated, calm_rule |
| S14 | 오엘 | K | 3 | 정상 | 숙소에서 밤 휴식 | crack, lease_request, lease_partial, cold_warning, room_question, lease_log |
| S15 | 베아 | U | 1 | 정상 | 생활권 귀환 | interim, price, market_voice, cold_warning, door_pending, market3, market4, market5 |
| S16 | 이마르 | A | 2 | 정상 | 회의실의 밤 | interim, cold_warning, news_call, arrive_seen, first_clash, outsiders_heard, calm_rule |
| S17 | 루멜 | L | 1 | 정상 | 숙소에서 밤 휴식 | interim, cold_warning, workers_return, msg_wage, wage_news, news_call, reports4 |
| S18 | 비엔 | B | 1 | 정상 | 새벽 근무 | interim, wage_open, fund_dispute, distinct_demands, avoid_threshold, repair_yes, cold_warning, door_pending, inventory_request, inventory_once, next_joint, key_checked, key_haren, tools_unassigned, private_released, loan_record, clamp_ok, stock_out3 |
| S19 | 하문 | F | 1 | 정상 | 악기 자리로 | echo, witness_echo, cold_now, between_sign, between_found |
| S20 | 누에 | E | 2 | 정상 | 아침 식사 준비 | cold_warning |
| S21 | 레온 | U | 1 | 정상 | 생활권 귀환 | interim, market_voice, cold_warning, door_pending, book_partial, market3, registry_leon, market4, market5 |
| S22 | 하엘 | U | 1 | 정상 | 새역 생활권에 닿은 말 | interim, cold_warning, news_call |
| S23 | 에누 | A | 3 | 정상 | 여섯째 날 새벽 | interim, copies, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, cold_warning, issuer_dispute, note_split, inventory_once, next_joint, agenda3, gap_partial, ware_escalate, lease_log, day3_close, outside_call, wage_half, reports4, outsiders_heard, day4_close, calm_rule, origin_ok, sig_none, ledger_trial, rise_view, day5_close |
| S24 | 마론 | G | 2 | 정상 | 공방의 새벽 | interim, crack, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question, repair_scope, wood_received, fix_no, refit_wood, refit_report, wood_no |
| S25 | 티온 | V | 1 | 정상 | 빈손의 소식 | interim, wage_open, fund_dispute, pay_request, pay_yes, workers_return, paid_none, new_job, private_released, job_partial, old_debt_distinct, book_partial, glass_damage, private_result_known, wage_news, paid_none2, glass_half, paid_half, wage_news3 |
| S26 | 사온 | A | 2 | 정상 | 여섯째 날 새벽 | interim, copies, wage_open, fund_dispute, pay_yes, lease_partial, cross_demands, voice_partial, repair_request, repair_yes, cold_warning, issuer_dispute, note_split, inventory_once, fix_no, next_joint, key_leave_request, key_haren, tools_unassigned, tool_request, tool_yes, book_partial, loan_hold, agenda3, loan_denied, ware_escalate, lease_log, day3_close, outside_call, wood_no, reports4, outsiders_heard, day4_close, calm_rule, origin_ok, sig_none, sshare_no, rise_view, day5_close |
| S27 | 리세 | A | 3 | 정상 | 회의실의 밤 | summoned_village, news_call, arrive_seen, first_clash, outsiders_heard, calm_rule, gap_line, sshare_no, ledger_trial, rise_view |
| H35 | 고델 | A | 2 | 정상 | 회의실의 밤 | summoned_council, news_call, arrive_seen, first_clash, outsiders_heard, calm_rule, origin_ok, sig_none, tuam_paid, haren_alone |
| H36 | 투암 | V | 1 | 정상 | 품삯 받고 귀가 | summoned_council, news_call, arrive_seen, first_clash, outsiders_heard, calm_rule, tuam_paid |


## 검토에 따른 장면 정정

[열째 날 운영 검토](./double-ridge-review-01.md)에 따라 +5520분의 합계와 항목 대조, 음높이 발견, +5580분 고델의 관측과 진행자 설정을 구별했다. 장부 항목 대조는 당시 결론에 필요한 최소 편집 가안이며, 실제 원기록의 완전한 증명이나 새로운 마법 능력을 추가한 것은 아니다. 최초 실행 선언과 난수·종료 상태는 보존한다.

=== END ===

=== MANIFEST double-ridge-s12 ===
{"related+":["double-ridge-review-01"],"last_enriched_on":"2026-12-19"}
=== END ===

=== APPEND wiki/double-ridge-s00.md ===

## 열째 날 운영 검토

[검토 및 개작](./double-ridge-review-01.md)에서 S10~S16의 실행 재현성과 실제 장면을 확인했다. 열째 날 오전 6시의 판정과 상태는 유지하며 [최신 재개 장부](./double-ridge-resume.md)의 개작 함수로 이어간다.
=== END ===

=== MANIFEST double-ridge-s00 ===
{"related+":["double-ridge-review-01"],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE editorial/ingestions/ing-20261219-double-ridge-review-01.json ===
{
  "id": "ing-20261219-double-ridge-review-01",
  "processed_on": "2026-12-19",
  "coverage": "visible-complete",
  "withheld_count": 0,
  "items": [
    {
      "id": "k01",
      "kind": "fact",
      "title": "셋째 날부터 열째 날까지 재현 검증과 작용 정정",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-review-01",
          "section": "실제 검증"
        },
        {
          "doc_id": "double-ridge-review-01",
          "section": "실제 장면의 정정"
        }
      ]
    },
    {
      "id": "k02",
      "kind": "concept",
      "title": "생활·현안 점검과 사이, 보정 근거를 반영한 개작",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-review-01",
          "section": "실행 구조의 개작"
        },
        {
          "doc_id": "double-ridge-resume",
          "section": "열째 날 개작 — 우선 적용"
        }
      ]
    }
  ]
}
=== END ===
