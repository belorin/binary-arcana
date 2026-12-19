---
message: story: 두등 공동역 정오 60분까지 일상과 정치 진행
---

=== FILE wiki/double-ridge-s03.md ===
# 두등 공동역 분쟁 — 정오 26분부터 60분

> **제2회 역사 시뮬레이션 진행 기록 · 정본 미채택.** [정오 24분](./double-ridge-s02.md)의 상태에서 18개의 2분 틱을 실행했다. [60인 능력 장부](./double-ridge-roster.md)는 유지한다. 이 구간에서는 능력의 발현을 중심 사건으로 삼지 않고 일상, 노동, 계약과 관계를 함께 진행한다.

## 진행의 범위

[계산 장부](./double-ridge-engine.md)의 함수를 재사용하고, 앞마당 B에서 역 바깥으로 나가는 X를 추가했다. X는 지역 전체의 정확한 지도가 아니라 역을 떠난 참가자의 추적 경계다. X에 있는 인원도 전체 60명에 포함되며 역 안 정보는 자동으로 전달되지 않는다. 같은 X에 있다고 모든 사람이 계속 함께 간다고 확정하지 않는다. 인물의 선택은 서술자가 먼저 선언하고 위치·이동·정보 접근·판정과 결과 분기를 코드가 검사한다. 모든 일상에 주사위를 굴리지 않는다. 사전 검증에서 이동 오류가 발견된 계획은 실제 사건으로 반영하지 않았으며 성공·부분·실패의 동일 눈 경로를 검사한 뒤 실제 난수를 실행했다. 독립 에이전트 모델이나 정밀 좌표 계산은 아니다.

새로 구체화한 사안은 기존 운반 대금 확인, 공방 임시 사용, 생업 집단 발언 절차다. 대금 확인이 곧 지급은 아니며, 임시 허가가 영구 소유권은 아니다. 역에 남거나 떠나는 선택을 허용한다.

## 시간별 인원

| 시점(분) | A | B | C | D | E | F | G | X | 발견 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| +26 | 7 | 10 | 9 | 13 | 8 | 4 | 9 | 0 | 100 |
| +28 | 8 | 10 | 10 | 12 | 10 | 2 | 8 | 0 | 100 |
| +30 | 9 | 9 | 9 | 12 | 9 | 3 | 9 | 0 | 100 |
| +32 | 8 | 10 | 8 | 12 | 8 | 4 | 10 | 0 | 100 |
| +34 | 10 | 8 | 8 | 12 | 6 | 6 | 10 | 0 | 100 |
| +36 | 13 | 5 | 10 | 13 | 6 | 6 | 7 | 0 | 100 |
| +38 | 14 | 3 | 13 | 14 | 4 | 7 | 5 | 0 | 100 |
| +40 | 12 | 7 | 12 | 14 | 4 | 7 | 4 | 0 | 100 |
| +42 | 11 | 8 | 10 | 13 | 5 | 7 | 4 | 2 | 100 |
| +44 | 10 | 6 | 10 | 13 | 6 | 6 | 7 | 2 | 100 |
| +46 | 12 | 3 | 11 | 13 | 6 | 6 | 7 | 2 | 100 |
| +48 | 8 | 7 | 11 | 13 | 6 | 6 | 7 | 2 | 100 |
| +50 | 9 | 5 | 12 | 14 | 6 | 5 | 7 | 2 | 100 |
| +52 | 8 | 5 | 12 | 15 | 7 | 4 | 7 | 2 | 100 |
| +54 | 9 | 5 | 9 | 16 | 7 | 4 | 8 | 2 | 100 |
| +56 | 8 | 5 | 8 | 16 | 6 | 5 | 8 | 4 | 100 |
| +58 | 9 | 5 | 8 | 14 | 8 | 4 | 8 | 4 | 100 |
| +60 | 10 | 4 | 9 | 13 | 8 | 4 | 8 | 4 | 100 |

## 사건과 판정

| 시점(분) | 장소·사건 | 행위자·판정 | 결과 |
| --- | --- | --- | --- |
| +26 | 이동 | H04 A→B | 잠시 휴식 |
| +26 | 이동 | H11 C→B | 운반 대금 확인 |
| +26 | 이동 | S25 C→B | 운반 대금 확인 |
| +26 | 이동 | H08 C→G | 공방 자리 상담 |
| +26 | 이동 | S17 D→B | 심부름 마침 |
| +26 | B 운반 대금 요청 | H11, S25, S11 | 미엘과 티온이 로엠에게 끝낸 일의 대금을 확인해 달라고 부탁한다. |
| +26 | G 공방 임차 상담 | H08, H02, H24, S14 | 타렌은 공방 사용을 제안한다. 세밀은 지붕 공사 일거리에도 관심이 있다. |
| +26 | E 점심 | H09, H14, H26, H31, H33, S07, S10, S20 | 함께 식사한다. 사엘린은 오디와 페린에게 더 기다릴 이유가 있는지 묻는다. |
| +28 | 이동 | S11 B→A | 대금 문의 전달 |
| +28 | 이동 | H29 F→E | 식사 |
| +28 | 이동 | S19 F→E | 함께 식사 |
| +28 | 이동 | H16 D→B | 안내 손님 대기 |
| +28 | 이동 | H07 G→C | 귀환 시간 확인 |
| +28 | A 대금 요청 접수 | S11, H28, H34, H01, S01 | 추가 수선비와 기존 작업 대금을 구별해 요청을 접수한다. |
| +28 | E 친구의 식사 | H29, S19, H09, S20 | 마이와 하문은 다른 마을의 노래와 점심 얘기를 나눈다. |
| +28 | D 장터 거래 | H05, H13, H20, H21, H22, H27, S03, S06, S15, S16, S21, S22 | 각자의 물건을 거래한다. 헤라와 이마르가 진열 자리 사용료를 이야기한다. |
| +30 | 이동 | H04 B→A | 기록 검토 복귀 |
| +30 | 이동 | S10 E→F | 조용한 곳에서 쉬기 |
| +30 | 이동 | H07 C→G | 귀환 준비 |
| +30 | A 기존 운반 대금 확인 | H01, H28, H34, S01, H04, H10, S23, S26, S11 / 5+6=11 | 기존 작업의 몫과 지급 책임을 확인했다. 지급 확인서를 만들기로 한다. |
| +30 | G 가축과 집 이야기 | H07, S05, S12 | 보민과 데린, 노빈이 각자의 귀가 사정을 이야기한다. 데린과 노빈은 가축 돌봄을 위해 먼저 돌아가고 싶어 한다. |
| +32 | 이동 | S11 A→B | 대금 확인 결과 전달 |
| +32 | 이동 | H23 C→G | 공방 치수 문의 |
| +32 | 이동 | H14 E→F | 짝을 기다리러 감 |
| +32 | B 일꾼에게 장부 결과 0 | S11 | 운반 몫 확인라는 결과를 전달한다. |
| +32 | G 공방 사용 조건 | H08, H02, H24, S14, H23 | 장인들이 빈 공간과 공동 사용료를 의논한다. 누가 사용 허가를 내줄 수 있는지는 아직 모른다. |
| +32 | F 쉼터 | H14, H17, S08, S10 | 두아는 짝이 아직 오지 않았다고 말한다. 사엘린은 곁에서 기다리고 셀라는 그림을 그린다. |
| +34 | 이동 | H29 E→F | 악기 자리 복귀 |
| +34 | 이동 | S19 E→F | 함께 복귀 |
| +34 | 이동 | H19 B→A | 회의 소식 확인 |
| +34 | 이동 | S17 B→A | 회의 소식 확인 |
| +34 | B 작업자의 다음 계획 | H11, S25, S11, H18, H25, S18 | 일꾼들은 자기 작업을 마친 뒤 추가 수선에 합류할지 각자 결정하기로 한다. |
| +34 | E 음식 배분 | H09, H26, H31, H33, S07, S20 | 남은 음식을 나누고 식기를 정리한다. |
| +34 | C 작업장 휴식 | H03, H12, H30, H32, S02, S09, S13, S24 | 운반을 마치고 균열 주변의 통행을 주의하라고 알린다. |
| +36 | 이동 | H08 G→A | 공방 사용 문의 |
| +36 | 이동 | H02 G→A | 공사 일거리 문의 |
| +36 | 이동 | S14 G→A | 임시 사용 협의 |
| +36 | 이동 | H16 B→D | 안내 일 복귀 |
| +36 | 이동 | H11 B→C | 도구 정리 |
| +36 | 이동 | S25 B→C | 도구 정리 |
| +36 | A 공방의 임시 사용 신청 | H08, H02, S14, H01, S01, H34, S23 | 장인들은 소유권 결론을 기다리기보다 빈 작업 공간을 단기로 공동 허가해 달라고 요청한다. |
| +36 | C 도구 정리 | H11, S25, H30, S13 | 이미 끝낸 운반의 결과는 그대로 두고 도구와 수레를 정리한다. |
| +36 | D 왕래와 시장 | H16, S21, S15, H27 | 여온과 레온은 왕래 유지가 소유권 승패보다 중요하다고 말한다. 헤라는 자리값을 걱정한다. |
| +38 | 이동 | S04 B→D | 상인들의 의견 듣기 |
| +38 | 이동 | S11 B→C | 조합원 작업 확인 |
| +38 | 이동 | H31 E→A | 회의 참가자 상태 확인 |
| +38 | 이동 | S07 E→F | 물 나눔 |
| +38 | 이동 | S05 G→C | 귀가를 위해 작업장 경유 |
| +38 | 이동 | S12 G→C | 귀가를 위해 작업장 경유 |
| +38 | D 상인들의 서로 다른 요구 | S04, H16, S21, S15, H27, S06, H05 | 가온은 여러 사람의 의견을 듣는다. 낮은 가격, 자유로운 왕래, 독립된 계약을 원하는 사람이 서로 다르다. |
| +38 | C 작업 완료 확인 | S11, H11, S25, S13 | 로엠이 완료한 일과 앞으로 맡을 일을 구분해 기록한다. |
| +38 | C 귀가 준비 | S05, S12, H03, H30 | 데린과 노빈은 일을 마쳤다고 알리고 길을 나설 준비를 한다. |
| +40 | 이동 | H07 G→C | 귀환 의사 전달 |
| +40 | 이동 | S05 C→B | 역 밖으로 나갈 준비 |
| +40 | 이동 | S12 C→B | 역 밖으로 나갈 준비 |
| +40 | 이동 | H19 A→B | 회의실 밖 대기 |
| +40 | 이동 | S17 A→B | 회의실 밖 대기 |
| +40 | A 임시 공방 협의 | H01, S01, H08, H02, S14, S23, H34, S26 / 4+4=8 | 공방 하나의 단기 이용에는 동의하지만 사용료와 추가 입주는 미결이다. |
| +40 | B 귀가 인사 | S05, S12, H25, S18 | 데린과 노빈은 경비에게 돌아간다고 말한다. 임시 통행 합의에 따라 경비는 막지 않는다. |
| +40 | F 쉼터의 음악 | S08, H29, S19, H14, H17, S10, S07 | 하문이 노래하고 마이는 듣는다. 셀라는 그림을 마무리한다. 시험이나 능력 발표는 하지 않는다. |
| +42 | 이동 | S05 B→X | 가축 돌봄과 가족을 위해 역을 나섬 |
| +42 | 이동 | S12 B→X | 귀가를 위해 역을 나섬 |
| +42 | 이동 | S04 D→B | 상인 의견 전달 준비 |
| +42 | 이동 | S11 C→B | 작업 종료 보고 |
| +42 | 이동 | H31 A→E | 식사 자리 복귀 |
| +42 | 이동 | H07 C→B | 귀가 준비 |
| +42 | B 별개의 요구 | S04, S11, H25, S18 | 가온은 상인들의 의견을, 로엠은 노동자의 대금과 비용 문제를 이야기한다. 서로 다른 요구임을 확인한다. |
| +42 | A 장인의 반응 | H08, H02, S14 | 장인들은 방금 나온 사용 협의가 각자에게 어떤 의미인지 논의한다. |
| +42 | B 보민의 기다림 | H07, H18 | 보민은 동생과 함께 돌아가려는 목적이 남아 있어 바로 떠나지 않고 기다린다. |
| +44 | 이동 | S04 B→A | 상인 요구 전달 |
| +44 | 이동 | S11 B→A | 노동자 요구 전달 |
| +44 | 이동 | H08 A→G | 공방 복귀 |
| +44 | 이동 | H02 A→G | 공방 복귀 |
| +44 | 이동 | S14 A→G | 공방 복귀 |
| +44 | 이동 | S07 F→E | 물지게 반환 |
| +44 | A 대표 밖의 목소리 | S04, S11, H01, S01, H28, H34, S23, S26 | 상인과 작업자의 서로 다른 요구가 대표들에게 직접 전달된다. 두 세력의 입장과 생업의 이해관계가 완전히 일치하지 않는다는 점을 듣는다. |
| +44 | G 공방 결과 전달 1 | H08 | 한 공방 임시 허가, 비용 미결라는 결과를 전달한다. |
| +44 | E 오후 준비 | H09, H26, H31, H33, S07, S20 | 식기를 정리하고 각자의 다음 일에 대해 이야기한다. |
| +46 | 이동 | H19 B→A | 회의 진행 확인 |
| +46 | 이동 | S17 B→A | 회의 진행 확인 |
| +46 | 이동 | H07 B→C | 아는 사람을 찾으러 복귀 |
| +46 | A 당사자 발언 절차 | H01, S01, S04, S11, H34, S23, S26 / 6+3=9 | 오늘 한 차례 의견을 듣기로 하나 상설 절차는 정하지 않는다. |
| +46 | G 공방 일거리 | H08, H02, S14, H24, H15, H23 | 공방 사용과 문턱 수선 비용을 구분하고 일거리 계획을 세운다. 추가 비용은 아직 지출하지 않는다. |
| +46 | D 장터 오후 | H05, H13, H16, H20, H21, H22, H27, S03, S06, S15, S16, S21, S22 | 각자의 거래가 이어진다. 아직 역은 닫히지 않았다. |
| +48 | 이동 | H19 A→B | 휴회 소식 전달 |
| +48 | 이동 | S17 A→B | 휴회 소식 전달 |
| +48 | 이동 | S11 A→B | 조합원에게 돌아감 |
| +48 | 이동 | S04 A→B | 장터로 돌아갈 준비 |
| +48 | A 회의 휴지 | H01, S01, H04, H10, H28, H34, S23, S26 | 원본 진위와 영구 권한이 미결인 채 잠시 쉰다. 통행은 유지한다. |
| +48 | B 앞마당 대화 | H18, H19, H25, S04, S11, S17, S18 | 휴회 소식을 나눈다. 경비는 그대로 통행을 유지한다. |
| +50 | 이동 | S04 B→D | 장터로 복귀 |
| +50 | 이동 | S11 B→C | 작업자와 이야기 |
| +50 | 이동 | H26 E→A | 남은 음식 가져다 줌 |
| +50 | 이동 | H29 F→E | 음식점에 들름 |
| +50 | C 일의 마감 | S11, H11, S25, S13, H03, H30 | 추가 작업을 새로 맡지 않고 그날 일한 몫을 정리한다. 로엠은 지급 여부를 계속 확인하겠다고 한다. |
| +50 | D 시장 소식 | S04, H16, S21, S15 | 가온은 회의가 잠시 쉬었다고 알린다. 상인들은 새 통행료가 생기지 않았음을 확인한다. |
| +50 | A 회의실의 음식 | H26, H01, S01, H10 | 페린이 남은 음식을 가져온다. 대표들도 식사를 시작한다. |
| +52 | 이동 | H26 A→E | 식기를 돌려주러 감 |
| +52 | 이동 | H08 G→C | 운반한 자재 확인 |
| +52 | 이동 | S10 F→E | 공동 부엌 복귀 |
| +52 | 이동 | H33 E→D | 식량점 일 |
| +52 | 이동 | H07 C→G | 짐승 문제 상의 |
| +52 | C 일거리와 자재 | H08, H12, S09, S02, S24 | 타렌은 공방에 필요한 자재를 확인한다. 메론과 나빈은 공동 운반한 물건의 용도를 확인한다. |
| +52 | E 부엌의 사적인 대화 | H09, H26, H29, H31, S07, S10, S20 | 사엘린은 소린의 여행 이야기를 듣고 조언한다. 에마는 피곤하면 쉬라고 말한다. |
| +54 | 이동 | H11 C→B | 귀가 준비 |
| +54 | 이동 | S25 C→B | 친구와 귀가 준비 |
| +54 | 이동 | H08 C→G | 공방으로 복귀 |
| +54 | 이동 | S17 B→D | 장터 심부름 |
| +54 | 이동 | H19 B→A | 대금 문의 확인 |
| +54 | B 일꾼들의 선택 | H11, S25, H25, S18 | 미엘과 티온은 일당이 정리되면 다시 일할지 판단하겠다며 오늘은 떠날 뜻을 알린다. 경비는 막지 않는다. |
| +54 | A 대표의 남은 일 | H19, H28, H34, H01, S01 | 배달원은 장부 정산에 후속 확인이 필요하다는 사실을 듣는다. |
| +54 | D 장터 마감 준비 | H05, H13, H20, H21, H22, H27, S03, S06, S15, S16, S17, S21, S22 | 몇몇 상인은 물건을 싸고 다른 사람은 늦은 손님을 기다린다. |
| +56 | 이동 | H11 B→X | 역 밖으로 떠남 |
| +56 | 이동 | S25 B→X | 함께 역 밖으로 떠남 |
| +56 | 이동 | S11 C→B | 다른 조합원과 연락 준비 |
| +56 | 이동 | H19 A→B | 정산 문의 마침 |
| +56 | 이동 | H29 E→F | 쉼터로 돌아감 |
| +56 | X 일꾼 귀가 | H11, S25 | 두 사람은 역을 떠나 외곽 길에 있다. 아직 실제 대금을 받은 것은 아니다. |
| +56 | G 공방 자리 | H08, H02, H24, S14, H15, H23 | 장인들은 각자 사용할 공간과 물건을 정리한다. |
| +56 | B 경비의 근무 | H18, H19, H25, S11, S18 | 경비는 출입을 유지한다. 떠나는 일꾼에게 분쟁 참가를 요구하지 않는다. |
| +58 | 이동 | S11 B→A | 정산 절차를 확인하러 감 |
| +58 | 이동 | S04 D→B | 휴회 뒤 대표를 만나려 함 |
| +58 | 이동 | H14 F→E | 음식 받으러 감 |
| +58 | 이동 | H33 D→E | 빈 그릇 반환 |
| +58 | A 문서와 일당 | S11, H28, H34, H01, S01 | 로엠은 실제 지급을 끝내지 못한 상태에서 정산을 계속할 사람과 시간을 정해야 한다고 말한다. |
| +58 | C 남은 작업장 | H03, H12, H30, H32, S02, S09, S13, S24 | 일꾼 일부가 떠났고 당장 추가 수선을 할 인원이 줄었다. 나빈과 이벤은 균열이 난 문턱 상태를 기록한다. |
| +58 | F 쉼터의 기다림 | H17, H29, S08, S19 | 네 사람은 쉬고 있다. 마이는 음악을 듣고 하문은 오늘 더 노래할지 생각한다. |
| +60 | 이동 | S04 B→A | 대표에게 돌아감 |
| +60 | 이동 | H19 B→C | 작업장에 후속 상황 확인 |
| +60 | 이동 | S17 D→B | 심부름을 마치고 대기 |
| +60 | A 다시 모이는 사람 | S04, S11, H01, S01, H28, H34, S23, S26 | 회의는 다시 열릴 수 있는 상태지만 정산, 공방, 발언 절차와 영구 계약권은 별개 문제로 남긴다. |
| +60 | C 남은 사람들 | H19, H03, H12, S09, S02 | 아민은 작업이 끝났으며 추가 수선은 시작되지 않았다고 직접 듣는다. |
| +60 | X 외곽 길 | S05, S12, H11, S25 | 역을 나선 네 사람은 외곽 길 또는 그 너머로 떠나는 중이다. 역 안 소식을 자동으로 받지 않는다. |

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
- meeting: 휴회 종료 준비; 영구 계약권 미결

전체 추적 60명, 역 안 56명, 역 밖 4명, 발견 100개. 이동 82회, 확정 행동 48건, 판정 3건. 사망·부상 0명. 새로운 능력 발견은 없었다. 물리적 전투도 발생하지 않았다. 이 사실은 전쟁이 불가능하다는 판정이 아니라 이 시간대의 결과다. 네 사람의 귀환 완료 여부는 역 밖에서 별도 확인해야 한다.

## 전원 장부

| ID | 이름 | 구역 | 발견 | 신체 | 마지막 활동 | 추적 사실 |
| --- | --- | --- | ---: | --- | --- | --- |
| H01 | 하렌 | A | 2 | 정상 | 다시 모이는 사람 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial |
| H02 | 세밀 | G | 1 | 정상 | 공방 자리 | crack, lease_request, lease_partial |
| H03 | 오란 | C | 3 | 정상 | 남은 사람들 | interim, wage_open, fund_dispute |
| H04 | 나엘 | A | 1 | 정상 | 회의 휴지 | interim, copies, pay_yes |
| H05 | 리온 | D | 2 | 정상 | 장터 마감 준비 | price, interim, market_voice |
| H06 | 에란 | G | 2 | 정상 | 공방 | metaH07 |
| H07 | 보민 | G | 2 | 정상 | 짐승 문제 상의 | interim, wage_open |
| H08 | 타렌 | G | 3 | 정상 | 공방 자리 | interim, wage_open, lease_request, lease_partial |
| H09 | 소린 | E | 1 | 정상 | 부엌의 사적인 대화 | — |
| H10 | 헤움 | A | 2 | 정상 | 회의실의 음식 | interim, copies, crack, pay_yes |
| H11 | 미엘 | X | 2 | 정상 | 외곽 길 | interim, wage_open, fund_dispute, pay_request, pay_yes |
| H12 | 나빈 | C | 3 | 정상 | 남은 사람들 | crack, interim, wage_open, fund_dispute |
| H13 | 에목 | D | 1 | 정상 | 장터 마감 준비 | interim |
| H14 | 두아 | E | 0 | 정상 | 음식 받으러 감 | — |
| H15 | 라온 | G | 2 | 정상 | 공방 자리 | crack, lease_partial |
| H16 | 여온 | D | 1 | 정상 | 시장 소식 | interim, price, wage_open, fund_dispute, market_voice |
| H17 | 다린 | F | 2 | 정상 | 쉼터의 기다림 | — |
| H18 | 비르 | B | 3 | 정상 | 경비의 근무 | interim |
| H19 | 아민 | C | 1 | 정상 | 남은 사람들 | interim |
| H20 | 레하 | D | 2 | 정상 | 장터 마감 준비 | interim |
| H21 | 호란 | D | 1 | 정상 | 장터 마감 준비 | interim |
| H22 | 누라 | D | 1 | 정상 | 장터 마감 준비 | interim |
| H23 | 카넨 | G | 3 | 정상 | 공방 자리 | crack, fund_dispute, lease_partial |
| H24 | 시라 | G | 2 | 정상 | 공방 자리 | crack, lease_partial |
| H25 | 아로 | B | 1 | 정상 | 경비의 근무 | interim, wage_open, fund_dispute, distinct_demands |
| H26 | 페린 | E | 1 | 정상 | 부엌의 사적인 대화 | — |
| H27 | 헤라 | D | 2 | 정상 | 장터 마감 준비 | interim, market_voice |
| H28 | 오벨 | A | 1 | 정상 | 다시 모이는 사람 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, cross_demands |
| H29 | 마이 | F | 1 | 정상 | 쉼터의 기다림 | echo, self_echo |
| H30 | 라빈 | C | 1 | 정상 | 남은 작업장 | interim, wage_open, fund_dispute |
| H31 | 에마 | E | 3 | 정상 | 부엌의 사적인 대화 | — |
| H32 | 타움 | C | 2 | 정상 | 남은 작업장 | interim, wage_open |
| H33 | 오디 | E | 1 | 정상 | 빈 그릇 반환 | — |
| H34 | 바엘 | A | 1 | 정상 | 다시 모이는 사람 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial |
| S01 | 이르안 | A | 2 | 정상 | 다시 모이는 사람 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, lease_request, lease_partial, cross_demands, voice_partial |
| S02 | 메론 | C | 3 | 정상 | 남은 사람들 | interim, wage_open, fund_dispute |
| S03 | 네아 | D | 1 | 정상 | 장터 마감 준비 | interim |
| S04 | 가온 | A | 2 | 정상 | 다시 모이는 사람 | interim, wage_open, fund_dispute, market_voice, distinct_demands, cross_demands, voice_partial |
| S05 | 데린 | X | 1 | 정상 | 외곽 길 | — |
| S06 | 모엔 | D | 2 | 정상 | 장터 마감 준비 | interim, market_voice |
| S07 | 파린 | E | 1 | 정상 | 부엌의 사적인 대화 | — |
| S08 | 셀라 | F | 3 | 정상 | 쉼터의 기다림 | — |
| S09 | 이벤 | C | 2 | 정상 | 남은 사람들 | crack, interim, wage_open, fund_dispute |
| S10 | 사엘린 | E | 1 | 정상 | 부엌의 사적인 대화 | — |
| S11 | 로엠 | A | 2 | 정상 | 다시 모이는 사람 | interim, copies, wage_open, fund_dispute, pay_request, pay_yes, distinct_demands, cross_demands, voice_partial |
| S12 | 노빈 | X | 2 | 정상 | 외곽 길 | — |
| S13 | 나루엔 | C | 1 | 정상 | 남은 작업장 | interim, wage_open, fund_dispute |
| S14 | 오엘 | G | 3 | 정상 | 공방 자리 | crack, lease_request, lease_partial |
| S15 | 베아 | D | 1 | 정상 | 장터 마감 준비 | interim, price, market_voice |
| S16 | 이마르 | D | 2 | 정상 | 장터 마감 준비 | interim |
| S17 | 루멜 | B | 1 | 정상 | 심부름을 마치고 대기 | interim |
| S18 | 비엔 | B | 1 | 정상 | 경비의 근무 | interim, wage_open, fund_dispute, distinct_demands |
| S19 | 하문 | F | 0 | 정상 | 쉼터의 기다림 | echo, witness_echo |
| S20 | 누에 | E | 2 | 정상 | 부엌의 사적인 대화 | — |
| S21 | 레온 | D | 1 | 정상 | 장터 마감 준비 | interim, market_voice |
| S22 | 하엘 | D | 1 | 정상 | 장터 마감 준비 | interim |
| S23 | 에누 | A | 3 | 정상 | 다시 모이는 사람 | interim, copies, pay_yes, lease_request, lease_partial, cross_demands, voice_partial |
| S24 | 마론 | C | 2 | 정상 | 남은 작업장 | interim, crack, wage_open, fund_dispute |
| S25 | 티온 | X | 1 | 정상 | 외곽 길 | interim, wage_open, fund_dispute, pay_request, pay_yes |
| S26 | 사온 | A | 2 | 정상 | 다시 모이는 사람 | interim, copies, wage_open, fund_dispute, pay_yes, lease_partial, cross_demands, voice_partial |

추가 정보 표기: pay_request(운반 대금 요청), pay_yes·pay_partial·pay_no(장부 확인 결과), lease_request(공방 신청), lease_yes·lease_partial·lease_no(임시 사용 협의 결과), market_voice(상인의 의견), distinct_demands(생업별 요구), cross_demands(대표에게 전달), voice_yes·voice_partial·voice_no(발언 절차 결과). 추적 사실은 전지적 지식이 아니다. 다음 진행에서는 실제 상태에 따라 시간 간격을 늘릴 수 있으며, 전투를 강제하지 않는다.
=== END ===

=== MANIFEST double-ridge-s03 ===
{"category":"롤플레잉","status":"진행 중 · S13~S30 · 정본 미채택","summary":"정오 26~60분 60인 일상·노동·공방·발언 절차와 외곽 이동, 상태 계산.","tags":["두등","시뮬레이션","시간","생활","정치"],"related":["double-ridge-s00","double-ridge-s02","double-ridge-engine","double-ridge-roster"],"aliases":[],"last_enriched_on":"2026-12-19"}
=== END ===

=== APPEND wiki/double-ridge-engine.md ===

## 정오 60분 체크포인트

[26~60분 기록](./double-ridge-s03.md)의 실행 원형은 기존 함수에 통로 BX를 추가한 것이다. 다음 진행은 이 절의 종료 상태를 사용한다.

### 실행 함수 — 외곽 경계 추가

```javascript
function advance(state,roster,plan,rng=Math.random){
 const edges=new Set(["AB","AE","AG","BC","BD","CG","DE","EF","BX"]),events=[],counts=[],P=state.people;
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

### 행동 선언

```json
[{"t":26,"m":[["H04","B","잠시 휴식"],["H11","B","운반 대금 확인"],["S25","B","운반 대금 확인"],["H08","G","공방 자리 상담"],["S17","B","심부름 마침"]],"a":[{"id":"운반 대금 요청","z":"B","p":"H11 S25 S11","fact":[["H11 S25 S11","pay_request"]],"o":{"certain":{"text":"미엘과 티온이 로엠에게 끝낸 일의 대금을 확인해 달라고 부탁한다.","obj":{},"fact":[["H11 S25 S11","pay_request"]]}}},{"id":"공방 임차 상담","z":"G","p":"H08 H02 H24 S14","o":{"certain":{"text":"타렌은 공방 사용을 제안한다. 세밀은 지붕 공사 일거리에도 관심이 있다.","obj":{},"fact":[]}}},{"id":"점심","z":"E","p":"H09 H14 H26 H31 H33 S07 S10 S20","o":{"certain":{"text":"함께 식사한다. 사엘린은 오디와 페린에게 더 기다릴 이유가 있는지 묻는다.","obj":{},"fact":[]}}}]},{"t":28,"m":[["S11","A","대금 문의 전달"],["H29","E","식사"],["S19","E","함께 식사"],["H16","B","안내 손님 대기"],["H07","C","귀환 시간 확인"]],"a":[{"id":"대금 요청 접수","z":"A","p":"S11 H28 H34 H01 S01","req":[["S11","pay_request"]],"fact":[["H28 H34 H01 S01","pay_request"]],"o":{"certain":{"text":"추가 수선비와 기존 작업 대금을 구별해 요청을 접수한다.","obj":{},"fact":[["H28 H34 H01 S01","pay_request"]]}}},{"id":"친구의 식사","z":"E","p":"H29 S19 H09 S20","o":{"certain":{"text":"마이와 하문은 다른 마을의 노래와 점심 얘기를 나눈다.","obj":{},"fact":[]}}},{"id":"장터 거래","z":"D","p":"H05 H13 H20 H21 H22 H27 S03 S06 S15 S16 S21 S22","o":{"certain":{"text":"각자의 물건을 거래한다. 헤라와 이마르가 진열 자리 사용료를 이야기한다.","obj":{},"fact":[]}}}]},{"t":30,"m":[["H04","A","기록 검토 복귀"],["S10","F","조용한 곳에서 쉬기"],["H07","G","귀환 준비"]],"a":[{"id":"기존 운반 대금 확인","z":"A","p":"H01 H28 H34 S01 H04 H10 S23 S26 S11","roll":true,"req":[["H28","pay_request"]],"o":{"success":{"text":"기존 작업의 몫과 지급 책임을 확인했다. 지급 확인서를 만들기로 한다.","obj":{"pay":"운반 몫 확인"},"fact":[["H01 H28 H34 S01 H04 H10 S23 S26 S11","pay_yes"]]},"partial":{"text":"공통 작업 몫은 확인했으나 일부 계산 기준이 달라 보류 항목을 남긴다.","obj":{"pay":"일부 운반 몫 확인"},"fact":[["H01 H28 H34 S01 H04 H10 S23 S26 S11","pay_partial"]]},"failure":{"text":"장부 기준이 달라 아직 확인하지 못한다.","obj":{"pay":"운반 몫 확인 실패"},"fact":[["H01 H28 H34 S01 H04 H10 S23 S26 S11","pay_no"]]}}},{"id":"가축과 집 이야기","z":"G","p":"H07 S05 S12","o":{"certain":{"text":"보민과 데린, 노빈이 각자의 귀가 사정을 이야기한다. 데린과 노빈은 가축 돌봄을 위해 먼저 돌아가고 싶어 한다.","obj":{},"fact":[]}}}]},{"t":32,"m":[["S11","B","대금 확인 결과 전달"],["H23","G","공방 치수 문의"],["H14","F","짝을 기다리러 감"]],"a":[{"id":"일꾼에게 장부 결과 0","z":"B","p":"S11","r":"H11 S25","if":["pay","운반 몫 확인"],"req":[["S11","pay_yes"]],"fact":[["H11 S25","pay_yes"]],"o":{"certain":{"text":"운반 몫 확인라는 결과를 전달한다.","obj":{},"fact":[["H11 S25","pay_yes"]]}}},{"id":"일꾼에게 장부 결과 1","z":"B","p":"S11","r":"H11 S25","if":["pay","일부 운반 몫 확인"],"req":[["S11","pay_partial"]],"fact":[["H11 S25","pay_partial"]],"o":{"certain":{"text":"일부 운반 몫 확인라는 결과를 전달한다.","obj":{},"fact":[["H11 S25","pay_partial"]]}}},{"id":"일꾼에게 장부 결과 2","z":"B","p":"S11","r":"H11 S25","if":["pay","운반 몫 확인 실패"],"req":[["S11","pay_no"]],"fact":[["H11 S25","pay_no"]],"o":{"certain":{"text":"운반 몫 확인 실패라는 결과를 전달한다.","obj":{},"fact":[["H11 S25","pay_no"]]}}},{"id":"공방 사용 조건","z":"G","p":"H08 H02 H24 S14 H23","o":{"certain":{"text":"장인들이 빈 공간과 공동 사용료를 의논한다. 누가 사용 허가를 내줄 수 있는지는 아직 모른다.","obj":{},"fact":[]}}},{"id":"쉼터","z":"F","p":"H14 H17 S08 S10","o":{"certain":{"text":"두아는 짝이 아직 오지 않았다고 말한다. 사엘린은 곁에서 기다리고 셀라는 그림을 그린다.","obj":{},"fact":[]}}}]},{"t":34,"m":[["H29","F","악기 자리 복귀"],["S19","F","함께 복귀"],["H19","A","회의 소식 확인"],["S17","A","회의 소식 확인"]],"a":[{"id":"작업자의 다음 계획","z":"B","p":"H11 S25 S11 H18 H25 S18","o":{"certain":{"text":"일꾼들은 자기 작업을 마친 뒤 추가 수선에 합류할지 각자 결정하기로 한다.","obj":{},"fact":[]}}},{"id":"음식 배분","z":"E","p":"H09 H26 H31 H33 S07 S20","o":{"certain":{"text":"남은 음식을 나누고 식기를 정리한다.","obj":{},"fact":[]}}},{"id":"작업장 휴식","z":"C","p":"H03 H12 H30 H32 S02 S09 S13 S24","o":{"certain":{"text":"운반을 마치고 균열 주변의 통행을 주의하라고 알린다.","obj":{},"fact":[]}}}]},{"t":36,"m":[["H08","A","공방 사용 문의"],["H02","A","공사 일거리 문의"],["S14","A","임시 사용 협의"],["H16","D","안내 일 복귀"],["H11","C","도구 정리"],["S25","C","도구 정리"]],"a":[{"id":"공방의 임시 사용 신청","z":"A","p":"H08 H02 S14 H01 S01 H34 S23","fact":[["H08 H02 S14 H01 S01 H34 S23","lease_request"]],"o":{"certain":{"text":"장인들은 소유권 결론을 기다리기보다 빈 작업 공간을 단기로 공동 허가해 달라고 요청한다.","obj":{},"fact":[["H08 H02 S14 H01 S01 H34 S23","lease_request"]]}}},{"id":"도구 정리","z":"C","p":"H11 S25 H30 S13","o":{"certain":{"text":"이미 끝낸 운반의 결과는 그대로 두고 도구와 수레를 정리한다.","obj":{},"fact":[]}}},{"id":"왕래와 시장","z":"D","p":"H16 S21 S15 H27","o":{"certain":{"text":"여온과 레온은 왕래 유지가 소유권 승패보다 중요하다고 말한다. 헤라는 자리값을 걱정한다.","obj":{},"fact":[]}}}]},{"t":38,"m":[["S04","D","상인들의 의견 듣기"],["S11","C","조합원 작업 확인"],["H31","A","회의 참가자 상태 확인"],["S07","F","물 나눔"],["S05","C","귀가를 위해 작업장 경유"],["S12","C","귀가를 위해 작업장 경유"]],"a":[{"id":"상인들의 서로 다른 요구","z":"D","p":"S04 H16 S21 S15 H27 S06 H05","fact":[["S04 H16 S21 S15 H27 S06 H05","market_voice"]],"o":{"certain":{"text":"가온은 여러 사람의 의견을 듣는다. 낮은 가격, 자유로운 왕래, 독립된 계약을 원하는 사람이 서로 다르다.","obj":{},"fact":[["S04 H16 S21 S15 H27 S06 H05","market_voice"]]}}},{"id":"작업 완료 확인","z":"C","p":"S11 H11 S25 S13","o":{"certain":{"text":"로엠이 완료한 일과 앞으로 맡을 일을 구분해 기록한다.","obj":{},"fact":[]}}},{"id":"귀가 준비","z":"C","p":"S05 S12 H03 H30","o":{"certain":{"text":"데린과 노빈은 일을 마쳤다고 알리고 길을 나설 준비를 한다.","obj":{},"fact":[]}}}]},{"t":40,"m":[["H07","C","귀환 의사 전달"],["S05","B","역 밖으로 나갈 준비"],["S12","B","역 밖으로 나갈 준비"],["H19","B","회의실 밖 대기"],["S17","B","회의실 밖 대기"]],"a":[{"id":"임시 공방 협의","z":"A","p":"H01 S01 H08 H02 S14 S23 H34 S26","roll":true,"req":[["H01","lease_request"],["S01","lease_request"]],"o":{"success":{"text":"두 대표가 사흘 동안 빈 작업 공간을 공동 서명으로 이용하도록 허가한다.","obj":{"lease":"사흘 공동 사용 허가"},"fact":[["H01 S01 H08 H02 S14 S23 H34 S26","lease_yes"]]},"partial":{"text":"공방 하나의 단기 이용에는 동의하지만 사용료와 추가 입주는 미결이다.","obj":{"lease":"한 공방 임시 허가, 비용 미결"},"fact":[["H01 S01 H08 H02 S14 S23 H34 S26","lease_partial"]]},"failure":{"text":"양측이 각자의 계약권을 주장해 임시 허가도 성립하지 않는다.","obj":{"lease":"임시 사용 불합의"},"fact":[["H01 S01 H08 H02 S14 S23 H34 S26","lease_no"]]}}},{"id":"귀가 인사","z":"B","p":"S05 S12 H25 S18","o":{"certain":{"text":"데린과 노빈은 경비에게 돌아간다고 말한다. 임시 통행 합의에 따라 경비는 막지 않는다.","obj":{},"fact":[]}}},{"id":"쉼터의 음악","z":"F","p":"S08 H29 S19 H14 H17 S10 S07","o":{"certain":{"text":"하문이 노래하고 마이는 듣는다. 셀라는 그림을 마무리한다. 시험이나 능력 발표는 하지 않는다.","obj":{},"fact":[]}}}]},{"t":42,"m":[["S05","X","가축 돌봄과 가족을 위해 역을 나섬"],["S12","X","귀가를 위해 역을 나섬"],["S04","B","상인 의견 전달 준비"],["S11","B","작업 종료 보고"],["H31","E","식사 자리 복귀"],["H07","B","귀가 준비"]],"a":[{"id":"별개의 요구","z":"B","p":"S04 S11 H25 S18","fact":[["S04 S11 H25 S18","distinct_demands"]],"o":{"certain":{"text":"가온은 상인들의 의견을, 로엠은 노동자의 대금과 비용 문제를 이야기한다. 서로 다른 요구임을 확인한다.","obj":{},"fact":[["S04 S11 H25 S18","distinct_demands"]]}}},{"id":"장인의 반응","z":"A","p":"H08 H02 S14","o":{"certain":{"text":"장인들은 방금 나온 사용 협의가 각자에게 어떤 의미인지 논의한다.","obj":{},"fact":[]}}},{"id":"보민의 기다림","z":"B","p":"H07 H18","o":{"certain":{"text":"보민은 동생과 함께 돌아가려는 목적이 남아 있어 바로 떠나지 않고 기다린다.","obj":{},"fact":[]}}}]},{"t":44,"m":[["S04","A","상인 요구 전달"],["S11","A","노동자 요구 전달"],["H08","G","공방 복귀"],["H02","G","공방 복귀"],["S14","G","공방 복귀"],["S07","E","물지게 반환"]],"a":[{"id":"대표 밖의 목소리","z":"A","p":"S04 S11 H01 S01 H28 H34 S23 S26","req":[["S04","market_voice"],["S11","wage_open"]],"fact":[["S04 S11 H01 S01 H28 H34 S23 S26","cross_demands"]],"o":{"certain":{"text":"상인과 작업자의 서로 다른 요구가 대표들에게 직접 전달된다. 두 세력의 입장과 생업의 이해관계가 완전히 일치하지 않는다는 점을 듣는다.","obj":{},"fact":[["S04 S11 H01 S01 H28 H34 S23 S26","cross_demands"]]}}},{"id":"공방 결과 전달 0","z":"G","p":"H08","r":"H02 S14 H15 H23 H24","if":["lease","사흘 공동 사용 허가"],"req":[["H08","lease_yes"]],"fact":[["H02 S14 H15 H23 H24","lease_yes"]],"o":{"certain":{"text":"사흘 공동 사용 허가라는 결과를 전달한다.","obj":{},"fact":[["H02 S14 H15 H23 H24","lease_yes"]]}}},{"id":"공방 결과 전달 1","z":"G","p":"H08","r":"H02 S14 H15 H23 H24","if":["lease","한 공방 임시 허가, 비용 미결"],"req":[["H08","lease_partial"]],"fact":[["H02 S14 H15 H23 H24","lease_partial"]],"o":{"certain":{"text":"한 공방 임시 허가, 비용 미결라는 결과를 전달한다.","obj":{},"fact":[["H02 S14 H15 H23 H24","lease_partial"]]}}},{"id":"공방 결과 전달 2","z":"G","p":"H08","r":"H02 S14 H15 H23 H24","if":["lease","임시 사용 불합의"],"req":[["H08","lease_no"]],"fact":[["H02 S14 H15 H23 H24","lease_no"]],"o":{"certain":{"text":"임시 사용 불합의라는 결과를 전달한다.","obj":{},"fact":[["H02 S14 H15 H23 H24","lease_no"]]}}},{"id":"오후 준비","z":"E","p":"H09 H26 H31 H33 S07 S20","o":{"certain":{"text":"식기를 정리하고 각자의 다음 일에 대해 이야기한다.","obj":{},"fact":[]}}}]},{"t":46,"m":[["H19","A","회의 진행 확인"],["S17","A","회의 진행 확인"],["H07","C","아는 사람을 찾으러 복귀"]],"a":[{"id":"당사자 발언 절차","z":"A","p":"H01 S01 S04 S11 H34 S23 S26","roll":true,"req":[["H01","cross_demands"],["S01","cross_demands"]],"o":{"success":{"text":"앞으로 이용료와 작업비를 논의할 때 상인·노동자·장인의 대표 의견을 듣기로 한다. 최종 계약권은 유보한다.","obj":{"voice":"이해집단 발언권 합의"},"fact":[["H01 S01 S04 S11 H34 S23 S26","voice_yes"]]},"partial":{"text":"오늘 한 차례 의견을 듣기로 하나 상설 절차는 정하지 않는다.","obj":{"voice":"오늘만 의견 청취"},"fact":[["H01 S01 S04 S11 H34 S23 S26","voice_partial"]]},"failure":{"text":"위임 범위와 기존 계약권을 두고 다투며 별도 발언 절차를 정하지 못한다.","obj":{"voice":"발언 절차 불합의"},"fact":[["H01 S01 S04 S11 H34 S23 S26","voice_no"]]}}},{"id":"공방 일거리","z":"G","p":"H08 H02 S14 H24 H15 H23","o":{"certain":{"text":"공방 사용과 문턱 수선 비용을 구분하고 일거리 계획을 세운다. 추가 비용은 아직 지출하지 않는다.","obj":{},"fact":[]}}},{"id":"장터 오후","z":"D","p":"H05 H13 H16 H20 H21 H22 H27 S03 S06 S15 S16 S21 S22","o":{"certain":{"text":"각자의 거래가 이어진다. 아직 역은 닫히지 않았다.","obj":{},"fact":[]}}}]},{"t":48,"m":[["H19","B","휴회 소식 전달"],["S17","B","휴회 소식 전달"],["S11","B","조합원에게 돌아감"],["S04","B","장터로 돌아갈 준비"]],"a":[{"id":"회의 휴지","z":"A","p":"H01 S01 H04 H10 H28 H34 S23 S26","obj":{"meeting":"일시 휴회; 원본과 영구 권한 미결"},"o":{"certain":{"text":"원본 진위와 영구 권한이 미결인 채 잠시 쉰다. 통행은 유지한다.","obj":{"meeting":"일시 휴회; 원본과 영구 권한 미결"},"fact":[]}}},{"id":"앞마당 대화","z":"B","p":"H18 H19 H25 S04 S11 S17 S18","o":{"certain":{"text":"휴회 소식을 나눈다. 경비는 그대로 통행을 유지한다.","obj":{},"fact":[]}}}]},{"t":50,"m":[["S04","D","장터로 복귀"],["S11","C","작업자와 이야기"],["H26","A","남은 음식 가져다 줌"],["H29","E","음식점에 들름"]],"a":[{"id":"일의 마감","z":"C","p":"S11 H11 S25 S13 H03 H30","o":{"certain":{"text":"추가 작업을 새로 맡지 않고 그날 일한 몫을 정리한다. 로엠은 지급 여부를 계속 확인하겠다고 한다.","obj":{},"fact":[]}}},{"id":"시장 소식","z":"D","p":"S04 H16 S21 S15","o":{"certain":{"text":"가온은 회의가 잠시 쉬었다고 알린다. 상인들은 새 통행료가 생기지 않았음을 확인한다.","obj":{},"fact":[]}}},{"id":"회의실의 음식","z":"A","p":"H26 H01 S01 H10","o":{"certain":{"text":"페린이 남은 음식을 가져온다. 대표들도 식사를 시작한다.","obj":{},"fact":[]}}}]},{"t":52,"m":[["H26","E","식기를 돌려주러 감"],["H08","C","운반한 자재 확인"],["S10","E","공동 부엌 복귀"],["H33","D","식량점 일"],["H07","G","짐승 문제 상의"]],"a":[{"id":"일거리와 자재","z":"C","p":"H08 H12 S09 S02 S24","o":{"certain":{"text":"타렌은 공방에 필요한 자재를 확인한다. 메론과 나빈은 공동 운반한 물건의 용도를 확인한다.","obj":{},"fact":[]}}},{"id":"부엌의 사적인 대화","z":"E","p":"H09 H26 H29 H31 S07 S10 S20","o":{"certain":{"text":"사엘린은 소린의 여행 이야기를 듣고 조언한다. 에마는 피곤하면 쉬라고 말한다.","obj":{},"fact":[]}}}]},{"t":54,"m":[["H11","B","귀가 준비"],["S25","B","친구와 귀가 준비"],["H08","G","공방으로 복귀"],["S17","D","장터 심부름"],["H19","A","대금 문의 확인"]],"a":[{"id":"일꾼들의 선택","z":"B","p":"H11 S25 H25 S18","o":{"certain":{"text":"미엘과 티온은 일당이 정리되면 다시 일할지 판단하겠다며 오늘은 떠날 뜻을 알린다. 경비는 막지 않는다.","obj":{},"fact":[]}}},{"id":"대표의 남은 일","z":"A","p":"H19 H28 H34 H01 S01","o":{"certain":{"text":"배달원은 장부 정산에 후속 확인이 필요하다는 사실을 듣는다.","obj":{},"fact":[]}}},{"id":"장터 마감 준비","z":"D","p":"H05 H13 H20 H21 H22 H27 S03 S06 S15 S16 S17 S21 S22","o":{"certain":{"text":"몇몇 상인은 물건을 싸고 다른 사람은 늦은 손님을 기다린다.","obj":{},"fact":[]}}}]},{"t":56,"m":[["H11","X","역 밖으로 떠남"],["S25","X","함께 역 밖으로 떠남"],["S11","B","다른 조합원과 연락 준비"],["H19","B","정산 문의 마침"],["H29","F","쉼터로 돌아감"]],"a":[{"id":"일꾼 귀가","z":"X","p":"H11 S25","o":{"certain":{"text":"두 사람은 역을 떠나 외곽 길에 있다. 아직 실제 대금을 받은 것은 아니다.","obj":{},"fact":[]}}},{"id":"공방 자리","z":"G","p":"H08 H02 H24 S14 H15 H23","o":{"certain":{"text":"장인들은 각자 사용할 공간과 물건을 정리한다.","obj":{},"fact":[]}}},{"id":"경비의 근무","z":"B","p":"H18 H19 H25 S11 S18","o":{"certain":{"text":"경비는 출입을 유지한다. 떠나는 일꾼에게 분쟁 참가를 요구하지 않는다.","obj":{},"fact":[]}}}]},{"t":58,"m":[["S11","A","정산 절차를 확인하러 감"],["S04","B","휴회 뒤 대표를 만나려 함"],["H14","E","음식 받으러 감"],["H33","E","빈 그릇 반환"]],"a":[{"id":"문서와 일당","z":"A","p":"S11 H28 H34 H01 S01","o":{"certain":{"text":"로엠은 실제 지급을 끝내지 못한 상태에서 정산을 계속할 사람과 시간을 정해야 한다고 말한다.","obj":{},"fact":[]}}},{"id":"남은 작업장","z":"C","p":"H03 H12 H30 H32 S02 S09 S13 S24","o":{"certain":{"text":"일꾼 일부가 떠났고 당장 추가 수선을 할 인원이 줄었다. 나빈과 이벤은 균열이 난 문턱 상태를 기록한다.","obj":{},"fact":[]}}},{"id":"쉼터의 기다림","z":"F","p":"H17 H29 S08 S19","o":{"certain":{"text":"네 사람은 쉬고 있다. 마이는 음악을 듣고 하문은 오늘 더 노래할지 생각한다.","obj":{},"fact":[]}}}]},{"t":60,"m":[["S04","A","대표에게 돌아감"],["H19","C","작업장에 후속 상황 확인"],["S17","B","심부름을 마치고 대기"]],"a":[{"id":"다시 모이는 사람","z":"A","p":"S04 S11 H01 S01 H28 H34 S23 S26","obj":{"meeting":"휴회 종료 준비; 영구 계약권 미결"},"o":{"certain":{"text":"회의는 다시 열릴 수 있는 상태지만 정산, 공방, 발언 절차와 영구 계약권은 별개 문제로 남긴다.","obj":{"meeting":"휴회 종료 준비; 영구 계약권 미결"},"fact":[]}}},{"id":"남은 사람들","z":"C","p":"H19 H03 H12 S09 S02","o":{"certain":{"text":"아민은 작업이 끝났으며 추가 수선은 시작되지 않았다고 직접 듣는다.","obj":{},"fact":[]}}},{"id":"외곽 길","z":"X","p":"S05 S12 H11 S25","o":{"certain":{"text":"역을 나선 네 사람은 외곽 길 또는 그 너머로 떠나는 중이다. 역 안 소식을 자동으로 받지 않는다.","obj":{},"fact":[]}}}]}]
```

### 주사위 눈

```json
[5,6,4,4,6,3]
```

### 종료 상태

```json
{"minute":60,"people":{"H01":{"zone":"A","known":2,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial"]},"H02":{"zone":"G","known":1,"status":"정상","activity":"공방 자리","facts":["crack","lease_request","lease_partial"]},"H03":{"zone":"C","known":3,"status":"정상","activity":"남은 사람들","facts":["interim","wage_open","fund_dispute"]},"H04":{"zone":"A","known":1,"status":"정상","activity":"회의 휴지","facts":["interim","copies","pay_yes"]},"H05":{"zone":"D","known":2,"status":"정상","activity":"장터 마감 준비","facts":["price","interim","market_voice"]},"H06":{"zone":"G","known":2,"status":"정상","activity":"공방","facts":["metaH07"]},"H07":{"zone":"G","known":2,"status":"정상","activity":"짐승 문제 상의","facts":["interim","wage_open"]},"H08":{"zone":"G","known":3,"status":"정상","activity":"공방 자리","facts":["interim","wage_open","lease_request","lease_partial"]},"H09":{"zone":"E","known":1,"status":"정상","activity":"부엌의 사적인 대화","facts":[]},"H10":{"zone":"A","known":2,"status":"정상","activity":"회의실의 음식","facts":["interim","copies","crack","pay_yes"]},"H11":{"zone":"X","known":2,"status":"정상","activity":"외곽 길","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes"]},"H12":{"zone":"C","known":3,"status":"정상","activity":"남은 사람들","facts":["crack","interim","wage_open","fund_dispute"]},"H13":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"H14":{"zone":"E","known":0,"status":"정상","activity":"음식 받으러 감","facts":[]},"H15":{"zone":"G","known":2,"status":"정상","activity":"공방 자리","facts":["crack","lease_partial"]},"H16":{"zone":"D","known":1,"status":"정상","activity":"시장 소식","facts":["interim","price","wage_open","fund_dispute","market_voice"]},"H17":{"zone":"F","known":2,"status":"정상","activity":"쉼터의 기다림","facts":[]},"H18":{"zone":"B","known":3,"status":"정상","activity":"경비의 근무","facts":["interim"]},"H19":{"zone":"C","known":1,"status":"정상","activity":"남은 사람들","facts":["interim"]},"H20":{"zone":"D","known":2,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"H21":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"H22":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"H23":{"zone":"G","known":3,"status":"정상","activity":"공방 자리","facts":["crack","fund_dispute","lease_partial"]},"H24":{"zone":"G","known":2,"status":"정상","activity":"공방 자리","facts":["crack","lease_partial"]},"H25":{"zone":"B","known":1,"status":"정상","activity":"경비의 근무","facts":["interim","wage_open","fund_dispute","distinct_demands"]},"H26":{"zone":"E","known":1,"status":"정상","activity":"부엌의 사적인 대화","facts":[]},"H27":{"zone":"D","known":2,"status":"정상","activity":"장터 마감 준비","facts":["interim","market_voice"]},"H28":{"zone":"A","known":1,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","cross_demands"]},"H29":{"zone":"F","known":1,"status":"정상","activity":"쉼터의 기다림","facts":["echo","self_echo"]},"H30":{"zone":"C","known":1,"status":"정상","activity":"남은 작업장","facts":["interim","wage_open","fund_dispute"]},"H31":{"zone":"E","known":3,"status":"정상","activity":"부엌의 사적인 대화","facts":[]},"H32":{"zone":"C","known":2,"status":"정상","activity":"남은 작업장","facts":["interim","wage_open"]},"H33":{"zone":"E","known":1,"status":"정상","activity":"빈 그릇 반환","facts":[]},"H34":{"zone":"A","known":1,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial"]},"S01":{"zone":"A","known":2,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","lease_request","lease_partial","cross_demands","voice_partial"]},"S02":{"zone":"C","known":3,"status":"정상","activity":"남은 사람들","facts":["interim","wage_open","fund_dispute"]},"S03":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"S04":{"zone":"A","known":2,"status":"정상","activity":"다시 모이는 사람","facts":["interim","wage_open","fund_dispute","market_voice","distinct_demands","cross_demands","voice_partial"]},"S05":{"zone":"X","known":1,"status":"정상","activity":"외곽 길","facts":[]},"S06":{"zone":"D","known":2,"status":"정상","activity":"장터 마감 준비","facts":["interim","market_voice"]},"S07":{"zone":"E","known":1,"status":"정상","activity":"부엌의 사적인 대화","facts":[]},"S08":{"zone":"F","known":3,"status":"정상","activity":"쉼터의 기다림","facts":[]},"S09":{"zone":"C","known":2,"status":"정상","activity":"남은 사람들","facts":["crack","interim","wage_open","fund_dispute"]},"S10":{"zone":"E","known":1,"status":"정상","activity":"부엌의 사적인 대화","facts":[]},"S11":{"zone":"A","known":2,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","wage_open","fund_dispute","pay_request","pay_yes","distinct_demands","cross_demands","voice_partial"]},"S12":{"zone":"X","known":2,"status":"정상","activity":"외곽 길","facts":[]},"S13":{"zone":"C","known":1,"status":"정상","activity":"남은 작업장","facts":["interim","wage_open","fund_dispute"]},"S14":{"zone":"G","known":3,"status":"정상","activity":"공방 자리","facts":["crack","lease_request","lease_partial"]},"S15":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim","price","market_voice"]},"S16":{"zone":"D","known":2,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"S17":{"zone":"B","known":1,"status":"정상","activity":"심부름을 마치고 대기","facts":["interim"]},"S18":{"zone":"B","known":1,"status":"정상","activity":"경비의 근무","facts":["interim","wage_open","fund_dispute","distinct_demands"]},"S19":{"zone":"F","known":0,"status":"정상","activity":"쉼터의 기다림","facts":["echo","witness_echo"]},"S20":{"zone":"E","known":2,"status":"정상","activity":"부엌의 사적인 대화","facts":[]},"S21":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim","market_voice"]},"S22":{"zone":"D","known":1,"status":"정상","activity":"장터 마감 준비","facts":["interim"]},"S23":{"zone":"A","known":3,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","pay_yes","lease_request","lease_partial","cross_demands","voice_partial"]},"S24":{"zone":"C","known":2,"status":"정상","activity":"남은 작업장","facts":["interim","crack","wage_open","fund_dispute"]},"S25":{"zone":"X","known":1,"status":"정상","activity":"외곽 길","facts":["interim","wage_open","fund_dispute","pay_request","pay_yes"]},"S26":{"zone":"A","known":2,"status":"정상","activity":"다시 모이는 사람","facts":["interim","copies","wage_open","fund_dispute","pay_yes","lease_partial","cross_demands","voice_partial"]}},"objects":{"contract":"진위 미결","threshold":"균열 유지, 직접 수선 보류","slab":"큰 돌판 운반 완료","work":"추가 수선 보류","wage":"부담 갈등 지속","passage":"기존 통행 유지","echo":"두 번째 울림의 자기 발견","pay":"운반 몫 확인","lease":"한 공방 임시 허가, 비용 미결","voice":"오늘만 의견 청취","meeting":"휴회 종료 준비; 영구 계약권 미결"}}
```
=== END ===

=== MANIFEST double-ridge-engine ===
{"related+":["double-ridge-s03"],"last_enriched_on":"2026-12-19"}
=== END ===

=== APPEND wiki/double-ridge-s00.md ===

## 진행 기록 — 정오 60분

[26~60분](./double-ridge-s03.md)을 진행했다. S30(+60분)의 상태는 [계산 장부](./double-ridge-engine.md)의 마지막 체크포인트에서 이어간다.
=== END ===

=== MANIFEST double-ridge-s00 ===
{"related+":["double-ridge-s03"],"last_enriched_on":"2026-12-19"}
=== END ===

=== FILE editorial/ingestions/ing-20261219-double-ridge-s03.json ===
{
  "id": "ing-20261219-double-ridge-s03",
  "processed_on": "2026-12-19",
  "coverage": "visible-complete",
  "withheld_count": 0,
  "items": [
    {
      "id": "k01",
      "kind": "concept",
      "title": "능력에 한정하지 않는 일상과 정치의 시간 누적",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-s03",
          "section": "진행의 범위"
        }
      ]
    },
    {
      "id": "k02",
      "kind": "fact",
      "title": "두등 26~60분 사건과 상태",
      "status": "integrated",
      "targets": [
        {
          "doc_id": "double-ridge-s03",
          "section": "사건과 판정"
        },
        {
          "doc_id": "double-ridge-engine",
          "section": "정오 60분 체크포인트"
        }
      ]
    }
  ]
}
=== END ===
