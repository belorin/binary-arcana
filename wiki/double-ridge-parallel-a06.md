# 두등 공동역 — A06 실행 장부와 스포트라이트

> 활성 A06. 실행 코드와 기계 상태는 위키 본문에 중복하지 않는다. [25~27일](./double-ridge-recast-06.md) · [28~30일](./double-ridge-recast-06-days-28-30.md).

## 실행 함수

- [engine.mjs](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/engine.mjs) — 계산 및 일일 중지, 제안 검증, 실제 판정.
- [config.json](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/config.json) — 설정.
- [run.mjs](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/run.mjs) — 로컬 CLI.
- [기계 체크포인트](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/checkpoint.json) — 최신 상태. 전체를 AI 문맥에 넣지 않는다.
- [고정 능력 장부](./double-ridge-roster.md) — 기계 파싱; 해당 인물만 AI에 전달.

## A06 운영 원칙 — 사회적 인과와 서사 스포트라이트

- 계산기는 사람의 장소·시간·물자·돈·기존 약속·실제 동의를 계속 계산한다. 추적 식량 부족은 생리적 기아가 아니다. A05까지의 부족 수치는 보존하되 과거 배분 실패의 책임자를 소급해 정하지 않는다.
- 하루 한 번 추적 배분을 실제 접근한 장소에서 확인한다. 본인이 방문했거나 직접 전해 들은 경로만 대체 접근 후보가 된다. 먼 재고를 미리 알지 않는다. 한 사람의 배분은 최대 1인분. 실패 경험은 장소와 시각으로 개인별 기록된다. 생업 전체를 배분 실패만으로 봉쇄하지 않는다.
- 불만은 실제 관측, 당사자의 선택, 만나서 말할 기회가 있어야 생긴다. 서로 경험을 공유하거나 논의를 거절하거나 우선순위가 다를 수 있다. 실제 요청이 열리면 답변·연기·거절을 별도 기록하고, 기부자 자신이 요청 거절 후 분담을 보류하는 선택도 가능하다. 현재 갈등은 개인·사안·관계별 기록이며 전체 세력의 적대도나 폭력 수치가 아니다. 배분을 받았다고 이미 발생한 불만이 자동 삭제되지 않는다.
- 각 인물은 독립 스포트라이트 기회 크레딧을 매일 얻고, 특별한 실제 행동에서 추가 기회를 얻는다. 기본값 3, 하루 1 증가, 해당 사건 1 추가, 상한 12. 하루 최대 2명 검토, 비용 3, 재검토 간격 3일. 15일 이상 검토되지 않은 사람의 우선순위를 강하게 높인다. 같은 사건의 중복 배당을 피한다. 검토 기회는 사건 발생 보장이나 능력 보너스가 아니다.
- 하루가 끝나면 후보를 출력하고 멈춘다. AI는 선택된 인물의 목적, 실제 관계, 과거 경험과 능력 조건을 읽어 기존 후보표에 없던 행동을 설계한다. 작은 기예·우정·가족·문화·여행·관계 마법·정치·거절도 모두 후보가 된다. 행동 이유, 근거, 가능한 장소, 각자의 독립적 선택 확률, 결과/거절, 물리적 조건을 실행 전에 잠근다. 선택할 만한 장면이 없다면 이유를 남기고 넘긴다.
- 제안은 다음 두 날 안에 실제 동장소·시간·조건을 확인한다. 이미 선급·적재된 운반, 합의된 시험, 여행 약속, 실제 반환 및 비엔의 휴식 등 기존 우선 의무를 보호한다. 통상 연습과 같은 미확정 일정은 경쟁할 수 있다. 사람을 억지로 만나게 하지 않는다. 합의가 성립한 미래 약속만 해당 장소를 일정 후보에 넣는다.
- 허용 효과: 관찰, 대화와 기억, 미결 요청, 합의된 후속 만남, 실제 자금 이전, 이미 발견한 능력의 공개 또는 조건이 정확한 능력 사용. 물리적 새 효과·미발견 능력·관계 기예·새 인물·새 경제 제도 등 아직 지원되지 않는 판정은 무리하게 서술로 상태를 바꾸지 말고 별도 사전 모듈을 추가한다. AI 제안의 질적 사실 및 당사자의 관측은 상태에 남으며 다음 진행자가 그것을 실제 인과로 사용한다. 수치·동의·사실 검사는 자동화되지만 자연어 조건의 의미적 정확성은 진행자가 별도 검토한다.
- 25~27일 실행은 세 엔진 개정 커밋에 고정한다. 25일의 첫 두 후보는 같은 장면이었고 한 번만 합주 제안을 판정했다. 26일부터 같은 실제 사건의 중복 선택을 막았다. 27일부터 15일 이상 소외된 인물 우선순위를 보강했다. 이전 날의 사건·난수를 재굴림하지 않았다.

## 실행 명령

저장소 루트에서 실행한다. 상태를 수정하지 않고 후보 요약을 확인한다.

```sh
node scripts/double-ridge/a06/run.mjs --inspect
node scripts/double-ridge/a06/run.mjs --person S23
node scripts/double-ridge/a06/run.mjs --decisions /tmp/focus.json --out /tmp/next.json
```

`--decisions`는 현재 offers 각 항목에 대한 JSON 배열이며, 저장소 상태를 자동 변경하지 않는다. 로컬 Node를 쓸 수 없으면 GitHub connector에서 함수·설정·명부·상태를 코드 실행 환경에 직접 받아 파싱하고, `briefA06` 결과만 모델에게 전달한다. `submitA06`의 필드 검증을 이용한다. 상세 행동을 제안하기 전 `personA06`으로 필요한 사람만 확인한다. 출력은 하루의 의미 있는 사건과 최대 2개의 다음 후보로 제한한다.

제안은 `id, actors, zone, slot(선택), label, reason, evidence, chances, accepted, declined, effect, requires(선택), minPurse(선택)`를 갖는다. 각 offer에 대해 `{id, skip:true, reason}`도 가능하다. 효과별 추가 필드는 함수에 정의한다. 능력 판정은 실제 조건을 명시하고 이미 발견한 힘만 의식적으로 쓴다. `ability`는 실패 서술과 임계값도 필요하다. AI가 성공을 선언하는 것은 금지하며 실제 독립 동의와 주사위가 적용된다.

## 고정 시작과 재현

[A05 종료의 기계 시작 상태](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/start.json), [25~27일의 실제 제안·판정 장부](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/batch-25-27.json). 처음부터 모든 날을 하나의 최신 엔진으로 재계산하지 않는다. 실행 버전 고정: [25일](https://github.com/belorin/binary-arcana/commit/c1b453bce9ec6f917afc8d80841900ae8acd888f), [26일](https://github.com/belorin/binary-arcana/commit/2cef2fce2f74bcf98ffafa91202a1af35ffa4bc7), [27일](https://github.com/belorin/binary-arcana/commit/08c4363203bb37d882e4b54fd73016b5542308d0). 각 날의 시작 상태와 제안으로 같은 함수 두 번 실행 결과 전체 일치, 화폐 310 보존 및 추적 식량 수지 검증. 25일은 수정된 코드에서도 실제 사건과 난수가 동일함을 추가 확인했다. CLI는 작성했으며 함수 자체는 JS 실행 환경에서 검증했다. 로컬 Node CLI의 실행은 이번 환경에서 직접 확인하지 않았다.

## 종료 상태

최신 상태는 [재개 장부](./double-ridge-resume.md)의 포인터와 실제 파일을 확인한다. 현재 +42840, day 31, seed 3606469390. 새 후보는 비엔·모엔이다. A06의 한계: 임시 확률과 세 블록 시간 모형, 가계·영양·정치 제도의 미모형화, AI 자연어 효과의 의미 검증은 사람/진행자가 담당. 서사 기억은 실제로 저장되지만 새 장면의 장기적 결과를 자동 추론하는 일반 모델은 아니다. 새로운 인과가 필요하면 모듈 확장.

A06은 31일 아침에 끝나고 [A07](./double-ridge-a07-design.md)로 이어진다. A06의 함수와 상태는 그 역사의 재현에만 쓴다.

## 28~30일 연속 진행의 재현

[28일 아침의 고정 입력](https://github.com/belorin/binary-arcana/blob/85a9ce48694a89c0943cae283b59f60b4dda51c7/scripts/double-ridge/a06/checkpoint.json), [고정 실행 코드·설정](https://github.com/belorin/binary-arcana/tree/351d56c6ce38ad18f3e6f06a603bca376b0a2164/scripts/double-ridge/a06), [실제 제안과 판정](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/batch-28-30.json). 기존 25~27일을 다시 굴리지 않았다. 새 후속 조건 두 가지는 [실행 주석](https://github.com/belorin/binary-arcana/blob/main/scripts/double-ridge/a06/FOLLOWUPS.md)에 있다. 예전 시험에서 AI 후보를 건너뛴 비교 결과와, 매일 후보를 실제 검토한 이번 활성 정본을 섞지 않는다.
