import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))

const REQUIRED = [
  'SKILL.md',
  'README.md',
  'VERSION',
  'CHANGELOG.md',
  'LICENSE',
  'docs/rules/00-principles.md',
  'docs/rules/01-layers.md',
  'docs/rules/02-doc-types.md',
  'docs/rules/03-rule-types.md',
  'docs/rules/04-doc-safety.md',
  'docs/contracts/00-ai-context.md',
  'docs/contracts/01-checklist.md',
  'docs/guides/00-drift-guards.md',
  'docs/guides/01-adr.md',
  'docs/guides/02-diagrams.md',
  'docs/glossary.md',
  'scenarios/audit-docs.md',
  'scenarios/reorganize-docs.md',
  'scenarios/write-adr.md',
  'scenarios/review-rules.md',
  'scenarios/retire-docs.md',
  'prompts/output.md',
  'templates/AGENTS.md',
  'templates/rules.md',
  'templates/adr.md',
  'evals/golden-tasks.md',
]

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8')
}

function markdownFiles(dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...markdownFiles(full))
    else if (entry.name.endsWith('.md')) files.push(full)
  }
  return files
}

void test('SKILL.md has the expected frontmatter', () => {
  const text = read('SKILL.md')
  const frontmatter = /^---\n([\s\S]*?)\n---/.exec(text)

  assert.ok(frontmatter, 'SKILL.md must start with YAML frontmatter')
  assert.match(frontmatter[1], /^name:\s*docscraft\s*$/m)
  assert.match(frontmatter[1], /^description:\s*\S+/m)
})

void test('VERSION, package.json and CHANGELOG agree', () => {
  const version = read('VERSION').trim()

  assert.match(version, /^\d+\.\d+\.\d+$/)
  assert.equal(JSON.parse(read('package.json')).version, version)
  assert.match(read('CHANGELOG.md'), new RegExp(`^## ${version.replace(/\./g, '\\.')}\\b`, 'm'))
})

void test('required files exist', () => {
  for (const rel of REQUIRED) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `missing ${rel}`)
  }
})

void test('relative markdown links resolve', () => {
  for (const file of markdownFiles(ROOT)) {
    const text = fs.readFileSync(file, 'utf8')
    for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1].trim()
      if (/^(https?:|mailto:|#)/.test(target)) continue
      const clean = target.split('#')[0]
      if (!clean) continue
      const resolved = path.resolve(path.dirname(file), clean)
      assert.ok(fs.existsSync(resolved), `${path.relative(ROOT, file)}: missing ${target}`)
    }
  }
})

void test('SKILL.md routing paths exist', () => {
  const refs = new Set()
  for (const match of read('SKILL.md').matchAll(
    /`((?:docs|scenarios|prompts|templates|evals)\/[A-Za-z0-9._/-]+\.md)`/g,
  )) {
    refs.add(match[1])
  }

  assert.ok(refs.size >= 7, 'routing table should reference the docs set')
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(ROOT, ref)), `SKILL.md references missing ${ref}`)
  }
})

void test('every docs file is reachable from SKILL.md', () => {
  const skill = read('SKILL.md')
  const missing = markdownFiles(path.join(ROOT, 'docs'))
    .map((file) => path.relative(ROOT, file).split(path.sep).join('/'))
    .filter((rel) => !skill.includes(rel))

  assert.deepEqual(missing, [], `SKILL.md routing misses: ${missing.join(', ')}`)
})

void test('checklist covers every drift type', () => {
  const drift = read('docs/guides/00-drift-guards.md')
  const section = drift.split('## 漂移类型')[1]?.split('\n## ')[0] ?? ''
  const types = []
  for (const line of section.split('\n')) {
    const match = /^\|\s*([^|]+?)\s*\|/.exec(line)
    if (!match) continue
    const type = match[1].trim()
    if (!type || /^-+$/.test(type) || type === '类型') continue
    types.push(type)
  }

  assert.ok(types.length >= 8, `expected 8 drift types, got ${types.length}`)

  const checklist = read('docs/contracts/01-checklist.md')
  const missing = types.filter((type) => !checklist.includes(type))
  assert.deepEqual(missing, [], `checklist missing: ${missing.join(', ')}`)

  const matrix = checklist.split('## 3. 判定矩阵')[1]?.split('\n## ')[0] ?? ''
  const ids = [...matrix.matchAll(/^\|\s*(D\d+)\s*\|/gm)].map((match) => match[1])
  assert.equal(ids.length, 13, `expected D1–D13, got ${ids.length}`)
  assert.equal(new Set(ids).size, ids.length, 'checklist IDs must be unique')
})

void test('diagrams guide keeps the selection table and reading rules', () => {
  const text = read('docs/guides/02-diagrams.md')

  for (const term of ['选型', '读法', 'Mermaid', '嵌套列表', '箭头语义', '图下第一句']) {
    assert.ok(text.includes(term), `02-diagrams.md misses ${term}`)
  }
  // 口径本身要自洽：这份指南自己不用框线字符拼示意图。
  assert.ok(!/[├└│]─/.test(text), '02-diagrams.md must not draw box-character figures')
})

void test('feedback round audit contracts are present', () => {
  const skill = read('SKILL.md')
  assert.match(skill, /审计现有文档[^\n]*01-checklist\.md/, 'SKILL audit route should include the checklist')

  const audit = read('scenarios/audit-docs.md')
  for (const term of ['阶段 0', 'D1–D13', '01-checklist.md', 'templates/AGENTS.md', 'templates/rules.md', '只给清单']) {
    assert.ok(audit.includes(term), `audit-docs.md misses ${term}`)
  }

  const output = read('prompts/output.md')
  for (const term of ['逐条判定', 'D1–D13', '01-checklist.md']) {
    assert.ok(output.includes(term), `output.md misses ${term}`)
  }

  const checklist = read('docs/contracts/01-checklist.md')
  for (const term of ['机检信号与命令示例', '能力边界', '用户自写脚本', '不依赖任何内部包', 'rg --files', 'markdown-link-check']) {
    assert.ok(checklist.includes(term), `checklist misses ${term}`)
  }
})

void test('retire and records contracts are present', () => {
  const skill = read('SKILL.md')
  for (const term of ['文档退役 / 归档', 'scenarios/retire-docs.md']) {
    assert.ok(skill.includes(term), `SKILL.md misses ${term}`)
  }

  const retire = read('scenarios/retire-docs.md')
  for (const term of ['已完成', '已被取代', '已被上游接收', '删除', '归档', '合并', '死链', 'supersedes']) {
    assert.ok(retire.includes(term), `retire-docs.md misses ${term}`)
  }

  const types = read('docs/rules/02-doc-types.md')
  for (const term of ['八种类型', '记录 / 快照', '只读', '归档', 'retire-docs.md']) {
    assert.ok(types.includes(term), `02-doc-types.md misses ${term}`)
  }
})
