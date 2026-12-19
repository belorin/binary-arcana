---
message: story: 두등 시간 누적 계산 원형과 24분 진행
---

=== FILE wiki/double-ridge-s02.md ===
# 두등 공동역 분쟁 — 정오 8분부터 24분

> **제2회 역사 시뮬레이션 진행 기록 · 정본 미채택.** [첫 여섯 분](./double-ridge-s01.md)의 종료 상태에서 아홉 틱을 실행했다. [60인 능력 장부](./double-ridge-roster.md)는 그대로 유지했다.

## 계산과 서술의 분리

행동과 인물의 동기는 서술자가 먼저 선언하고, 코드는 시간·통로 연결·이동·공간 일치·필요 지식·발견한 능력에 대한 접근·주사위·결과 분기·발견 상태·인원 합계를 검사 및 갱신한다. 각 판정의 가능한 결과는 실행 전에 선언한다. 미발견 능력은 그 작용에 맞는 경험이 있을 때만 시도한다. 새로운 행위가 없는 인물은 직전 상태를 유지한다. 같은 구역이라는 조건 외에 세부 거리, 시야와 실제 행위의 타당성은 서술 판단이다. 이 단계는 독립 AI나 물리 엔진으로 인물의 행동을 자동 결정하지 않는다.

## 시간별 인원과 발견 수

| 시점(분) | A | B | C | D | E | F | G | 발견 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| +8 | 8 | 7 | 13 | 11 | 7 | 5 | 9 | 99 |
| +10 | 7 | 10 | 12 | 10 | 7 | 5 | 9 | 99 |
| +12 | 8 | 8 | 13 | 11 | 6 | 5 | 9 | 99 |
| +14 | 8 | 9 | 13 | 11 | 6 | 5 | 8 | 99 |
| +16 | 10 | 8 | 11 | 11 | 6 | 5 | 9 | 99 |
| +18 | 8 | 9 | 12 | 12 | 5 | 6 | 8 | 99 |
| +20 | 9 | 6 | 13 | 13 | 6 | 5 | 8 | 100 |
| +22 | 8 | 5 | 13 | 15 | 7 | 4 | 8 | 100 |
| +24 | 8 | 6 | 12 | 14 | 8 | 4 | 8 | 100 |

## 사건과 판정의 실행 기록

| 시점(분) | 장소·사건 | 행동자·판정 | 결과 |
| --- | --- | --- | --- |
| +8 | 이동 | H19 B→C | 임시 합의 전달 |
| +8 | 이동 | S17 B→D | 임시 합의 전달 |
| +8 | 이동 | H10 A→G | 옛 기록 탐색 |
| +8 | 이동 | H33 F→E | 빈 접시 반환 |
| +8 | C 통행 합의 전달 | H19 | 새 이용료 보류와 기존 통행을 작업장에 전달. |
| +8 | D 장터 전언 | S17 | 장터에 같은 합의를 전달. |
| +8 | A 추가 비용 질문 | H01, H28, S01, S11, S26 | 로엠이 추가 수선 임금을 묻는다. 양 대표는 새 지출이 승인되지 않았음을 확인한다. |
| +8 | G 균열과 치수 보고 | H23 | 공방 장인들에게 문턱의 상태를 전한다. |
| +10 | 이동 | S11 A→B | 임금 문제 전달 |
| +10 | 이동 | H19 C→B | 복귀 |
| +10 | 이동 | S17 D→B | 복귀 |
| +10 | C 문턱 관찰 | H12, S09, S24 | 균열은 있으나 분리되지 않았다. 나빈은 접속을 시도하지 않는다. |
| +10 | C 작은 돌 운반 | H03, H11, H30 | 오란이 작은 돌덩이의 무게를 낮추고 미엘이 짐의 압력을 분산한다. 라빈이 자신이 민 수레를 감속시킨다. 평범한 운반 작업 완료. |
| +10 | B 비용 전언 | S11 | 새 작업 비용은 미합의지만 통행은 막지 말자고 설명. |
| +10 | F 악기 휴식 | H29, S19 | 마이와 하문이 빵을 먹고 악기 이야기를 나눈다. 능력 시도 없음. |
| +12 | 이동 | S11 B→C | 작업자에게 비용 전달 |
| +12 | 이동 | H31 E→A | 회의실에 필요한 것이 있는지 확인 |
| +12 | 이동 | S15 B→D | 장사 복귀 |
| +12 | C 작업자 비용 전언 | S11 | 추가 작업 비용만 미승인이라고 전달한다. |
| +12 | C 노동자 협의 | H11, S25, S13, S11 · 1+5=6 | 공통 결정 없이 각자의 일을 계속한다. |
| +12 | F 울림 재시도 1 | H29 · 3+2=5 | 한 번의 울림만 난다. |
| +14 | 이동 | S11 C→B | 대표에게 의견 전달하러 이동 |
| +14 | 이동 | H10 G→A | 공방에 사본이 없다고 보고 |
| +14 | 이동 | S04 B→C | 운반 상황 관찰 |
| +14 | 이동 | H31 A→B | 회의실에서 나옴 |
| +14 | C 큰 돌판 운반 | S02, S13, H03 | 작업자들이 비킨 뒤 메론은 독립된 돌판을 열 걸음 수평 이동한다. 기존 운반이 끝난다. 문턱과 시설은 그대로다. |
| +14 | C 운반 관찰 | S04 | 가온은 양편 사람이 함께 일하는 모습을 본다. 함께 일할지 묻지만 끌림은 쓰지 않는다. |
| +14 | B 경비에게 비용 문제 | S11 | 추가 비용 문제와 통행 문제를 구별해 설명한다. |
| +14 | A 원본 재대조 | H10, H04, S23 | 원본의 일부는 다시 확인되지만 진위를 확정할 새 근거는 없다. |
| +16 | 이동 | S11 B→A | 대표에게 작업자 의견 전달 |
| +16 | 이동 | S04 C→B | 앞마당 복귀 |
| +16 | 이동 | H31 B→A | 부엌으로 돌아가는 경유지 |
| +16 | 이동 | H07 C→G | 짐승 문제 상의 |
| +16 | A 비용 상황 보고 | S11 | 추가 수선의 비용 부담 문제가 남아 있음을 알린다. |
| +16 | A 비용 분담 협상 | H01, S01, H28, H34, S11, S26 · 1+2=3 | 양측이 상대에게 선지급을 요구한다. 안전 수선 필요 자체는 부정하지 않는다. |
| +16 | F 조용한 쉼터 | H29, S19, S08 | 셀라는 그림을 그리고 두 사람은 쉬면서 음악 이야기를 한다. 메타 능력 사용 없음. |
| +18 | 이동 | H23 G→C | 문턱 치수 전달 |
| +18 | 이동 | S11 A→B | 협상 결과 전달 |
| +18 | 이동 | S07 E→F | 물 나눔 |
| +18 | 이동 | H33 E→D | 식량점 일 |
| +18 | 이동 | H31 A→E | 부엌 복귀 |
| +18 | B 비용 전언 2 | S11 | 부담 갈등 지속라는 결과를 그대로 전한다. |
| +18 | C 수선 범위 조사 | H23, H12, S09, S24 | 치수와 균열 정보로 교체나 지지의 범위를 논의한다. 견적은 아직 미확정. |
| +20 | 이동 | S11 B→C | 협상 결과를 작업자에게 전달 |
| +20 | 이동 | H19 B→A | 앞마당 보고 |
| +20 | 이동 | S17 B→D | 장터 심부름 |
| +20 | 이동 | S07 F→E | 물지게 반환 |
| +20 | C 작업장 협상 결과 2 | S11 | 부담 갈등 지속라는 결과를 작업자에게 그대로 전달. |
| +20 | F 울림 재시도 2 | H29 · 6+6=12 | 현을 한 번 튕긴 뒤 같은 음이 다시 난다. 앞선 경험과 비교하며 자기 힘이라는 점을 깨닫는다. 작용 전체의 이해는 아직 아니다. |
| +22 | 이동 | H16 B→D | 교역 안내 재개 |
| +22 | 이동 | S21 B→D | 지도 판매 재개 |
| +22 | 이동 | H19 A→B | 회의실에서 복귀 |
| +22 | 이동 | H14 F→E | 음식을 받으러 감 |
| +22 | C 미합의 수선 | H12, S09, H11, S25 | 장인은 균열 기록을 계속하지만 일꾼들은 추가 수선을 기다린다. |
| +22 | D 장터 일상 | H05, S15, H16, S21 | 베아는 바뀐 가격으로 살지 결정하고 나머지는 각자의 거래를 이어간다. |
| +24 | 이동 | S11 C→B | 수선 진행 전달하러 감 |
| +24 | 이동 | H33 D→E | 식량 가지러 복귀 |
| +24 | A 원본 검토 지속 | H01, H04, H10, H28, H34, S01, S23, S26 | 계약 진위와 영구 소유권은 미결. 임시 통행 합의는 유효하다. |
| +24 | B 경비의 상태 | H25, S18 | 양측 경비는 통행을 유지하며 아직 물리적 충돌을 일으키지 않았다. |

조건이 맞지 않아 실행하지 않은 분기는 사건에서 제외했다. 판정은 실행 환경의 실제 2d6 난수다. 최초의 이동 검사 실패는 실행 전 계획을 고치는 과정에서 발견했으며, 첫 여섯 분 이후의 사건으로 반영하지 않았다.

## 종료 상태

- contract: 진위 미결
- threshold: 균열 유지, 직접 수선 보류
- slab: 큰 돌판 운반 완료
- work: 추가 수선 보류
- wage: 부담 갈등 지속
- passage: 기존 통행 유지
- echo: 두 번째 울림의 자기 발견

참가자 60명, 발견 100개, 사망·부상·이탈 0명. 이동 33회. 물리적 전쟁은 아직 발생하지 않았다. 소유권, 비용, 통행은 서로 다른 협상 문제다. 다음 시점은 S12(+24분)이며 원본 진위나 수선의 결론을 미리 결정하지 않는다.

## 전원 장부

| ID | 이름 | 구역 | 발견 수 | 신체 | 마지막 명시 활동 | 추적 정보 |
| --- | --- | --- | ---: | --- | --- | --- |
| H01 | 하렌 | A | 2 | 정상 | 원본 검토 지속 | interim, copies, wage_open, fund_dispute |
| H02 | 세밀 | G | 1 | 정상 | 공방 | crack |
| H03 | 오란 | C | 3 | 정상 | 큰 돌판 운반 | interim, wage_open, fund_dispute |
| H04 | 나엘 | A | 1 | 정상 | 원본 검토 지속 | interim, copies |
| H05 | 리온 | D | 2 | 정상 | 장터 일상 | price, interim |
| H06 | 에란 | G | 2 | 정상 | 공방 | metaH07 |
| H07 | 보민 | G | 2 | 정상 | 짐승 문제 상의 | interim, wage_open |
| H08 | 타렌 | C | 3 | 정상 | 운반·수선 | interim, wage_open |
| H09 | 소린 | E | 1 | 정상 | 식사 | — |
| H10 | 헤움 | A | 2 | 정상 | 원본 검토 지속 | interim, copies, crack |
| H11 | 미엘 | C | 2 | 정상 | 미합의 수선 | interim, wage_open, fund_dispute |
| H12 | 나빈 | C | 3 | 정상 | 미합의 수선 | crack, interim, wage_open, fund_dispute |
| H13 | 에목 | D | 1 | 정상 | 거래 | interim |
| H14 | 두아 | E | 0 | 정상 | 음식을 받으러 감 | — |
| H15 | 라온 | G | 2 | 정상 | 공방 | crack |
| H16 | 여온 | D | 1 | 정상 | 장터 일상 | interim, price, wage_open, fund_dispute |
| H17 | 다린 | F | 2 | 정상 | 휴식 | — |
| H18 | 비르 | B | 3 | 정상 | 대기 | interim |
| H19 | 아민 | B | 1 | 정상 | 회의실에서 복귀 | interim |
| H20 | 레하 | D | 2 | 정상 | 거래 | interim |
| H21 | 호란 | D | 1 | 정상 | 거래 | interim |
| H22 | 누라 | D | 1 | 정상 | 거래 | interim |
| H23 | 카넨 | C | 3 | 정상 | 수선 범위 조사 | crack, fund_dispute |
| H24 | 시라 | G | 2 | 정상 | 공방 | crack |
| H25 | 아로 | B | 1 | 정상 | 경비의 상태 | interim, wage_open, fund_dispute |
| H26 | 페린 | E | 1 | 정상 | 식사 | — |
| H27 | 헤라 | D | 2 | 정상 | 거래 | interim |
| H28 | 오벨 | A | 1 | 정상 | 원본 검토 지속 | interim, copies, wage_open, fund_dispute |
| H29 | 마이 | F | 1 | 정상 | 울림 재시도 2 | echo, self_echo |
| H30 | 라빈 | C | 1 | 정상 | 작은 돌 운반 | interim, wage_open, fund_dispute |
| H31 | 에마 | E | 3 | 정상 | 부엌 복귀 | — |
| H32 | 타움 | C | 2 | 정상 | 운반·수선 | interim, wage_open |
| H33 | 오디 | E | 1 | 정상 | 식량 가지러 복귀 | — |
| H34 | 바엘 | A | 1 | 정상 | 원본 검토 지속 | interim, copies, wage_open, fund_dispute |
| S01 | 이르안 | A | 2 | 정상 | 원본 검토 지속 | interim, copies, wage_open, fund_dispute |
| S02 | 메론 | C | 3 | 정상 | 큰 돌판 운반 | interim, wage_open, fund_dispute |
| S03 | 네아 | D | 1 | 정상 | 거래 | interim |
| S04 | 가온 | B | 2 | 정상 | 앞마당 복귀 | interim, wage_open, fund_dispute |
| S05 | 데린 | G | 1 | 정상 | 공방 | — |
| S06 | 모엔 | D | 2 | 정상 | 거래 | interim |
| S07 | 파린 | E | 1 | 정상 | 물지게 반환 | — |
| S08 | 셀라 | F | 3 | 정상 | 조용한 쉼터 | — |
| S09 | 이벤 | C | 2 | 정상 | 미합의 수선 | crack, interim, wage_open, fund_dispute |
| S10 | 사엘린 | E | 1 | 정상 | 식사 | — |
| S11 | 로엠 | B | 2 | 정상 | 수선 진행 전달하러 감 | interim, copies, wage_open, fund_dispute |
| S12 | 노빈 | G | 2 | 정상 | 공방 | — |
| S13 | 나루엔 | C | 1 | 정상 | 큰 돌판 운반 | interim, wage_open, fund_dispute |
| S14 | 오엘 | G | 3 | 정상 | 공방 | crack |
| S15 | 베아 | D | 1 | 정상 | 장터 일상 | interim, price |
| S16 | 이마르 | D | 2 | 정상 | 거래 | interim |
| S17 | 루멜 | D | 1 | 정상 | 장터 심부름 | interim |
| S18 | 비엔 | B | 1 | 정상 | 경비의 상태 | interim, wage_open, fund_dispute |
| S19 | 하문 | F | 0 | 정상 | 조용한 쉼터 | echo, witness_echo |
| S20 | 누에 | E | 2 | 정상 | 식사 | — |
| S21 | 레온 | D | 1 | 정상 | 장터 일상 | interim |
| S22 | 하엘 | D | 1 | 정상 | 거래 | interim |
| S23 | 에누 | A | 3 | 정상 | 원본 검토 지속 | interim, copies |
| S24 | 마론 | C | 2 | 정상 | 수선 범위 조사 | interim, crack, wage_open, fund_dispute |
| S25 | 티온 | C | 1 | 정상 | 미합의 수선 | interim, wage_open, fund_dispute |
| S26 | 사온 | A | 2 | 정상 | 원본 검토 지속 | interim, copies, wage_open, fund_dispute |

interim=임시 통행 합의, copies=사본 차이, crack=균열, price=개별 가격 차이, echo=첫 울림, metaH07=에란 개인의 보민 능력 지식, wage_open=추가 비용 문제, pause=노동자 의견, funded=공동 부담, estimate=견적 요청, fund_dispute=비용 합의 실패, echo_repeat·echo_weak=재발현 경험, self_echo=자기 발견, witness_echo=목격. 이 목록은 인물의 지식 전부가 아니다. [계산 장부](./double-ridge-engine.md)에 실행 함수와 마지막 상태를 저장한다.
=== END ===

=== MANIFEST double-ridge-s02 ===
{"category":"롤플레잉","status":"진행 중 · S04~S12 · 정본 미채택","summary":"60인의 정오 8~24분 공간·행동·수선 비용 문제 및 자동 판정 기록.","tags":["두등","시뮬레이션","시간","공간"],"related":["double-ridge-s00","double-ridge-s01","double-ridge-roster","double-ridge-engine"],"aliases":[],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE wiki/double-ridge-engine.md ===
# 두등 공동역 분쟁 — 시간 누적 계산 장부

> **진행자용 실행 원형.** [진행 기록](./double-ridge-s02.md)의 실제 실행 함수와 상태. 위키 자체가 이 코드를 자동 실행하지 않는다. 명부의 실제 능력 작용은 [60인 능력 장부](./double-ridge-roster.md)를 따른다.

## 실행 함수

입력은 이전 상태, ID를 키로 가진 명부, 시간별 선언 배열, 선택적 난수 함수다. 입력 상태를 변경하므로 재실행하려면 복사본을 사용한다. 판정 결과 분기는 선언 후 실행한다. 같은 구역의 명시된 수신자에게만 지식이 추가된다. 좌표·정밀 물리·능력의 의미·개인의 선택은 별도 서술 판단이며 이 함수는 그것을 대체하지 않는다.

```javascript
function advance(state,roster,plan,rng=Math.random){
 const edges=new Set(["AB","AE","AG","BC","BD","CG","DE","EF"]),events=[],counts=[],P=state.people;
 const check=(v,msg)=>{if(!v)throw Error(msg)};
 for(const tick of plan){
  check(tick.t===state.minute+2,"time");
  const moved=new Set();
  for(const [id,to,why] of tick.m||[]){let p=P[id];check(p&&!moved.has(id)&&edges.has([p.zone,to].sort().join("")),"move "+id+" "+p?.zone+"→"+to);events.push({t:tick.t,kind:"move",id,from:p.zone,to,text:why});p.zone=to;p.activity=why;moved.add(id)}
  for(const a of tick.a||[]){
   const actors=a.p.split(" "),recipients=a.r?a.r.split(" "):[],all=[...new Set([...actors,...recipients])];
   check(all.every(id=>P[id]?.zone===a.z),"locality "+a.id+" "+all.map(id=>id+P[id]?.zone).join(","));
   if(a.if&&state.objects[a.if[0]]!==a.if[1]){events.push({t:tick.t,kind:"skip",id:a.id});continue}
   for(const [id,f] of a.req||[])check(P[id].facts.includes(f),"knowledge "+a.id+" "+id+" "+f);
   for(const [id,n] of a.use||[])check(actors.includes(id)&&P[id].known>=n,"ability "+a.id+" "+id);
   if(a.exp)check(actors.includes(a.exp[0])&&P[a.exp[0]].known+1===a.exp[1],"latent "+a.id);
   let dice=null,key="certain";if(a.roll){dice=[1+Math.floor(rng()*6),1+Math.floor(rng()*6)];const n=dice[0]+dice[1]+(a.mod||0);key=n>=10?"success":n>=7?"partial":"failure"}
   const out=a.o[key];check(out,"result "+a.id+" "+key);
   Object.assign(state.objects,out.obj||{});
   for(const [ids,f] of out.fact||[]){for(const id of ids.split(" ")){check(all.includes(id),"fact recipient "+id);if(!P[id].facts.includes(f))P[id].facts.push(f)}}
   for(const [id,n] of out.discover||[]){check(a.exp?.[0]===id&&a.exp?.[1]===n&&P[id].known===n-1,"discovery");P[id].known=n}
   for(const id of actors)P[id].activity=a.id;
   events.push({t:tick.t,kind:dice?"roll":"action",id:a.id,z:a.z,actors,recipients,dice,mod:a.mod||0,key,text:out.text});
  }
  state.minute=tick.t;let c={};for(const p of Object.values(P))c[p.zone]=(c[p.zone]||0)+1;check(Object.values(c).reduce((s,n)=>s+n,0)===Object.keys(roster).length,"population");
  counts.push({t:tick.t,c,known:Object.values(P).reduce((s,p)=>s+p.known,0)});
 }
 return {state,events,counts};
}
```

## 시작 체크포인트

```json
{"minute":6,"people":{"H01":{"zone":"A","known":2,"status":"정상","activity":"회의","facts":["interim","copies"]},"H02":{"zone":"G","known":1,"status":"정상","activity":"공방","facts":[]},"H03":{"zone":"C","known":3,"status":"정상","activity":"운반·수선","facts":[]},"H04":{"zone":"A","known":1,"status":"정상","activity":"회의","facts":["interim","copies"]},"H05":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":["price"]},"H06":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":["metaH07"]},"H07":{"zone":"C","known":2,"status":"정상","activity":"운반·수선","facts":[]},"H08":{"zone":"C","known":3,"status":"정상","activity":"운반·수선","facts":[]},"H09":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"H10":{"zone":"A","known":2,"status":"정상","activity":"회의","facts":["interim","copies"]},"H11":{"zone":"C","known":2,"status":"정상","activity":"운반·수선","facts":[]},"H12":{"zone":"C","known":3,"status":"정상","activity":"운반·수선","facts":["crack"]},"H13":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":[]},"H14":{"zone":"F","known":0,"status":"정상","activity":"휴식","facts":[]},"H15":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":[]},"H16":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim","price"]},"H17":{"zone":"F","known":2,"status":"정상","activity":"휴식","facts":[]},"H18":{"zone":"B","known":3,"status":"정상","activity":"대기","facts":["interim"]},"H19":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim"]},"H20":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":[]},"H21":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":[]},"H22":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":[]},"H23":{"zone":"G","known":3,"status":"정상","activity":"공방","facts":["crack"]},"H24":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":[]},"H25":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim"]},"H26":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"H27":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":[]},"H28":{"zone":"A","known":1,"status":"정상","activity":"회의","facts":["interim","copies"]},"H29":{"zone":"F","known":0,"status":"정상","activity":"휴식","facts":["echo"]},"H30":{"zone":"C","known":1,"status":"정상","activity":"운반·수선","facts":[]},"H31":{"zone":"E","known":3,"status":"정상","activity":"식사","facts":[]},"H32":{"zone":"C","known":2,"status":"정상","activity":"운반·수선","facts":[]},"H33":{"zone":"F","known":1,"status":"정상","activity":"휴식","facts":[]},"H34":{"zone":"A","known":1,"status":"정상","activity":"회의","facts":["interim","copies"]},"S01":{"zone":"A","known":2,"status":"정상","activity":"회의","facts":["interim","copies"]},"S02":{"zone":"C","known":3,"status":"정상","activity":"운반·수선","facts":[]},"S03":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":[]},"S04":{"zone":"B","known":2,"status":"정상","activity":"대기","facts":["interim"]},"S05":{"zone":"G","known":1,"status":"정상","activity":"공방","facts":[]},"S06":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":[]},"S07":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"S08":{"zone":"F","known":3,"status":"정상","activity":"휴식","facts":[]},"S09":{"zone":"C","known":2,"status":"정상","activity":"운반·수선","facts":["crack"]},"S10":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"S11":{"zone":"A","known":2,"status":"정상","activity":"회의","facts":["interim","copies"]},"S12":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":[]},"S13":{"zone":"C","known":1,"status":"정상","activity":"운반·수선","facts":[]},"S14":{"zone":"G","known":3,"status":"정상","activity":"공방","facts":[]},"S15":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim","price"]},"S16":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":[]},"S17":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim"]},"S18":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim"]},"S19":{"zone":"F","known":0,"status":"정상","activity":"휴식","facts":["echo"]},"S20":{"zone":"E","known":2,"status":"정상","activity":"식사","facts":[]},"S21":{"zone":"B","known":1,"status":"정상","activity":"대기","facts":["interim"]},"S22":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":[]},"S23":{"zone":"A","known":3,"status":"정상","activity":"회의","facts":["interim","copies"]},"S24":{"zone":"C","known":2,"status":"정상","activity":"운반·수선","facts":[]},"S25":{"zone":"C","known":1,"status":"정상","activity":"운반·수선","facts":[]},"S26":{"zone":"A","known":2,"status":"정상","activity":"회의","facts":["interim","copies"]}},"objects":{"contract":"진위 미결","threshold":"균열, 아직 분리되지 않음","slab":"운반 대기","work":"기존 작업","wage":"추가 비용 미합의","passage":"기존 통행 유지","echo":"징후 1회, 재현 실패 1회"}}
```

## 실행 행동 선언

```json
[{"t":8,"m":[["H19","C","임시 합의 전달"],["S17","D","임시 합의 전달"],["H10","G","옛 기록 탐색"],["H33","E","빈 접시 반환"]],"a":[{"id":"통행 합의 전달","z":"C","p":"H19","r":"H03 H07 H08 H11 H12 H30 H32 S02 S09 S13 S24 S25","req":[["H19","interim"]],"fact":[["H03 H07 H08 H11 H12 H30 H32 S02 S09 S13 S24 S25","interim"]],"o":{"certain":{"text":"새 이용료 보류와 기존 통행을 작업장에 전달.","obj":{},"fact":[["H03 H07 H08 H11 H12 H30 H32 S02 S09 S13 S24 S25","interim"]],"discover":[]}}},{"id":"장터 전언","z":"D","p":"S17","r":"H05 H13 H20 H21 H22 H27 S03 S06 S16 S22","req":[["S17","interim"]],"fact":[["H05 H13 H20 H21 H22 H27 S03 S06 S16 S22","interim"]],"o":{"certain":{"text":"장터에 같은 합의를 전달.","obj":{},"fact":[["H05 H13 H20 H21 H22 H27 S03 S06 S16 S22","interim"]],"discover":[]}}},{"id":"추가 비용 질문","z":"A","p":"H01 H28 S01 S11 S26","fact":[["H01 H28 S01 S11 S26","wage_open"]],"o":{"certain":{"text":"로엠이 추가 수선 임금을 묻는다. 양 대표는 새 지출이 승인되지 않았음을 확인한다.","obj":{},"fact":[["H01 H28 S01 S11 S26","wage_open"]],"discover":[]}}},{"id":"균열과 치수 보고","z":"G","p":"H23","r":"H02 H15 H24 S14 H10","req":[["H23","crack"]],"fact":[["H02 H15 H24 S14 H10","crack"]],"o":{"certain":{"text":"공방 장인들에게 문턱의 상태를 전한다.","obj":{},"fact":[["H02 H15 H24 S14 H10","crack"]],"discover":[]}}}]},{"t":10,"m":[["S11","B","임금 문제 전달"],["H19","B","복귀"],["S17","B","복귀"]],"a":[{"id":"문턱 관찰","z":"C","p":"H12 S09 S24","use":[["H12",2],["S09",1]],"obj":{"threshold":"균열 유지, 직접 수선 보류"},"fact":[["S24","crack"]],"o":{"certain":{"text":"균열은 있으나 분리되지 않았다. 나빈은 접속을 시도하지 않는다.","obj":{"threshold":"균열 유지, 직접 수선 보류"},"fact":[["S24","crack"]],"discover":[]}}},{"id":"작은 돌 운반","z":"C","p":"H03 H11 H30","use":[["H03",1],["H11",1],["H30",1]],"obj":{"slab":"작은 돌 운반 완료; 큰 돌판 대기"},"o":{"certain":{"text":"오란이 작은 돌덩이의 무게를 낮추고 미엘이 짐의 압력을 분산한다. 라빈이 자신이 민 수레를 감속시킨다. 평범한 운반 작업 완료.","obj":{"slab":"작은 돌 운반 완료; 큰 돌판 대기"},"fact":[],"discover":[]}}},{"id":"비용 전언","z":"B","p":"S11","r":"S04 S18 H25 H16","req":[["S11","wage_open"]],"fact":[["S04 S18 H25 H16","wage_open"]],"o":{"certain":{"text":"새 작업 비용은 미합의지만 통행은 막지 말자고 설명.","obj":{},"fact":[["S04 S18 H25 H16","wage_open"]],"discover":[]}}},{"id":"악기 휴식","z":"F","p":"H29 S19","o":{"certain":{"text":"마이와 하문이 빵을 먹고 악기 이야기를 나눈다. 능력 시도 없음.","obj":{},"fact":[],"discover":[]}}}]},{"t":12,"m":[["S11","C","작업자에게 비용 전달"],["H31","A","회의실에 필요한 것이 있는지 확인"],["S15","D","장사 복귀"]],"a":[{"id":"작업자 비용 전언","z":"C","p":"S11","r":"H03 H07 H08 H11 H12 H30 H32 S02 S09 S13 S24 S25","req":[["S11","wage_open"]],"fact":[["H03 H07 H08 H11 H12 H30 H32 S02 S09 S13 S24 S25","wage_open"]],"o":{"certain":{"text":"추가 작업 비용만 미승인이라고 전달한다.","obj":{},"fact":[["H03 H07 H08 H11 H12 H30 H32 S02 S09 S13 S24 S25","wage_open"]],"discover":[]}}},{"id":"노동자 협의","z":"C","p":"H11 S25 S13 S11","roll":true,"req":[["H11","wage_open"],["S25","wage_open"],["S13","wage_open"]],"o":{"success":{"text":"기존 운반은 끝내되 추가 수선은 비용 합의까지 기다리기로 한다.","obj":{"work":"기존 운반 계속, 추가 수선 보류"},"fact":[["H11 S25 S13 S11","pause"]],"discover":[]},"partial":{"text":"미엘과 티온은 기다리기로 하고 나루엔은 자기 몫을 끝내겠다고 한다.","obj":{"work":"추가 수선 참여자 의견 분리"},"fact":[["H11 S25 S13 S11","pause"]],"discover":[]},"failure":{"text":"공통 결정 없이 각자의 일을 계속한다.","obj":{"work":"기존 작업 계속, 추가 수선 합의 없음"},"fact":[],"discover":[]}}},{"id":"울림 재시도 1","z":"F","p":"H29","roll":true,"r":"S19","exp":["H29",1],"o":{"success":{"text":"현에서 두 번째 소리를 분명히 듣고 자신과 연관된 현상이라는 가설을 세운다.","obj":{"echo":"징후 2회, 자기 행위 연관 가설"},"fact":[["H29 S19","echo_repeat"]],"discover":[]},"partial":{"text":"희미한 울림이 들리나 공명과 구별하지 못한다.","obj":{"echo":"징후 2회, 출처 불명"},"fact":[["H29 S19","echo_weak"]],"discover":[]},"failure":{"text":"한 번의 울림만 난다.","obj":{"echo":"징후 1회, 재현 실패 2회"},"fact":[],"discover":[]}}}]},{"t":14,"m":[["S11","B","대표에게 의견 전달하러 이동"],["H10","A","공방에 사본이 없다고 보고"],["S04","C","운반 상황 관찰"],["H31","B","회의실에서 나옴"]],"a":[{"id":"큰 돌판 운반","z":"C","p":"S02 S13 H03","use":[["S02",1]],"obj":{"slab":"큰 돌판 운반 완료"},"o":{"certain":{"text":"작업자들이 비킨 뒤 메론은 독립된 돌판을 열 걸음 수평 이동한다. 기존 운반이 끝난다. 문턱과 시설은 그대로다.","obj":{"slab":"큰 돌판 운반 완료"},"fact":[],"discover":[]}}},{"id":"운반 관찰","z":"C","p":"S04","r":"H03 S02 S13","o":{"certain":{"text":"가온은 양편 사람이 함께 일하는 모습을 본다. 함께 일할지 묻지만 끌림은 쓰지 않는다.","obj":{},"fact":[],"discover":[]}}},{"id":"경비에게 비용 문제","z":"B","p":"S11","r":"H25 S18","fact":[["H25 S18","wage_open"]],"o":{"certain":{"text":"추가 비용 문제와 통행 문제를 구별해 설명한다.","obj":{},"fact":[["H25 S18","wage_open"]],"discover":[]}}},{"id":"원본 재대조","z":"A","p":"H10 H04 S23","use":[["H04",1],["S23",1]],"o":{"certain":{"text":"원본의 일부는 다시 확인되지만 진위를 확정할 새 근거는 없다.","obj":{},"fact":[],"discover":[]}}}]},{"t":16,"m":[["S11","A","대표에게 작업자 의견 전달"],["S04","B","앞마당 복귀"],["H31","A","부엌으로 돌아가는 경유지"],["H07","G","짐승 문제 상의"]],"a":[{"id":"비용 상황 보고","z":"A","p":"S11","r":"H01 S01 H28 H34 S26","req":[["S11","wage_open"]],"fact":[["H01 S01 H28 H34 S26","wage_open"]],"o":{"certain":{"text":"추가 수선의 비용 부담 문제가 남아 있음을 알린다.","obj":{},"fact":[["H01 S01 H28 H34 S26","wage_open"]],"discover":[]}}},{"id":"비용 분담 협상","z":"A","p":"H01 S01 H28 H34 S11 S26","roll":true,"use":[["S26",1]],"o":{"success":{"text":"당일 안전 수선의 비용을 절반씩 부담하기로 한다. 영구 소유권은 유보.","obj":{"wage":"당일 안전 수선 공동 부담 합의"},"fact":[["H01 S01 H28 H34 S11 S26","funded"]],"discover":[]},"partial":{"text":"안전 수선은 필요하다는 합의만 성립한다. 견적을 먼저 받기로 한다.","obj":{"wage":"견적 요청, 비용 미합의"},"fact":[["H01 S01 H28 H34 S11 S26","estimate"]],"discover":[]},"failure":{"text":"양측이 상대에게 선지급을 요구한다. 안전 수선 필요 자체는 부정하지 않는다.","obj":{"wage":"부담 갈등 지속"},"fact":[["H01 S01 H28 H34 S11 S26","fund_dispute"]],"discover":[]}}},{"id":"조용한 쉼터","z":"F","p":"H29 S19 S08","o":{"certain":{"text":"셀라는 그림을 그리고 두 사람은 쉬면서 음악 이야기를 한다. 메타 능력 사용 없음.","obj":{},"fact":[],"discover":[]}}}]},{"t":18,"m":[["H23","C","문턱 치수 전달"],["S11","B","협상 결과 전달"],["S07","F","물 나눔"],["H33","D","식량점 일"],["H31","E","부엌 복귀"]],"a":[{"id":"비용 전언 0","z":"B","p":"S11","r":"H25 S18 S04 H16","if":["wage","당일 안전 수선 공동 부담 합의"],"req":[["S11","funded"]],"fact":[["H25 S18 S04 H16","funded"]],"o":{"certain":{"text":"당일 안전 수선 공동 부담 합의라는 결과를 그대로 전한다.","obj":{},"fact":[["H25 S18 S04 H16","funded"]],"discover":[]}}},{"id":"비용 전언 1","z":"B","p":"S11","r":"H25 S18 S04 H16","if":["wage","견적 요청, 비용 미합의"],"req":[["S11","estimate"]],"fact":[["H25 S18 S04 H16","estimate"]],"o":{"certain":{"text":"견적 요청, 비용 미합의라는 결과를 그대로 전한다.","obj":{},"fact":[["H25 S18 S04 H16","estimate"]],"discover":[]}}},{"id":"비용 전언 2","z":"B","p":"S11","r":"H25 S18 S04 H16","if":["wage","부담 갈등 지속"],"req":[["S11","fund_dispute"]],"fact":[["H25 S18 S04 H16","fund_dispute"]],"o":{"certain":{"text":"부담 갈등 지속라는 결과를 그대로 전한다.","obj":{},"fact":[["H25 S18 S04 H16","fund_dispute"]],"discover":[]}}},{"id":"수선 범위 조사","z":"C","p":"H23 H12 S09 S24","use":[["H23",1],["S09",1]],"o":{"certain":{"text":"치수와 균열 정보로 교체나 지지의 범위를 논의한다. 견적은 아직 미확정.","obj":{},"fact":[],"discover":[]}}}]},{"t":20,"m":[["S11","C","협상 결과를 작업자에게 전달"],["H19","A","앞마당 보고"],["S17","D","장터 심부름"],["S07","E","물지게 반환"]],"a":[{"id":"작업장 협상 결과 0","z":"C","p":"S11","r":"H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","if":["wage","당일 안전 수선 공동 부담 합의"],"req":[["S11","funded"]],"fact":[["H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","funded"]],"o":{"certain":{"text":"당일 안전 수선 공동 부담 합의라는 결과를 작업자에게 그대로 전달.","obj":{},"fact":[["H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","funded"]],"discover":[]}}},{"id":"작업장 협상 결과 1","z":"C","p":"S11","r":"H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","if":["wage","견적 요청, 비용 미합의"],"req":[["S11","estimate"]],"fact":[["H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","estimate"]],"o":{"certain":{"text":"견적 요청, 비용 미합의라는 결과를 작업자에게 그대로 전달.","obj":{},"fact":[["H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","estimate"]],"discover":[]}}},{"id":"작업장 협상 결과 2","z":"C","p":"S11","r":"H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","if":["wage","부담 갈등 지속"],"req":[["S11","fund_dispute"]],"fact":[["H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","fund_dispute"]],"o":{"certain":{"text":"부담 갈등 지속라는 결과를 작업자에게 그대로 전달.","obj":{},"fact":[["H03 H11 H12 H30 S02 S09 S13 S24 S25 H23","fund_dispute"]],"discover":[]}}},{"id":"울림 재시도 2","z":"F","p":"H29","roll":true,"r":"S19","exp":["H29",1],"o":{"success":{"text":"현을 한 번 튕긴 뒤 같은 음이 다시 난다. 앞선 경험과 비교하며 자기 힘이라는 점을 깨닫는다. 작용 전체의 이해는 아직 아니다.","obj":{"echo":"두 번째 울림의 자기 발견"},"fact":[["H29","self_echo"],["S19","witness_echo"]],"discover":[["H29",1]]},"partial":{"text":"울림이 다시 나지만 의도적으로 일으켰다는 확신이 없다.","obj":{"echo":"반복 징후, 자각 미완"},"fact":[["H29 S19","echo_weak"]],"discover":[]},"failure":{"text":"이번 시도는 실패. 이전 경험은 남는다.","obj":{},"fact":[],"discover":[]}}}]},{"t":22,"m":[["H16","D","교역 안내 재개"],["S21","D","지도 판매 재개"],["H19","B","회의실에서 복귀"],["H14","E","음식을 받으러 감"]],"a":[{"id":"공동 비용 수선","z":"C","p":"H12 S09 H23 S24 H11 S25","if":["wage","당일 안전 수선 공동 부담 합의"],"req":[["H12","funded"]],"obj":{"work":"공동 비용으로 수선 준비 재개"},"o":{"certain":{"text":"장인들과 일꾼이 임시 비용 합의에 따라 준비를 재개. 문턱은 아직 건드리지 않는다.","obj":{"work":"공동 비용으로 수선 준비 재개"},"fact":[],"discover":[]}}},{"id":"견적 작성","z":"C","p":"H12 S09 H23 S24","if":["wage","견적 요청, 비용 미합의"],"req":[["H12","estimate"]],"obj":{"work":"견적 작성, 유급 추가 수선 보류"},"o":{"certain":{"text":"재료와 치수를 기록한다. 유급 추가 노동은 아직 하지 않는다.","obj":{"work":"견적 작성, 유급 추가 수선 보류"},"fact":[],"discover":[]}}},{"id":"미합의 수선","z":"C","p":"H12 S09 H11 S25","if":["wage","부담 갈등 지속"],"req":[["H12","fund_dispute"]],"obj":{"work":"추가 수선 보류"},"o":{"certain":{"text":"장인은 균열 기록을 계속하지만 일꾼들은 추가 수선을 기다린다.","obj":{"work":"추가 수선 보류"},"fact":[],"discover":[]}}},{"id":"장터 일상","z":"D","p":"H05 S15 H16 S21","o":{"certain":{"text":"베아는 바뀐 가격으로 살지 결정하고 나머지는 각자의 거래를 이어간다.","obj":{},"fact":[],"discover":[]}}}]},{"t":24,"m":[["S11","B","수선 진행 전달하러 감"],["H33","E","식량 가지러 복귀"]],"a":[{"id":"원본 검토 지속","z":"A","p":"H01 H04 H10 H28 H34 S01 S23 S26","o":{"certain":{"text":"계약 진위와 영구 소유권은 미결. 임시 통행 합의는 유효하다.","obj":{},"fact":[],"discover":[]}}},{"id":"경비의 상태","z":"B","p":"H25 S18","o":{"certain":{"text":"양측 경비는 통행을 유지하며 아직 물리적 충돌을 일으키지 않았다.","obj":{},"fact":[],"discover":[]}}}]}]
```

## 판정 난수 기록

같은 선언을 재생할 때 아래 주사위 눈 순서를 사용한다. 난수 함수의 출력은 각 눈에 대해 (눈-0.5)/6으로 대응할 수 있다.

```json
[1,5,3,2,1,2,6,6]
```

## 정오 24분 체크포인트

```json
{"minute":24,"people":{"H01":{"zone":"A","known":2,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies","wage_open","fund_dispute"]},"H02":{"zone":"G","known":1,"status":"정상","activity":"공방","facts":["crack"]},"H03":{"zone":"C","known":3,"status":"정상","activity":"큰 돌판 운반","facts":["interim","wage_open","fund_dispute"]},"H04":{"zone":"A","known":1,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies"]},"H05":{"zone":"D","known":2,"status":"정상","activity":"장터 일상","facts":["price","interim"]},"H06":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":["metaH07"]},"H07":{"zone":"G","known":2,"status":"정상","activity":"짐승 문제 상의","facts":["interim","wage_open"]},"H08":{"zone":"C","known":3,"status":"정상","activity":"운반·수선","facts":["interim","wage_open"]},"H09":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"H10":{"zone":"A","known":2,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies","crack"]},"H11":{"zone":"C","known":2,"status":"정상","activity":"미합의 수선","facts":["interim","wage_open","fund_dispute"]},"H12":{"zone":"C","known":3,"status":"정상","activity":"미합의 수선","facts":["crack","interim","wage_open","fund_dispute"]},"H13":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":["interim"]},"H14":{"zone":"E","known":0,"status":"정상","activity":"음식을 받으러 감","facts":[]},"H15":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":["crack"]},"H16":{"zone":"D","known":1,"status":"정상","activity":"장터 일상","facts":["interim","price","wage_open","fund_dispute"]},"H17":{"zone":"F","known":2,"status":"정상","activity":"휴식","facts":[]},"H18":{"zone":"B","known":3,"status":"정상","activity":"대기","facts":["interim"]},"H19":{"zone":"B","known":1,"status":"정상","activity":"회의실에서 복귀","facts":["interim"]},"H20":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":["interim"]},"H21":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":["interim"]},"H22":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":["interim"]},"H23":{"zone":"C","known":3,"status":"정상","activity":"수선 범위 조사","facts":["crack","fund_dispute"]},"H24":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":["crack"]},"H25":{"zone":"B","known":1,"status":"정상","activity":"경비의 상태","facts":["interim","wage_open","fund_dispute"]},"H26":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"H27":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":["interim"]},"H28":{"zone":"A","known":1,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies","wage_open","fund_dispute"]},"H29":{"zone":"F","known":1,"status":"정상","activity":"울림 재시도 2","facts":["echo","self_echo"]},"H30":{"zone":"C","known":1,"status":"정상","activity":"작은 돌 운반","facts":["interim","wage_open","fund_dispute"]},"H31":{"zone":"E","known":3,"status":"정상","activity":"부엌 복귀","facts":[]},"H32":{"zone":"C","known":2,"status":"정상","activity":"운반·수선","facts":["interim","wage_open"]},"H33":{"zone":"E","known":1,"status":"정상","activity":"식량 가지러 복귀","facts":[]},"H34":{"zone":"A","known":1,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies","wage_open","fund_dispute"]},"S01":{"zone":"A","known":2,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies","wage_open","fund_dispute"]},"S02":{"zone":"C","known":3,"status":"정상","activity":"큰 돌판 운반","facts":["interim","wage_open","fund_dispute"]},"S03":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":["interim"]},"S04":{"zone":"B","known":2,"status":"정상","activity":"앞마당 복귀","facts":["interim","wage_open","fund_dispute"]},"S05":{"zone":"G","known":1,"status":"정상","activity":"공방","facts":[]},"S06":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":["interim"]},"S07":{"zone":"E","known":1,"status":"정상","activity":"물지게 반환","facts":[]},"S08":{"zone":"F","known":3,"status":"정상","activity":"조용한 쉼터","facts":[]},"S09":{"zone":"C","known":2,"status":"정상","activity":"미합의 수선","facts":["crack","interim","wage_open","fund_dispute"]},"S10":{"zone":"E","known":1,"status":"정상","activity":"식사","facts":[]},"S11":{"zone":"B","known":2,"status":"정상","activity":"수선 진행 전달하러 감","facts":["interim","copies","wage_open","fund_dispute"]},"S12":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":[]},"S13":{"zone":"C","known":1,"status":"정상","activity":"큰 돌판 운반","facts":["interim","wage_open","fund_dispute"]},"S14":{"zone":"G","known":3,"status":"정상","activity":"공방","facts":["crack"]},"S15":{"zone":"D","known":1,"status":"정상","activity":"장터 일상","facts":["interim","price"]},"S16":{"zone":"D","known":2,"status":"정상","activity":"거래","facts":["interim"]},"S17":{"zone":"D","known":1,"status":"정상","activity":"장터 심부름","facts":["interim"]},"S18":{"zone":"B","known":1,"status":"정상","activity":"경비의 상태","facts":["interim","wage_open","fund_dispute"]},"S19":{"zone":"F","known":0,"status":"정상","activity":"조용한 쉼터","facts":["echo","witness_echo"]},"S20":{"zone":"E","known":2,"status":"정상","activity":"식사","facts":[]},"S21":{"zone":"D","known":1,"status":"정상","activity":"장터 일상","facts":["interim"]},"S22":{"zone":"D","known":1,"status":"정상","activity":"거래","facts":["interim"]},"S23":{"zone":"A","known":3,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies"]},"S24":{"zone":"C","known":2,"status":"정상","activity":"수선 범위 조사","facts":["interim","crack","wage_open","fund_dispute"]},"S25":{"zone":"C","known":1,"status":"정상","activity":"미합의 수선","facts":["interim","wage_open","fund_dispute"]},"S26":{"zone":"A","known":2,"status":"정상","activity":"원본 검토 지속","facts":["interim","copies","wage_open","fund_dispute"]}},"objects":{"contract":"진위 미결","threshold":"균열 유지, 직접 수선 보류","slab":"큰 돌판 운반 완료","work":"추가 수선 보류","wage":"부담 갈등 지속","passage":"기존 통행 유지","echo":"두 번째 울림의 자기 발견"}}
```

=== END ===

=== MANIFEST double-ridge-engine ===
{"category":"롤플레잉","status":"진행자용 · 계산 원형 및 체크포인트","summary":"실행한 JS 상태 갱신 함수, 행동 선언, 난수, 60인 종료 상태.","tags":["두등","시뮬레이션","계산"],"related":["double-ridge-s02","double-ridge-roster","causal-roleplay"],"aliases":[],"last_enriched_on":"2026-12-19"}
=== END ===

=== APPEND wiki/double-ridge-s00.md ===

## 진행 기록 — 정오 24분

[8분부터 24분](./double-ridge-s02.md)의 아홉 틱을 계산과 서술을 분리해 실행했다. 현재 S12(+24분). 다음 진행은 [계산 장부](./double-ridge-engine.md)의 종료 체크포인트에서 시작한다.
=== END ===

=== MANIFEST double-ridge-s00 ===
{"related+":["double-ridge-s02","double-ridge-engine"],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE editorial/ingestions/ing-20261219-double-ridge-s02.json ===
{
  "id": "ing-20261219-double-ridge-s02",
  "processed_on": "2026-12-19",
  "coverage": "visible-complete",
  "withheld_count": 0,
  "items": [
    {
      "id": "k01",
      "kind": "concept",
      "title": "상태 계산과 서술 판단의 분리",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-s02",
          "section": "계산과 서술의 분리"
        }
      ]
    },
    {
      "id": "k02",
      "kind": "fact",
      "title": "두등 8~24분의 시간 누적",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-s02",
          "section": "사건과 판정의 실행 기록"
        }
      ]
    },
    {
      "id": "k03",
      "kind": "fact",
      "title": "실행 함수 및 재생 가능한 체크포인트",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-engine",
          "section": "정오 24분 체크포인트"
        }
      ]
    }
  ]
}
=== END ===
