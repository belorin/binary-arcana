---
message: story: 두등 공동역 가변 시간과 오후 2시 20분
---

=== FILE wiki/double-ridge-s04.md ===
# 두등 공동역 분쟁 — 오후 1시부터 2시 20분

> **제2회 역사 시뮬레이션 진행 기록 · 정본 미채택.** [정오 60분](./double-ridge-s03.md)의 상태에서 80분을 가변 간격으로 실행했다. [60인 능력 장부](./double-ridge-roster.md)의 작용은 그대로 유지한다.

## 가변 시간과 지속 작업

사건 밀도에 맞추어 2~10분 간격을 사용한다. 다음 사건 시각과 행동은 서술자가 선언하고, 계산 함수는 예정된 작업 종료를 건너뛰거나 작업 중인 사람을 다른 장소로 이동시키지 못하도록 검사한다. 지급 확인서 초안 작성에는 20분을 배정하였다. 통로 하나의 이동 시간은 기존 2분을 유지하며, 가변 간격에 허용되는 최단 경로를 계산한다. 중간 통로에서의 접촉은 자동으로 발생하지 않는다. X는 외곽 추적 경계이며 같은 X의 사람을 같은 공간으로 간주하지 않는다. Y와 Z는 갈라지는 외곽 길로, 정확한 지도와 마을 도착은 아직 확정하지 않는다.

고원의 오후 찬바람은 이번 실행 전에 +120분에 발생하도록 정한 환경 사건이다. 아민의 기존 능력으로 +100분에 징후를 감지한다. 판정 결과나 전쟁을 유발하기 위해 사후 변경하지 않았다. 두 불확실 협의의 세 결과를 조합한 9가지 경로를 사전에 검사한 뒤 실제 난수를 사용했다. 능력의 정상 작용과 일상에는 불필요한 판정을 하지 않는다. 여전히 인물의 선택, 능력 작용의 의미와 환경 사건의 설정은 서술자의 판단이며 독립 에이전트 모델이나 정밀 물리 엔진은 아니다.

## 시간별 인원

| 시점(정오 기준 분) | 간격 | A | B | C | D | E | F | G | X | Y | Z | 발견 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| +62 | 2 | 9 | 5 | 10 | 13 | 8 | 4 | 7 | 0 | 2 | 2 | 100 |
| +66 | 4 | 9 | 7 | 9 | 13 | 8 | 3 | 7 | 0 | 2 | 2 | 100 |
| +72 | 6 | 9 | 7 | 8 | 14 | 7 | 4 | 7 | 0 | 2 | 2 | 100 |
| +82 | 10 | 10 | 4 | 8 | 14 | 8 | 4 | 8 | 0 | 2 | 2 | 100 |
| +90 | 8 | 10 | 4 | 11 | 13 | 8 | 4 | 6 | 0 | 2 | 2 | 100 |
| +96 | 6 | 10 | 4 | 11 | 13 | 8 | 4 | 6 | 0 | 2 | 2 | 100 |
| +100 | 4 | 8 | 6 | 9 | 13 | 8 | 4 | 8 | 0 | 2 | 2 | 100 |
| +104 | 4 | 8 | 5 | 9 | 14 | 8 | 4 | 8 | 0 | 2 | 2 | 100 |
| +108 | 4 | 9 | 3 | 9 | 15 | 8 | 4 | 8 | 0 | 2 | 2 | 100 |
| +114 | 6 | 8 | 5 | 10 | 12 | 9 | 4 | 8 | 0 | 2 | 2 | 100 |
| +120 | 6 | 9 | 3 | 11 | 10 | 10 | 5 | 7 | 1 | 2 | 2 | 100 |
| +126 | 6 | 9 | 6 | 3 | 10 | 10 | 5 | 12 | 1 | 2 | 2 | 100 |
| +132 | 6 | 13 | 3 | 3 | 10 | 7 | 8 | 9 | 3 | 2 | 2 | 100 |
| +140 | 8 | 9 | 5 | 2 | 10 | 8 | 7 | 12 | 3 | 2 | 2 | 100 |

## 사건과 판정

| 시점(분) | 장소·사건 | 행위자·판정 | 결과 |
| --- | --- | --- | --- |
| +62 | 이동 | S05 X→Y | 가축 돌봄 마을 방향 |
| +62 | 이동 | S12 X→Y | 가축 돌봄 마을 방향 |
| +62 | 이동 | H11 X→Z | 친구와 귀환하는 길 |
| +62 | 이동 | S25 X→Z | 친구와 귀환하는 길 |
| +62 | 이동 | S11 A→B | 작업자 의견 확인 준비 |
| +62 | 이동 | H07 G→C | 귀환 시간 확인 |
| +62 | A 지급 확인서 초안 착수 | H28, H34, H10 | 기존 운반 몫에 관한 확인서를 작성하기 시작한다. 실제 지급과는 구별한다. |
| +62 | Z 귀가하는 친구 | H11, S25 | 미엘은 오늘 받으려던 돈이 아직 없다고 푸념한다. 티온은 확인서가 나오면 다시 들르자고 한다. |
| +62 | Y 가축 돌봄 길 | S05, S12 | 두 사람은 같은 방향으로 걷되 각자의 생업과 가족을 생각한다. 도착은 아직 확인하지 않는다. |
| +62 | A 회의실 휴식 | H01, S01, H04, S23, S26, S04 | 대표와 계약인들은 기록자들이 일을 마칠 때까지 쉰다. |
| +66 | 이동 | S11 B→C | 작업자 의견 확인 |
| +66 | 이동 | H19 C→B | 통행 확인 |
| +66 | 이동 | H07 C→B | 출입구에서 동생을 기다림 |
| +66 | 이동 | H31 E→A→B | 잠시 바깥 공기 |
| +66 | 이동 | H29 F→E | 물 마시러 이동 |
| +66 | C 안전 문제의 독립 | S11, H12, S09, H03, S02, S24 | 나빈과 이벤이 금 간 문턱의 이용을 피하자고 한다. 유급 수선은 여전히 보류한다. |
| +66 | B 경비의 휴식 | H31, H25, S18 | 에마는 양쪽 경비와 잠깐 대화한다. 지금까지 다친 사람은 없다. |
| +66 | E 부엌 일상 | H29, H09, H26, H33, S07, S20 | 마이가 물을 마시는 동안 다른 사람들은 식기를 정리한다. |
| +72 | 이동 | S11 C→B | 균열 안내 전달 |
| +72 | 이동 | H19 B→A | 작업 종료 소식 전달 |
| +72 | 이동 | H29 E→F | 악기 자리 복귀 |
| +72 | 이동 | S04 A→B→D | 상인 의견을 다시 들으러 감 |
| +72 | B 균열 안내 | S11 | 작업장 문턱을 피하라는 의견을 경비에게 알린다. |
| +72 | D 시장 여행 계획 | H16, S21, S15, S06, S04 | 상인들은 앞으로의 교역 방향과 날이 남은 동안의 일정을 이야기한다. |
| +72 | B 기다리는 사람 | H07 | 보민은 아직 동생과 만나지 못해 머무른다. |
| +82 | due | receipts | 확인서 초안 작성 종료 |
| +82 | 이동 | S11 B→A | 확인서 결과 확인 |
| +82 | 이동 | H31 B→A→E | 부엌으로 복귀 |
| +82 | 이동 | H07 B→A→G | 귀환 전 짐 정리 |
| +82 | A 확인서 문구 합의 | H28, H34, H10, H01, S01, S11 / 2+5=7 | 공동으로 확인된 몫만 문서화한다. |
| +82 | F 그림을 건네다 | S08, H17, H29, S19 | 셀라가 풍경 그림을 다린에게 보여 준다. 마이와 하문은 음악 이야기를 계속한다. |
| +82 | D 장터 마감 준비 | S04, H05, H22, S15, S16, S21 | 각자의 의견을 듣고 일부 물건을 정리한다. |
| +90 | 이동 | S04 D→B→A | 상인 의견 전달 |
| +90 | 이동 | H19 A→B→C | 작업장 확인 |
| +90 | 이동 | H08 G→C | 공방 자재 확인 |
| +90 | 이동 | H23 G→C | 치수 확인 |
| +90 | A 수선비 재협의 요청 | S11, S04, H01, S01, H34, S26 | 당일 안전에 필요한 수선 비용만 따로 협의하자고 제안한다. |
| +90 | C 공방 자재와 문턱 | H08, H23, H12, S09, S02, H19 | 공방에 쓸 자재와 문턱 수선 재료를 구별한다. 아민은 문턱 회피 안내를 직접 듣는다. |
| +90 | Z 귀환하는 노동자 | H11, S25 | 두 사람은 집 쪽으로 이동 중이다. 확인서 결과는 아직 모른다. |
| +96 | A 당일 수선 비용 재협의 | H01, S01, H34, H28, S11, S04, S26 / 6+6=12 | 오늘 필요한 안전 수선 비용을 공동으로 부담하기로 약속한다. 지출 내역은 뒤에 정리한다. |
| +96 | F 평범한 오후 | H17, S08, H29, S19 | 악기와 그림을 놓고 각자 시간을 보낸다. |
| +96 | Y 외곽의 두 사람 | S05, S12 | 가축을 돌볼 곳으로 이동을 계속한다. |
| +100 | 이동 | S11 A→B | 협의 결과 전달 |
| +100 | 이동 | S04 A→B | 시장으로 복귀 준비 |
| +100 | 이동 | H08 C→G | 자재 정리 |
| +100 | 이동 | H23 C→G | 치수 전달 |
| +100 | B 경비에게 비용 결과 0 | S11 | 당일 안전 수선 공동 부담라는 결과를 그대로 알린다. |
| +100 | C 찬 기운의 징후 | H19 | 귀가 울린다. 아민은 주변 공기가 한 시간 안에 급격히 차가워질 것임을 알아차린다. 정확한 시점은 알지 못한다. |
| +100 | G 공방 정리 | H08, H02, H15, H24, H23, S14 | 타렌은 자신이 그린 선 안의 느슨한 자재를 함께 옮긴다. 사람이나 고정 벽은 건드리지 않는다. |
| +104 | 이동 | S11 B→C | 협의 결과 전달 |
| +104 | 이동 | H19 C→B | 경비에게 추위 징후 전달 |
| +104 | 이동 | S04 B→D | 시장 복귀 |
| +104 | C 작업장 비용 결과 0 | S11 | 당일 안전 수선 공동 부담라는 결과를 그대로 알린다. |
| +104 | B 추위 경고 | H19 | 곧 추워질 것이라고 말한다. |
| +104 | D 시장 대화 | S04, H05, H22, S15, S21 | 대표들이 비용을 다시 논의한 소식을 전하고 장사 이야기를 나눈다. |
| +108 | 이동 | H19 B→A | 대표에게 날씨 경고 |
| +108 | 이동 | S17 B→D | 장터에 경고 전달 |
| +108 | A 회의실 경고 | H19 | 한 시간 안에 급격히 추워질 수 있다고 알린다. |
| +108 | D 장터 경고 | S17 | 아민에게 들은 경고라고 밝히고 장터 사람들에게 전달한다. |
| +108 | C 수선의 조건 | H12, S09, S24, H32 | 장인들은 비용 협의의 결과와 필요한 재료를 대조한다. 문턱의 구조 작업은 아직 시작하지 않는다. |
| +114 | 이동 | H19 A→G | 공방에 경고 |
| +114 | 이동 | S17 D→E | 부엌에 경고 |
| +114 | 이동 | H13 D→B | 천막 물건을 싸고 이동 |
| +114 | 이동 | S04 D→B | 회의실로 갈 준비 |
| +114 | 이동 | H07 G→C | 작업장으로 이동 |
| +114 | G 공방 경고 | H19 | 기온이 떨어질 가능성을 전한다. |
| +114 | E 부엌 경고 | S17 | 아민의 말을 전한다. |
| +114 | B 천막 장사꾼 | H13, H25, S18 | 에목은 오늘 일찍 돌아가겠다고 말한다. |
| +120 | environment | 환경 | {"wind":"평소보다 강해짐","temperature":"급격히 낮아짐"} |
| +120 | 이동 | H19 G→C | 작업장에 날씨 소식 |
| +120 | 이동 | S17 E→F | 쉼터에 소식 |
| +120 | 이동 | S04 B→A | 대표와 상의 |
| +120 | 이동 | H13 B→X | 물건 챙겨 역 밖으로 떠남 |
| +120 | 이동 | H27 D→E | 물건을 싸고 안쪽으로 |
| +120 | 이동 | S03 D→E | 천을 싸고 쉬러 이동 |
| +120 | C 찬바람 도래 | H19, H12, S09, H03, S02, H30, H32, S13, S24, S11, H07 | 찬 공기가 작업장으로 들어온다. 사람들은 하던 일을 마치고 안쪽으로 들어갈 준비를 한다. |
| +120 | F 쉼터의 날씨 | S17 | 추워졌다는 사실을 알린다. |
| +120 | A 회의실의 판단 | H01, S01, S04, S26 | 양 대표는 사람들의 휴식과 이동이 계약권 문제와 별개임을 인정한다. |
| +120 | E 부엌 자리 마련 | H09, H26, H31, H33, S07, S20, H27, S03, H14, S10 | 사람들이 식기를 정리하고 안쪽 자리를 나눠 쓴다. |
| +126 | 이동 | H03 C→G | 공방으로 이동 |
| +126 | 이동 | H30 C→G | 수레 정리 후 안쪽으로 |
| +126 | 이동 | S02 C→G | 건축가와 대화 |
| +126 | 이동 | S24 C→G | 공방 이동 |
| +126 | 이동 | H32 C→B | 작업 마감 |
| +126 | 이동 | S13 C→B | 귀가 준비 |
| +126 | 이동 | H19 C→B | 통행 상태 확인 |
| +126 | 이동 | H07 C→G | 귀환 준비 |
| +126 | G 빈 방의 한계 | S14, H02, H08, S02, H03, H30, S24 | 오엘은 방 내부를 넓히는 힘을 생각하지만 사람들이 차 있는 공방에는 적용할 수 없다. 빈 방의 위치와 이용 조건을 확인하자고 제안한다. |
| +126 | B 귀가 준비 | H19, H25, S18, H32, S13 | 작업을 마친 두 사람은 떠날 준비를 한다. 경비는 통행을 폐쇄하지 않는다. |
| +126 | C 문턱 기록 | H12, S09, S11 | 균열의 상태를 기록한다. 기온 변화가 곧 균열 확대라는 가정은 하지 않는다. |
| +132 | 이동 | S14 G→A | 빈 방 사용 문의 |
| +132 | 이동 | H02 G→A | 동행 |
| +132 | 이동 | H08 G→A | 사용 조건 문의 |
| +132 | 이동 | H19 B→A | 앞마당 소식 전달 |
| +132 | 이동 | H32 B→X | 역을 떠남 |
| +132 | 이동 | S13 B→X | 역을 떠남 |
| +132 | 이동 | H31 E→F | 쉼터의 상태 확인 |
| +132 | 이동 | H14 E→F | 기다리던 자리로 돌아감 |
| +132 | 이동 | S10 E→F | 휴식 |
| +132 | A 방의 사용과 안전 | S14, H02, H08, H01, S01, H19 | 오엘은 비어 있는 방이라면 내부를 한동안 넓힐 수 있다고 설명한다. 지속시간과 안전하게 이용을 끝낼 조건이 확정되지 않은 상태에서 사람을 들이지 않는다. |
| +132 | F 쉼터의 생활 | H31, H14, H17, H29, S08, S19, S10, S17 | 에마가 불편한 사람이 있는지 확인한다. 아직 부상은 없다. |
| +132 | D 장터 마감 | H05, H16, H20, H21, H22, S06, S15, S16, S21, S22 | 물건을 싸거나 바람을 피해 있을 자리를 정한다. |
| +140 | 이동 | S14 A→G | 공방 복귀 |
| +140 | 이동 | H02 A→G | 공방 복귀 |
| +140 | 이동 | H08 A→G | 공방 복귀 |
| +140 | 이동 | H19 A→B | 앞마당 복귀 |
| +140 | 이동 | S11 C→B | 작업자 소식 전달 |
| +140 | 이동 | S17 F→E | 부엌 심부름 |
| +140 | G 있는 공간을 나눔 | S14, H02, H08, H15, H23, H24, H03, H30, S02, S24, H07, H06 | 오엘은 공간 확장 대신 이미 있는 방을 나눠 쓰기로 한다. 타렌은 앞서 정리한 공간을 내준다. |
| +140 | E 부엌의 오후 | H09, H26, H33, S07, S20, H27, S03, S17 | 따뜻한 음식을 준비하고 각자 가져온 물건을 보관한다. |
| +140 | A 정치 문제 유보 | H01, S01, H04, H10, H28, H34, S04, S23, S26 | 추워진 동안은 새 계약 서명보다 이동과 휴식을 먼저 처리한다. 영구 권한은 미결이다. |

## 종료 상태

- contract: 진위 미결
- threshold: 균열 유지, 직접 수선 보류
- slab: 큰 돌판 운반 완료
- work: 추가 수선 보류
- wage: 부담 갈등 지속
- passage: 기존 통행 유지
- echo: 두 번째 울림의 자기 발견
- pay: 운반 몫 확인
- lease: 한 공방 임시 허가, 비용 미결
- voice: 오늘만 의견 청취
- meeting: 추위로 회의 다시 보류; 권한 미결
- receipt: 공통 몫 확인서만 작성
- repair: 당일 안전 수선 공동 부담
- workshop: 느슨한 자재 정리 완료; 사용료 미결
- weather: 찬바람 시작
- shelter: 기존 공방 공간 공동 사용

전체 60명, 역 안 53명, 역 밖 7명. 발견 100개. 사망·부상 0명. 실제 지급과 영구 권한은 미결이며 기존 임시 통행은 유지된다. 아직 물리적 충돌은 없다. 다음 진행은 +140분의 상태에서 이어간다.

## 전원 장부

| ID | 이름 | 구역 | 발견 | 신체 | 마지막 활동 | 추적 사실 |
| --- | --- | --- | ---: | --- | --- | --- |
| H01 | 하렌 | A | 2 | 정상 | 정치 문제 유보 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, room_question |
| H02 | 세밀 | G | 1 | 정상 | 있는 공간을 나눔 | crack, lease_request, lease_partial, cold_warning, room_question |
| H03 | 오란 | G | 3 | 정상 | 있는 공간을 나눔 | interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question |
| H04 | 나엘 | A | 1 | 정상 | 정치 문제 유보 | interim, copies, pay_yes, cold_warning |
| H05 | 리온 | D | 2 | 정상 | 장터 마감 | price, interim, market_voice, cold_warning |
| H06 | 에란 | G | 2 | 정상 | 있는 공간을 나눔 | metaH07, cold_warning |
| H07 | 보민 | G | 2 | 정상 | 있는 공간을 나눔 | interim, wage_open, cold_now |
| H08 | 타렌 | G | 3 | 정상 | 있는 공간을 나눔 | interim, wage_open, lease_request, lease_partial, cold_warning, room_question |
| H09 | 소린 | E | 1 | 정상 | 부엌의 오후 | cold_warning |
| H10 | 헤움 | A | 2 | 정상 | 정치 문제 유보 | interim, copies, crack, pay_yes, receipt_partial, cold_warning |
| H11 | 미엘 | Z | 2 | 정상 | 귀환하는 노동자 | interim, wage_open, fund_dispute, pay_request, pay_yes |
| H12 | 나빈 | C | 3 | 정상 | 문턱 기록 | crack, interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now |
| H13 | 에목 | X | 1 | 정상 | 물건 챙겨 역 밖으로 떠남 | interim, cold_warning |
| H14 | 두아 | F | 0 | 정상 | 쉼터의 생활 | cold_warning |
| H15 | 라온 | G | 2 | 정상 | 있는 공간을 나눔 | crack, lease_partial, cold_warning |
| H16 | 여온 | D | 1 | 정상 | 장터 마감 | interim, price, wage_open, fund_dispute, market_voice, cold_warning |
| H17 | 다린 | F | 2 | 정상 | 쉼터의 생활 | cold_now |
| H18 | 비르 | B | 3 | 정상 | 경비의 근무 | interim, avoid_threshold, cold_warning |
| H19 | 아민 | B | 1 | 정상 | 앞마당 복귀 | interim, avoid_threshold, cold_warning, cold_now, room_question |
| H20 | 레하 | D | 2 | 정상 | 장터 마감 | interim, cold_warning |
| H21 | 호란 | D | 1 | 정상 | 장터 마감 | interim, cold_warning |
| H22 | 누라 | D | 1 | 정상 | 장터 마감 | interim, cold_warning |
| H23 | 카넨 | G | 3 | 정상 | 있는 공간을 나눔 | crack, fund_dispute, lease_partial, cold_warning |
| H24 | 시라 | G | 2 | 정상 | 있는 공간을 나눔 | crack, lease_partial, cold_warning |
| H25 | 아로 | B | 1 | 정상 | 귀가 준비 | interim, wage_open, fund_dispute, distinct_demands, avoid_threshold, repair_yes, cold_warning |
| H26 | 페린 | E | 1 | 정상 | 부엌의 오후 | cold_warning |
| H27 | 헤라 | E | 2 | 정상 | 부엌의 오후 | interim, market_voice, cold_warning |
| H28 | 오벨 | A | 1 | 정상 | 정치 문제 유보 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, cross_demands, receipt_partial, repair_yes, cold_warning |
| H29 | 마이 | F | 1 | 정상 | 쉼터의 생활 | echo, self_echo, cold_now |
| H30 | 라빈 | G | 1 | 정상 | 있는 공간을 나눔 | interim, wage_open, fund_dispute, repair_yes, cold_now, room_question |
| H31 | 에마 | F | 3 | 정상 | 쉼터의 생활 | cold_warning |
| H32 | 타움 | X | 2 | 정상 | 역을 떠남 | interim, wage_open, repair_yes, cold_now |
| H33 | 오디 | E | 1 | 정상 | 부엌의 오후 | cold_warning |
| H34 | 바엘 | A | 1 | 정상 | 정치 문제 유보 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning |
| S01 | 이르안 | A | 2 | 정상 | 정치 문제 유보 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, receipt_partial, repair_request, repair_yes, cold_warning, room_question |
| S02 | 메론 | G | 3 | 정상 | 있는 공간을 나눔 | interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question |
| S03 | 네아 | E | 1 | 정상 | 부엌의 오후 | interim, cold_warning |
| S04 | 가온 | A | 2 | 정상 | 정치 문제 유보 | interim, wage_open, fund_dispute, market_voice, distinct_demands, cross_demands, voice_partial, repair_request, repair_yes, cold_warning |
| S05 | 데린 | Y | 1 | 정상 | 외곽의 두 사람 | — |
| S06 | 모엔 | D | 2 | 정상 | 장터 마감 | interim, market_voice, cold_warning |
| S07 | 파린 | E | 1 | 정상 | 부엌의 오후 | cold_warning |
| S08 | 셀라 | F | 3 | 정상 | 쉼터의 생활 | cold_now |
| S09 | 이벤 | C | 2 | 정상 | 문턱 기록 | crack, interim, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now |
| S10 | 사엘린 | F | 1 | 정상 | 쉼터의 생활 | cold_warning |
| S11 | 로엠 | B | 2 | 정상 | 작업자 소식 전달 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, distinct_demands, cross_demands, voice_partial, avoid_threshold, receipt_partial, repair_request, repair_yes, cold_now |
| S12 | 노빈 | Y | 2 | 정상 | 외곽의 두 사람 | — |
| S13 | 나루엔 | X | 1 | 정상 | 역을 떠남 | interim, wage_open, fund_dispute, repair_yes, cold_now |
| S14 | 오엘 | G | 3 | 정상 | 있는 공간을 나눔 | crack, lease_request, lease_partial, cold_warning, room_question |
| S15 | 베아 | D | 1 | 정상 | 장터 마감 | interim, price, market_voice, cold_warning |
| S16 | 이마르 | D | 2 | 정상 | 장터 마감 | interim, cold_warning |
| S17 | 루멜 | E | 1 | 정상 | 부엌의 오후 | interim, cold_warning |
| S18 | 비엔 | B | 1 | 정상 | 귀가 준비 | interim, wage_open, fund_dispute, distinct_demands, avoid_threshold, repair_yes, cold_warning |
| S19 | 하문 | F | 0 | 정상 | 쉼터의 생활 | echo, witness_echo, cold_now |
| S20 | 누에 | E | 2 | 정상 | 부엌의 오후 | cold_warning |
| S21 | 레온 | D | 1 | 정상 | 장터 마감 | interim, market_voice, cold_warning |
| S22 | 하엘 | D | 1 | 정상 | 장터 마감 | interim, cold_warning |
| S23 | 에누 | A | 3 | 정상 | 정치 문제 유보 | interim, copies, pay_yes, lease_request, lease_partial, cross_demands, voice_partial, cold_warning |
| S24 | 마론 | G | 2 | 정상 | 있는 공간을 나눔 | interim, crack, wage_open, fund_dispute, avoid_threshold, repair_yes, cold_now, room_question |
| S25 | 티온 | Z | 1 | 정상 | 귀환하는 노동자 | interim, wage_open, fund_dispute, pay_request, pay_yes |
| S26 | 사온 | A | 2 | 정상 | 정치 문제 유보 | interim, copies, wage_open, fund_dispute, pay_yes, lease_partial, cross_demands, voice_partial, repair_request, repair_yes, cold_warning |

추가 정보: receipt_yes·receipt_partial·receipt_no(확인서 작성 결과), avoid_threshold(균열 문턱 회피), repair_request(수선비 재협의), repair_yes·repair_partial·repair_no(협의 결과), cold_warning(아민의 경고), cold_now(추위 도래), room_question(빈 방 사용 문제). 전체 지식이 아니라 추적 사실이다. [계산 장부](./double-ridge-engine.md)에 가변 시간 함수와 실행 선언 및 실제 난수를 저장한다.
=== END ===

=== MANIFEST double-ridge-s04 ===
{"category":"롤플레잉","status":"진행 중 · 정오 +140분 · 정본 미채택","summary":"두등 공동역 오후 1시~2시20분 가변 시간, 지속 작업, 외곽 경로, 기온 변화와 협상.","tags":["두등","시뮬레이션","시간","생활","정치"],"related":["double-ridge-s00","double-ridge-s03","double-ridge-engine","double-ridge-roster"],"aliases":[],"last_enriched_on":"2026-12-19"}
=== END ===

=== APPEND wiki/double-ridge-engine.md ===

## 정오 140분 체크포인트

[오후 1시부터 2시 20분](./double-ridge-s04.md)의 실행 상태. 이전 체크포인트에 tasks, environment, bonds를 추가하고 기존 인물 상태는 유지하였다.

### 실행 함수

```javascript
function advance(state,roster,plan,rng=Math.random){
 const edges=["AB","AE","AG","BC","BD","CG","DE","EF","BX","XY","XZ"],P=state.people,events=[],counts=[];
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
  for(const [id,to,why] of tick.m||[]){const p=P[id];check(p&&!moved.has(id)&&p.zone!==to,"move "+id);const route=path(p.zone,to);check((route.length-1)*2<=dt,"travel "+id+" "+route.join("→"));check(!Object.values(state.tasks).some(q=>["running","ready"].includes(q.status)&&q.workers.includes(id)),"busy "+id);log(tick.t,"move",why,{id,route});p.zone=to;p.activity=why;moved.add(id)}
  for(const a of tick.a||[]){
   if(a.if&&state.objects[a.if[0]]!==a.if[1])continue;
   const actors=a.p.split(" "),recipients=a.r?a.r.split(" "):[],all=[...new Set([...actors,...recipients])];
   check(all.every(id=>P[id]?.zone===a.z),"locality "+a.id+" "+all.map(id=>id+P[id]?.zone).join(","));
   check(a.z!=="X"||all.length===1,"X is not a shared location");
   for(const [id,f] of a.req||[])check(P[id].facts.includes(f),"knowledge "+a.id+" "+id+" "+f);
   for(const [id,n] of a.use||[])check(actors.includes(id)&&P[id].known>=n,"ability "+a.id);
   if(a.exp)check(actors.includes(a.exp[0])&&P[a.exp[0]].known+1===a.exp[1],"latent");
   if(a.complete){const q=state.tasks[a.complete];check(q?.status==="ready"&&q.workers.every(id=>actors.includes(id)),"completion "+a.id);q.status="complete"}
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
  const c={};for(const p of Object.values(P))c[p.zone]=(c[p.zone]||0)+1;check(Object.values(c).reduce((s,n)=>s+n,0)===Object.keys(roster).length,"population");
  counts.push({t:tick.t,dt,c,known:Object.values(P).reduce((s,p)=>s+p.known,0)})
 }
 return {state,events,counts}
}
```

### 행동 선언

```json
[{"t":62,"m":[["S05","Y","가축 돌봄 마을 방향"],["S12","Y","가축 돌봄 마을 방향"],["H11","Z","친구와 귀환하는 길"],["S25","Z","친구와 귀환하는 길"],["S11","B","작업자 의견 확인 준비"],["H07","C","귀환 시간 확인"]],"a":[{"id":"지급 확인서 초안 착수","z":"A","p":"H28 H34 H10","task":{"id":"receipts","label":"확인서 초안 작성 종료","due":82,"workers":["H28","H34","H10"]},"o":{"certain":{"text":"기존 운반 몫에 관한 확인서를 작성하기 시작한다. 실제 지급과는 구별한다.","obj":{},"fact":[]}}},{"id":"귀가하는 친구","z":"Z","p":"H11 S25","o":{"certain":{"text":"미엘은 오늘 받으려던 돈이 아직 없다고 푸념한다. 티온은 확인서가 나오면 다시 들르자고 한다.","obj":{},"fact":[]}}},{"id":"가축 돌봄 길","z":"Y","p":"S05 S12","o":{"certain":{"text":"두 사람은 같은 방향으로 걷되 각자의 생업과 가족을 생각한다. 도착은 아직 확인하지 않는다.","obj":{},"fact":[]}}},{"id":"회의실 휴식","z":"A","p":"H01 S01 H04 S23 S26 S04","o":{"certain":{"text":"대표와 계약인들은 기록자들이 일을 마칠 때까지 쉰다.","obj":{},"fact":[]}}}]},{"t":66,"m":[["S11","C","작업자 의견 확인"],["H19","B","통행 확인"],["H07","B","출입구에서 동생을 기다림"],["H31","B","잠시 바깥 공기"],["H29","E","물 마시러 이동"]],"a":[{"id":"안전 문제의 독립","z":"C","p":"S11 H12 S09 H03 S02 S24","fact":[["S11 H12 S09 H03 S02 S24","avoid_threshold"]],"o":{"certain":{"text":"나빈과 이벤이 금 간 문턱의 이용을 피하자고 한다. 유급 수선은 여전히 보류한다.","obj":{},"fact":[["S11 H12 S09 H03 S02 S24","avoid_threshold"]]}}},{"id":"경비의 휴식","z":"B","p":"H31 H25 S18","o":{"certain":{"text":"에마는 양쪽 경비와 잠깐 대화한다. 지금까지 다친 사람은 없다.","obj":{},"fact":[]}}},{"id":"부엌 일상","z":"E","p":"H29 H09 H26 H33 S07 S20","o":{"certain":{"text":"마이가 물을 마시는 동안 다른 사람들은 식기를 정리한다.","obj":{},"fact":[]}}}]},{"t":72,"m":[["S11","B","균열 안내 전달"],["H19","A","작업 종료 소식 전달"],["H29","F","악기 자리 복귀"],["S04","D","상인 의견을 다시 들으러 감"]],"a":[{"id":"균열 안내","z":"B","p":"S11","r":"H25 S18 H18","req":[["S11","avoid_threshold"]],"fact":[["H25 S18 H18","avoid_threshold"]],"o":{"certain":{"text":"작업장 문턱을 피하라는 의견을 경비에게 알린다.","obj":{},"fact":[["H25 S18 H18","avoid_threshold"]]}}},{"id":"시장 여행 계획","z":"D","p":"H16 S21 S15 S06 S04","o":{"certain":{"text":"상인들은 앞으로의 교역 방향과 날이 남은 동안의 일정을 이야기한다.","obj":{},"fact":[]}}},{"id":"기다리는 사람","z":"B","p":"H07","o":{"certain":{"text":"보민은 아직 동생과 만나지 못해 머무른다.","obj":{},"fact":[]}}}]},{"t":82,"m":[["S11","A","확인서 결과 확인"],["H31","E","부엌으로 복귀"],["H07","G","귀환 전 짐 정리"]],"a":[{"id":"확인서 문구 합의","z":"A","p":"H28 H34 H10 H01 S01 S11","roll":true,"complete":"receipts","o":{"success":{"text":"지급 몫과 책임에 관한 확인서를 작성한다. 실제 대금은 별도다.","obj":{"receipt":"지급 확인서 작성 완료"},"fact":[["H28 H34 H10 H01 S01 S11","receipt_yes"]]},"partial":{"text":"공동으로 확인된 몫만 문서화한다.","obj":{"receipt":"공통 몫 확인서만 작성"},"fact":[["H28 H34 H10 H01 S01 S11","receipt_partial"]]},"failure":{"text":"책임 문구에 이견이 있어 초안만 남긴다.","obj":{"receipt":"지급 확인서 작성 보류"},"fact":[["H28 H34 H10 H01 S01 S11","receipt_no"]]}}},{"id":"그림을 건네다","z":"F","p":"S08 H17 H29 S19","o":{"certain":{"text":"셀라가 풍경 그림을 다린에게 보여 준다. 마이와 하문은 음악 이야기를 계속한다.","obj":{},"fact":[]}}},{"id":"장터 마감 준비","z":"D","p":"S04 H05 H22 S15 S16 S21","o":{"certain":{"text":"각자의 의견을 듣고 일부 물건을 정리한다.","obj":{},"fact":[]}}}]},{"t":90,"m":[["S04","A","상인 의견 전달"],["H19","C","작업장 확인"],["H08","C","공방 자재 확인"],["H23","C","치수 확인"]],"a":[{"id":"수선비 재협의 요청","z":"A","p":"S11 S04 H01 S01 H34 S26","fact":[["S11 S04 H01 S01 H34 S26","repair_request"]],"o":{"certain":{"text":"당일 안전에 필요한 수선 비용만 따로 협의하자고 제안한다.","obj":{},"fact":[["S11 S04 H01 S01 H34 S26","repair_request"]]}}},{"id":"공방 자재와 문턱","z":"C","p":"H08 H23 H12 S09 S02 H19","fact":[["H19","avoid_threshold"]],"o":{"certain":{"text":"공방에 쓸 자재와 문턱 수선 재료를 구별한다. 아민은 문턱 회피 안내를 직접 듣는다.","obj":{},"fact":[["H19","avoid_threshold"]]}}},{"id":"귀환하는 노동자","z":"Z","p":"H11 S25","o":{"certain":{"text":"두 사람은 집 쪽으로 이동 중이다. 확인서 결과는 아직 모른다.","obj":{},"fact":[]}}}]},{"t":96,"a":[{"id":"당일 수선 비용 재협의","z":"A","p":"H01 S01 H34 H28 S11 S04 S26","roll":true,"req":[["H01","repair_request"],["S01","repair_request"]],"o":{"success":{"text":"오늘 필요한 안전 수선 비용을 공동으로 부담하기로 약속한다. 지출 내역은 뒤에 정리한다.","obj":{"repair":"당일 안전 수선 공동 부담"},"fact":[["H01 S01 H34 H28 S11 S04 S26","repair_yes"]]},"partial":{"text":"재료를 내놓는 데만 동의하고 노동비는 정하지 못한다.","obj":{"repair":"재료 기부만 합의, 노동비 미결"},"fact":[["H01 S01 H34 H28 S11 S04 S26","repair_partial"]]},"failure":{"text":"서로 기존 주장을 반복한다.","obj":{"repair":"비용 합의 실패"},"fact":[["H01 S01 H34 H28 S11 S04 S26","repair_no"]]}}},{"id":"평범한 오후","z":"F","p":"H17 S08 H29 S19","o":{"certain":{"text":"악기와 그림을 놓고 각자 시간을 보낸다.","obj":{},"fact":[]}}},{"id":"외곽의 두 사람","z":"Y","p":"S05 S12","o":{"certain":{"text":"가축을 돌볼 곳으로 이동을 계속한다.","obj":{},"fact":[]}}}]},{"t":100,"m":[["S11","B","협의 결과 전달"],["S04","B","시장으로 복귀 준비"],["H08","G","자재 정리"],["H23","G","치수 전달"]],"a":[{"id":"경비에게 비용 결과 0","z":"B","p":"S11","r":"H25 S18 S04","if":["repair","당일 안전 수선 공동 부담"],"req":[["S11","repair_yes"]],"fact":[["H25 S18 S04","repair_yes"]],"o":{"certain":{"text":"당일 안전 수선 공동 부담라는 결과를 그대로 알린다.","obj":{},"fact":[["H25 S18 S04","repair_yes"]]}}},{"id":"경비에게 비용 결과 1","z":"B","p":"S11","r":"H25 S18 S04","if":["repair","재료 기부만 합의, 노동비 미결"],"req":[["S11","repair_partial"]],"fact":[["H25 S18 S04","repair_partial"]],"o":{"certain":{"text":"재료 기부만 합의, 노동비 미결라는 결과를 그대로 알린다.","obj":{},"fact":[["H25 S18 S04","repair_partial"]]}}},{"id":"경비에게 비용 결과 2","z":"B","p":"S11","r":"H25 S18 S04","if":["repair","비용 합의 실패"],"req":[["S11","repair_no"]],"fact":[["H25 S18 S04","repair_no"]],"o":{"certain":{"text":"비용 합의 실패라는 결과를 그대로 알린다.","obj":{},"fact":[["H25 S18 S04","repair_no"]]}}},{"id":"찬 기운의 징후","z":"C","p":"H19","use":[["H19",1]],"fact":[["H19","cold_warning"]],"o":{"certain":{"text":"귀가 울린다. 아민은 주변 공기가 한 시간 안에 급격히 차가워질 것임을 알아차린다. 정확한 시점은 알지 못한다.","obj":{},"fact":[["H19","cold_warning"]]}}},{"id":"공방 정리","z":"G","p":"H08 H02 H15 H24 H23 S14","use":[["H08",1]],"obj":{"workshop":"느슨한 자재 정리 완료; 사용료 미결"},"o":{"certain":{"text":"타렌은 자신이 그린 선 안의 느슨한 자재를 함께 옮긴다. 사람이나 고정 벽은 건드리지 않는다.","obj":{"workshop":"느슨한 자재 정리 완료; 사용료 미결"},"fact":[]}}}]},{"t":104,"m":[["S11","C","협의 결과 전달"],["H19","B","경비에게 추위 징후 전달"],["S04","D","시장 복귀"]],"a":[{"id":"작업장 비용 결과 0","z":"C","p":"S11","r":"H03 H12 H30 H32 S02 S09 S13 S24","if":["repair","당일 안전 수선 공동 부담"],"req":[["S11","repair_yes"]],"fact":[["H03 H12 H30 H32 S02 S09 S13 S24","repair_yes"]],"o":{"certain":{"text":"당일 안전 수선 공동 부담라는 결과를 그대로 알린다.","obj":{},"fact":[["H03 H12 H30 H32 S02 S09 S13 S24","repair_yes"]]}}},{"id":"작업장 비용 결과 1","z":"C","p":"S11","r":"H03 H12 H30 H32 S02 S09 S13 S24","if":["repair","재료 기부만 합의, 노동비 미결"],"req":[["S11","repair_partial"]],"fact":[["H03 H12 H30 H32 S02 S09 S13 S24","repair_partial"]],"o":{"certain":{"text":"재료 기부만 합의, 노동비 미결라는 결과를 그대로 알린다.","obj":{},"fact":[["H03 H12 H30 H32 S02 S09 S13 S24","repair_partial"]]}}},{"id":"작업장 비용 결과 2","z":"C","p":"S11","r":"H03 H12 H30 H32 S02 S09 S13 S24","if":["repair","비용 합의 실패"],"req":[["S11","repair_no"]],"fact":[["H03 H12 H30 H32 S02 S09 S13 S24","repair_no"]],"o":{"certain":{"text":"비용 합의 실패라는 결과를 그대로 알린다.","obj":{},"fact":[["H03 H12 H30 H32 S02 S09 S13 S24","repair_no"]]}}},{"id":"추위 경고","z":"B","p":"H19","r":"H25 S18 S17 H18","req":[["H19","cold_warning"]],"fact":[["H25 S18 S17 H18","cold_warning"]],"o":{"certain":{"text":"곧 추워질 것이라고 말한다.","obj":{},"fact":[["H25 S18 S17 H18","cold_warning"]]}}},{"id":"시장 대화","z":"D","p":"S04 H05 H22 S15 S21","o":{"certain":{"text":"대표들이 비용을 다시 논의한 소식을 전하고 장사 이야기를 나눈다.","obj":{},"fact":[]}}}]},{"t":108,"m":[["H19","A","대표에게 날씨 경고"],["S17","D","장터에 경고 전달"]],"a":[{"id":"회의실 경고","z":"A","p":"H19","r":"H01 S01 H28 H34 H10 S26 H04 S23","req":[["H19","cold_warning"]],"fact":[["H01 S01 H28 H34 H10 S26 H04 S23","cold_warning"]],"o":{"certain":{"text":"한 시간 안에 급격히 추워질 수 있다고 알린다.","obj":{},"fact":[["H01 S01 H28 H34 H10 S26 H04 S23","cold_warning"]]}}},{"id":"장터 경고","z":"D","p":"S17","r":"H05 H13 H16 H20 H21 H22 H27 S03 S06 S15 S16 S21 S22 S04","req":[["S17","cold_warning"]],"fact":[["H05 H13 H16 H20 H21 H22 H27 S03 S06 S15 S16 S21 S22 S04","cold_warning"]],"o":{"certain":{"text":"아민에게 들은 경고라고 밝히고 장터 사람들에게 전달한다.","obj":{},"fact":[["H05 H13 H16 H20 H21 H22 H27 S03 S06 S15 S16 S21 S22 S04","cold_warning"]]}}},{"id":"수선의 조건","z":"C","p":"H12 S09 S24 H32","o":{"certain":{"text":"장인들은 비용 협의의 결과와 필요한 재료를 대조한다. 문턱의 구조 작업은 아직 시작하지 않는다.","obj":{},"fact":[]}}}]},{"t":114,"m":[["H19","G","공방에 경고"],["S17","E","부엌에 경고"],["H13","B","천막 물건을 싸고 이동"],["S04","B","회의실로 갈 준비"],["H07","C","작업장으로 이동"]],"a":[{"id":"공방 경고","z":"G","p":"H19","r":"H02 H06 H08 H15 H23 H24 S14","req":[["H19","cold_warning"]],"fact":[["H02 H06 H08 H15 H23 H24 S14","cold_warning"]],"o":{"certain":{"text":"기온이 떨어질 가능성을 전한다.","obj":{},"fact":[["H02 H06 H08 H15 H23 H24 S14","cold_warning"]]}}},{"id":"부엌 경고","z":"E","p":"S17","r":"H09 H14 H26 H31 H33 S07 S10 S20","req":[["S17","cold_warning"]],"fact":[["H09 H14 H26 H31 H33 S07 S10 S20","cold_warning"]],"o":{"certain":{"text":"아민의 말을 전한다.","obj":{},"fact":[["H09 H14 H26 H31 H33 S07 S10 S20","cold_warning"]]}}},{"id":"천막 장사꾼","z":"B","p":"H13 H25 S18","o":{"certain":{"text":"에목은 오늘 일찍 돌아가겠다고 말한다.","obj":{},"fact":[]}}}]},{"t":120,"env":{"wind":"평소보다 강해짐","temperature":"급격히 낮아짐"},"m":[["H19","C","작업장에 날씨 소식"],["S17","F","쉼터에 소식"],["S04","A","대표와 상의"],["H13","X","물건 챙겨 역 밖으로 떠남"],["H27","E","물건을 싸고 안쪽으로"],["S03","E","천을 싸고 쉬러 이동"]],"a":[{"id":"찬바람 도래","z":"C","p":"H19 H12 S09 H03 S02 H30 H32 S13 S24 S11 H07","fact":[["H19 H12 S09 H03 S02 H30 H32 S13 S24 S11 H07","cold_now"]],"obj":{"weather":"찬바람 시작"},"o":{"certain":{"text":"찬 공기가 작업장으로 들어온다. 사람들은 하던 일을 마치고 안쪽으로 들어갈 준비를 한다.","obj":{"weather":"찬바람 시작"},"fact":[["H19 H12 S09 H03 S02 H30 H32 S13 S24 S11 H07","cold_now"]]}}},{"id":"쉼터의 날씨","z":"F","p":"S17","r":"H17 H29 S08 S19","fact":[["H17 H29 S08 S19","cold_now"]],"o":{"certain":{"text":"추워졌다는 사실을 알린다.","obj":{},"fact":[["H17 H29 S08 S19","cold_now"]]}}},{"id":"회의실의 판단","z":"A","p":"H01 S01 S04 S26","o":{"certain":{"text":"양 대표는 사람들의 휴식과 이동이 계약권 문제와 별개임을 인정한다.","obj":{},"fact":[]}}},{"id":"부엌 자리 마련","z":"E","p":"H09 H26 H31 H33 S07 S20 H27 S03 H14 S10","o":{"certain":{"text":"사람들이 식기를 정리하고 안쪽 자리를 나눠 쓴다.","obj":{},"fact":[]}}}]},{"t":126,"m":[["H03","G","공방으로 이동"],["H30","G","수레 정리 후 안쪽으로"],["S02","G","건축가와 대화"],["S24","G","공방 이동"],["H32","B","작업 마감"],["S13","B","귀가 준비"],["H19","B","통행 상태 확인"],["H07","G","귀환 준비"]],"a":[{"id":"빈 방의 한계","z":"G","p":"S14 H02 H08 S02 H03 H30 S24","fact":[["S14 H02 H08 S02 H03 H30 S24","room_question"]],"o":{"certain":{"text":"오엘은 방 내부를 넓히는 힘을 생각하지만 사람들이 차 있는 공방에는 적용할 수 없다. 빈 방의 위치와 이용 조건을 확인하자고 제안한다.","obj":{},"fact":[["S14 H02 H08 S02 H03 H30 S24","room_question"]]}}},{"id":"귀가 준비","z":"B","p":"H19 H25 S18 H32 S13","o":{"certain":{"text":"작업을 마친 두 사람은 떠날 준비를 한다. 경비는 통행을 폐쇄하지 않는다.","obj":{},"fact":[]}}},{"id":"문턱 기록","z":"C","p":"H12 S09 S11","o":{"certain":{"text":"균열의 상태를 기록한다. 기온 변화가 곧 균열 확대라는 가정은 하지 않는다.","obj":{},"fact":[]}}}]},{"t":132,"m":[["S14","A","빈 방 사용 문의"],["H02","A","동행"],["H08","A","사용 조건 문의"],["H19","A","앞마당 소식 전달"],["H32","X","역을 떠남"],["S13","X","역을 떠남"],["H31","F","쉼터의 상태 확인"],["H14","F","기다리던 자리로 돌아감"],["S10","F","휴식"]],"a":[{"id":"방의 사용과 안전","z":"A","p":"S14 H02 H08 H01 S01 H19","req":[["S14","room_question"]],"fact":[["H01 S01 H02 H08 H19","room_question"]],"o":{"certain":{"text":"오엘은 비어 있는 방이라면 내부를 한동안 넓힐 수 있다고 설명한다. 지속시간과 안전하게 이용을 끝낼 조건이 확정되지 않은 상태에서 사람을 들이지 않는다.","obj":{},"fact":[["H01 S01 H02 H08 H19","room_question"]]}}},{"id":"쉼터의 생활","z":"F","p":"H31 H14 H17 H29 S08 S19 S10 S17","o":{"certain":{"text":"에마가 불편한 사람이 있는지 확인한다. 아직 부상은 없다.","obj":{},"fact":[]}}},{"id":"장터 마감","z":"D","p":"H05 H16 H20 H21 H22 S06 S15 S16 S21 S22","o":{"certain":{"text":"물건을 싸거나 바람을 피해 있을 자리를 정한다.","obj":{},"fact":[]}}}]},{"t":140,"m":[["S14","G","공방 복귀"],["H02","G","공방 복귀"],["H08","G","공방 복귀"],["H19","B","앞마당 복귀"],["S11","B","작업자 소식 전달"],["S17","E","부엌 심부름"]],"a":[{"id":"있는 공간을 나눔","z":"G","p":"S14 H02 H08 H15 H23 H24 H03 H30 S02 S24 H07 H06","obj":{"shelter":"기존 공방 공간 공동 사용"},"o":{"certain":{"text":"오엘은 공간 확장 대신 이미 있는 방을 나눠 쓰기로 한다. 타렌은 앞서 정리한 공간을 내준다.","obj":{"shelter":"기존 공방 공간 공동 사용"},"fact":[]}}},{"id":"부엌의 오후","z":"E","p":"H09 H26 H33 S07 S20 H27 S03 S17","o":{"certain":{"text":"따뜻한 음식을 준비하고 각자 가져온 물건을 보관한다.","obj":{},"fact":[]}}},{"id":"정치 문제 유보","z":"A","p":"H01 S01 H04 H10 H28 H34 S04 S23 S26","obj":{"meeting":"추위로 회의 다시 보류; 권한 미결"},"o":{"certain":{"text":"추워진 동안은 새 계약 서명보다 이동과 휴식을 먼저 처리한다. 영구 권한은 미결이다.","obj":{"meeting":"추위로 회의 다시 보류; 권한 미결"},"fact":[]}}}]}]
```

### 주사위 눈

```json
[2,5,6,6]
```

### 종료 상태

```json
{"minute":140,"people":{"H01":{"zone":"A","known":2,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","room_question"]},"H02":{"zone":"G","known":1,"status":"정상","activity":"있는 공간을 나눔","facts":["crack","lease_request","lease_partial","cold_warning","room_question"]},"H03":{"zone":"G","known":3,"status":"정상","activity":"있는 공간을 나눔","facts":["interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question"]},"H04":{"zone":"A","known":1,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","pay_yes","cold_warning"]},"H05":{"zone":"D","known":2,"status":"정상","activity":"장터 마감","facts":["price","interim","market_voice","cold_warning"]},"H06":{"zone":"G","known":2,"status":"정상","activity":"있는 공간을 나눔","facts":["metaH07","cold_warning"]},"H07":{"zone":"G","known":2,"status":"정상","activity":"있는 공간을 나눔","facts":["interim","wage_open","cold_now"]},"H08":{"zone":"G","known":3,"status":"정상","activity":"있는 공간을 나눔","facts":["interim","wage_open","lease_request","lease_partial","cold_warning","room_question"]},"H09":{"zone":"E","known":1,"status":"정상","activity":"부엌의 오후","facts":["cold_warning"]},"H10":{"zone":"A","known":2,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","crack","pay_yes","receipt_partial","cold_warning"]},"H11":{"zone":"Z","known":2,"status":"정상","activity":"귀환하는 노동자","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes"]},"H12":{"zone":"C","known":3,"status":"정상","activity":"문턱 기록","facts":["crack","interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now"]},"H13":{"zone":"X","known":1,"status":"정상","activity":"물건 챙겨 역 밖으로 떠남","facts":["interim","cold_warning"]},"H14":{"zone":"F","known":0,"status":"정상","activity":"쉼터의 생활","facts":["cold_warning"]},"H15":{"zone":"G","known":2,"status":"정상","activity":"있는 공간을 나눔","facts":["crack","lease_partial","cold_warning"]},"H16":{"zone":"D","known":1,"status":"정상","activity":"장터 마감","facts":["interim","price","wage_open","fund_dispute","market_voice","cold_warning"]},"H17":{"zone":"F","known":2,"status":"정상","activity":"쉼터의 생활","facts":["cold_now"]},"H18":{"zone":"B","known":3,"status":"정상","activity":"경비의 근무","facts":["interim","avoid_threshold","cold_warning"]},"H19":{"zone":"B","known":1,"status":"정상","activity":"앞마당 복귀","facts":["interim","avoid_threshold","cold_warning","cold_now","room_question"]},"H20":{"zone":"D","known":2,"status":"정상","activity":"장터 마감","facts":["interim","cold_warning"]},"H21":{"zone":"D","known":1,"status":"정상","activity":"장터 마감","facts":["interim","cold_warning"]},"H22":{"zone":"D","known":1,"status":"정상","activity":"장터 마감","facts":["interim","cold_warning"]},"H23":{"zone":"G","known":3,"status":"정상","activity":"있는 공간을 나눔","facts":["crack","fund_dispute","lease_partial","cold_warning"]},"H24":{"zone":"G","known":2,"status":"정상","activity":"있는 공간을 나눔","facts":["crack","lease_partial","cold_warning"]},"H25":{"zone":"B","known":1,"status":"정상","activity":"귀가 준비","facts":["interim","wage_open","fund_dispute","distinct_demands","avoid_threshold","repair_yes","cold_warning"]},"H26":{"zone":"E","known":1,"status":"정상","activity":"부엌의 오후","facts":["cold_warning"]},"H27":{"zone":"E","known":2,"status":"정상","activity":"부엌의 오후","facts":["interim","market_voice","cold_warning"]},"H28":{"zone":"A","known":1,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","cross_demands","receipt_partial","repair_yes","cold_warning"]},"H29":{"zone":"F","known":1,"status":"정상","activity":"쉼터의 생활","facts":["echo","self_echo","cold_now"]},"H30":{"zone":"G","known":1,"status":"정상","activity":"있는 공간을 나눔","facts":["interim","wage_open","fund_dispute","repair_yes","cold_now","room_question"]},"H31":{"zone":"F","known":3,"status":"정상","activity":"쉼터의 생활","facts":["cold_warning"]},"H32":{"zone":"X","known":2,"status":"정상","activity":"역을 떠남","facts":["interim","wage_open","repair_yes","cold_now"]},"H33":{"zone":"E","known":1,"status":"정상","activity":"부엌의 오후","facts":["cold_warning"]},"H34":{"zone":"A","known":1,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning"]},"S01":{"zone":"A","known":2,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","receipt_partial","repair_request","repair_yes","cold_warning","room_question"]},"S02":{"zone":"G","known":3,"status":"정상","activity":"있는 공간을 나눔","facts":["interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question"]},"S03":{"zone":"E","known":1,"status":"정상","activity":"부엌의 오후","facts":["interim","cold_warning"]},"S04":{"zone":"A","known":2,"status":"정상","activity":"정치 문제 유보","facts":["interim","wage_open","fund_dispute","market_voice","distinct_demands","cross_demands","voice_partial","repair_request","repair_yes","cold_warning"]},"S05":{"zone":"Y","known":1,"status":"정상","activity":"외곽의 두 사람","facts":[]},"S06":{"zone":"D","known":2,"status":"정상","activity":"장터 마감","facts":["interim","market_voice","cold_warning"]},"S07":{"zone":"E","known":1,"status":"정상","activity":"부엌의 오후","facts":["cold_warning"]},"S08":{"zone":"F","known":3,"status":"정상","activity":"쉼터의 생활","facts":["cold_now"]},"S09":{"zone":"C","known":2,"status":"정상","activity":"문턱 기록","facts":["crack","interim","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now"]},"S10":{"zone":"F","known":1,"status":"정상","activity":"쉼터의 생활","facts":["cold_warning"]},"S11":{"zone":"B","known":2,"status":"정상","activity":"작업자 소식 전달","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","distinct_demands","cross_demands","voice_partial","avoid_threshold","receipt_partial","repair_request","repair_yes","cold_now"]},"S12":{"zone":"Y","known":2,"status":"정상","activity":"외곽의 두 사람","facts":[]},"S13":{"zone":"X","known":1,"status":"정상","activity":"역을 떠남","facts":["interim","wage_open","fund_dispute","repair_yes","cold_now"]},"S14":{"zone":"G","known":3,"status":"정상","activity":"있는 공간을 나눔","facts":["crack","lease_request","lease_partial","cold_warning","room_question"]},"S15":{"zone":"D","known":1,"status":"정상","activity":"장터 마감","facts":["interim","price","market_voice","cold_warning"]},"S16":{"zone":"D","known":2,"status":"정상","activity":"장터 마감","facts":["interim","cold_warning"]},"S17":{"zone":"E","known":1,"status":"정상","activity":"부엌의 오후","facts":["interim","cold_warning"]},"S18":{"zone":"B","known":1,"status":"정상","activity":"귀가 준비","facts":["interim","wage_open","fund_dispute","distinct_demands","avoid_threshold","repair_yes","cold_warning"]},"S19":{"zone":"F","known":0,"status":"정상","activity":"쉼터의 생활","facts":["echo","witness_echo","cold_now"]},"S20":{"zone":"E","known":2,"status":"정상","activity":"부엌의 오후","facts":["cold_warning"]},"S21":{"zone":"D","known":1,"status":"정상","activity":"장터 마감","facts":["interim","market_voice","cold_warning"]},"S22":{"zone":"D","known":1,"status":"정상","activity":"장터 마감","facts":["interim","cold_warning"]},"S23":{"zone":"A","known":3,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","pay_yes","lease_request","lease_partial","cross_demands","voice_partial","cold_warning"]},"S24":{"zone":"G","known":2,"status":"정상","activity":"있는 공간을 나눔","facts":["interim","crack","wage_open","fund_dispute","avoid_threshold","repair_yes","cold_now","room_question"]},"S25":{"zone":"Z","known":1,"status":"정상","activity":"귀환하는 노동자","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes"]},"S26":{"zone":"A","known":2,"status":"정상","activity":"정치 문제 유보","facts":["interim","copies","wage_open","fund_dispute","pay_yes","lease_partial","cross_demands","voice_partial","repair_request","repair_yes","cold_warning"]}},"objects":{"contract":"진위 미결","threshold":"균열 유지, 직접 수선 보류","slab":"큰 돌판 운반 완료","work":"추가 수선 보류","wage":"부담 갈등 지속","passage":"기존 통행 유지","echo":"두 번째 울림의 자기 발견","pay":"운반 몫 확인","lease":"한 공방 임시 허가, 비용 미결","voice":"오늘만 의견 청취","meeting":"추위로 회의 다시 보류; 권한 미결","receipt":"공통 몫 확인서만 작성","repair":"당일 안전 수선 공동 부담","workshop":"느슨한 자재 정리 완료; 사용료 미결","weather":"찬바람 시작","shelter":"기존 공방 공간 공동 사용"},"tasks":{"receipts":{"id":"receipts","label":"확인서 초안 작성 종료","due":82,"workers":["H28","H34","H10"],"started":62,"status":"complete"}},"environment":{"wind":"평소보다 강해짐","temperature":"급격히 낮아짐"},"bonds":{"labor_friends":["H11","S25"],"music_friends":["H29","S19"]}}
```
=== END ===

=== MANIFEST double-ridge-engine ===
{"related+":["double-ridge-s04"],"last_enriched_on":"2026-12-19"}
=== END ===

=== APPEND wiki/double-ridge-s00.md ===

## 진행 기록 — 정오 140분

[오후 1시부터 2시 20분](./double-ridge-s04.md)을 가변 시간으로 실행했다. 다음 진행은 [계산 장부](./double-ridge-engine.md)의 +140분 체크포인트에서 시작한다.
=== END ===

=== MANIFEST double-ridge-s00 ===
{"related+":["double-ridge-s04"],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE editorial/ingestions/ing-20261219-double-ridge-s04.json ===
{
  "id": "ing-20261219-double-ridge-s04",
  "processed_on": "2026-12-19",
  "coverage": "visible-complete",
  "withheld_count": 0,
  "items": [
    {
      "id": "k01",
      "kind": "concept",
      "title": "가변 시간과 지속 작업·외곽 경계의 상태 관리",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-s04",
          "section": "가변 시간과 지속 작업"
        }
      ]
    },
    {
      "id": "k02",
      "kind": "fact",
      "title": "두등 62~140분의 실행 기록과 체크포인트",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-s04",
          "section": "사건과 판정"
        },
        {
          "doc_id": "double-ridge-engine",
          "section": "정오 140분 체크포인트"
        }
      ]
    }
  ]
}
=== END ===
