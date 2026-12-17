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
    for (const stage of ['domain', 'prd']) assert.doesNotMatch(skill(stage), /-researcher/)
  })
}
