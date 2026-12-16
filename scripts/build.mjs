import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(resolve(repo, path), 'utf8')
const manifest = JSON.parse(read('src/plugin.json'))
const researcher = 'agents/z2o-researcher.md'
const delegation = `- 리서치는 z2o 플러그인의 **\`z2o-researcher\` 에이전트**가 한다(에이전트 목록에서 이름에 \`z2o-researcher\`가 들어간 것). 단계 스킬(메인 대화)은 검색을 직접 하지 않고, 의뢰서를 써서 에이전트에게 맡긴다.
  - 이유: 검색 결과가 상담 대화에 쌓이지 않게 하고, 여러 주제를 병렬로 조사하기 위해서다.
- 서로 관계없는 주제는 **에이전트를 여러 개 동시에** 호출한다(예: 4단계에서 클라이언트·백엔드·결제를 각각).`

const targets = {
  claude: {
    dir: 'plugins/z2o', manifest: '.claude-plugin/plugin.json',
    command: '/z2o:', question: 'AskUserQuestion', search: 'WebSearch',
    input: '$ARGUMENTS', rules: 'CLAUDE.md', assistant: 'Claude/Codex', delegation,
    metadata(name) {
      if (name === 'z2o-researcher') return 'model: sonnet\neffort: medium\ntools: WebSearch, WebFetch, Read, Write, Glob\n'
      const hint = name === 'start' ? 'argument-hint: "[만들고 싶은 것 (선택)]"\n' : ''
      return hint + 'model: opus\neffort: ' + (['start', 'domain'].includes(name) ? 'medium' : 'high') + '\n'
    },
  },
  codex: {
    dir: 'dist/codex', manifest: 'plugin.json',
    schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    command: '$z2o:', rules: 'AGENTS.md', assistant: 'Codex',
    delegation: '- 단계에서 지정한 z2o-researcher는 이 플러그인의 `../agents/z2o-researcher.md`에 정의된 역할이다. 해당 지침을 읽고 의뢰서를 작성한다. 서브에이전트를 사용할 수 있고 위임이 허용된 경우 지침과 절대 경로를 함께 전달하고 독립 주제는 병렬로 맡긴다. 그 외에는 같은 지침으로 직접 조사한다.',
  },
  antigravity: {
    dir: 'dist/antigravity', manifest: 'plugin.json',
    schema: 'https://antigravity.google/schemas/v1/plugin.json',
    command: '/z2o-', rules: 'GEMINI.md', assistant: 'Antigravity', delegation,
    metadata: name => name === 'z2o-researcher' ? 'subagent: true\nmainAgent: false\n' : '',
  },
}

function render(platform, target, file) {
  const root = platform === 'claude' ? '${CLAUDE_PLUGIN_ROOT}' : relative(dirname(file), '.').replaceAll('\\', '/')
  const vars = { root, input: '현재 요청에서 스킬 호출을 제외한 내용', search: '웹 검색', question: '선택형 질문', ...target }
  let content = read('src/' + file).replaceAll('\r\n', '\n').replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (typeof vars[key] !== 'string') throw Error(file + ': ' + key)
    return vars[key]
  })
  if (platform === 'antigravity') {
    content = content.replaceAll('/skills/', '/skills/z2o-').replaceAll('`domain/SKILL.md`', '`../z2o-domain/SKILL.md`')
  }
  if (!content.startsWith('---\n')) return content
  const end = content.indexOf('\n---\n', 4)
  if (end < 0) throw Error('Invalid frontmatter: ' + file)
  const header = content.slice(4, end + 1)
  const body = content.slice(end + 5)
  const name = header.match(/^name: (.+)$/m)[1]
  const prefix = platform === 'antigravity' && file !== researcher ? 'z2o-' : ''
  const fields = header.replace(/^name: /m, 'name: ' + prefix) + (target.metadata?.(name) ?? '')
  const paths = platform === 'claude' ? '' : '\n플러그인 내부 경로는 각 지침 파일의 위치를 기준으로 읽는다. 결과물 docs/z2o/는 사용자 작업 폴더 기준이다.\n'
  const research = platform === 'codex' && file !== researcher
    ? '이하 모든 연구원 위임·병렬 조사 지시는 ../../shared/research-common.md의 위임 조건을 따른다. 위임할 수 없으면 직접 조사한다.\n'
    : ''
  return '---\n' + fields + '---\n' + paths + research + body
}

for (const [platform, target] of Object.entries(targets)) {
  function write(file, content) {
    const dest = resolve(repo, target.dir, file)
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, content)
  }
  const info = target.schema ? { $schema: target.schema, ...manifest } : manifest
  write(target.manifest, target.schema ? JSON.stringify(info, null, 2) + '\n' : read('src/plugin.json'))
  for (const entry of readdirSync(resolve(repo, 'src'), { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue
    const file = relative(resolve(repo, 'src'), resolve(entry.parentPath, entry.name)).replaceAll('\\', '/')
    const dest = platform === 'antigravity' ? file.replace(/^skills\//, 'skills/z2o-') : file
    write(dest, render(platform, target, file))
  }
}
