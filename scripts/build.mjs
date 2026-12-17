import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(resolve(repo, path), 'utf8').replaceAll('\r\n', '\n')
const manifest = JSON.parse(read('src/plugin.json'))
const stages = ['idea', 'platform', 'stack', 'architecture']
const models = {
  claude: 'haiku',
  antigravity: 'flash',
  codex: { model: 'gpt-6-luna', model_reasoning_effort: 'high' },
}

const targets = {
  claude: {
    dir: 'plugins/z2o', manifest: '.claude-plugin/plugin.json',
    command: '/z2o:', question: 'AskUserQuestion',
    input: '$ARGUMENTS', rules: 'CLAUDE.md', assistant: 'Claude/Codex',
    delegation: '단계 스킬에 지정된 플러그인 에이전트를 호출한다.',
    metadata(name, agent) {
      if (agent) return 'model: ' + models.claude + '\ntools: WebSearch, WebFetch, Read, Write, Glob\n'
      const argument = { start: '만들고 싶은 것', setup: '기획 폴더 경로' }[name]
      const hint = argument ? 'argument-hint: "[' + argument + ' (선택)]"\n' : ''
      return hint + 'model: opus\neffort: ' + (['start', 'domain'].includes(name) ? 'medium' : 'high') + '\n'
    },
  },
  codex: {
    dir: 'dist/codex', manifest: 'plugin.json',
    schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    command: '$z2o:', rules: 'AGENTS.md', assistant: 'Codex',
    delegation: `단계에 지정된 역할로 새 서브에이전트를 명시적으로 호출한다. model = "${models.codex.model}", model_reasoning_effort = "${models.codex.model_reasoning_effort}"를 요청하고 해당 연구원 Markdown의 절대 경로를 전달해 먼저 읽게 한다. 모델 지정이 불가능하면 중단한다.`,
  },
  antigravity: {
    dir: 'dist/antigravity', manifest: 'plugin.json',
    schema: 'https://antigravity.google/schemas/v1/plugin.json',
    command: '/z2o-', rules: 'GEMINI.md', assistant: 'Antigravity',
    delegation: '단계 스킬에 지정된 플러그인 서브에이전트를 호출한다. 검색과 결과 파일 쓰기가 가능하도록 도구를 허용한다.',
    metadata: (_, agent) => agent ? 'subagent: true\nmainAgent: false\nmodel: ' + models.antigravity + '\ntools: [read_file, search_web, write_file, send_message]\n' : '',
  },
}

function render(platform, target, file, dest) {
  const root = platform === 'claude' ? '${CLAUDE_PLUGIN_ROOT}' : relative(dirname(dest), '.').replaceAll('\\', '/')
  const vars = { root, input: '현재 요청에서 스킬 호출을 제외한 내용', question: '선택형 질문', ...target }
  const stage = file.match(/^skills\/([^/]+)\/SKILL\.md$/)?.[1]
  const agent = file.startsWith('agents/')
  if (stages.includes(stage)) {
    const role = stage + '-researcher'
    vars.researcher = {
      claude: '`z2o:' + role + '`',
      antigravity: '`' + role + '`',
      codex: '`' + root + '/agents/' + role + '.md`의 연구원',
    }[platform]
  }
  let content = read('src/' + file).replace(/\{\{(\w+)\}\}/g, (_, key) => {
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
  const prefix = platform === 'antigravity' && !agent ? 'z2o-' : ''
  const fields = header.replace(/^name: /m, 'name: ' + prefix) + (target.metadata?.(name, agent) ?? '')
  const paths = platform === 'claude' ? '' : '\n플러그인 내부 경로는 각 지침 파일의 위치를 기준으로 읽는다. 결과물 docs/z2o/는 사용자 작업 폴더 기준이다.\n'
  if (agent && dest !== 'agents/' + name + '.md') throw Error('Agent name mismatch: ' + file)
  return '---\n' + fields + '---\n' + paths + body
}

for (const [platform, target] of Object.entries(targets)) {
  function write(file, content) {
    const dest = resolve(repo, target.dir, file)
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, content)
  }
  // 이전 배포본에서 이동한 파일만 정리한다.
  const skillPrefix = platform === 'antigravity' ? 'skills/z2o-' : 'skills/'
  const obsolete = stages.map(stage => skillPrefix + stage + '/references/research.md')
  for (const file of ['agents/z2o-researcher.md', ...obsolete]) {
    rmSync(resolve(repo, target.dir, file), { force: true })
  }
  const info = target.schema ? { $schema: target.schema, ...manifest } : manifest
  write(target.manifest, target.schema ? JSON.stringify(info, null, 2) + '\n' : read('src/plugin.json'))
  for (const entry of readdirSync(resolve(repo, 'src'), { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue
    const file = relative(resolve(repo, 'src'), resolve(entry.parentPath, entry.name)).replaceAll('\\', '/')
    const dest = file
      .replace(/^skills\//, skillPrefix)
      .replace(/^agents\/researcher\/([^/]+)\.md$/, 'agents/$1-researcher.md')
    write(dest, render(platform, target, file, dest))
  }
}
