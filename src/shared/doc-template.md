# z2o 문서 양식

문서 위치: `docs/z2o/{프로젝트명}/` (프로젝트명은 {{command}}domain 마지막에 사용자가 정한 가칭, 이후 바꾸지 않는다)

| 파일 | 작성 스킬 |
|---|---|
| `progress.md` | {{command}}domain (폴더와 함께 만들기), 이후 단계 스킬 (갱신) |
| `01-domain.md` | {{command}}domain |
| `02-idea.md` | {{command}}idea |
| `03-platform.md` | {{command}}platform |
| `04-tech-stack.md` | {{command}}stack |
| `05-architecture.md` | {{command}}architecture |
| `06-concept.md`, `06-prd.md`, `README.md` | {{command}}prd |

## progress.md

```markdown
# z2o 진행 상황

- 프로젝트명(폴더): {프로젝트명}
- 시작일: {YYYY-MM-DD}
- 제품 종류: {미정 / 게임, SaaS 등}
- 제품 종류 코드: {미정 / game, website, saas, commerce, matching, community, utility, media, automation, other}
- AI 기능: {미정 / 없음 / 부가 / 핵심}
- 플랫폼: {미정 / 웹(잠정) / 웹(확정) 등}
- 제품명: {미정 / 2단계에서 정한 이름 — 없으면 프로젝트명과 같음}
- 현재 단계: {1~6 / 기획 완료}
- 초기 설정: {미시작 / 진행 중 / 중단 / 문서만 완료 / 초기 설정 완료}
- 설정 방식: {미정 / 스캐폴딩과 문서 / 문서만}
- 대상 루트: {미정 / 확인한 경로}
- 다음 설정 작업: {생성 계획 / 스캐폴딩 / 개발 지침 구성 / 검증 / 없음}
- 재검토: {없음 / 변경된 결정과 영향받은 단계·파일}
- 설정 기록: {완료한 작업과 결과물, 검증 결과, 중단 사유와 남은 일}

## 단계
- [ ] 1. 개발 영역 — 01-domain.md ({{command}}domain)
- [ ] 2. 아이디어 — 02-idea.md ({{command}}idea)
- [ ] 3. 플랫폼 확정 — 03-platform.md ({{command}}platform)
- [ ] 4. 기술 스택 — 04-tech-stack.md ({{command}}stack)
- [ ] 5. 아키텍처·스펙 — 05-architecture.md ({{command}}architecture)
- [ ] 6. 콘셉트·MVP PRD — 06-concept.md, 06-prd.md, README.md ({{command}}prd)

## 이어서 할 때 알아야 할 것
- 미결 질문, 사용자가 고민 중이던 것
- 뒤 단계에서 검토할 후보 메모 (예: "4단계에서 검토: Godot")

## 변경 이력
- {YYYY-MM-DD} 시작
```

## 단계 문서 (01~05) 공통 뼈대

```markdown
# {단계 번호}. {단계명}

- 작성일: {YYYY-MM-DD}

## 결정
이 단계에서 확정한 것 (가장 먼저 읽히도록 맨 위에)

## 근거
왜 그렇게 정했나. 비교표가 있으면 요약해서.

## 버린 선택지
무엇을, 왜 버렸나. 나중에 다시 볼 수도 있는 것.

## 미결 / 위험
아직 모르는 것, 나중에 확인할 것.

## 참고 자료
리서치 결과 파일(research/...) 경로와 핵심 출처 링크 (확인 날짜 포함)

## 부록 (필요할 때만)
긴 조사 표, 후보 전체 목록 등

## 변경 이력
- {YYYY-MM-DD} 최초 작성
```

- 문서는 **결정 중심으로 짧게** 쓴다. 긴 조사 내용은 `부록`으로 보낸다.
- 결정을 고칠 때는 지우지 말고 `변경 이력`에 무엇을 왜 바꿨는지 남긴다.
