import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('../', import.meta.url))
const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const stages = ['idea', 'platform', 'stack', 'architecture']
const targets = [
  { dir: 'plugins/z2o', command: '/z2o:', prefix: '', root: '${CLAUDE_PLUGIN_ROOT}', call: role => 'z2o:' + role },
  { dir: 'dist/codex', command: '$z2o:', prefix: '', root: '../..', call: role => '../../agents/' + role + '.md' },
  { dir: 'dist/antigravity', command: '/z2o-', prefix: 'z2o-', root: '../..', call: role => role },
]

function files(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(dir, join(entry.parentPath, entry.name)))
    .sort()
}

test('이전 연구원 파일을 정리하고 세 배포본을 원본에서 재생성한다', t => {
  const temp = mkdtempSync(join(tmpdir(), 'z2o-build-'))
  t.after(() => rmSync(temp, { recursive: true, force: true }))
  for (const path of ['src', 'scripts/build.mjs']) {
    cpSync(join(repo, path), join(temp, path), { recursive: true })
  }
  for (const { dir, prefix } of targets) {
    const old = stages.map(stage => 'skills/' + prefix + stage + '/references/research.md')
    for (const path of ['agents/z2o-researcher.md', ...old]) {
      const file = join(temp, dir, path)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, 'old')
    }
  }
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: temp })
  for (const { dir } of targets) {
    const built = join(temp, dir)
    const checked = join(repo, dir)
    const generated = files(built)
    assert.deepEqual(generated, files(checked), dir)
    for (const file of generated) {
      const content = read(join(built, file))
      assert.equal(content, read(join(checked, file)), join(dir, file))
      assert.doesNotMatch(content, /\{\{\w+\}\}|z2o-researcher|references\/research\.md/, file)
    }
  }
})

test('Claude 마켓플레이스와 플러그인에 같은 버전과 설명을 표시한다', () => {
  const catalog = JSON.parse(read(join(repo, '.claude-plugin/marketplace.json')))
  const plugin = catalog.plugins.find(entry => entry.name === 'z2o')
  const manifest = JSON.parse(read(join(repo, plugin.source, '.claude-plugin/plugin.json')))
  assert.equal(catalog.metadata.version, manifest.version)
  assert.equal(plugin.description, manifest.description)
})

for (const { dir, command, prefix, root, call } of targets) {
  test(dir + ' 단계 명령, 발굴 지침, 연구원 경로가 일치한다', () => {
    const plugin = join(repo, dir)
    const skill = name => read(join(plugin, 'skills', prefix + name, 'SKILL.md'))
    const discovery = 'skills/' + prefix + 'idea/references/discovery.md'
    assert.ok(skill('idea').includes(root + '/' + discovery))
    assert.ok(read(join(plugin, discovery)).length > 0)
    for (const topic of ['discovery', 'trends', 'reference-services']) {
      const file = '02-' + topic + '.md'
      assert.ok(skill('idea').includes('research/' + file), file)
      assert.ok(read(join(plugin, 'agents/idea-researcher.md')).includes(file), file)
    }
    for (const stage of stages) {
      const body = skill(stage)
      const role = stage + '-researcher'
      const agent = read(join(plugin, 'agents', role + '.md'))
      assert.ok(body.includes(command + stage))
      assert.ok(agent.includes('name: ' + role + '\n'))
      assert.ok(body.includes('`' + call(role) + '`'), stage)
    }
    for (const stage of ['domain', 'prd', 'setup']) assert.doesNotMatch(skill(stage), /-researcher/)
  })

  test(dir + ' 기획과 초기 설정의 진입 명령과 내부 경로가 연결된다', () => {
    const plugin = join(repo, dir)
    const skill = name => 'skills/' + prefix + name + '/SKILL.md'
    const plan = 'skills/' + prefix + 'setup/references/setup-plan.md'
    const principles = 'shared/principles.md'
    const template = 'shared/doc-template.md'
    const readme = read(join(repo, 'README.md'))
    const steps = read(join(plugin, template)).matchAll(/^- \[ \] (\d+)\..+ \(([^()]+)\)$/gm)
    assert.deepEqual(Array.from(steps, ([, n, entry]) => [Number(n), entry]),
      ['domain', ...stages, 'prd'].map((name, i) => [i + 1, command + name]))

    for (const name of ['start', 'prd', 'setup']) {
      const body = read(join(plugin, skill(name)))
      assert.equal(body.match(/^name: (.+)$/m)?.[1], prefix + name)
      assert.ok(body.includes(command + name))
      assert.ok(readme.includes('`' + command + name + '`'))
      assert.ok(body.includes(command + (name === 'setup' ? 'start' : 'setup')))
    }
    for (const [from, expected] of [
      [skill('start'), [principles, skill('prd')]],
      [skill('prd'), [principles]],
      [skill('setup'), [principles, template, plan]],
      [principles, [template, skill('setup')]],
    ]) {
      const refs = read(join(plugin, from)).matchAll(/`([^`\n]+\.md)`/g)
      const paths = Array.from(refs, ([, ref]) => root === '${CLAUDE_PLUGIN_ROOT}'
        ? ref
        : join(dirname(from), ref).replaceAll('\\', '/'))
      for (const to of expected) {
        const path = root === '${CLAUDE_PLUGIN_ROOT}' ? root + '/' + to : to
        assert.ok(paths.includes(path), from + ' → ' + path)
        assert.ok(read(join(plugin, to)).length > 0, to)
      }
    }
  })

  test(dir + ' 생성 계획은 기획 완료 후에만 쓰는 별도 결과물이다', () => {
    const plugin = join(repo, dir)
    const setup = read(join(plugin, 'skills', prefix + 'setup/SKILL.md'))
    const template = read(join(plugin, 'shared/doc-template.md'))
    const [planning, records] = template.split('### 초기 설정 기록')
    const output = '`setup-plan.md`'
    assert.ok(!planning.includes(output))
    for (const body of [setup, records, read(join(repo, 'README.md'))]) {
      assert.ok(body.includes(output), output)
    }
    for (const file of ['04-tech-stack.md', '05-architecture.md', '06-concept.md', '06-prd.md']) {
      assert.ok(planning.includes(file) && setup.includes(file), file)
    }
  })
}
