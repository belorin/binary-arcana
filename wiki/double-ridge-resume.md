# 두등 공동역 분쟁 — 최신 재개 장부

> 진행자용 · 활성 계보 A07 · 정본 미채택 · +51480분(서른일곱째 날 오전 6시). [A07 설계](./double-ridge-a07-design.md) · [A07 첫 엿새](./double-ridge-recast-07.md) · [고정 능력 장부](./double-ridge-roster.md)

## 먼저 읽기

[실험 목적과 인수 안내](./double-ridge-why-and-handoff.md), 이 짧은 장부, [A07 설계](./double-ridge-a07-design.md)를 먼저 읽는다. A07의 헌법은 한 문장이다. **사람은 자기에게 걸린 것을 짊어지고, 겪은 일이 그것을 바꾸며, 행동은 그것에서 나온다. 일상은 걸린 것이 재능과 부딪히는 무대로만 서술한다.** 기계 파일은 실행 환경에서 직접 읽고, AI 문맥에 통째로 넣지 않는다.

## 재개 원칙

- 60명과 180개 고정 능력, 공통 역사 S00~S09, 활성 계보 A02~A06, 그리고 A07을 이어 간다. S10~S16과 A01 비교 분기는 섞지 않는다.
- 사람의 뜻에는 주사위를 굴리지 않는다. 동의·거절·떠남은 걸린 것과 흔적에서 이유와 함께 정한다. 주사위는 세계의 불확실성에만 쓴다.
- 모든 장면은 참가자 전원에게 흔적을 남긴다. 미정으로 남기지 않는다.
- 새 사람은 등장 전에 명부에 잠근다. 역사와 결과를 만들려고 재굴림하지 않는다.

## 열째 날 개작 — 우선 적용

[기존 운영 검토](./double-ridge-review-01.md)의 질적 원칙을 유지한다. 계보를 보존하되, 모형 자체의 결함은 개작한다. 사람의 삶을 경제 수치나 정치 소속으로 환원하지 않는다. A07은 이 원칙을 이어 다시 설계한 것이다.

## 다음 실행

1. `node scripts/double-ridge/a07/run.mjs replay`로 최신 상태가 재현되는지 확인한다.
2. `run.mjs agenda`로 압력이 높은 사람과 충돌 후보를 본다. 필요한 사람만 `run.mjs person ID`로 읽는다.
3. `days/day-37.json`에 장면을 쓴다. 같은 날 뒤 장면이 앞 장면의 판정에 달려 있으면 `run.mjs preview`로 앞 장면만 확인한 뒤 이어 쓴다.
4. `run.mjs day days/day-37.json`으로 적용하고 다시 `replay`로 검사한다.
5. 위키에는 장면의 질적 기록과 이 재개 장부를 수신함 절차로 한 번에 반영한다.

먼저 다룰 것: 압력이 9를 넘은 사엘린과 하엘. 37일 아침에는 동쪽 첫 마을에서 돌아오는 여온·레온, 선급된 티온의 운반이 있다. 문턱이 고쳐졌는데도 갱신되지 않은 마론 같은 걸린 것을 대상 상태에 맞춰 바로잡는 규칙은 아직 없다. [A07 설계](./double-ridge-a07-design.md)의 한계 절을 참고한다.

## 최신 종료 상태

- **기계 정본:** [scripts/double-ridge/a07/state.json](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a07/state.json). 시작 상태 [start.json](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a07/start.json)과 [결정 파일](https://github.com/belorin/binary-arcana/tree/main/scripts/double-ridge/a07/days)로 재현한다.
- 서른일곱째 날 오전 6시. 발견 102/180. 역과 두 생활권에 53명이 있다. 소린·보민·두아·데린 가족은 떠났다. 아민은 서쪽 길에, 여온·레온은 동쪽 길에 있다.
- 화폐 315.5(시작 310 + 외부 유입 12 − 외부 유출 6.5). 공동금은 옛길·새역 모두 0, 맡김 함 4(셈: 바엘·오벨), 부엌 0.5. 미납 일당은 옛길 1, 새역 1(나루엔).
- 문턱돌은 결대로 쪼개 접속으로 이은 하나의 돌이다(두 쪽 이름의 공동 수선). 원본 계약 진위와 영구 관리권은 미결이다. 창고에는 첫 외지인 맡김 계약에 따른 고람의 짐 여덟 짐짝이 있다. 하렌이 단독 보증했고, 무해 조항이 붙었다. 지붕은 고쳐졌고 메론이 검수자로 기록되었다.
- 봄의 약속: 상단의 짐 찾기, 미엘의 품삯 짐꾼 자리, 세린의 역 장터 방문.

## 이전 활성 계보

- [A06 25~27일](./double-ridge-recast-06.md) · [A06 28~30일](./double-ridge-recast-06-days-28-30.md) · [A06 실행 장부](./double-ridge-parallel-a06.md)
- [A05](./double-ridge-recast-05.md) · [A04](./double-ridge-recast-04.md) · [A03](./double-ridge-recast-03.md) · [A02](./double-ridge-recast-02.md)
- [열째 날 운영 검토](./double-ridge-review-01.md) · [핵심 도식](./double-ridge-diagrams.md)
