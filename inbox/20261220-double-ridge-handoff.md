---
message: docs: 두등 시뮬레이션 인수 안내와 핵심 도식
---

=== FILE wiki/double-ridge-why-and-handoff.md ===
# 두등 공동역 — 실험의 목적과 다음 진행자 인수 안내

> 진행자용 · 정본 미채택. 현재 상태의 정본은 언제나 [최신 재개 장부](./double-ridge-resume.md)이다. 이 문서의 A04 상태는 2026-12-20 세션 인수 시점의 스냅샷이지 이후에도 고정되는 시작점이 아니다.

## 새 세션에 붙여넣을 프롬프트

```text
쌍성계 위키의 두등 공동역 역사 시뮬레이션을 이어서 진행해줘. 먼저 https://github.com/belorin/binary-arcana/blob/main/wiki/double-ridge-why-and-handoff.md 의 인수 지침과 연결된 최신 재개 장부를 읽어. 활성 체크포인트를 실제로 확인한 뒤 고정 능력 명부와 최신 실행 함수·설정으로 계속 계산해. 예전 비교 분기를 현재 역사와 섞지 마. 목적은 미리 정한 사건을 연출하는 것이 아니라 독립적인 사람들의 생활·욕망·능력·사이·정보·물자와 선택에서 역사가 발생하는 것을 관찰하는 것이야. 계산 가능한 것은 자동화하고, 중요한 상호작용은 질적으로 깊게 살려. 반복 회의나 숫자 채우기로 사람들의 삶을 축소하지 말고, 구조가 목적에 어긋나면 큰 개작도 허용하되 기존 분기를 보존해. 사건 밀도에 맞춰 시간을 가속하거나 세분화해. 진행 후 결과와 실제 상태를 위키의 수신함 절차로 한 번에 저장하고 적용 여부를 확인해.
```

## 왜 이 시뮬레이션을 하는가

특정 시간과 장소에 서로 다른 고유 능력, 생업, 욕망, 관계를 지닌 사람들을 먼저 배치한 다음, 그들이 실제 조건에 따라 선택하고 상호작용하며 시간이 쌓일 때 어떤 역사가 생기는지 탐구한다. 역사를 먼저 만들고 사람을 배치하지 않는다. 역사적 실험의 목적은 공동역 관리권의 승패가 아니다. 독립된 사람들이 어떻게 새로운 조직·문화·경제·기술·권력을 형성하거나 그것을 거부하고 이탈하는지를 관찰하는 것이다. 사소한 갈등이 전쟁으로 번질 수도 있고 아무 전쟁 없이 평온하게 끝날 수도 있다. 압도적으로 강한 개인, 독특한 능력의 조합, 결속과 메타 능력을 중심으로 하는 단일 세대 왕조와 그 붕괴 역시 가능성이지만 예정된 결말이 아니다.

**사람의 생활을 배경으로 축소하지 않는다.** 생업, 가족, 기다림, 피로, 즐거움, 우정, 돈, 약속, 사적인 능력까지 독립적인 원인으로 다룬다. 모든 인물이 매일 역사적 사건을 일으켜야 한다는 뜻은 아니다. 관측되지 않은 생활을 사실처럼 채우거나 일상 기록 숫자를 채워서 자율성을 흉내 내지 않는다. 계산 기회가 60명 전원에게 돌아갔다는 것과 그들이 의미 있는 선택을 했다는 것은 구분한다. 회의실 밖의 행동이 이후 정치와 경제를 바꿀 수 있어야 한다.

능력은 사람에게 타고난 개별 힘이고, 사이는 세계의 관계적 법칙이다. 능력의 발견·숙련·실제 작용·다른 사람의 인지·공개는 구별한다. 미발견 능력은 의식적으로 쓰지 못하며 실제 경험 속에서 징후와 자기 확인이 생길 수 있다. 메타 능력도 명부에 잠근 정확한 조건에만 작용한다. 사소한 힘이 상황에 따라 큰 효과를 내거나 강한 힘이 무용할 수 있다. 힘이 사회에 유용할 필요는 없으며 사람이 사용을 거절할 자유도 있다. [능력 셋](./three-gifts.md), [개인의 재능과 관계적 마법](./magic-as-practice.md), [마법의 말과 감각](./magic-senses.md), [능력의 쓰임과 메타 능력](./ability-functions-and-meta.md), [냉혹한 인과](./causal-roleplay.md)가 원리의 기준이다. 건너별 지역의 세부 기예는 별도 가안으로 잠근다. 기존 정본 세계와 실험 후보를 섞지 않는다.

## 최소 읽기 순서

1. 이 문서의 목적과 운영 지침을 읽는다.
2. [최신 재개 장부](./double-ridge-resume.md)의 머리말과 마지막 JSON 상태를 읽고 활성 버전, 시계, 실제 사람 수와 능력 발견 수, 난수 상태를 확인한다. 아래 A04 스냅샷과 다르면 **최신 장부를 우선**한다.
3. 최신 장부가 가리키는 **최신 실행 함수와 설정만** 읽는다. 인수 시점은 [A04 실행 장부](./double-ridge-parallel-a04.md). 과거의 시작·종료 JSON과 사건 배열은 재현 검증 때만 필요하다. [고정 능력 장부](./double-ridge-roster.md)에서 ID, 이름, 생업, 목적, 초기 발견 수, 능력 원문을 파싱한다. 새 인물은 실제 등장 전에 능력·목적·발견 상태를 잠근다.
4. 최근 진행의 질적 사건을 [A04 진행 기록](./double-ridge-recast-04.md)에서 읽는다. 다른 기록은 지금 이어질 사건의 인과에 필요한 부분만 읽는다. 전체 계산 장부를 다시 읽거나 생성하지 않는다. [원래 초기 조건](./double-ridge-s00.md)은 역사적 시작점 확인용이다.

## 활성 분기와 기록의 층위

| 구간 | 역할 |
| --- | --- |
| S00~S09 (+0~+2520) | 공통 선행 역사, 두 날의 미결 계약·문턱·관계 상태 보존 |
| S10~S16 (+2520~+12600) | 종전 비활성 비교 분기. 사건과 인원은 활성 분기에 가져오지 않음 |
| A01 | 첫 병렬 재실험, 비활성 비교 분기 |
| A02 (+2520~+12600) | 활성 계보의 셋째~아홉째 날, 인물별 행동·수요·지급 모형 |
| A03 (+12600~+16920) | 활성 계보의 열째~열두째 날, 실제 운반 및 하문의 첫불 |
| A04 (+16920~+22680) | 인수 시점 최신, 소개 계약·운반비 위탁·관계 기예 및 하역 조사 |

S10~S16의 63명, 첫 몸싸움, 외부 견책은 지금 활성 역사에서 일어나지 않았다. 명부 끝의 외부 인물 H35~H38, S27~S29는 기존 후보 7명일 뿐이다. A02부터 이어진 실제 인구는 60명이다. [열째 날 운영 검토](./double-ridge-review-01.md)는 왜 개작했는지를 보여준다. 기존 결과를 좋게 만들려고 재굴림하지 않는다. 모형 자체가 실험 목적을 크게 훼손한다면 명시적으로 새 분기에서 개작하고 기존 결과와 난수는 비교용으로 보존한다. 정사 채택은 별도 결정이다.

## 인수 시점 A04 — 열일곱째 날 오전 6시

+22680분, 첫날 정오부터 15일 18시간. 현재 60명(역 안 37, 외부 23), 101/180 발견. 초기 명부와 달리 마이 H29와 하문 S19는 첫불. 소린 H09의 두 번째 능력은 징후만 있었고 아직 발견되지 않았다. 역 소유권과 원본 계약 진위는 미결이다.

- **부엌:** 누에 S20, 파린 S07, 라빈 H30, 미엘 H11, 티온 S25. 완료 10회 60인분(파린 30, 라빈 18, 미엘·티온 각각 6). 파린의 6인분은 인수 후 아직 인도하지 않은 상태. 위탁금 잔여 1 모형 단위(누에의 지갑에 포함, 이중 합산 금지). 아민·비엔·타움이 추가로 1씩 맡겼다. 정식 조직·정기 기부 약속 아님. 식량 배분 재고 E12/U27/V23은 모형 수치이며 실제 지역 총량·기아가 아니다.
- **에란 H06:** 오란–미엘, 오란–나루엔, 모엔–티온 3건의 소개 계약 성립. 고유 능력의 사적 파악은 원래 에란이 실제 대화했던 범위로 제한하고 희망 명부의 공개 정보와 구별한다. 소개비·독점·조직원·충성은 발생하지 않았다.
- **하역:** 오엘 S14와 카넨 H23의 후보 현장 조사 완료. 모엔 S06 및 운반인과 시험 합의는 아직 없다. 빈 상자 후보·수레는 사전 가안, 실제 시험은 미실행. 오엘의 빈집은 비어 있는 방에 한정하고 사용 후 사람·화물이 어떻게 되는지는 검토 없이 확장하지 않는다.
- **관계 기예:** 호란 H21·모엔 S06의 익숙한 수레끈을 잠시 붙든 5+2=7. 호란의 손에 당김, 정상 매듭으로 복귀. 지역 가안, 고유 능력 발견 아님.
- **미결:** 옛 일당 옛길·새역 각각 2 모형 단위 미납, 미전달 0, 유리 잔금 지급 완료·손상 원인 미확정. 공동금 각각 1. 문턱 지지 실패 상태. 공용 죔틀은 메론 S02가 대여 중이며 영구 관리권 미결. 보민·두아의 가족/짝 소재 미확인, 기다리는 방식 중단. 비엔의 야간 피로는 실제 쉼을 반영할 것.

![구역 연결도 — 실측 지도 아님. 구역 X는 자동 접촉 장소가 아니며 U·V는 생활권 안 공개 교역 마당의 모형이다.](./images/double-ridge-zones.svg)

## 계산과 질적 진행을 나누는 법

기존 JS 엔진은 완전한 자율 에이전트가 아니라 고정된 목적·후보 행동·물자·시간·위치·정보·수요·동의와 난수로 실제 변화를 계산하는 혼합형 시스템이다. 계산으로 처리할 수 있는 이동·금전·재고·작업·상태·정보·계약의 일관성은 계산에 맡긴다. 질적 판단은 사람마다 구체적인 행동 이유, 실제 능력의 물리 조건, 관계의 변화, 그 선택의 역사적 의미에 사용한다. 전투가 없어도 풍부한 장면은 가능하다. 반대로 강한 힘이 조건을 충족하면 압도적 결과가 나오는 것도 허용한다. 개인의 목적을 세력의 뜻으로 대체하지 않는다.

시간 밀도가 낮으면 며칠 또는 더 길게 가속하고, 중요한 충돌·마법·협상이 실제로 발생할 때 세분화한다. 반복 일상은 압축하되 식량·이동·노동·휴식·비용·이탈과 후속 선택을 잊지 않는다. 새 경험의 기회는 미리 설정하되 발견 결과를 정해 놓지 않는다. 능력을 정치 협상의 일괄 보정으로 쓰지 않는다. 특히 사이는 단순 신뢰 점수가 아니다. 구체적인 상대·대상·친숙함·결·준비·값과 지속 시간을 살핀다. 강력한 능력·메타 능력도 타인이 소유하거나 복종시키는 수단으로 자동 처리하지 않는다.

기존 모형의 약점은 후보 행동이 제한적이고 외부 가계·지역 생산·정치적 동원·군사·신체 상태·관계적 마법이 충분히 구현되지 않았다는 점이다. 현재 추적 식량 부족은 하루 한 차례 모형 배분의 부족일 뿐 실제 영양·사망 판정이 아니다. 생업과 실제 선택을 늘리는 개작이 필요하면 작은 모듈부터 추가하며, 새 자금·물자·참가자·물리 효과와 선택 확률은 사전 가안으로 기록한다. 수요와 실제 지불 능력, 의사와 지식을 확인한다. 동의와 거절·이탈·정체도 실제 결과이다. 숫자 목표를 맞추기 위해 사건을 발생시키지 않는다.

## 짧은 재현·저장 절차

최신 실행 함수·설정의 Markdown fenced JSON/JS를 기계적으로 추출하고 명부의 표를 파싱한다. A04 엔진의 경우 첫 395줄(「시작 상태 +16920」 이전)만 읽으면 함수와 설정을 확보할 수 있다. 다음 코드는 로컬 Node 환경에서의 예시이며 최신 장부가 이후 다른 버전을 가리키면 경로를 바꾼다. 현재 시드와 day를 이어 사용한다. 아래 명령은 예시로 하루를 실제 계산하지만 저장하거나 발표하기 전 결과를 질적으로 검토한다. 반복 검증은 같은 입력·같은 시드로만 한다.

```javascript
import fs from "node:fs";
const read = p => fs.readFileSync(p, "utf8");
const resume = read("wiki/double-ridge-resume.md");
const state = JSON.parse([...resume.matchAll(/```json\n([\s\S]*?)\n```/g)].at(-1)[1]);
const path = resume.match(/최신 실행 함수와 설정\]\(\.\/([^\)]+)\)/)?.[1];
if (!path) throw new Error("최신 엔진 경로를 장부에서 확인");
const engine = read("wiki/" + path);
const source = engine.match(/```javascript\n([\s\S]*?)\n```/)[1];
const cfg = JSON.parse(engine.match(/## 고정 실행 설정\n\n```json\n([\s\S]*?)\n```/)[1]);
const roster = Object.fromEntries(read("wiki/double-ridge-roster.md")
  .split("\n").filter(l => /^\| [HS]\d\d \|/.test(l)).map(l => {
    const [id, n, job, goal, k, ...powers] = l.slice(1,-1).split("|").map(x=>x.trim());
    return [id, {name:n.split(" · ")[0],job,goal,known:+k.split("/")[0],
      powers:powers.map(x=>x.replace(/\*\*/g,""))}];
  }));
const simulate = eval("(" + source + ")");
const run = () => simulate(structuredClone(state), roster, cfg, 1);
const result = run();
if (JSON.stringify(result) !== JSON.stringify(run())) throw new Error("재현 실패");
console.log(result.daily);
```

후속 실행은 실제 종료 상태에서 시작하고, 엔진을 바꿀 때 이전 함수를 보존한다. 결과 보고는 중요 장면, 선택의 이유, 작은 힘의 작용, 관계의 변화와 실제 판정을 우선한다. 전체 이동 로그나 긴 전원표를 채팅에 반복하지 않는다. 종료 시 [수신함 절차](../inbox/README.md)에 따라 새 실행·사건·재개 장부·manifest·증보 장부를 한 번에 적용한다. 기존 재개 장부의 절 제목 중 증보 장부가 참조하는 것은 보존한다. 최신 재개 장부만 현재 상태를 가리키도록 옛 상태표시는 이력으로 정리한다. 적용 커밋과 빌드 성공, 실제 재개 장부의 버전까지 확인한다. 적용 대기는 대기라고 보고한다.

## 다음에 살필 열린 가능성

부엌의 공동 자금과 실제 운반의 지속 여부, 에란의 소개 관계가 일회성인지 장기 협력이 되는지, 하역 방식이 정말 성립할지, 기존 대표와 새로운 생활 연결망의 관계, 외곽 생활권과 생업의 변화, 능력·사이·일상에서 나타나는 예상 밖의 조합을 살핀다. 이것은 순서가 정해진 임무 목록이 아니다. 아무 일도 성립하지 않거나 전혀 다른 일로 이어질 수 있다. 사용자에게 중요한 장면을 도식으로 보여 줄 때 그 그림과 정확한 시점을 해당 위키 기록에 함께 남긴다.

[핵심 도식 모음](./double-ridge-diagrams.md) · [최신 재개 장부](./double-ridge-resume.md)

=== END ===

=== MANIFEST double-ridge-why-and-handoff ===
{"category":"롤플레잉","status":"진행자용 · 정본 미채택","summary":"실험 목적·활성 분기·최소 읽기 순서·재현 절차·새 세션 인수 프롬프트.","tags":["두등","시뮬레이션","인수"],"related":["double-ridge-resume","double-ridge-s00","double-ridge-roster","double-ridge-recast-04","double-ridge-diagrams","double-ridge-review-01"],"aliases":[],"last_enriched_on":"2026-12-20"}
=== END ===

=== FILE wiki/double-ridge-diagrams.md ===
# 두등 공동역 — 시뮬레이션 핵심 도식

> 진행 기록에 나온 관계·물건·마법의 작용을 대화의 도식을 바탕으로 SVG로 재구성했다. 실제 지리·물리 측정치가 아니며 사건의 판정이나 상태를 변경하지 않는다. [인수 안내](./double-ridge-why-and-handoff.md) · [현재 장부](./double-ridge-resume.md).

## 현장과 두 날의 공통 역사

![구역 연결도 — 실행 엔진의 인접 관계. 실측 지도 아님.](./images/double-ridge-zones.svg)

![둘째 날 유리와 공용 죔틀 — 사전 상태 관찰의 차이. 유리 손상은 원인 미확정.](./images/double-ridge-day2-glass-and-clamp.svg)

[둘째 날 기록 S09](./double-ridge-s09.md)에서 두 물건의 관측과 계약 결과를 확인한다. 죔틀의 손상 여부와 관리권 협상은 별개의 사안이었다.

## A03 — 운반과 첫불

![열두째 날 종료 시점 24인분 인도. 추가 6인분은 아직 도착하지 않았다.](./images/double-ridge-a03-food.svg)

![하문의 첫불 — 두 실제 음 사이에 머릿속 음높이를 조합한다. 외부 소리의 생성이 아니다.](./images/double-ridge-a03-between-notes.svg)

[A03 기록](./double-ridge-recast-03.md). 열째 날과 열한째 날에 각각 5+6=11을 얻었다.

## A04 — 새 관계와 기예

![에란의 실제 소개 세 건. 점선 소개, 녹색 실선은 계약 관계.](./images/double-ridge-a04-eran-network.svg)

![호란·모엔의 줄과 매듭의 사이. 5+2=7, 손에 당김이 남은 지역 기예 가안.](./images/double-ridge-a04-rope-relation.svg)

![오엘·카넨의 하역 후보 조사 완료. 빈 상자 시험 미실행.](./images/double-ridge-a04-transfer.svg)

[A04 기록](./double-ridge-recast-04.md). 이 도식들은 열일곱째 날 오전 6시의 기록까지를 나타내며 미래의 조직·기술이 확정되었다는 의미가 아니다.

=== END ===

=== MANIFEST double-ridge-diagrams ===
{"category":"롤플레잉","status":"진행자용 · 정본 미채택","summary":"공통 초기 역사와 A03·A04의 핵심 SVG 일곱 점.","tags":["두등","시뮬레이션","인수"],"related":["double-ridge-why-and-handoff","double-ridge-s09","double-ridge-recast-03","double-ridge-recast-04"],"aliases":[],"last_enriched_on":"2026-12-20"}
=== END ===

=== FILE wiki/double-ridge-resume.md ===
# 두등 공동역 분쟁 — 최신 재개 장부

> 진행자용 · 활성 A04 · 정본 미채택 · 정오 +22680분(열일곱째 날 오전 6시). [A04 진행 기록](./double-ridge-recast-04.md), [최신 실행 함수와 설정](./double-ridge-parallel-a04.md), [고정 능력 장부](./double-ridge-roster.md)를 먼저 읽는다. 종전 S10~S16·A01은 비교 분기, A02~A03은 이어진 기록이다.

## 먼저 읽기

**[실험의 목적과 다음 진행자 인수 안내](./double-ridge-why-and-handoff.md)**를 먼저 읽는다. 현재 상태와 실행 함수만 필요한 경우 아래 장부와 머리말이 가리키는 최신 함수·고정 설정을 사용한다. [핵심 도식](./double-ridge-diagrams.md)은 질적 흐름을 확인하는 보조 자료다.

## 재개 원칙

기존 60인·180개 능력 및 시작 +2520분 이전의 사건은 유지한다. 새 결과는 A04의 아래 상태를 따른다. 인물의 일상 준비·실제 작업·거래·이탈·자기 발견을 구분한다. 실제 물자·돈·시간·정보·개인 목적과 선택을 추적한다. 경제 수치는 실험 가정이며 세계 정본의 화폐·총인구·생산량이 아니다. 기존 외부 후보 7명은 미등장이다. 필요한 경우 먼저 능력과 목적, 위치를 잠근다. 전쟁·평화·마법 발견을 강제하지 않는다.

## 열째 날 개작 — 우선 적용

[기존 운영 검토](./double-ridge-review-01.md)의 질적 원칙(생활의 독립성, 실제 능력과 보정의 인과적 관계, '사이'의 별도 고려, 미관측 구분)을 따른다. 종전 실행 함수의 검토 기한 검사는 그 분기에 해당한다. A02에서는 세 행동 블록과 조건·수요·실제 이동을 사용하며 실제 사건에서 빠진 사람의 별도 목표를 다음 진행에 검토한다. 이전 판정을 재굴림하지 않는다. 모형의 한계가 목적을 훼손하면 가정을 명시한 새 분기와 모델 개작을 허용한다.

## 다음 실행

[최신 실행 함수와 설정](./double-ridge-parallel-a04.md)의 simulate 함수를 사용한다. 아래 state, 같은 cfg와 고정 능력 명부를 입력하고 일수를 지정한다. state.parallel.seed와 day가 연속성을 유지한다. 과거 실행 기록은 엔진 문서에서 재현 가능하다. 새 후보 행동이나 외부 인물, 지역별 사이 기예, 물리적 충돌 및 정치적 동원은 사전 가정·조건을 명시하여 확장한다. A02에서 사건 참여가 적었던 에마와 오엘도 A03·A04에서는 실제 상담·조사에 참여했다. 이전 구간의 참여 통계를 최신 상태로 해석하지 않는다. 각자의 독립 목적과 실제 기회를 계속 검토한다.

## A03 추가 진행 조건

식량 운반의 실제 선급·인수·전달, 야간 피로 및 하역 후보 조사, 지역 관계 기예 가안을 A03 실행 함수에서 추적한다. 이전 식량 부족은 배분 몫의 부족이지 실제 기아가 아니다. 새 계약은 실제 상대와 위치, 비용을 확인한다. 기존 A02 가정과 한계는 유지하고, 능력·사이의 실제 상호작용을 더 구체화한다.

## A04 추가 진행 조건

식량 운반의 추가 위탁금·실제 지출, 하역 후보 조사·당사자 동의·빈 상자 시험, 에란의 실제 소개를 추적한다. 시계와 난수는 A04의 상태에서 계속한다. 새 인물·새 지역·능력의 새로운 작용은 먼저 잠근다. 사건이나 전쟁을 강제하지 않는다. 과거 결과 및 모형의 한계는 각 실행 문서에 보존한다.

## 최신 종료 상태

```json
{"minute":22680,"people":{"H01":{"zone":"V","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","room_question","issuer_dispute","note_split","key_request","door_pending","wood_approved","inventory_once","fix_no","next_joint","key_leave_request","key_haren","tools_unassigned","paid_none","tool_request","private_released","tool_yes","book_partial","loan_record","clamp_ok","loan_hold","recast_wage_offer","recast_loan_open","recast_access_attempt_1","recast_repair_paid"]},"H02":{"zone":"L","known":1,"status":"정상","activity":"야간 휴식","facts":["crack","lease_request","lease_partial","cold_warning","room_question","clamp_ok"]},"H03":{"zone":"K","known":3,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question"]},"H04":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","copies","pay_yes","cold_warning"]},"H05":{"zone":"V","known":2,"status":"정상","activity":"야간 휴식","facts":["price","interim","market_voice","cold_warning","wood_offer","wood_quote","wood_transfer","wood_received","recast_wood"]},"H06":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["metaH07","cold_warning","workers_return","metaH11","new_job","private_released","job_partial","old_debt_distinct","book_partial","glass_damage","private_result_known","loan_hold"]},"H07":{"zone":"U","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","cold_now"]},"H08":{"zone":"K","known":3,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","lease_request","lease_partial","cold_warning","room_question","key_request","door_pending","wood_offer","new_job","private_released","job_partial","book_partial","glass_damage"]},"H09":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"H10":{"zone":"V","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","copies","crack","pay_yes","receipt_partial","cold_warning","issuer_dispute","note_split","workers_return"]},"H11":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes","workers_return","paid_none","new_job","private_released","job_partial","old_debt_distinct","book_partial","glass_damage","private_result_known","recast_wage_received","recast_food_offer"]},"H12":{"zone":"L","known":3,"status":"정상","activity":"야간 휴식","facts":["crack","interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","repair_scope","wood_received","fix_no","recast_survey","recast_support_observed"]},"H13":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"H14":{"zone":"K","known":0,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"H15":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","facts":["crack","lease_partial","cold_warning","repair_scope","wood_received","fix_no"]},"H16":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","price","wage_open","fund_dispute","market_voice","cold_warning","door_pending","book_partial"]},"H17":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["cold_now"]},"H18":{"zone":"V","known":3,"status":"정상","activity":"야간 휴식","facts":["interim","avoid_threshold","cold_warning"]},"H19":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","avoid_threshold","cold_warning","cold_now","room_question","door_pending","inventory_request","inventory_once","next_joint","clamp_ok"]},"H20":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"H21":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"H22":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"H23":{"zone":"L","known":3,"status":"정상","activity":"야간 휴식","facts":["crack","fund_dispute","lease_partial","cold_warning","recast_transfer_survey"]},"H24":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["crack","lease_partial","cold_warning","repair_scope","wood_received","fix_no","clamp_ok"]},"H25":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","distinct_demands","avoid_threshold","repair_yes","cold_warning","door_pending","inventory_request","inventory_once","next_joint","key_checked","key_leave_request","key_haren"]},"H26":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"H27":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","market_voice","cold_warning"]},"H28":{"zone":"L","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","cross_demands","receipt_partial","repair_yes","cold_warning","issuer_dispute","note_split","wood_approved","wood_received","fix_no","key_leave_request","workers_return","paid_none"]},"H29":{"zone":"L","known":1,"status":"정상","activity":"야간 휴식","facts":["echo","self_echo","cold_now","recast_between_found"]},"H30":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","repair_yes","cold_now","room_question","recast_food_offer"]},"H31":{"zone":"L","known":3,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"H32":{"zone":"V","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","repair_yes","cold_now"]},"H33":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"H34":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","issuer_dispute","note_split","wood_approved","inventory_once","fix_no","next_joint","key_checked","key_leave_request","key_haren","tools_unassigned","paid_none","tool_request","private_released","tool_yes","book_partial","loan_record","clamp_ok","loan_hold","recast_loan_open","recast_access_attempt_1"]},"S01":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","room_question","issuer_dispute","note_split","key_request","door_pending","wood_approved","inventory_once","fix_no","next_joint","key_leave_request","key_haren","tools_unassigned","paid_none","tool_request","tool_yes","book_partial","loan_record","clamp_ok","loan_hold","recast_wage_offer","recast_repair_paid"]},"S02":{"zone":"L","known":3,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question","key_request","door_pending","inventory_request","inventory_once","next_joint","key_haren","tools_unassigned","tool_request","private_released","tool_yes","loan_record","clamp_ok","loan_hold","recast_loan_open","recast_access_attempt_1"]},"S03":{"zone":"L","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"S04":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","market_voice","distinct_demands","cross_demands","voice_partial","repair_request","repair_yes","cold_warning","door_pending","next_joint","book_partial"]},"S05":{"zone":"U","known":1,"status":"정상","activity":"야간 휴식","facts":[]},"S06":{"zone":"U","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","market_voice","cold_warning","inventory_request"]},"S07":{"zone":"U","known":1,"status":"정상","activity":"야간 휴식","facts":["cold_warning","recast_food_offer"]},"S08":{"zone":"U","known":3,"status":"정상","activity":"야간 휴식","facts":["cold_now"]},"S09":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["crack","interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","repair_scope","wood_received","fix_no","recast_survey","recast_support_observed"]},"S10":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"S11":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","distinct_demands","cross_demands","voice_partial","avoid_threshold","receipt_partial","repair_request","repair_yes","cold_now","note_split","door_pending","wood_offer","repair_scope","wood_quote","wood_approved","wood_transfer","wood_received","fix_no","next_joint","key_haren","workers_return","paid_none","tool_request","tool_yes","old_debt_distinct","book_partial","private_result_known","loan_hold","recast_wage_offer","recast_wage_received","recast_survey","recast_repair_paid","recast_wood"]},"S12":{"zone":"U","known":2,"status":"정상","activity":"야간 휴식","facts":[]},"S13":{"zone":"L","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","repair_yes","cold_now"]},"S14":{"zone":"K","known":3,"status":"정상","activity":"야간 휴식","facts":["crack","lease_request","lease_partial","cold_warning","room_question","recast_transfer_idea","recast_transfer_survey"]},"S15":{"zone":"U","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","price","market_voice","cold_warning","door_pending"]},"S16":{"zone":"U","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"S17":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning","workers_return"]},"S18":{"zone":"B","known":1,"status":"정상","activity":"야간 근무","facts":["interim","wage_open","fund_dispute","distinct_demands","avoid_threshold","repair_yes","cold_warning","door_pending","inventory_request","inventory_once","next_joint","key_checked","key_haren","tools_unassigned","private_released","loan_record","clamp_ok","recast_loan_open","recast_access_attempt_1","rest_requested"]},"S19":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["echo","witness_echo","cold_now","recast_between_found"]},"S20":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["cold_warning"]},"S21":{"zone":"K","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","market_voice","cold_warning","door_pending","book_partial"]},"S22":{"zone":"L","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","cold_warning"]},"S23":{"zone":"U","known":3,"status":"정상","activity":"야간 휴식","facts":["interim","copies","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","cold_warning","issuer_dispute","note_split","inventory_once","next_joint"]},"S24":{"zone":"L","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","crack","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question","repair_scope","wood_received","fix_no","recast_survey","recast_repair_paid","recast_support_observed"]},"S25":{"zone":"V","known":1,"status":"정상","activity":"야간 휴식","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes","workers_return","paid_none","new_job","private_released","job_partial","old_debt_distinct","book_partial","glass_damage","private_result_known","recast_wage_received","recast_food_offer"]},"S26":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","facts":["interim","copies","wage_open","fund_dispute","pay_yes","lease_partial","cross_demands","voice_partial","repair_request","repair_yes","cold_warning","issuer_dispute","note_split","inventory_once","fix_no","next_joint","key_leave_request","key_haren","tools_unassigned","tool_request","tool_yes","book_partial","loan_hold"]}},"objects":{"contract":"진위 미결","threshold":"맞음새 부족, 가공 목재 보관","slab":"큰 돌판 운반 완료","work":"맞음새 부족, 가공 목재 보관","wage":"모델 잔여 채무 H 2, S 2, 미전달 0","passage":"기존 통행 유지","echo":"두 번째 울림의 자기 발견","pay":"운반 몫 확인","lease":"한 공방 임시 허가, 비용 미결","voice":"오늘만 의견 청취","meeting":"개별 생활·거래·현안 병렬 진행","receipt":"공통 몫 확인서만 작성","repair":"당일 안전 수선 공동 부담","workshop":"느슨한 자재 정리 완료; 사용료 미결","weather":"찬바람 시작","shelter":"기존 공방 공간 공동 사용","note":"각자 책임분 별도 확인서","warehouse":"야간 폐쇄; 죔틀 반환 보관","door":"통행 유지, 창고 인수 요구 지속","wood":"목재 인도·값 지급 완료","key":"하렌이 기존 권한으로 보관","cloth":"모엔에게 반환 완료","timbers":"가공 목재 보관","repair_marker":"등불 가까이 설치 완료","inventory":"이번 한 차례 입회","govern":"공동 입회 이행; 공용 공구 관리 및 영구 권한 미결","lodging":"L·K 공동 숙소 각각 18자리","stock":"개인 물건 확인; 공용 공구 관리 명의 미기재","night":"찬 밤, 새벽 얕은 서리","nightwatch":"비르 교대 근무","laborpay":"모델상 옛길 미납 2, 새역 미납 2, 미전달 0","labor_intent":"다른 일거리 탐색","private_fund":"타렌 개인 사업 자금, 공동역 회계와 분리","private_tools":"타렌 개인 수레·완충 천, 시라 개인 목공 도구","contract_book":"첫 개인 계약 정산 완료","new_job":"잔금 합의 및 지급 완료; 손상 책임 미확정","tool_use":"개별 대여 허용; 영구 관리 명의 미결","glass":"공방 도착, 포장 일부 손상","frame":"개인 작업틀 설치 완료","book_permission":"자발적 개인 계약만 허용, 공동 게시 불허","registry":"개인 일거리 희망 기록: 티온·미엘·페린·카넨·호란·나루엔·여온·라빈·데린·다린·이마르·레온·헤라·네아","clamp":"이상 없음","loan":"메론 대여 중","glass_contents":"두 장 손상, 잔금 책임 논의","repair_funds":"새 수선 비용 별도 공동 승인","loan_policy":"반납 확인, 점검까지 대여 중지","route_map":"이미 걸은 길 및 회피 안내 지도 작성","bom_search":"현재 공개 교역 마당에서 기다리기 중단; 상대 소재 미확인","dua_search":"현재 공개 교역 마당에서 기다리기 중단; 상대 소재 미확인","between_note":"하문 첫불: 두 음 사이"},"tasks":{"receipts":{"id":"receipts","label":"확인서 초안 작성 종료","due":82,"workers":["H28","H34","H10"],"started":62,"status":"complete"},"survey":{"id":"survey","label":"안전 작업 범위 조사 완료","due":170,"workers":["H12","S09","H15","H24","S24"],"started":150,"status":"complete"},"support":{"id":"support","label":"안전 작업 검토","due":270,"workers":["H12","H24","S09","S24","H15"],"started":240,"status":"complete"},"private_glass":{"id":"private_glass","label":"유리 상자 운반 확인","due":1380,"workers":["H11","S25","H08"],"started":1320,"status":"complete"},"frame_work":{"id":"frame_work","label":"작업틀 설치 및 공구 상태 확인","due":1680,"workers":["S02","H24","H02"],"started":1620,"status":"complete"}},"environment":{"wind":"찬바람이 잦아듦","temperature":"서늘한 아침","light":"다음 날 새벽"},"bonds":{"labor_friends":["H11","S25"],"music_friends":["H29","S19"]},"parallel":{"version":1,"seed":2510324030,"day":17,"purse":{"H01":5,"H02":5,"H03":1,"H04":7,"H05":7,"H06":5,"H07":5,"H08":2,"H09":3.5,"H10":7,"H11":12,"H12":5.75,"H13":3,"H14":6,"H15":5,"H16":5,"H17":6,"H18":5,"H19":5,"H20":4,"H21":7,"H22":1,"H23":6,"H24":9,"H25":3,"H26":2.5,"H27":3,"H28":5,"H29":7,"H30":10,"H31":4,"H32":3.5,"H33":2.5,"H34":4.5,"S01":5,"S02":5,"S03":4,"S04":7,"S05":4,"S06":2,"S07":13,"S08":7,"S09":5.5,"S10":6.5,"S11":5,"S12":5,"S13":8,"S14":5,"S15":3,"S16":3,"S17":6,"S18":3.5,"S19":3,"S20":1,"S21":3.5,"S22":6,"S23":3,"S24":5.75,"S25":11,"S26":5},"goods":{"H03":1,"H05":2,"H13":1,"H20":2,"H22":3,"S06":0,"S12":1,"S15":1,"S22":2,"S03":1,"S05":2,"H27":2,"S16":2,"H17":2,"H32":2,"H31":2},"work":{"H01":42,"H02":42,"H03":42,"H04":42,"H05":42,"H06":42,"H07":42,"H08":42,"H09":42,"H10":42,"H11":42,"H12":42,"H13":42,"H14":42,"H15":42,"H16":42,"H17":42,"H18":42,"H19":42,"H20":42,"H21":42,"H22":42,"H23":42,"H24":42,"H25":42,"H26":42,"H27":42,"H28":42,"H29":42,"H30":42,"H31":42,"H32":42,"H33":42,"H34":42,"S01":42,"S02":42,"S03":42,"S04":42,"S05":42,"S06":42,"S07":42,"S08":42,"S09":42,"S10":42,"S11":42,"S12":42,"S13":42,"S14":42,"S15":42,"S16":42,"S17":42,"S18":42,"S19":42,"S20":42,"S21":42,"S22":42,"S23":42,"S24":42,"S25":42,"S26":42},"needs":{"H01":{"hunger":6,"rest":0},"H02":{"hunger":0,"rest":0},"H03":{"hunger":0,"rest":0},"H04":{"hunger":0,"rest":0},"H05":{"hunger":1,"rest":0},"H06":{"hunger":0,"rest":0},"H07":{"hunger":2,"rest":0},"H08":{"hunger":0,"rest":0},"H09":{"hunger":4,"rest":0},"H10":{"hunger":2,"rest":0},"H11":{"hunger":0,"rest":0},"H12":{"hunger":0,"rest":0},"H13":{"hunger":0,"rest":0},"H14":{"hunger":1,"rest":0},"H15":{"hunger":3,"rest":0},"H16":{"hunger":1,"rest":0},"H17":{"hunger":1,"rest":0},"H18":{"hunger":0,"rest":0},"H19":{"hunger":2,"rest":0},"H20":{"hunger":2,"rest":0},"H21":{"hunger":0,"rest":0},"H22":{"hunger":0,"rest":0},"H23":{"hunger":0,"rest":0},"H24":{"hunger":0,"rest":0},"H25":{"hunger":0,"rest":0},"H26":{"hunger":1,"rest":0},"H27":{"hunger":2,"rest":0},"H28":{"hunger":1,"rest":0},"H29":{"hunger":2,"rest":0},"H30":{"hunger":0,"rest":0},"H31":{"hunger":1,"rest":0},"H32":{"hunger":2,"rest":0},"H33":{"hunger":0,"rest":0},"H34":{"hunger":1,"rest":0},"S01":{"hunger":0,"rest":0},"S02":{"hunger":1,"rest":0},"S03":{"hunger":0,"rest":0},"S04":{"hunger":0,"rest":0},"S05":{"hunger":0,"rest":0},"S06":{"hunger":0,"rest":0},"S07":{"hunger":0,"rest":0},"S08":{"hunger":2,"rest":0},"S09":{"hunger":2,"rest":0},"S10":{"hunger":0,"rest":0},"S11":{"hunger":0,"rest":0},"S12":{"hunger":0,"rest":0},"S13":{"hunger":1,"rest":0},"S14":{"hunger":0,"rest":0},"S15":{"hunger":0,"rest":0},"S16":{"hunger":0,"rest":0},"S17":{"hunger":3,"rest":0},"S18":{"hunger":1,"rest":2},"S19":{"hunger":0,"rest":0},"S20":{"hunger":4,"rest":0},"S21":{"hunger":1,"rest":0},"S22":{"hunger":0,"rest":0},"S23":{"hunger":1,"rest":0},"S24":{"hunger":1,"rest":0},"S25":{"hunger":0,"rest":0},"S26":{"hunger":1,"rest":0}},"ties":{"H11:S25":{"shared":"공동 일당 수령","count":3},"H29:S19":{"shared":"음악 친구","count":17},"H20:S22":{"shared":"약재 약속의 확인","count":2},"H10:S23":{"shared":"각자 보유한 계약 사본 대조","count":2},"S05:S12":{"shared":"짐승 우리 손질","count":4},"H08:H11":{"shared":"개인 계약 정산","count":1},"H08:S25":{"shared":"개인 계약 정산","count":1},"S03:S06":{"shared":"물자 거래","count":1},"H04:H10":{"shared":"자기 기록과 인정","count":1},"H27:S15":{"shared":"물자 거래","count":2},"H22:S08":{"shared":"음식점 표지 그림 제작","count":2},"H03:H32":{"shared":"돌 묶음 주변 작은 돌길 정리","count":4},"H30:S06":{"shared":"수레 바퀴 점검","count":2},"H19:H20":{"shared":"실물 약재 주문서 전달 준비","count":2},"H06:S25":{"shared":"개인 계약 희망 상담","count":1},"H18:H25":{"shared":"가족과 일당의 선택","count":1},"H28:H34":{"shared":"감사와 공동 재산","count":1},"H33:S04":{"shared":"장터 이야기와 그림자 놀이","count":2},"H06:H11":{"shared":"개인 계약 희망 상담","count":1},"S06:S16":{"shared":"물자 거래","count":2},"H06:H26":{"shared":"개인 계약 희망 상담","count":1},"H16:S21":{"shared":"통행 안내 협력","count":1},"S07:S20":{"shared":"식량 운반 계약","count":8},"H27:S03":{"shared":"색과 흙","count":1},"S23:S26":{"shared":"두 원본의 문구","count":1},"H11:S15":{"shared":"상품 묶음 운반","count":2},"H06:H23":{"shared":"개인 계약 희망 상담","count":1},"H13:H17":{"shared":"물자 거래","count":2},"H02:H08":{"shared":"유리 공방의 지붕 보조 작업","count":2},"H26:S10":{"shared":"휴식 공간 배치 상담","count":3},"H14:H22":{"shared":"장식 작업 재개","count":2},"H15:H27":{"shared":"작은 물그릇 제작","count":2},"H06:H21":{"shared":"개인 계약 희망 상담","count":1},"H06:S13":{"shared":"개인 계약 희망 상담","count":1},"H02:H24":{"shared":"목공 연결부 작업","count":2},"H06:H16":{"shared":"개인 계약 희망 상담","count":1},"H03:S13":{"shared":"돌 묶음 운반","count":3},"H24:H27":{"shared":"그릇 놓을 나무 받침 제작","count":2},"H06:H30":{"shared":"개인 계약 희망 상담","count":1},"H07:S05":{"shared":"짐승 돌봄에 복귀","count":1},"H05:S11":{"shared":"목재 거래","count":1},"H13:S16":{"shared":"천막 천 재단","count":2},"H06:S05":{"shared":"개인 계약 희망 상담","count":1},"H21:S06":{"shared":"가죽 수레끈 수선","count":2},"S03:S16":{"shared":"옷감 배색·염색","count":2},"H06:H17":{"shared":"개인 계약 희망 상담","count":1},"H23:S21":{"shared":"각자의 지도","count":2},"H09:H22":{"shared":"빵 주문 준비","count":1},"S15:S17":{"shared":"상인의 주문 목록 정리","count":1},"H06:S16":{"shared":"개인 계약 희망 상담","count":1},"H20:H31":{"shared":"물자 거래","count":2},"H17:S05":{"shared":"우리의 덮개 직물 손질","count":1},"S14:S24":{"shared":"운반 방식 재검토","count":1},"H30:S20":{"shared":"식량 운반 계약","count":3},"H09:H15":{"shared":"작은 물받이 수선","count":2},"H25:H31":{"shared":"약재 사용 조건 상담","count":2},"H06:S21":{"shared":"개인 계약 희망 상담","count":1},"S06:S25":{"shared":"명부 소개 계약","count":2},"H04:H13":{"shared":"거래 확인서 필사","count":2},"H23:S14":{"shared":"하역 후보 조사","count":1},"H03:H11":{"shared":"명부 소개 계약","count":1},"H19:S20":{"shared":"운반비 실제 분담","count":1},"H11:S20":{"shared":"식량 운반 계약","count":1},"S18:S20":{"shared":"운반비 실제 분담","count":1},"H17:S03":{"shared":"천의 가장자리 정리","count":2},"S20:S25":{"shared":"식량 운반 계약","count":1},"H06:H27":{"shared":"개인 계약 희망 상담","count":1},"H32:S20":{"shared":"운반비 실제 분담","count":1},"H06:S03":{"shared":"개인 계약 희망 상담","count":1},"H08:S15":{"shared":"유리판 색을 고르는 작은 전시","count":1}},"debts":{"H":2,"S":2,"glass":0},"funds":{"H":1,"S":1},"stocks":{"E":12,"U":27,"V":23},"repair":{"survey":true,"timber":1,"installed":false,"pass":"맞음새 부족, 가공 목재 보관","approved":true,"cash":0},"loan":{"allowed":true,"holder":"S02","returned":false},"notices":[],"escrow":0,"search":{"H07":3,"H14":3},"searchStopped":{"H07":true,"H14":true},"cashflow":[{"t":2700,"from":"fundH","to":"escrow","n":2,"why":"첫날 운반 일당"},{"t":2700,"from":"fundS","to":"escrow","n":2,"why":"첫날 운반 일당"},{"t":2700,"from":"H20","to":"S22","n":1,"why":"거래 medicine"},{"t":2700,"from":"S23","to":"H10","n":1,"why":"각자 보유한 계약 사본 대조"},{"t":2700,"from":"S12","to":"S05","n":1,"why":"짐승 우리 손질"},{"t":2940,"from":"H08","to":"H11","n":1,"why":"개인 유리 계약 정산"},{"t":2940,"from":"H08","to":"S25","n":1,"why":"개인 유리 계약 정산"},{"t":2940,"from":"S03","to":"S06","n":1,"why":"거래 cloth"},{"t":2940,"from":"S05","to":"S12","n":1,"why":"거래 animal"},{"t":3240,"from":"H27","to":"S15","n":1,"why":"거래 goods"},{"t":3240,"from":"S19","to":"H29","n":1,"why":"악기 줄 손질"},{"t":3240,"from":"H22","to":"S08","n":1,"why":"음식점 표지 그림 제작"},{"t":3240,"from":"H03","to":"H32","n":1,"why":"돌 묶음 주변 작은 돌길 정리"},{"t":3240,"from":"S06","to":"H30","n":1,"why":"수레 바퀴 점검"},{"t":3240,"from":"H20","to":"H19","n":1,"why":"실물 약재 주문서 전달 준비"},{"t":4140,"from":"H27","to":"S15","n":1,"why":"거래 goods"},{"t":4140,"from":"H33","to":"S04","n":1,"why":"장터 이야기와 그림자 놀이"},{"t":4140,"from":"S23","to":"H10","n":1,"why":"각자 보유한 계약 사본 대조"},{"t":4380,"from":"escrow","to":"H11","n":2,"why":"첫날 일당 실제 전달"},{"t":4380,"from":"escrow","to":"S25","n":2,"why":"첫날 일당 실제 전달"},{"t":4380,"from":"S16","to":"S06","n":1,"why":"거래 cloth"},{"t":4380,"from":"S05","to":"S12","n":1,"why":"거래 animal"},{"t":4680,"from":"H22","to":"S08","n":1,"why":"음식점 표지 그림 제작"},{"t":4680,"from":"S20","to":"S07","n":1,"why":"물과 조리 용기 옮기기"},{"t":5580,"from":"S20","to":"S07","n":1,"why":"물과 조리 용기 옮기기"},{"t":5820,"from":"S15","to":"H11","n":1,"why":"상품 묶음 운반"},{"t":5820,"from":"S19","to":"H29","n":1,"why":"악기 줄 손질"},{"t":5820,"from":"S12","to":"S05","n":1,"why":"짐승 우리 손질"},{"t":6120,"from":"H17","to":"H13","n":1,"why":"거래 cloth"},{"t":6120,"from":"S16","to":"S06","n":1,"why":"거래 cloth"},{"t":6120,"from":"H08","to":"H02","n":1,"why":"유리 공방의 지붕 보조 작업"},{"t":6120,"from":"H26","to":"S10","n":1,"why":"휴식 공간 배치 상담"},{"t":6120,"from":"H20","to":"H19","n":1,"why":"실물 약재 주문서 전달 준비"},{"t":6120,"from":"H22","to":"H14","n":1,"why":"가게 장식 손질"},{"t":6120,"from":"H15","to":"H27","n":1,"why":"작은 물그릇 제작"},{"t":7020,"from":"fundH","to":"S11","n":2,"why":"새 목재와 수선 비용"},{"t":7020,"from":"fundS","to":"S11","n":2,"why":"새 목재와 수선 비용"},{"t":7260,"from":"H02","to":"H24","n":1,"why":"목공 연결부 작업"},{"t":7560,"from":"H03","to":"S13","n":1,"why":"돌 묶음 운반"},{"t":7560,"from":"H27","to":"H24","n":1,"why":"그릇 놓을 나무 받침 제작"},{"t":8460,"from":"H27","to":"H24","n":1,"why":"그릇 놓을 나무 받침 제작"},{"t":8700,"from":"S11","to":"H05","n":2,"why":"새 목재"},{"t":8700,"from":"H08","to":"H02","n":1,"why":"유리 공방의 지붕 보조 작업"},{"t":8700,"from":"H13","to":"S16","n":1,"why":"천막 천 재단"},{"t":8700,"from":"S15","to":"H11","n":1,"why":"상품 묶음 운반"},{"t":9000,"from":"H32","to":"H03","n":1,"why":"거래 stone"},{"t":9000,"from":"H26","to":"S10","n":1,"why":"휴식 공간 배치 상담"},{"t":9000,"from":"S06","to":"H21","n":1,"why":"가죽 수레끈 수선"},{"t":9000,"from":"S16","to":"S03","n":1,"why":"옷감 배색·염색"},{"t":9900,"from":"H15","to":"H27","n":1,"why":"작은 물그릇 제작"},{"t":10140,"from":"S11","to":"H12","n":0.75,"why":"지지 작업 일당"},{"t":10140,"from":"S11","to":"S24","n":0.75,"why":"지지 작업 일당"},{"t":10140,"from":"S11","to":"S09","n":0.5,"why":"지지 작업 일당"},{"t":10140,"from":"S21","to":"H23","n":1,"why":"이미 본 길의 거리·경사 표기"},{"t":10140,"from":"S06","to":"H21","n":1,"why":"가죽 수레끈 수선"},{"t":10440,"from":"H33","to":"S04","n":1,"why":"장터 이야기와 그림자 놀이"},{"t":11340,"from":"H13","to":"S16","n":1,"why":"천막 천 재단"},{"t":11340,"from":"S06","to":"H30","n":1,"why":"수레 바퀴 점검"},{"t":11340,"from":"H22","to":"H09","n":1,"why":"빵 주문 준비"},{"t":11580,"from":"H32","to":"H03","n":1,"why":"거래 stone"},{"t":11880,"from":"S15","to":"S17","n":1,"why":"상인의 주문 목록 정리"},{"t":12780,"from":"S18","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":12780,"from":"H31","to":"H20","n":1,"why":"거래 medicine"},{"t":12780,"from":"S16","to":"S03","n":1,"why":"옷감 배색·염색"},{"t":13020,"from":"H26","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":13020,"from":"S20","to":"S07","n":1,"why":"식량 운반 선급"},{"t":13020,"from":"S05","to":"H17","n":1,"why":"우리의 덮개 직물 손질"},{"t":13320,"from":"H02","to":"H24","n":1,"why":"목공 연결부 작업"},{"t":14220,"from":"H32","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":14220,"from":"S20","to":"H30","n":1,"why":"식량 운반 선급"},{"t":14220,"from":"H09","to":"H15","n":1,"why":"작은 물받이 수선"},{"t":14460,"from":"S20","to":"S07","n":1,"why":"식량 운반 선급"},{"t":14460,"from":"H03","to":"H32","n":1,"why":"돌 묶음 주변 작은 돌길 정리"},{"t":14760,"from":"H31","to":"H20","n":1,"why":"거래 medicine"},{"t":15660,"from":"H19","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":15660,"from":"S20","to":"H30","n":1,"why":"식량 운반 선급"},{"t":15660,"from":"H17","to":"H13","n":1,"why":"거래 cloth"},{"t":15660,"from":"H25","to":"H31","n":1,"why":"약재 사용 조건 상담"},{"t":15900,"from":"S20","to":"S07","n":1,"why":"식량 운반 선급"},{"t":16200,"from":"H31","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":16200,"from":"S06","to":"S25","n":1,"why":"직물 묶음 운반"},{"t":16200,"from":"H13","to":"H04","n":1,"why":"거래 확인서 필사"},{"t":17100,"from":"S21","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":17100,"from":"S20","to":"H30","n":1,"why":"식량 운반 선급"},{"t":17100,"from":"H09","to":"H15","n":1,"why":"작은 물받이 수선"},{"t":17340,"from":"H09","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":17340,"from":"H03","to":"H11","n":1,"why":"명부 소개 상품 정리"},{"t":17640,"from":"H03","to":"S13","n":1,"why":"명부 소개 상품 정리"},{"t":17640,"from":"H25","to":"H31","n":1,"why":"약재 사용 조건 상담"},{"t":18540,"from":"H19","to":"S20","n":1,"why":"운반비 추가 위탁"},{"t":18540,"from":"S06","to":"S25","n":1,"why":"명부 소개 상품 정리"},{"t":18540,"from":"H03","to":"S13","n":1,"why":"돌 묶음 운반"},{"t":18780,"from":"H33","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":18780,"from":"S20","to":"S07","n":1,"why":"식량 운반 선급"},{"t":18780,"from":"H13","to":"H04","n":1,"why":"거래 확인서 필사"},{"t":19080,"from":"S20","to":"H11","n":1,"why":"식량 운반 선급"},{"t":19980,"from":"H34","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":19980,"from":"S18","to":"S20","n":1,"why":"운반비 추가 위탁"},{"t":19980,"from":"S03","to":"H17","n":1,"why":"천의 가장자리 정리"},{"t":20220,"from":"S20","to":"S07","n":1,"why":"식량 운반 선급"},{"t":20520,"from":"S10","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":20520,"from":"S20","to":"S25","n":1,"why":"식량 운반 선급"},{"t":21420,"from":"H19","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":21420,"from":"H32","to":"S20","n":1,"why":"운반비 추가 위탁"},{"t":21660,"from":"S20","to":"S07","n":1,"why":"식량 운반 선급"},{"t":21960,"from":"H31","to":"S20","n":0.5,"why":"공동 부엌 운반비 자발적 분담"},{"t":21960,"from":"S15","to":"H08","n":1,"why":"유리판 색을 고르는 작은 전시"},{"t":21960,"from":"S03","to":"H17","n":1,"why":"천의 가장자리 정리"}],"contracts":[{"t":2700,"worker":"H10","client":"S23","label":"각자 보유한 계약 사본 대조","paid":1},{"t":2700,"worker":"S05","client":"S12","label":"짐승 우리 손질","paid":1},{"t":3240,"worker":"H29","client":"S19","label":"악기 줄 손질","paid":1},{"t":3240,"worker":"S08","client":"H22","label":"음식점 표지 그림 제작","paid":1},{"t":3240,"worker":"H32","client":"H03","label":"돌 묶음 주변 작은 돌길 정리","paid":1},{"t":3240,"worker":"H30","client":"S06","label":"수레 바퀴 점검","paid":1},{"t":3240,"worker":"H19","client":"H20","label":"실물 약재 주문서 전달 준비","paid":1},{"t":4140,"worker":"S04","client":"H33","label":"장터 이야기와 그림자 놀이","paid":1},{"t":4140,"worker":"H10","client":"S23","label":"각자 보유한 계약 사본 대조","paid":1},{"t":4680,"worker":"S08","client":"H22","label":"음식점 표지 그림 제작","paid":1},{"t":4680,"worker":"S07","client":"S20","label":"물과 조리 용기 옮기기","paid":1},{"t":5580,"worker":"S07","client":"S20","label":"물과 조리 용기 옮기기","paid":1},{"t":5820,"worker":"H11","client":"S15","label":"상품 묶음 운반","paid":1},{"t":5820,"worker":"H29","client":"S19","label":"악기 줄 손질","paid":1},{"t":5820,"worker":"S05","client":"S12","label":"짐승 우리 손질","paid":1},{"t":6120,"worker":"H02","client":"H08","label":"유리 공방의 지붕 보조 작업","paid":1},{"t":6120,"worker":"S10","client":"H26","label":"휴식 공간 배치 상담","paid":1},{"t":6120,"worker":"H19","client":"H20","label":"실물 약재 주문서 전달 준비","paid":1},{"t":6120,"worker":"H14","client":"H22","label":"가게 장식 손질","paid":1},{"t":6120,"worker":"H27","client":"H15","label":"작은 물그릇 제작","paid":1},{"t":7260,"worker":"H24","client":"H02","label":"목공 연결부 작업","paid":1},{"t":7560,"worker":"S13","client":"H03","label":"돌 묶음 운반","paid":1},{"t":7560,"worker":"H24","client":"H27","label":"그릇 놓을 나무 받침 제작","paid":1},{"t":8460,"worker":"H24","client":"H27","label":"그릇 놓을 나무 받침 제작","paid":1},{"t":8700,"worker":"H02","client":"H08","label":"유리 공방의 지붕 보조 작업","paid":1},{"t":8700,"worker":"S16","client":"H13","label":"천막 천 재단","paid":1},{"t":8700,"worker":"H11","client":"S15","label":"상품 묶음 운반","paid":1},{"t":9000,"worker":"S10","client":"H26","label":"휴식 공간 배치 상담","paid":1},{"t":9000,"worker":"H21","client":"S06","label":"가죽 수레끈 수선","paid":1},{"t":9000,"worker":"S03","client":"S16","label":"옷감 배색·염색","paid":1},{"t":9900,"worker":"H27","client":"H15","label":"작은 물그릇 제작","paid":1},{"t":10140,"worker":"H23","client":"S21","label":"이미 본 길의 거리·경사 표기","paid":1},{"t":10140,"worker":"H21","client":"S06","label":"가죽 수레끈 수선","paid":1},{"t":10440,"worker":"S04","client":"H33","label":"장터 이야기와 그림자 놀이","paid":1},{"t":11340,"worker":"S16","client":"H13","label":"천막 천 재단","paid":1},{"t":11340,"worker":"H30","client":"S06","label":"수레 바퀴 점검","paid":1},{"t":11340,"worker":"H09","client":"H22","label":"빵 주문 준비","paid":1},{"t":11880,"worker":"S17","client":"S15","label":"상인의 주문 목록 정리","paid":1},{"t":12780,"worker":"S03","client":"S16","label":"옷감 배색·염색","paid":1},{"t":13020,"worker":"H17","client":"S05","label":"우리의 덮개 직물 손질","paid":1},{"t":13320,"worker":"H24","client":"H02","label":"목공 연결부 작업","paid":1},{"t":14220,"worker":"H15","client":"H09","label":"작은 물받이 수선","paid":1},{"t":14460,"worker":"H32","client":"H03","label":"돌 묶음 주변 작은 돌길 정리","paid":1},{"t":15660,"worker":"H31","client":"H25","label":"약재 사용 조건 상담","paid":1},{"t":16200,"worker":"S25","client":"S06","label":"직물 묶음 운반","paid":1},{"t":16200,"worker":"H04","client":"H13","label":"거래 확인서 필사","paid":1},{"t":17100,"worker":"H15","client":"H09","label":"작은 물받이 수선","paid":1},{"t":17340,"worker":"H11","client":"H03","label":"상품 묶음 정리","paid":1},{"t":17640,"worker":"S13","client":"H03","label":"상품 묶음 정리","paid":1},{"t":17640,"worker":"H31","client":"H25","label":"약재 사용 조건 상담","paid":1},{"t":18540,"worker":"S25","client":"S06","label":"상품 묶음 정리","paid":1},{"t":18540,"worker":"S13","client":"H03","label":"돌 묶음 운반","paid":1},{"t":18780,"worker":"H04","client":"H13","label":"거래 확인서 필사","paid":1},{"t":19980,"worker":"H17","client":"S03","label":"천의 가장자리 정리","paid":1},{"t":21960,"worker":"H08","client":"S15","label":"유리판 색을 고르는 작은 전시","paid":1},{"t":21960,"worker":"H17","client":"S03","label":"천의 가장자리 정리","paid":1}],"events":[],"daily":[{"day":3,"minute":3960,"active":60,"shortages":12,"substantiveActors":37,"substantive":21,"routines":135,"moves":133,"known":100,"outside":23,"zones":{"L":18,"V":17,"U":6,"K":18,"B":1},"stocks":{"E":12,"U":21,"V":24},"funds":{"H":3,"S":3},"debts":{"H":2,"S":2,"glass":0},"escrow":4},{"day":4,"minute":5400,"active":60,"shortages":34,"substantiveActors":31,"substantive":19,"routines":143,"moves":149,"known":100,"outside":23,"zones":{"V":13,"L":18,"K":18,"U":10,"B":1},"stocks":{"E":12,"U":23,"V":31},"funds":{"H":3,"S":3},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":5,"minute":6840,"active":60,"shortages":31,"substantiveActors":32,"substantive":21,"routines":142,"moves":159,"known":100,"outside":23,"zones":{"L":18,"V":12,"K":18,"U":11,"B":1},"stocks":{"E":12,"U":26,"V":37},"funds":{"H":3,"S":3},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":6,"minute":8280,"active":60,"shortages":24,"substantiveActors":20,"substantive":23,"routines":145,"moves":164,"known":100,"outside":24,"zones":{"V":14,"L":18,"K":18,"U":10},"stocks":{"E":12,"U":30,"V":41},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":7,"minute":9720,"active":60,"shortages":31,"substantiveActors":34,"substantive":43,"routines":120,"moves":171,"known":100,"outside":23,"zones":{"K":18,"V":15,"L":18,"U":8,"B":1},"stocks":{"E":12,"U":39,"V":44},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":8,"minute":11160,"active":60,"shortages":30,"substantiveActors":27,"substantive":45,"routines":125,"moves":163,"known":100,"outside":23,"zones":{"K":18,"L":18,"V":16,"U":7,"B":1},"stocks":{"E":12,"U":44,"V":50},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":9,"minute":12600,"active":60,"shortages":36,"substantiveActors":32,"substantive":58,"routines":113,"moves":164,"known":100,"outside":23,"zones":{"K":18,"V":12,"L":18,"U":11,"B":1},"stocks":{"E":12,"U":52,"V":56},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":10,"minute":14040,"active":60,"shortages":12,"substantiveActors":36,"substantive":74,"routines":95,"moves":148,"known":100,"outside":33,"zones":{"L":9,"K":18,"V":19,"U":14},"stocks":{"E":12,"U":42,"V":47},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":11,"minute":15480,"active":60,"shortages":10,"substantiveActors":26,"substantive":58,"routines":113,"moves":155,"known":101,"outside":26,"zones":{"K":18,"L":16,"V":16,"U":10},"stocks":{"E":12,"U":36,"V":41},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":12,"minute":16920,"active":60,"shortages":17,"substantiveActors":26,"substantive":50,"routines":120,"moves":144,"known":101,"outside":24,"zones":{"K":18,"V":18,"L":18,"U":6},"stocks":{"E":12,"U":35,"V":34},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":13,"minute":18360,"active":60,"shortages":16,"substantiveActors":26,"substantive":43,"routines":124,"moves":150,"known":101,"outside":24,"zones":{"L":18,"V":15,"K":18,"U":9},"stocks":{"E":12,"U":38,"V":31},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":14,"minute":19800,"active":60,"shortages":23,"substantiveActors":24,"substantive":39,"routines":131,"moves":155,"known":101,"outside":23,"zones":{"V":14,"L":18,"U":9,"K":18,"B":1},"stocks":{"E":12,"U":35,"V":29},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":15,"minute":21240,"active":60,"shortages":14,"substantiveActors":20,"substantive":34,"routines":138,"moves":155,"known":101,"outside":24,"zones":{"L":18,"V":12,"K":18,"U":12},"stocks":{"E":12,"U":30,"V":26},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0},{"day":16,"minute":22680,"active":60,"shortages":16,"substantiveActors":20,"substantive":34,"routines":138,"moves":159,"known":101,"outside":23,"zones":{"V":14,"L":18,"K":18,"U":9,"B":1},"stocks":{"E":12,"U":27,"V":23},"funds":{"H":1,"S":1},"debts":{"H":2,"S":2,"glass":0},"escrow":0}],"shifts":[],"revision":{"debt":2,"repair":1,"tool":0},"last":{"debt":5,"glass":3,"borrow":16,"map":4,"repair":6,"install":8},"requests":{},"privateSettled":true,"observations":{"musicSign":true},"knownGoals":{"H01":[],"H02":[],"H03":[],"H04":[],"H05":[],"H06":["S25","H11","H26","H23","H21","S13","H16","H30","S05","H17","S16","S21","H27","S03"],"H07":[],"H08":[],"H09":[],"H10":[],"H11":[],"H12":[],"H13":[],"H14":[],"H15":[],"H16":[],"H17":[],"H18":[],"H19":[],"H20":[],"H21":[],"H22":[],"H23":[],"H24":[],"H25":[],"H26":[],"H27":[],"H28":[],"H29":[],"H30":[],"H31":[],"H32":[],"H33":[],"H34":[],"S01":[],"S02":[],"S03":[],"S04":[],"S05":[],"S06":[],"S07":[],"S08":[],"S09":[],"S10":[],"S11":[],"S12":[],"S13":[],"S14":[],"S15":[],"S16":[],"S17":[],"S18":[],"S19":[],"S20":[],"S21":[],"S22":[],"S23":[],"S24":[],"S25":[],"S26":[]},"extra":{"version":2,"orders":{"H10:S23:각자 보유한 계약 사본 대조":2,"S05:S12:짐승 우리 손질":2,"H29:S19:악기 줄 손질":2,"S08:H22:음식점 표지 그림 제작":2,"H32:H03:돌 묶음 주변 작은 돌길 정리":2,"H30:S06:수레 바퀴 점검":2,"H19:H20:실물 약재 주문서 전달 준비":2,"S04:H33:장터 이야기와 그림자 놀이":2,"S07:S20:물과 조리 용기 옮기기":2,"H11:S15:상품 묶음 운반":2,"H02:H08:유리 공방의 지붕 보조 작업":2,"S10:H26:휴식 공간 배치 상담":2,"H14:H22:가게 장식 손질":1,"H27:H15:작은 물그릇 제작":2,"H24:H02:목공 연결부 작업":2,"S13:H03:돌 묶음 운반":2,"H24:H27:그릇 놓을 나무 받침 제작":2,"S16:H13:천막 천 재단":2,"H21:S06:가죽 수레끈 수선":2,"S03:S16:옷감 배색·염색":2,"H23:S21:이미 본 길의 거리·경사 표기":1,"H09:H22:빵 주문 준비":1,"S17:S15:상인의 주문 목록 정리":1,"H17:S05:우리의 덮개 직물 손질":1,"H15:H09:작은 물받이 수선":2,"H31:H25:약재 사용 조건 상담":2,"S25:S06:직물 묶음 운반":1,"H04:H13:거래 확인서 필사":2,"H17:S03:천의 가장자리 정리":2,"H08:S15:유리판 색을 고르는 작은 전시":1},"tradeOrders":{"S22:H20:medicine":1,"S06:S03:cloth":1,"S12:S05:animal":2,"S15:H27:goods":2,"S06:S16:cloth":2,"H13:H17:cloth":2,"H03:H32:stone":2,"H20:H31:medicine":2},"foodLoads":{"S07":{"n":6,"from":"U"}},"foodFlow":[{"t":14220,"id":"S07","from":"U","to":"E","n":6},{"t":14760,"id":"H30","from":"V","to":"E","n":6},{"t":15660,"id":"S07","from":"U","to":"E","n":6},{"t":16200,"id":"H30","from":"V","to":"E","n":6},{"t":17100,"id":"S07","from":"U","to":"E","n":6},{"t":17640,"id":"H30","from":"V","to":"E","n":6},{"t":19980,"id":"S07","from":"U","to":"E","n":6},{"t":20220,"id":"H11","from":"V","to":"E","n":6},{"t":21420,"id":"S07","from":"U","to":"E","n":6},{"t":21660,"id":"S25","from":"V","to":"E","n":6}],"shortages":{},"warehouse":{"requests":1,"refusals":0,"lastRequest":3,"report":false,"petition":false,"opinion":{"holderAllows":true,"applicantInsists":false,"guardAllows":false},"accessDispute":"미결","incident":null},"life":{"H01":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":9,"lastMeal":"E","goalSteps":0},"H02":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":2},"H03":{"paid":2,"realWork":0,"offers":0,"chosen":0,"shortage":2,"lastMeal":"E","goalSteps":4},"H04":{"paid":2,"realWork":2,"offers":6,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":1},"H05":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"V","goalSteps":0},"H06":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":0},"H07":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":6,"lastMeal":"U","goalSteps":1},"H08":{"paid":1,"realWork":1,"offers":1,"chosen":0,"shortage":6,"lastMeal":"E","goalSteps":2},"H09":{"paid":1,"realWork":1,"offers":1,"chosen":0,"shortage":8,"lastMeal":"E","goalSteps":2},"H10":{"paid":2,"realWork":2,"offers":2,"chosen":0,"shortage":8,"lastMeal":"V","goalSteps":1},"H11":{"paid":2,"realWork":3,"offers":2,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":0},"H12":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":0},"H13":{"paid":2,"realWork":0,"offers":0,"chosen":0,"shortage":4,"lastMeal":"V","goalSteps":4},"H14":{"paid":1,"realWork":1,"offers":5,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":1},"H15":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":8,"lastMeal":"E","goalSteps":2},"H16":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":0},"H17":{"paid":3,"realWork":3,"offers":18,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":2},"H18":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":0,"lastMeal":"V","goalSteps":1},"H19":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":7,"lastMeal":"V","goalSteps":0},"H20":{"paid":2,"realWork":0,"offers":0,"chosen":0,"shortage":8,"lastMeal":"V","goalSteps":4},"H21":{"paid":2,"realWork":2,"offers":4,"chosen":0,"shortage":4,"lastMeal":"V","goalSteps":0},"H22":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":1,"lastMeal":"V","goalSteps":5},"H23":{"paid":1,"realWork":1,"offers":4,"chosen":0,"shortage":6,"lastMeal":"E","goalSteps":1},"H24":{"paid":4,"realWork":4,"offers":8,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":0},"H25":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":0,"lastMeal":"V","goalSteps":3},"H26":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":3},"H27":{"paid":2,"realWork":2,"offers":5,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":5},"H28":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":1},"H29":{"paid":2,"realWork":2,"offers":4,"chosen":0,"shortage":8,"lastMeal":"E","goalSteps":0},"H30":{"paid":2,"realWork":5,"offers":2,"chosen":0,"shortage":4,"lastMeal":"V","goalSteps":0},"H31":{"paid":2,"realWork":2,"offers":2,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":2},"H32":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":5,"lastMeal":"V","goalSteps":2},"H33":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":4,"lastMeal":"E","goalSteps":2},"H34":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":1},"S01":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":2,"lastMeal":"E","goalSteps":0},"S02":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":0},"S03":{"paid":2,"realWork":2,"offers":4,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":4},"S04":{"paid":2,"realWork":2,"offers":7,"chosen":0,"shortage":3,"lastMeal":"E","goalSteps":0},"S05":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":1,"lastMeal":"U","goalSteps":4},"S06":{"paid":3,"realWork":0,"offers":0,"chosen":0,"shortage":2,"lastMeal":"U","goalSteps":5},"S07":{"paid":2,"realWork":7,"offers":5,"chosen":0,"shortage":4,"lastMeal":"U","goalSteps":0},"S08":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":7,"lastMeal":"U","goalSteps":0},"S09":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":0},"S10":{"paid":2,"realWork":2,"offers":5,"chosen":0,"shortage":6,"lastMeal":"E","goalSteps":1},"S11":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":0},"S12":{"paid":2,"realWork":0,"offers":0,"chosen":0,"shortage":2,"lastMeal":"U","goalSteps":2},"S13":{"paid":2,"realWork":2,"offers":6,"chosen":0,"shortage":3,"lastMeal":"U","goalSteps":0},"S14":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":3,"lastMeal":"E","goalSteps":0},"S15":{"paid":2,"realWork":0,"offers":0,"chosen":0,"shortage":2,"lastMeal":"E","goalSteps":4},"S16":{"paid":2,"realWork":2,"offers":3,"chosen":0,"shortage":2,"lastMeal":"U","goalSteps":4},"S17":{"paid":1,"realWork":1,"offers":5,"chosen":0,"shortage":6,"lastMeal":"U","goalSteps":0},"S18":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":0},"S19":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":5,"lastMeal":"E","goalSteps":2},"S20":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":8,"lastMeal":"E","goalSteps":2},"S21":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":2},"S22":{"paid":1,"realWork":0,"offers":0,"chosen":0,"shortage":3,"lastMeal":"E","goalSteps":1},"S23":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":7,"lastMeal":"E","goalSteps":3},"S24":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":6,"lastMeal":"E","goalSteps":0},"S25":{"paid":1,"realWork":2,"offers":4,"chosen":0,"shortage":1,"lastMeal":"V","goalSteps":0},"S26":{"paid":0,"realWork":0,"offers":0,"chosen":0,"shortage":6,"lastMeal":"E","goalSteps":1}},"injuries":{},"glimpse":{"H09":1},"notes":[],"demand":{},"projects":{"H04:H10:자기 기록과 인정":true,"H18:H25:가족과 일당의 선택":true,"H28:H34:감사와 공동 재산":true,"S03:H27:색과 흙":true,"S23:S26:두 원본의 문구":true,"H26:S10:다른 선택을 생각하다":true,"H07:S05:짐승 돌봄에 복귀":true,"S22:H20:약재 약속의 확인":true,"H14:H22:장식 작업 재개":true,"S21:H23:각자의 지도":true},"logistics":{"orders":{"S07":{"status":"loaded","t":21660},"H30":{"status":"done","t":17100},"H11":{"status":"done","t":19080},"S25":{"status":"done","t":20520}},"funded":[{"id":"S07","t":13020},{"id":"H30","t":14220},{"id":"S07","t":14460},{"id":"H30","t":15660},{"id":"S07","t":15900},{"id":"H30","t":17100},{"id":"S07","t":18780},{"id":"H11","t":19080},{"id":"S07","t":20220},{"id":"S25","t":20520},{"id":"S07","t":21660}],"donations":[{"day":10,"id":"S18","n":0.5},{"day":10,"id":"H26","n":0.5},{"day":11,"id":"H32","n":0.5},{"day":12,"id":"H19","n":0.5},{"day":12,"id":"H31","n":0.5},{"day":13,"id":"S21","n":0.5},{"day":13,"id":"H09","n":0.5},{"day":14,"id":"H33","n":0.5},{"day":15,"id":"H34","n":0.5},{"day":15,"id":"S10","n":0.5},{"day":16,"id":"H19","n":0.5},{"day":16,"id":"H31","n":0.5}],"completed":[{"id":"S07","n":6,"t":14220},{"id":"H30","n":6,"t":14760},{"id":"S07","n":6,"t":15660},{"id":"H30","n":6,"t":16200},{"id":"S07","n":6,"t":17100},{"id":"H30","n":6,"t":17640},{"id":"S07","n":6,"t":19980},{"id":"H11","n":6,"t":20220},{"id":"S07","n":6,"t":21420},{"id":"S25","n":6,"t":21660}],"declined":[{"id":"S07","t":12780}],"guardNotes":[{"t":17100}],"worksite":{"seen":true,"plan":true},"relationTrial":{"status":"temporary_hold","t":17100,"actors":["H21","S06"],"dice":[5,2],"cost":"손에 남은 당김; 작업을 멈추고 정상 매듭 사용"}},"a04":{"version":4,"foodReserve":1,"pledges":{"H19":"paid","S18":"paid","H32":"paid"},"support":[{"id":"H19","n":1,"t":18540},{"id":"S18","n":1,"t":19980},{"id":"H32","n":1,"t":21420}],"spending":[{"t":17100,"carrier":"H30","earmark":0.5,"private":0.5},{"t":18780,"carrier":"S07","earmark":1,"private":0},{"t":19080,"carrier":"H11","earmark":1,"private":0},{"t":20220,"carrier":"S07","earmark":1,"private":0},{"t":20520,"carrier":"S25","earmark":1,"private":0},{"t":21660,"carrier":"S07","earmark":1,"private":0}],"trial":{"status":"unplanned","invited":[],"consent":[],"result":null},"guardRest":false,"brokerMeetings":[{"t":17340,"employer":"H03","worker":"H11","accepted":true},{"t":17640,"employer":"H03","worker":"S13","accepted":true},{"t":18540,"employer":"S06","worker":"S25","accepted":true}],"skill":{},"observation":{}}}}}
```

=== END ===

=== MANIFEST double-ridge-resume ===
{"related+":["double-ridge-why-and-handoff","double-ridge-diagrams"],"last_enriched_on":"2026-12-20"}
=== END ===

=== APPEND wiki/double-ridge-s09.md ===

## 핵심 도식

![유리 두 장 손상과 정상 반환된 죔틀 — 실제 상태 관찰과 법적 책임은 별개.](./images/double-ridge-day2-glass-and-clamp.svg)

[도식 모음](./double-ridge-diagrams.md).
=== END ===

=== MANIFEST double-ridge-s09 ===
{"related+":["double-ridge-diagrams"],"last_enriched_on":"2026-12-20"}
=== END ===

=== APPEND wiki/double-ridge-recast-03.md ===

## 핵심 도식

![최초 식량 운반망: 열두째 날 종료까지 24인분 인도.](./images/double-ridge-a03-food.svg)

![하문의 첫불: 두 음 사이의 음높이를 머릿속에서 조합한다.](./images/double-ridge-a03-between-notes.svg)

[도식 모음](./double-ridge-diagrams.md).
=== END ===

=== MANIFEST double-ridge-recast-03 ===
{"related+":["double-ridge-diagrams"],"last_enriched_on":"2026-12-20"}
=== END ===

=== APPEND wiki/double-ridge-recast-04.md ===

## 핵심 도식

![에란의 세 소개 계약. 정치 소속과 실제 노동 관계는 다르다.](./images/double-ridge-a04-eran-network.svg)

![줄과 매듭의 사이 — 잠시 붙듦과 호란의 손에 남은 당김.](./images/double-ridge-a04-rope-relation.svg)

![하역 대안: 현장 조사 완료, 빈 상자 시험 미실행.](./images/double-ridge-a04-transfer.svg)

[도식 모음](./double-ridge-diagrams.md).
=== END ===

=== MANIFEST double-ridge-recast-04 ===
{"related+":["double-ridge-diagrams"],"last_enriched_on":"2026-12-20"}
=== END ===

=== APPEND wiki/double-ridge-s00.md ===

## 다음 진행자 안내

[실험 목적과 인수 안내](./double-ridge-why-and-handoff.md)를 먼저 읽고 [최신 재개 장부](./double-ridge-resume.md)에서 시작한다. [핵심 도식](./double-ridge-diagrams.md)은 실제 진행의 관계와 조건을 그림으로 보존한다.
=== END ===

=== MANIFEST double-ridge-s00 ===
{"related+":["double-ridge-why-and-handoff","double-ridge-diagrams"]}
=== END ===

=== MANIFEST double-ridge-recast-02 ===
{"status":"활성 계보 · A02 과거 실행 · 정본 미채택"}
=== END ===

=== MANIFEST double-ridge-parallel-engine ===
{"status":"진행자용 · A02 과거 재현 자료"}
=== END ===

=== MANIFEST double-ridge-recast-03 ===
{"status":"활성 계보 · A03 과거 실행 · 정본 미채택"}
=== END ===

=== MANIFEST double-ridge-parallel-a03 ===
{"status":"진행자용 · A03 과거 재현 자료"}
=== END ===

=== MANIFEST double-ridge-recast-04 ===
{"status":"활성 계보 · A04 인수 시점 · 정본 미채택"}
=== END ===

=== MANIFEST double-ridge-parallel-a04 ===
{"status":"진행자용 · A04 최신 실행 함수 (인수 시점)"}
=== END ===

=== FILE editorial/ingestions/ing-20261220-double-ridge-handoff.json ===
{
  "id": "ing-20261220-double-ridge-handoff",
  "processed_on": "2026-12-20",
  "coverage": "visible-complete",
  "withheld_count": 0,
  "items": [
    {
      "id": "k01",
      "kind": "concept",
      "title": "두등 실험 목적과 다음 진행자 인수 절차",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-why-and-handoff",
          "section": "왜 이 시뮬레이션을 하는가"
        },
        {
          "doc_id": "double-ridge-resume",
          "section": "먼저 읽기"
        }
      ]
    },
    {
      "id": "k02",
      "kind": "curation",
      "title": "대화의 핵심 도식 SVG 복원",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-diagrams",
          "section": "현장과 두 날의 공통 역사"
        },
        {
          "doc_id": "double-ridge-recast-03",
          "section": "핵심 도식"
        },
        {
          "doc_id": "double-ridge-recast-04",
          "section": "핵심 도식"
        },
        {
          "doc_id": "double-ridge-s09",
          "section": "핵심 도식"
        }
      ]
    }
  ]
}
=== END ===
