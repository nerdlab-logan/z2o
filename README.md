# z2o — AI Product Planning Harness

z2o(zero-to-one)는 **AI와 함께 소프트웨어를 만들고 싶은 사람을 위한 제품 기획 플러그인**입니다. 막연한 아이디어에서 출발해 무엇을 어떻게 만들지 결정하고, 제품 콘셉트와 최소 기능 제품의 요구사항 문서(MVP PRD)를 완성하면 기획을 마칩니다. 별도 `setup` 명령으로 초기 설정 준비 상태와 재개 위치도 확인할 수 있습니다. 앞으로는 프로젝트 뼈대와 AI 개발용 공통 지침까지 구성해, **새 대화에서 z2o나 이전 대화 없이 프로젝트 파일만으로 첫 기능 구현을 시작할 수 있는 상태**를 목표로 합니다.

Claude Code, Codex, Google Antigravity에서 사용할 수 있습니다.

## z2o의 역할과 범위

- **현재 지원** — 사용자가 제품 방향을 정하면 AI가 개발 경험과 가용 리소스에 맞춰 플랫폼·기술 스택·아키텍처를 추천합니다. 결정과 근거를 문서로 남기고, PRD에 기능별 동작과 완료 조건을 정리합니다.
- **[개발 예정](https://github.com/nerdlab-logan/z2o/issues/1)** — 확정된 PRD와 설계에 맞춰 프로젝트를 초기화하고, AI가 읽을 작업 규칙과 실행·검증 방법을 프로젝트에 남깁니다.
- **범위 밖** — 시장성·수익성·사업 모델 검토, 제품 기능 구현, 지속적인 작업 관리와 서비스 운영은 다루지 않습니다.

## 빠른 시작

아래 예시와 단계 표는 Claude Code 기준입니다. 개별 단계도 같은 방식으로 `start` 자리에 단계 이름을 넣습니다.

| 도구 | 기획 시작·재개 | 콘셉트·PRD | 초기 설정 확인(선택) |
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

개발은 **새 대화**에서 시작하는 것을 권합니다. 새 대화에서 `docs/z2o/{프로젝트명}/README.md`, `06-prd.md`, `06-concept.md`를 먼저 읽게 한 뒤, 쓰는 개발 도구·워크플로로 작업을 쪼개고 구현하면 됩니다.

`06-concept.md`는 PRD와 따로 둔 창작 기준입니다. 게임이면 세계관·스토리·캐릭터·아트·사운드 방향, 웹사이트면 브랜드 인상·카피 톤처럼 제품 종류마다 다른 항목을 담습니다. 그림·사운드·문구를 만들거나 AI로 생성할 때 기준으로 씁니다.

`06-prd.md`는 문제 정의, 해결 방향, 사용자 스토리, 기능 상세(동작 규칙·예외·완료 조건), 화면과 흐름, 데이터, 구현 결정, 테스트 방향, 범위 밖, 용어로 구성됩니다. 흔히 쓰는 PRD·스펙 구성이라 다른 도구에 그대로 넘기기 쉽습니다.

### 초기 설정 준비 상태 확인

기획 문서만 필요하면 여기서 끝입니다. 초기 설정을 준비할 때는 별도 명령으로 원하는 기획을 확인합니다. **현재 `setup`은 읽기 전용입니다.** 진행 기록을 수정하거나 프로젝트 생성·설치·검증을 실행하지 않습니다.

```
/z2o:setup
/z2o:setup docs/z2o/my-game
/z2o:setup ../planning/docs/z2o/my-game
```

인자는 기획 폴더 경로입니다. 생략하면 `docs/z2o/` 아래에서 찾고, 여러 개면 선택을 기다립니다. `progress.md`의 1~6단계 체크와 현재 단계, 실제 기획 문서, PRD의 `상태: 확정`을 대조합니다. 예를 들어 완료로 표시돼 있어도 PRD가 초안이면 `/z2o:start`로 6단계의 미결 질문부터 이어가도록 안내합니다.

`progress.md`에서 `현재 단계`는 기획 진행을, `초기 설정`은 별도 설정 이력을 나타냅니다. 예전 문서에 설정 기록이 없으면 `미시작`으로 봅니다. 중단한 기록이 있다면 마지막 성공과 실제 파일을 대조해 남은 작업을 안내합니다. 앞 단계 결정을 바꾸면 영향을 받는 기획과 설정만 다시 확인합니다.

아래는 [지원 예정인 초기 설정](https://github.com/nerdlab-logan/z2o/issues/1)의 두 방식입니다. 둘 다 `setup` 안에서 진행할 예정이며, ‘문서만’은 개발 문서와 AI 작업 지침만 추가하는 방식입니다.

| 방식 | 내부 순서 | 완료 표시 |
|---|---|---|
| 스캐폴딩과 문서 | 생성 계획 → 프로젝트 뼈대 생성 → 개발 문서·AI 작업 지침 구성 → 실행과 새 대화에서의 인계 검증 | `초기 설정 완료` |
| 문서만 | 생성 계획 → 개발 문서·AI 작업 지침 구성 → 문서 검증 | `문서만 완료`. 실행은 미검증 |

문서만 완료한 뒤 전체 설정으로 전환할 때는 개발 폴더와 기존 파일의 충돌을 다시 확인하고, 실제 구조에 맞춰 문서와 검증 결과를 갱신합니다.

## 결과물

실행한 폴더 아래에 쌓입니다.

```
docs/z2o/{프로젝트명}/
├── progress.md          기획 진행 단계와 초기 설정 상태
├── 01-domain.md ~ 05-architecture.md
├── 06-concept.md        콘셉트: 분위기·설정·톤 (종류별 맞춤)
├── 06-prd.md            MVP PRD → 개발의 출발점
├── README.md            1~6단계 한 페이지 요약 (개발 시작할 때 가장 먼저 읽을 문서)
└── research/            리서치 상세 결과
```

## 리서치

기존 자료와 사용자가 제공한 내용을 먼저 확인합니다. 짧은 사실 확인도 같은 단계의 질문과 묶어 전용 연구원에게 맡깁니다. 질문과 후보 비교, 추천은 메인 대화에서 진행합니다.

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
    │   └── setup/                      초기 설정 준비 상태와 재개 위치 확인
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
| 기획 완료 판정과 초기 설정 재개 | `shared/principles.md`, `shared/doc-template.md`, `skills/setup/SKILL.md` |
| 단계별 리서치 방향 | `agents/researcher/{단계}.md` (빌드 시 `agents/{단계}-researcher.md`로 변환) |
| 출처 규칙, 의뢰서 양식 | `shared/research-common.md` |
| 대화 태도, 금지 사항 | `shared/principles.md` |
| 문서 양식 | `shared/doc-template.md` |

## 한계와 주의

- 제품마다 처음 한 번만 하는 과정입니다. 출시 후 개선은 별도 운영 사이클로 진행하세요.
- 법률·규정 관련 내용은 "확인 필요" 목록일 뿐 법률 자문이 아닙니다.
- 리서치 결과는 조사한 날짜 기준입니다. 가격·정책은 실제 결정 전에 다시 확인하세요.
