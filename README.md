# z2o — AI Product Planning Harness

z2o(zero-to-one)는 **AI와 함께 소프트웨어를 만들고 싶은 사람을 위한 제품 기획 플러그인**입니다. 막연한 아이디어에서 출발해 무엇을 어떻게 만들지 결정하고, 현재는 제품 콘셉트와 최소 기능 제품의 요구사항 문서(MVP PRD)를 완성하면 기획을 마칩니다. 앞으로는 프로젝트 뼈대와 AI 개발용 공통 지침까지 구성해, **새 대화에서 z2o나 이전 대화 없이 프로젝트 파일만으로 첫 기능 구현을 시작할 수 있는 상태**를 목표로 합니다.

Claude Code, Codex, Google Antigravity에서 사용할 수 있습니다.

## z2o의 역할과 범위

- **현재 지원** — 사용자가 제품 방향을 정하면 AI가 개발 경험과 가용 리소스에 맞춰 플랫폼·기술 스택·아키텍처를 추천합니다. 결정과 근거를 문서로 남기고, PRD에 기능별 동작과 완료 조건을 정리합니다.
- **[개발 예정](https://github.com/nerdlab-logan/z2o/issues/1)** — 확정된 PRD와 설계에 맞춰 프로젝트를 초기화하고, AI가 읽을 작업 규칙과 실행·검증 방법을 프로젝트에 남깁니다.
- **범위 밖** — 시장성·수익성·사업 모델 검토, 제품 기능 구현, 지속적인 작업 관리와 서비스 운영은 다루지 않습니다.

## 빠른 시작

아래 예시와 단계 표는 Claude Code 기준입니다. Codex에서는 `$z2o:start`, Antigravity에서는 `/z2o-start`로 시작합니다. 개별 단계도 같은 방식으로 `start` 자리에 단계 이름을 넣습니다.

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
| 2 | `/z2o:idea` | 아이디어 같이 떠올리기 / 구체화, MVP 핵심 기능 | `02-idea.md` |
| 3 | `/z2o:platform` | 플랫폼 확정, 세부 방식, 확장 경로 | `03-platform.md` |
| 4 | `/z2o:stack` | 기술 스택, 리소스(디자인·그래픽·사운드) 확보, 운영 비용 | `04-tech-stack.md` |
| 5 | `/z2o:architecture` | 구조·개발 스펙, 스파이크 | `05-architecture.md` |
| 6 | `/z2o:prd` | 제품 종류 맞춤 콘셉트(게임이면 세계관·스토리·캐릭터·분위기) → 1~5단계 문서로 PRD 초안 → 빈 곳(기능별 동작, 예외, 화면 흐름, 테스트 방향)만 질문 → 확정, 전체 요약 | `06-concept.md`, `06-prd.md`, `README.md` |

`/z2o:start` 하나로 1~6단계가 한 대화에서 이어집니다. 단계가 끝날 때마다 문서를 저장하고 바로 다음 단계로 넘어갑니다.

- **중간에 멈춰도 됩니다.** 다음에 `/z2o:start`를 입력하면 멈춘 단계부터 이어집니다.
- **개별 명령**(`/z2o:idea` 등)은 특정 단계를 다시 하거나 그 단계부터 시작할 때 씁니다.
- 웹 리서치는 별도 에이전트(`z2o-researcher`)가 맡고 결과를 `research/`에 저장합니다. 상담 대화가 검색 결과로 길어지지 않게 하기 위해서입니다.
- **5단계까지 끝낸 예전 프로젝트**도 `/z2o:start`를 입력하면 6단계(PRD)부터 이어집니다.

### z2o가 끝난 뒤

개발은 **새 대화**에서 시작하는 것을 권합니다. 새 대화에서 `docs/z2o/{프로젝트명}/README.md`, `06-prd.md`, `06-concept.md`를 먼저 읽게 한 뒤, 쓰는 개발 도구·워크플로로 작업을 쪼개고 구현하면 됩니다.

`06-concept.md`는 PRD와 따로 둔 창작 기준입니다. 게임이면 세계관·스토리·캐릭터·아트·사운드 방향, 웹사이트면 브랜드 인상·카피 톤처럼 제품 종류마다 다른 항목을 담습니다. 그림·사운드·문구를 만들거나 AI로 생성할 때 기준으로 씁니다.

`06-prd.md`는 문제 정의, 해결 방향, 사용자 스토리, 기능 상세(동작 규칙·예외·완료 조건), 화면과 흐름, 데이터, 구현 결정, 테스트 방향, 범위 밖, 용어로 구성됩니다. 흔히 쓰는 PRD·스펙 구성이라 다른 도구에 그대로 넘기기 쉽습니다.

## 결과물

실행한 폴더 아래에 쌓입니다.

```
docs/z2o/{프로젝트명}/
├── progress.md          진행 상황 (이어서 하기에 사용)
├── 01-domain.md ~ 05-architecture.md
├── 06-concept.md        콘셉트: 분위기·설정·톤 (종류별 맞춤)
├── 06-prd.md            MVP PRD → 개발의 출발점
├── README.md            1~6단계 한 페이지 요약 (개발 시작할 때 가장 먼저 읽을 문서)
└── research/            리서치 상세 결과
```

## 리서치

2~5단계에서는 최신 정보(참고 서비스, 스토어 정책, 버전·요금·라이선스, 공식 권장 구조·규정)를 **`z2o-researcher` 에이전트**가 조사합니다.

- 상세 결과는 `research/`에 저장하고, 대화에는 요약만 돌아옵니다.
- 가격·정책·라이선스는 공식 출처에서만 가져오고, 못 찾으면 "미확인"으로 표시합니다.
- 관계없는 주제는 여러 에이전트로 동시에 조사합니다.

## Claude Code 모델·effort 설정

| 대상 | model | effort |
|---|---|---|
| start, domain | opus | medium |
| idea, platform, stack, architecture, prd | opus | high |
| z2o-researcher | sonnet | medium |

`scripts/build.mjs`의 `claude.metadata`에서 설정합니다. 세션 모델도 Opus로 두고 쓰는 것을 권합니다.

## 설치

이 저장소 루트에서 로컬 플러그인을 설치할 수 있습니다.

| 도구 | 설치 |
|---|---|
| Codex | `codex plugin marketplace add "$PWD"` 실행 후 `codex plugin add z2o@nerdlab` |
| Antigravity | `agy plugin install ./dist/antigravity` |

Codex에서는 기존 연구원 지침을 읽고 위임이 가능한 경우에만 서브에이전트를 사용합니다. 위임할 수 없으면 같은 지침에 따라 직접 조사합니다.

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
4. `claude plugin validate plugins/z2o`, `agy plugin validate ./dist/antigravity --strict`와 Codex 로컬 설치로 확인합니다.
5. 원본과 생성된 플러그인을 함께 커밋합니다.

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
    │   │   └── references/research.md  단계별 리서치 방향
    │   └── prd/                        6단계 (리서치 없음)
    ├── agents/z2o-researcher.md        리서치 에이전트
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
| 종류별 질문·체크 항목 (6단계 콘셉트·PRD 필수 항목 포함) | `shared/types/{코드}.md` |
| PRD·콘셉트 문서 구성 | `skills/prd/SKILL.md`의 `06-prd.md 양식`, `06-concept.md 양식` |
| 단계별 리서치 방향 | `skills/{단계}/references/research.md` |
| 출처 규칙, 의뢰서 양식 | `shared/research-common.md` |
| 대화 태도, 금지 사항 | `shared/principles.md` |
| 문서 양식 | `shared/doc-template.md` |

## 한계와 주의

- 제품마다 처음 한 번만 하는 과정입니다. 출시 후 개선은 별도 운영 사이클로 진행하세요.
- 법률·규정 관련 내용은 "확인 필요" 목록일 뿐 법률 자문이 아닙니다.
- 리서치 결과는 조사한 날짜 기준입니다. 가격·정책은 실제 결정 전에 다시 확인하세요.
