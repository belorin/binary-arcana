# 두등 공동역 분쟁 — 최신 재개 장부

> 진행자용 · 활성 계보 A08(A08.2 보정) · 정본 미채택 · +65880분(마흔일곱째 날 오전 6시). [A08 설계](./double-ridge-a08-design.md) · [37~41일](./double-ridge-recast-08.md) · [42~46일](./double-ridge-recast-09.md) · [고정 능력 장부](./double-ridge-roster.md)

## 먼저 읽기

[실험 목적과 인수 안내](./double-ridge-why-and-handoff.md), 이 짧은 장부, [A08 설계](./double-ridge-a08-design.md)를 먼저 읽는다. A08의 헌법은 이렇다. **사람은 자기 욕망을 끝까지 밀고 간다. 세계와 타인은 그 길에 값을 매길 뿐 대신 고르지 않는다. 사람은 자기가 아는 만큼 남을 믿고, 두려워하고, 노린다. 진행자는 돌보는 사람이 아니라 기록하는 사람이다.** 기계 파일은 실행 환경에서 직접 읽고, AI 문맥에 통째로 넣지 않는다.

## 재개 원칙

- 60명과 180개 고정 능력, 공통 역사 S00~S09, 활성 계보 A02~A07, 그리고 A08을 이어 간다. S10~S16과 A01 비교 분기는 섞지 않는다.
- 모든 선택은 욕망이 끝까지 원하는 행동부터 적는다. 덜 하는 선택은 굴린 기질, 지갑, 지식으로만 정당화한다.
- 선택의 근거(basis)는 그 사람의 가장 무거운 걸린 것(2 이내)이다. 편의 무게와 굶주림도 걸린 것이다. 굶주림은 덜 할 이유를 하나씩 지운다.
- 사람의 뜻에는 주사위를 굴리지 않는다. 세계의 사실과 몸싸움의 결과는 띠를 미리 잠근 뒤 굴린다.
- 모든 장면은 참가자 전원에게 흔적을 남긴다. 해와 위협은 원한으로 남고, 연대와 소문을 타고 옮겨 간다. 진상은 미정으로 남기지 않는다.
- 고칠 것을 찾으면 시험판을 굴려 고친 뒤 정본을 잇는다. 시험판은 정본이 아니며, 정본과 다른 난수열을 쓴다.

## 열째 날 개작 — 우선 적용

[기존 운영 검토](./double-ridge-review-01.md)의 질적 원칙을 유지한다. 계보를 보존하되, 모형 자체의 결함은 개작한다. 사람의 삶을 경제 수치나 정치 소속으로 환원하지 않는다. A07과 A08은 이 원칙을 이어 다시 설계한 것이다.

## 다음 실행

1. `node scripts/double-ridge/a08/run.mjs replay`로 최신 상태가 재현되는지 확인한다.
2. `run.mjs agenda`로 압력, 원한, 충돌, 폭발 위험, 오늘 검토할 깃발을 본다. 필요한 사람만 `run.mjs person ID`로 읽는다.
3. `days/day-47.json`을 쓴다. 역에서 밤을 다른 곳에서 나는 사람은 night에, 부엌 순서·제외·포위는 kitchen에 적는다. 같은 날 뒤 장면이 앞 판정에 달려 있으면 `run.mjs preview`로 앞 장면만 확인한 뒤 이어 쓴다.
4. `run.mjs day days/day-47.json`으로 적용하고 `replay`로 검사한다.
5. 위키에는 장면의 질적 기록과 이 재개 장부를 수신함 절차로 반영한다.

47일 새벽에는 새역의 창고 탈환이 예정되어 있다(이르안, 비엔 합류 가능). 창고 안의 타렌은 굶주림 3인데도 짐짝을 거절했다. 누에는 외상 국 한 그릇 뒤 굶주림 3이다. [A08 설계](./double-ridge-a08-design.md)의 남은 한계, 특히 편의 무게가 다시 10에 붙는 문제와 돈이 한쪽으로만 빠져나가는 문제를 먼저 볼 것.

## 최신 종료 상태

- **기계 정본:** [scripts/double-ridge/a08/state.json](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a08/state.json). 시작 상태 [start.json](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a08/start.json)과 [결정 파일](https://github.com/belorin/binary-arcana/tree/main/scripts/double-ridge/a08/days)로 재현한다.
- 마흔일곱째 날 오전 6시. 역과 두 생활권에 54명이 있다. 발견은 102/180이다.
- 중상: 마론, 나루엔, 루멜(개울목으로 돌아감). 경상: 타렌, 아민, 페린, 노빈, 하문. 굶주림: 타렌 3, 누에 3, 베아 2.
- 창고: 나엘, 호란, 타렌이 안에 있고 새역 넷이 포위 중이다. 고람의 말린 과일 짐짝 하나가 절반 비었다(맡김 약속 위반). 맡김 함 3은 바엘·오벨이 닫았다.
- 공방: 새역이 지킨다. 새역과 동쪽 마을은 42일에 새 역과 창고를 공동 재산이라고 선언했다.
- 화폐 263.03. 공동금은 양쪽 모두 0, 부엌 0.5. 지갑이 1.5단위 아래인 사람이 열둘이다.
- 원한 총량은 옛길→새역 61.6, 새역→옛길 66.5다.

## 이전 활성 계보

- [A08 37~41일](./double-ridge-recast-08.md)
- [A07 설계](./double-ridge-a07-design.md) · [A07 31~36일](./double-ridge-recast-07.md)
- [A06 25~27일](./double-ridge-recast-06.md) · [A06 28~30일](./double-ridge-recast-06-days-28-30.md) · [A06 실행 장부](./double-ridge-parallel-a06.md)
- [A05](./double-ridge-recast-05.md) · [A04](./double-ridge-recast-04.md) · [A03](./double-ridge-recast-03.md) · [A02](./double-ridge-recast-02.md)
- [열째 날 운영 검토](./double-ridge-review-01.md) · [핵심 도식](./double-ridge-diagrams.md)
