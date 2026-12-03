---
name: architecture
description: z2o 5단계. 정해진 스택으로 시스템 구성도, 데이터 모델 초안, API 방식, 프로젝트 구조, 환경, 품질, 배포·운영, 보안, 첫 마일스톤과 개발 순서, 먼저 확인할 기술 위험(스파이크)을 정한다. 결과는 docs/z2o/{프로젝트명}/05-architecture.md. "/z2o:architecture", "z2o 5단계", "개발 구조 정하기" 요청에 사용. /z2o:stack 다음 단계.
model: opus
effort: high
---

# z2o 5단계: 아키텍처·개발 스펙 (/z2o:architecture)

```
/z2o:start → 1.domain → 2.idea → 3.platform → 4.stack → [5.architecture] → 6.prd
```

코딩을 바로 시작할 수 있을 만큼 구체적으로 "어떻게 만들지"를 정한다. 상세 기능 명세는 하지 않는다(6단계 PRD에서 한다).
산출물: `05-architecture.md`

## 준비

1. `${CLAUDE_PLUGIN_ROOT}/shared/principles.md`를 읽고 따른다.
2. principles.md의 **단계 스킬 공통 절차 > 시작할 때**를 따른다. 선행 단계: `01-domain.md` ~ `04-tech-stack.md`.
3. 체크리스트 `types/{코드}.md`(+ AI 기능이 있으면 `types/ai.md`)의 **5단계** 항목을 반드시 다룬다.

## 리서치

- 방법: `${CLAUDE_PLUGIN_ROOT}/skills/architecture/references/research.md` (A 공식 권장 구조, B 적용 규정, C 기술 위험). 공통 규칙: `${CLAUDE_PLUGIN_ROOT}/shared/research-common.md`
- 초안을 만들기 **전에** `z2o-researcher` 에이전트에 A와 B를 **병렬로** 의뢰한다. 결과 파일: `research/05-official-guides.md`, `research/05-regulations.md`
- 스파이크를 정할 때 위험 항목이 있으면 C를 의뢰한다. 결과 파일: `research/05-risks.md`

## 정할 것

한꺼번에 묻지 말고, 4단계 스택과 리서치 결과를 바탕으로 **초안을 먼저 제시**한 뒤 사용자와 묶음별로 확인한다.

**구조**
- **시스템 구성도**: 클라이언트, 서버, DB, 외부 서비스의 연결 (mermaid 다이어그램)
- **핵심 데이터 모델 초안**: 주요 엔티티와 관계 (MVP 핵심 기능 기준)
- **API·통신 방식**: REST / GraphQL / RPC / 실시간(WebSocket 등) 여부
- **프로젝트 구조**: 레포 구성(모노레포 여부), 폴더 구조, 모듈 경계

**개발·운영 환경**
- **환경**: 로컬 / 개발 / 운영 환경 구분, 환경 변수·비밀값 관리
- **품질**: 테스트 전략(어디까지 자동화할지), 코드 컨벤션
- **배포·운영**: CI/CD 흐름, 로그·에러 모니터링, 백업, 혼자 운영할 때의 체크 포인트
- **보안·개인정보**: 인증·권한 구조, 저장하는 개인정보와 처리 방침 필요 여부

**개발 방향**
- **첫 마일스톤**: 무엇이 동작하면 '첫 버전'인가
- **개발 순서**: 어떤 것부터 세울지
- **먼저 확인할 것(스파이크)**: 개발 초반에 작게 만들어 검증할 기술 위험. 앞 단계 문서의 `미결 / 위험`을 모두 모아 검토한다. 항목마다 `무엇을 / 어떻게 확인 / 실패하면 대안`을 적는다.
- **AI 협업**: 이 프로젝트에서 Claude/Codex를 어떻게 쓸지, 프로젝트 CLAUDE.md에 넣을 규칙 초안

## 마무리

principles.md의 **끝낼 때** 절차를 따른다.
- 다음 단계: 6단계(`prd`)로 바로 이어간다(끝낼 때 4번).

## 이 단계에서 하지 않는 것

- 코드를 쓰거나 프로젝트를 생성하지 않는다. CLAUDE.md도 초안만 문서에 적고 실제 파일은 만들지 않는다.
- 화면별 기능 명세, 사용자 스토리를 쓰지 않는다(6단계 PRD). API 상세 명세는 개발 단계에서 한다.
- 전체 요약 README는 만들지 않는다(6단계 끝에서 만든다).
