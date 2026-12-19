# 두등 공동역 — A05 실행 장부

> 자동 생성 문서 카드. 직접 수정하지 않는다. 판단은 반드시 아래 원고의 해당 절 본문을 읽고 한다.

- id: `double-ridge-parallel-a05` · 분류: 롤플레잉 · 공개 · 원고: [wiki/double-ridge-parallel-a05.md](../../../wiki/double-ridge-parallel-a05.md) · 179,072자 · 절 6개
- 요약: A05 연속 실행 함수, 설정, 시작·종료 상태 및 판정.
- 태그: 두등, 시뮬레이션, 병렬 생활
- 수정일: 2026-12-20 · 실제 증보일: 미확인 · 검토: unassessed
- 관련 문서: `double-ridge-parallel-a04`, `double-ridge-recast-05`, `double-ridge-resume`, `double-ridge-parallel-a06`

## 절 목차

들여쓰기가 소제목 경로(상위 절 아래의 하위 절)다. `L시작–끝`은 원고 파일에서 그 절 고유 부분(하위 절 제외)의 줄 범위, 글자 수는 그 본문 분량, 8자리 해시는 그 줄들의 내용 지문으로 원고가 바뀌면 달라진다. 첫 문장은 위치 확인용이며 절의 내용을 대표하지 않는다.

- (도입부) · L2–3 · 69자 · `9e72c230` — A04 종료 상태에서 연속 실행.
- 실행 함수 · L5–448 · 41,534자 · `9d552bc8` — function simulate(state,roster,cfg,days=cfg.days){
- 고정 실행 설정 · L450–454 · 4,823자 · `e06a2d7c` — {"seed":19486703,"profiles":{"H01":["A","W","admin"],"H02":["G","C","craft"],"H03":["D","V…
- 시작 상태 +22680 · L456–460 · 45,776자 · `3b3a5e55` — {"minute":22680,"people":{"H01":{"zone":"V","known":2,"status":"정상","activity":"야간 휴식","fa…
- 일별 결과 · L462–466 · 2,273자 · `2d1b527a` — [{"day":17,"minute":24120,"active":60,"shortages":22,"substantiveActors":22,"substantive":…
- 실제 변화 사건 · L468–472 · 31,001자 · `3f905b03` — [{"t":22860,"kind":"식량 운반 완료","actors":["S07"],"detail":"파린이 6인분을 실제 부엌에 인도했다.","z":"E"},{…
- 종료 상태 +34200 · L474–480 · 53,482자 · `b8f55481` — 전체 이벤트와 shift는 재실행으로 복구할 수 있으며 최신 재개 장부에서는 압축한다.

## 장부에 기록된 반영 지식

- **실행 함수**
  - A05 실제 생활 선택 모듈과 연속 진행 · `ing-20261220-double-ridge-recast-05`
