# z2o — AI Product Planning Harness

z2o는 AI와 함께 제품을 기획하고 개발 준비를 돕는 플러그인이다.
MVP PRD 확정까지 기획하고, 별도 `setup` 명령으로 확정 PRD와 기술 설계를 대조해 로컬 개발용 프로젝트 뼈대를 생성·검증한다. 이후 개발에 z2o가 필요 없도록 개발 문서와 공통 AI 작업 지침을 작성한다. 문서만 작성할 수도 있다.
[새 AI 세션에서의 인계 검증](https://github.com/nerdlab-logan/z2o/issues/7)은 후속 작업이다.

## 개발 워크플로

- 논의·기획 요청은 대화에서 마친다. 이슈 등록 요청은 등록 결과를 공유하고 멈춘다.
- 구현 요청은 [개발 절차](docs/development-workflow.md)를 따른다. 기존 GitHub 이슈를 확인하고, 없으면 [이슈 작성 기준](docs/issue-guidelines.md)에 따라 먼저 등록한다.
- 이슈마다 최신 `main`에서 작업 브랜치를 만든다. `main`에 직접 커밋하지 않는다.
- 구현과 중간 수정은 검증 후 로컬 커밋으로 마친다. 작업 중에는 자동으로 푸시하거나 Draft PR을 만들지 않는다.
- 브랜치 작업이 끝나고 사용자가 `main`으로 머지를 요청할 때만 푸시하고 브랜치당 PR 한 건을 생성하거나 갱신한다.
- **PR 공유 후 사용자가 해당 PR의 머지를 명시적으로 승인한 뒤에만** Squash and Merge하고 이슈 종료와 브랜치 정리를 확인한다.

## 프로젝트 구조

| 작업 | 먼저 읽을 파일 |
|---|---|
| 사용법, 설치, 배포 | [README.md](README.md) |
| 단계 전환과 재개 | [진입 스킬](src/skills/start/SKILL.md), [공통 원칙](src/shared/principles.md), [생성 계획 수립](src/skills/setup/SKILL.md), [계획 양식](src/skills/setup/references/setup-plan.md) |
| 프로젝트 생성과 검증 | [스캐폴딩](src/skills/setup/references/scaffolding.md), [실행 결과 양식](src/skills/setup/references/setup-result.md) |
| 개발 문서와 AI 작업 지침 | [하네스 구성과 재개](src/skills/setup/references/harness.md), [개발 문서 작성 기준](src/skills/setup/references/development-docs.md) |
| 단계별 대화와 결과 문서 | `src/skills/<단계>/SKILL.md`, [문서 양식](src/shared/doc-template.md) |
| 제품 종류별 판단 기준 | [유형별 지침](src/shared/types/) |
| 리서치와 위임 | [공통 리서치 규칙](src/shared/research-common.md), [단계별 연구원 지침](src/agents/researcher/), [모델 설정](scripts/build.mjs) |
| 플러그인 정보와 플랫폼별 변환 | [공통 메타데이터](src/plugin.json), [빌드 스크립트](scripts/build.mjs) |

## 수정 원칙

- 공통 동작은 `src/`에서 수정한다. `plugins/z2o/`, `dist/codex/`, `dist/antigravity/`는 빌드로 생성한다.
- 공통 지침에는 `{{command}}`, `{{root}}` 등 기존 변수를 사용한다. 도구별 명령·경로·메타데이터 차이는 빌드 스크립트에서 처리한다.
- 플러그인 실행 절차는 해당 스킬에 둔다. `docs/z2o/`는 플러그인을 사용하는 사람의 작업 폴더에 생성되는 결과물이다.
- 단계나 문서 형식을 바꾸면 기존 `progress.md`에서 이어가는 흐름과 README의 사용 예시도 확인한다.

## 검증과 완료 기준

- 저장소 안내 문서만 바꿨다면 링크와 참조 경로를 확인한다. `CLAUDE.md`와 `GEMINI.md`는 이 파일을 참조하고 도구별 예외만 덧붙인다.
- 플러그인 원본이나 변환 로직을 바꿨다면 Node.js 22 이상에서 다음 명령을 저장소 루트에서 실행한다.

```sh
node scripts/build.mjs
claude plugin validate plugins/z2o
agy plugin validate ./dist/antigravity --strict
```

- Codex는 [로컬 설치 안내](README.md#설치)에 따라 확인한다. 변경한 흐름은 지원 도구별로 진입 명령, 내부 경로, 예상 결과를 대조한다.
- 원본과 재생성한 배포본을 함께 검토한다. 실행하지 못한 검증은 이유와 함께 밝힌다.
