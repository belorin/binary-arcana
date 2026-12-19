# 두등 공동역 — 병렬 생활 실행 함수

> 자동 생성 문서 카드. 직접 수정하지 않는다. 판단은 반드시 아래 원고의 해당 절 본문을 읽고 한다.

- id: `double-ridge-parallel-engine` · 분류: 롤플레잉 · 공개 · 원고: [wiki/double-ridge-parallel-engine.md](../../../wiki/double-ridge-parallel-engine.md) · 139,486자 · 절 7개
- 요약: 고정 시드와 초기 상태, 독립 행동 후보·거래·식량·갈등 및 재현 실행.
- 태그: 두등, 시뮬레이션, 병렬 생활
- 수정일: 2026-12-19 · 실제 증보일: 2026-12-19 · 검토: unassessed
- 관련 문서: `double-ridge-recast-02`, `double-ridge-resume`, `double-ridge-roster`

## 절 목차

들여쓰기가 소제목 경로(상위 절 아래의 하위 절)다. `L시작–끝`은 원고 파일에서 그 절 고유 부분(하위 절 제외)의 줄 범위, 글자 수는 그 본문 분량, 8자리 해시는 그 줄들의 내용 지문으로 원고가 바뀌면 달라진다. 첫 문장은 위치 확인용이며 절의 내용을 대표하지 않는다.

- (도입부) · L2–3 · 251자 · `581dafa2` — 활성 A02, 정본 미채택.
- 실행 방식 · L5–7 · 291자 · `8b3d3f44` — simulate(state, roster, cfg, days)에서 state.parallel이 없으면 초기화하고, 있으면 현재 day·seed에서 계속한다.
- 실행 함수 · L9–300 · 28,744자 · `0fe0bda2` — function simulate(state,roster,cfg,days=cfg.days){
- 고정 실행 설정 · L302–306 · 3,378자 · `119bbe06` — {"seed":19486703,"profiles":{"H01":["A","W","admin"],"H02":["G","C","craft"],"H03":["D","V…
- 시작 상태 +2520 · L308–312 · 13,338자 · `c08a90c2` — {"minute":2520,"people":{"H01":{"zone":"A","known":2,"status":"정상","activity":"새 날의 공구","f…
- A02 실제 변화 사건 및 판정 · L314–318 · 32,689자 · `34889ef9` — [{"t":2700,"kind":"첫날 일당 처리","actors":["H01","S01","S11"],"detail":"옛길 2, 새역 2 단위를 로엠에게 맡김.
- A02 종료 상태 · L320–324 · 35,512자 · `9d3ef990` — {"minute":12600,"people":{"H01":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","fa…
- A01 종료 상태(비교 자료) · L326–330 · 25,139자 · `d32185db` — {"minute":12600,"people":{"H01":{"zone":"K","known":2,"status":"정상","activity":"야간 휴식","fa…

## 장부에 기록된 반영 지식

- **실행 함수**
  - 두등 병렬 생활 재실행과 구조적 한계 수정 · `ing-20261219-double-ridge-recast-02`
