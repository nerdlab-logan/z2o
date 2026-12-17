# z2o — AI Product Planning Harness

z2o(zero-to-one)는 **AI와 함께 소프트웨어를 만들고 싶은 사람을 위한 제품 기획 플러그인**입니다. 막연한 아이디어에서 출발해 무엇을 어떻게 만들지 결정하고, 제품 콘셉트와 최소 기능 제품의 요구사항 문서(MVP PRD)를 완성하면 기획을 마칩니다. 별도 `setup` 명령으로 로컬 개발용 프로젝트 뼈대를 생성·검증하고 개발 문서와 AI 작업 지침을 작성할 수 있습니다. **새 대화에서 z2o나 이전 대화 없이 프로젝트 파일만으로 첫 기능 구현을 시작할 수 있도록** 제품 맥락, 변경할 위치와 검증 방법을 프로젝트에 남깁니다.

Claude Code, Codex, Google Antigravity에서 사용할 수 있습니다.

## z2o의 역할과 범위

- **현재 지원** — 사용자가 제품 방향을 정하면 AI가 개발 경험과 가용 리소스에 맞춰 플랫폼·기술 스택·아키텍처를 추천합니다. 결정과 근거를 문서로 남기고, PRD에 기능별 동작과 완료 조건을 정리합니다. 이후 로컬 개발 환경과 문서를 구성하거나 개발 문서만 작성할 수 있습니다.
- **[개발 예정](https://github.com/nerdlab-logan/z2o/issues/7)** — 새 AI 세션에서 생성한 프로젝트만으로 첫 작업을 시작할 수 있는지 검증합니다.
- **범위 밖** — 시장성·수익성·사업 모델 검토, 제품 기능 구현, CI/CD와 배포·운영 인프라 구성, 지속적인 작업 관리와 서비스 운영은 다루지 않습니다.

## 빠른 시작

아래 예시와 단계 표는 Claude Code 기준입니다. 개별 단계도 같은 방식으로 `start` 자리에 단계 이름을 넣습니다.

| 도구 | 기획 시작·재개 | 콘셉트·PRD | 프로젝트 초기 설정(선택) |
|---|---|---|---|
| Claude Code | `/z2o:start` | `/z2o:prd` | `/z2o:setup` |
| Codex | `$z2o:start` | `$z2o:prd` | `$z2o:setup` |
| Antigravity | `/z2o-start` | `/z2o-prd` | `/z2o-setup` |

```
/z2o:start
/z2o:start 강아지 산책 기록 앱 만들고 싶어
```

1단계에서는 웹사이트·애플리케이션, 게임, 자동화·확장 도구, 개발자용 도구 중 하나를 고릅니다. 해당 형태의 특성과 서비스 플랫폼은 여러 개 고르거나 직접 입력할 수 있습니다.

만들고 싶은 것을 먼저 말하면 한 번에 분류를 확인하고 빠진 정보만 묻습니다. 예를 들어 `/z2o:start 아이폰과 안드로이드에서 둘이 온라인으로 하는 퍼즐 게임`은 게임, 온라인 멀티플레이, 모바일(iOS·Android)로 기록합니다. 퍼즐 장르는 2단계에서 다룹니다.

진행 중인 프로젝트가 있으면 멈춘 단계부터 이어서 진행합니다.

## 진행 흐름

| 단계 | 명령 | 하는 일 | 결과 문서 |
|---|---|---|---|
| 진입 | `/z2o:start [만들고 싶은 것]` | 1~6단계를 한 대화에서 이어서 진행. 진행 중이면 멈춘 단계부터 | — |
| 1 | `/z2o:domain` | 제품 형태 하나 → 제품 특성·서비스 플랫폼 복수 선택 → 프로젝트 가칭 | `01-domain.md`, `progress.md` |
| 2 | `/z2o:idea` | 아이디어 발굴·구체화, 핵심 사용 장면과 MVP 범위 확정 | `02-idea.md` |
| 3 | `/z2o:platform` | 플랫폼 확정, 세부 방식, 확장 경로 | `03-platform.md` |
| 4 | `/z2o:stack` | 기술 스택, 리소스(디자인·그래픽·사운드) 확보, 운영 비용 | `04-tech-stack.md` |
| 5 | `/z2o:architecture` | 구조·개발 스펙, 스파이크 | `05-architecture.md` |
| 6 | `/z2o:prd` | 제품 종류 맞춤 콘셉트(게임이면 세계관·스토리·캐릭터·분위기) → 1~5단계 문서로 PRD 초안 → 빈 곳(기능별 동작, 예외, 화면 흐름, 테스트 방향)만 질문 → 확정, 전체 요약 | `06-concept.md`, `06-prd.md`, `README.md` |

`/z2o:start` 하나로 1~6단계가 한 대화에서 이어집니다. 단계가 끝날 때마다 문서를 저장하고 바로 다음 단계로 넘어갑니다.

- **중간에 멈춰도 됩니다.** 다음에 `/z2o:start`를 입력하면 멈춘 단계부터 이어집니다.
- **개별 명령**(`/z2o:idea` 등)은 특정 단계를 다시 하거나 그 단계부터 시작할 때 씁니다.
- 2~5단계의 외부 조사는 해당 단계 연구원 한 명이 맡습니다. 상세 자료는 `research/`에, 핵심 근거와 불확실성은 대화에 남깁니다.
- **5단계까지 끝낸 예전 프로젝트**는 6단계부터 이어집니다. PRD 초안이 있으면 미결 질문부터, 확정된 PRD에 요약만 빠졌으면 요약 작성부터 진행합니다.
- **6단계까지 끝낸 예전 프로젝트**의 `현재 단계: 완료`도 기획 완료로 인정합니다. 기획을 반복하거나 초기 설정으로 자동 전환하지 않습니다.

### 2단계에서 아이디어 정하기

1단계에서 설명한 내용은 다시 입력할 필요가 없습니다. 2단계부터 직접 시작할 때는 다음처럼 요청할 수 있습니다.

| 지금 상태 | 요청 예시 | 진행 방식 |
|---|---|---|
| 아이디어가 없음 | `/z2o:idea 모바일 싱글 게임 후보를 AI가 제안해 줘` | 추가 질문 없이 후보 3~5개를 보고 선택·조합하거나 다시 제안받습니다. |
| 방향만 있음 | `/z2o:idea 방치형 RPG를 만들고 싶어` | 수집·성장·전략처럼 핵심 재미가 달라지는 방향을 비교합니다. |
| 구체적인 구상이 있음 | `/z2o:idea 출퇴근 중 한 손으로 고양이를 키우는 2D 픽셀 방치형 RPG` | 구상을 초안으로 정리하고 결정에 필요한 빈 곳만 확인합니다. |

아직 구상이 없다면 **나의 경험, 기존 서비스, 트렌드, AI 제안**을 여러 개 고를 수 있습니다. 경험은 제품에 맞춘 관심 영역에서 출발합니다. 기존 서비스나 트렌드를 고르면 먼저 조사 결과를 보고 관심 있는 항목을 선택합니다. AI는 선택한 내용으로 후보를 만듭니다. 트렌드는 별도 지정이 없으면 국내외 최근 12개월을 살피고 최근 3개월을 우선합니다.

한 방향을 정하면 유사 제품 조사 결과를 활용해 핵심 사용 흐름과 첫 버전에 넣고 뺄 기능을 함께 검토합니다. 최종 확인 후 `02-idea.md`를 저장하고 3단계로 넘어갑니다.

중간에 멈추면 선택한 방식, 조사 파일, 번호별 후보와 미결 질문이 `progress.md`에 남습니다. 새 대화에서 예를 들어 `/z2o:start my-game 이어서 1번과 3번을 조합해 줘`처럼 이어갈 수 있습니다. 예전 양식의 제품 종류와 플랫폼도 그대로 읽습니다.

### 기획을 마친 뒤

개발은 **새 대화**에서 시작하는 것을 권합니다. 기획 문서만 만들었다면 `docs/z2o/{프로젝트명}/README.md`, `06-prd.md`, `06-concept.md`를 먼저 읽게 하세요. `setup`으로 개발 문서까지 작성했다면 개발 폴더의 `README.md`와 `AGENTS.md`에서 시작하세요.

`06-concept.md`는 PRD와 따로 둔 창작 기준입니다. 게임이면 세계관·스토리·캐릭터·아트·사운드 방향, 웹사이트면 브랜드 인상·카피 톤처럼 제품 종류마다 다른 항목을 담습니다. 그림·사운드·문구를 만들거나 AI로 생성할 때 기준으로 씁니다.

`06-prd.md`는 문제 정의, 해결 방향, 사용자 스토리, 기능 상세(동작 규칙·예외·완료 조건), 화면과 흐름, 데이터, 구현 결정, 테스트 방향, 범위 밖, 용어로 구성됩니다. 흔히 쓰는 PRD·스펙 구성이라 다른 도구에 그대로 넘기기 쉽습니다.

### 로컬 개발용 프로젝트 만들기

기획 문서만 필요하면 여기서 마쳐도 됩니다. `setup`을 실행하면 기획 완료 여부를 확인한 뒤 바로 프로젝트 생성 계획을 세우거나 중단한 곳부터 이어갑니다. **상태 조회만 요청하면** 파일을 변경하거나 외부 자료를 조회하지 않고 재개 위치를 알려줍니다.

```
/z2o:setup
/z2o:setup docs/z2o/my-game
/z2o:setup ../planning/docs/z2o/my-game
/z2o:setup docs/z2o/my-game 상태만 확인해 줘
/z2o:setup docs/z2o/my-game 생성 계획만 저장해 줘
/z2o:setup docs/z2o/my-game 설치 없이 개발 문서만 작성해 줘
```

기획 폴더 경로를 생략하면 `docs/z2o/` 아래에서 찾고, 여러 개면 선택을 기다립니다. `progress.md`의 1~6단계 체크와 현재 단계, 실제 기획 문서, PRD의 `상태: 확정`을 대조합니다. 예를 들어 완료로 표시돼 있어도 PRD가 초안이면 `/z2o:start`로 6단계의 미결 질문부터 이어가도록 안내합니다.

1. 개발할 폴더와 방식을 정하고 기존 파일과 충돌할 경로를 확인합니다. 1~6단계 기획 원본은 보존합니다.
2. PRD와 콘셉트를 기술 스택·아키텍처와 대조합니다. 예를 들어 오프라인 저장이 필요한데 서버 저장만 설계했다면 로컬 저장 방식과 담당 모듈을 검토합니다. 이미 정한 내용은 다시 묻지 않습니다.
3. 초기화 명령이나 버전 근거가 부족한 부분만 공식 문서에서 확인합니다. 확인하지 못한 내용은 미검증으로 남깁니다. 생성에 필요한 결정이 남으면 계획 확정을 보류합니다.
4. 대상 경로와 초기화·설치 명령, 모듈 경계, 개발 문서 목록과 검증 방법을 확인하고 기획 폴더에 `setup-plan.md`를 저장합니다. **계획만 저장**하면 여기서 멈춥니다. **문서만** 작성하기로 확정하면 7번으로 넘어갑니다. **스캐폴딩과 문서**를 확정하면 바로 5번부터 진행합니다. 예전 계획에 실행이나 문서 작성 동의가 없으면 해당 작업 전에 확인합니다.
5. 로컬 개발에 필요한 의존성, 진입점과 공통 모듈, 환경변수 예시, 품질 도구와 기본 테스트를 구성합니다. 기존 Git 저장소를 활용하고 없으면 초기화합니다. 초기 커밋과 Git Hooks는 선택한 경우에만 적용합니다. 기존 파일과 충돌하면 덮어쓰기 전에 확인합니다.
6. 실제 실행과 빌드·린트·테스트 등 해당하는 검사를 수행하고 `setup-result.md`에 설치 버전, 실제 경로, 명령과 결과, 남은 작업을 기록합니다. 필수 검증에 실패하면 중단합니다. 로컬 개발이 가능하고 외부 인증 등만 미검증이면 스캐폴딩을 조건부 완료로 기록합니다.
7. 개발 문서와 AI 작업 지침을 작성합니다. 기존 README나 사용자 지침을 수정해야 하면 차이와 병합 방법을 먼저 확인합니다. 작성 후에는 문서 링크와 경로, 첫 기능의 완료 조건과 수정 위치, 검증 명령을 대조합니다.

`progress.md`의 기획 상태는 유지하고 `초기 설정`과 `초기 설정 기록`에 선택한 내용, 미결 질문과 재개 위치를 남깁니다. 예전 문서에 기록이 없으면 `미시작`으로 봅니다. 예를 들어 초기화 후 설치가 실패하면 원인을 해결하고 같은 `setup` 명령을 다시 실행하세요. 실제 파일과 기록을 대조해 설치부터 이어갑니다. 이미 검증한 작업과 사용자 수정은 보존합니다.

| 방식 | 개발 문서에 반영하는 내용 | 실행 검증 |
|---|---|---|
| 스캐폴딩과 문서 | 실제 구조, 설치한 버전, 실행 위치와 명령 | 스캐폴딩 결과 반영. 미검증 항목은 별도 표시 |
| 문서만 | 기존 파일과 확정 계획. 아직 없는 구조는 예정으로 표시 | 설치·실행 생략. 명령은 미검증으로 표시 |

두 방식 모두 문서 작성과 자체 점검을 마치면 초기 설정은 `진행 중`, 재개 위치는 `검증`으로 남습니다. 최종 인계 검증은 후속 작업입니다. 문서만 작성한 뒤 전체 설정으로 전환하면 개발 폴더와 기존 파일의 충돌을 다시 확인하고 실제 구조에 맞춰 문서와 검증 결과를 갱신합니다.

## 결과물

### 기획 폴더

`setup`에 외부 기획 폴더를 지정한 경우 계획과 실행 결과, 진행 기록도 그곳에 저장합니다.

```
docs/z2o/{프로젝트명}/
├── progress.md          기획 진행 단계와 초기 설정 상태
├── 01-domain.md ~ 05-architecture.md
├── 06-concept.md        콘셉트: 분위기·설정·톤 (종류별 맞춤)
├── 06-prd.md            MVP PRD → 개발의 출발점
├── README.md            1~6단계 한 페이지 요약
├── setup-plan.md        setup에서 확정한 프로젝트 생성 계획(선택)
├── setup-result.md      스캐폴딩 실행 결과와 재개 정보(실행 시)
└── research/            리서치 상세 결과
```

### 개발 폴더

`setup`에서 선택한 프로젝트 루트에 다음 파일을 작성합니다. 기획 원본은 보존합니다.

| 파일 | 언제 읽나요? |
|---|---|
| `README.md` | 개발 환경을 준비하고 프로젝트를 실행·검증할 때 |
| `AGENTS.md` | 작업별 참고 문서, 수정할 모듈, 주의점, 완료 조건과 검증 명령을 찾을 때 |
| `docs/product.md` | MVP 범위와 기능별 동작·예외·완료 조건을 확인할 때 |
| `docs/tech-stack.md`, `docs/architecture.md` | 의존성, 모듈 경계, 데이터·권한 처리 흐름을 바꿀 때 |
| `docs/conventions.md`, `docs/adr/` | 코드·테스트 작성 기준과 주요 결정의 근거를 확인할 때. 결정이 없으면 `docs/adr/README.md`에 기록 양식 제공 |

화면 중심 제품은 `docs/design-system.md`, 게임은 `docs/concept.md`를 추가합니다. 화면 없는 CLI나 자동화는 둘 다 생략합니다. 출시 목적이고 서버·DB·상시 운영이 필요하면 `docs/operations.md`에 운영 절차 초안을 남깁니다.

[Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md)와 [Antigravity](https://antigravity.google/docs/rules/)는 `AGENTS.md`를 직접 읽습니다. [Claude Code](https://code.claude.com/docs/en/memory#share-one-file-with-other-coding-tools)는 `CLAUDE.md`의 `@AGENTS.md` 참조로 같은 규칙을 읽습니다. 기존 `GEMINI.md` 등 사용자 지침은 보존합니다.

예를 들어 새 대화에서 개발 폴더를 열고 “첫 기능의 범위와 수정할 모듈, 완료 조건과 검증 명령을 프로젝트 문서에서 찾아줘”라고 요청해 보세요.

## 리서치

기존 자료와 사용자가 제공한 내용을 먼저 확인합니다. 기획 2~5단계에서는 짧은 사실 확인도 같은 단계의 질문과 묶어 전용 연구원에게 맡깁니다. 질문과 후보 비교, 추천은 메인 대화에서 진행합니다.

| 단계 | 연구원 | 조사 범위 |
|---|---|---|
| idea | idea-researcher | 아이디어 발굴을 위한 제품 경험·트렌드, 유사 제품의 사용 흐름과 MVP 근거 |
| platform | platform-researcher | 실행·배포 환경, 정책과 비용 |
| stack | stack-researcher | 기술·버전, 서비스 요금, 리소스 라이선스 |
| architecture | architecture-researcher | 공식 권장 구조, 개발 관례, 적용 규정과 기술 위험 |

연구원은 `docs/z2o/{프로젝트명}/research/`에 출처 링크와 확인 날짜를 남깁니다. 2단계에서는 기존 서비스 탐색(`02-discovery.md`), 트렌드(`02-trends.md`), 유사 제품 비교(`02-reference-services.md`) 중 필요한 파일만 만듭니다. 발굴 자료만으로 충분하면 중복 조사하지 않습니다.

공식 근거가 없는 가격·정책·버전·라이선스는 미확인으로 표시합니다. 위임이나 모델 사용, 검색, 저장이 막히면 원인과 재개 방법을 안내합니다. 권한이나 설정을 확인한 뒤 같은 단계 명령을 실행하면 기존 결과를 활용해 남은 질문부터 이어갑니다.

### 연구원 모델

| 도구 | 연구원 기본값 | 2단계 진입 |
|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/sub-agents) | `haiku` | `/z2o:idea` |
| [Codex](https://developers.openai.com/codex/subagents/) | `gpt-6-luna`, 추론 강도 `high` 요청 | `$z2o:idea` |
| [Antigravity](https://antigravity.google/docs/subagents/) | `flash` | `/z2o-idea` |

연구원 기본값은 `scripts/build.mjs`의 `models`에서 관리합니다. 메인 모델 설정은 유지합니다. Claude Code의 메인 스킬은 Opus를 쓰며 start·domain은 medium, 나머지는 high입니다.

## 설치

이 저장소 루트에서 로컬 플러그인을 설치할 수 있습니다.

| 도구 | 설치 |
|---|---|
| Codex | `codex plugin marketplace add "$PWD"` 실행 후 `codex plugin add z2o@nerdlab` |
| Antigravity | `agy plugin install ./dist/antigravity` |

Codex는 [플러그인](https://developers.openai.com/codex/plugins/build/)의 연구원 Markdown 경로와 모델·추론 강도를 새 서브에이전트에 명시적으로 전달합니다. Codex CLI 0.178.0에서 플러그인 내부의 TOML은 자동 등록되지 않았습니다. 이 위임 방식은 별도 TOML 설치가 필요 없습니다. 사용 중인 환경에서 위임 요청이 필요하면 단계 명령 뒤에 “단계 전용 서브에이전트로 조사해 줘”를 붙이세요. 모델 지정이 지원되지 않으면 조사를 중단합니다.

Claude Code에서 아래 두 줄을 차례로 입력합니다.

```
/plugin marketplace add nerdlab-logan/z2o
/plugin install z2o@nerdlab
```

### 예전에 설치했다면 (마켓플레이스 이름 변경: `z2o-marketplace` → `nerdlab`)

예전 마켓플레이스를 지우고 다시 추가합니다. 만들어 둔 `docs/z2o/` 문서는 그대로 남습니다.

```
/plugin marketplace remove z2o-marketplace
/plugin marketplace add nerdlab-logan/z2o
/plugin install z2o@nerdlab
```

## 관리 (고칠 때)

1. 공통 내용은 `src/`에서, 플랫폼별 변환은 `scripts/build.mjs`에서 수정합니다.
2. 배포할 때는 `src/plugin.json`의 버전을 올립니다.
3. Node.js 22 이상에서 `node scripts/build.mjs`로 세 플러그인을 생성합니다.
4. `node --test scripts/build.test.mjs`로 배포본과 원본의 일치, 이전 파일 정리, 기획과 초기 설정 명령, 내부 문서와 연구원 경로를 확인합니다.
5. `claude plugin validate plugins/z2o`, `agy plugin validate ./dist/antigravity --strict`와 Codex 로컬 설치로 확인합니다.
6. 원본과 생성된 플러그인을 함께 커밋합니다.

**버전을 올리지 않으면 다른 사람들은 업데이트를 받지 못합니다.** 설치된 버전과 `version` 값이 같으면 바뀐 것이 없다고 보기 때문입니다.

| 바뀐 내용 | 올릴 자리 | 예 |
|---|---|---|
| 문구 수정, 버그 수정 | 끝자리 | 1.0.0 → 1.0.1 |
| 스킬·제품 종류 추가 등 기능 추가 | 가운데 | 1.0.1 → 1.1.0 |
| 단계 구성·결과 문서 구조처럼 기존 진행과 호환되지 않는 변경 | 앞자리 | 1.1.0 → 2.0.0 |

## 파일 구조

```
z2o/
├── .claude-plugin/marketplace.json     Claude 설치 목록
├── .agents/plugins/marketplace.json     Codex 설치 목록
├── scripts/build.mjs                   플랫폼별 변환
├── plugins/z2o/                        Claude Code 배포본
├── dist/codex/                         Codex 배포본
├── dist/antigravity/                   Antigravity 배포본
└── src/
    ├── plugin.json                     공통 플러그인 정보
    ├── skills/
    │   ├── start/ domain/              진입, 1단계
    │   ├── idea/ platform/ stack/ architecture/
    │   ├── prd/                        기획 6단계 (리서치 없음)
    │   └── setup/                      생성 계획, 스캐폴딩, 개발 문서·AI 작업 지침과 재개
    ├── agents/researcher/              2~5단계 전용 연구원
    │   └── idea.md, platform.md, stack.md, architecture.md
    └── shared/
        ├── principles.md               공통 대화 원칙, 단계 공통 절차
        ├── doc-template.md             문서 양식
        ├── research-common.md          리서치 공통 규칙
        └── types/                      제품별 전문가 체크리스트 (10종 + ai)
```

## 고치는 방법 (src/ 기준)

| 바꾸고 싶은 것 | 고칠 파일 |
|---|---|
| 형태·특성·플랫폼 추가 | `skills/domain/SKILL.md`의 목록과 코드, 새 체크리스트가 필요하면 `shared/types/{코드}.md` |
| 아이디어 구체화와 발굴 방식 | `skills/idea/SKILL.md`, `skills/idea/references/discovery.md` |
| 종류별 질문·체크 항목 (6단계 콘셉트·PRD 필수 항목 포함) | `shared/types/{코드}.md` |
| PRD·콘셉트 문서 구성 | `skills/prd/SKILL.md`의 `06-prd.md 양식`, `06-concept.md 양식` |
| 생성 계획 항목과 개발 문서 선택 기준 | `skills/setup/references/setup-plan.md` |
| 스캐폴딩 절차와 실행 결과 | `skills/setup/references/scaffolding.md`, `skills/setup/references/setup-result.md` |
| 개발 문서와 AI 작업 지침 | `skills/setup/references/harness.md`, `skills/setup/references/development-docs.md`, `shared/types/{코드}.md` |
| 기획 완료 판정과 초기 설정 재개 | `shared/principles.md`, `shared/doc-template.md`, `skills/setup/SKILL.md` |
| 단계별 리서치 방향 | `agents/researcher/{단계}.md` (빌드 시 `agents/{단계}-researcher.md`로 변환) |
| 출처 규칙, 의뢰서 양식 | `shared/research-common.md` |
| 대화 태도, 금지 사항 | `shared/principles.md` |
| 문서 양식 | `shared/doc-template.md` |

## 한계와 주의

- 제품마다 처음 한 번만 하는 과정입니다. 출시 후 개선은 별도 운영 사이클로 진행하세요.
- 법률·규정 관련 내용은 "확인 필요" 목록일 뿐 법률 자문이 아닙니다.
- 리서치 결과는 조사한 날짜 기준입니다. 가격·정책은 실제 결정 전에 다시 확인하세요.
