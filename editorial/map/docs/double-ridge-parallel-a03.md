# 두등 공동역 — A03 실행 장부

> 자동 생성 문서 카드. 직접 수정하지 않는다. 판단은 반드시 아래 원고의 해당 절 본문을 읽고 한다.

- id: `double-ridge-parallel-a03` · 분류: 롤플레잉 · 공개 · 원고: [wiki/double-ridge-parallel-a03.md](../../../wiki/double-ridge-parallel-a03.md) · 116,198자 · 절 5개
- 요약: A03 실행 함수, 입력과 결과, 난수 상태.
- 태그: 두등, 시뮬레이션, 병렬 생활
- 수정일: 2026-12-19 · 실제 증보일: 2026-12-19 · 검토: unassessed
- 관련 문서: `double-ridge-recast-03`, `double-ridge-parallel-engine`, `double-ridge-resume`

## 절 목차

들여쓰기가 소제목 경로(상위 절 아래의 하위 절)다. `L시작–끝`은 원고 파일에서 그 절 고유 부분(하위 절 제외)의 줄 범위, 글자 수는 그 본문 분량, 8자리 해시는 그 줄들의 내용 지문으로 원고가 바뀌면 달라진다. 첫 문장은 위치 확인용이며 절의 내용을 대표하지 않는다.

- (도입부) · L2–3 · 76자 · `221a2760` — 활성 A03 함수와 설정.
- 실행 함수 · L5–333 · 32,338자 · `55b2250a` — function simulate(state,roster,cfg,days=cfg.days){
- 고정 실행 설정 · L335–339 · 3,378자 · `d08c1336` — {"seed":19486703,"profiles":{"H01":["A","W","admin"],"H02":["G","C","craft"],"H03":["D","V…
- 시작 상태 +12600 · L341–345 · 35,512자 · `08177fff` — {"minute":12600,"people":{"H01":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","fa…
- 실제 변화 사건 · L347–351 · 4,978자 · `67a52a5f` — [{"t":12780,"kind":"공동 식량 운반비 분담","actors":["S18"],"detail":"비엔은 운반비 0.5 모형 단위를 누에에게 맡긴다.
- 종료 상태 · L353–357 · 39,821자 · `c680a67d` — {"minute":16920,"people":{"H01":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","fa…

## 장부에 기록된 반영 지식

- **실행 함수**
  - A03 운반·생활·관계 기예 진행 · `ing-20261219-double-ridge-recast-03`
