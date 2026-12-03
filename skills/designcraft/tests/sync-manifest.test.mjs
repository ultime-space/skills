import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import {
  checkIntegrity,
  checkProjection,
  hashText,
  initManifest,
  parseSource,
  writeProjection,
} from '../scripts/sync-design-docs.mjs'

function workspace() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'designcraft-sync-'))
}

function write(root, file, text) {
  const target = path.join(root, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, text)
}

function manifest(files) {
  return {
    version: 1,
    files: files.map((entry) => ({
      intro: false,
      contentHash: '',
      ...entry,
    })),
  }
}

void test('parseSource ignores headings inside code fences', () => {
  const parsed = parseSource('# 标题\n\n> 定位\n\n## 一\n\n```md\n## 不是标题\n```\n\n## 二\n')
  assert.deepEqual(
    parsed.sections.map((section) => section.heading),
    ['## 一', '## 二'],
  )
})

void test('new sections stay unpublished until registered', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  const out = path.join(root, 'out')
  const manifestPath = path.join(root, 'sync-manifest.json')
  write(source, 'a.md', '# A\n\n## 一\n\n### 一.一\n\n正文\n\n## 二\n\n未登记\n')

  const data = manifest([
    { source: 'a.md', dest: 'a.md', sections: ['## 一'] },
  ])
  const result = writeProjection({ manifest: data, sourceDir: source, outDir: out, manifestPath })
  assert.deepEqual(result.errors, [])

  const generated = fs.readFileSync(path.join(out, 'a.md'), 'utf8')
  assert.match(generated, /## 一/)
  assert.match(generated, /### 一\.一/)
  assert.doesNotMatch(generated, /## 二/)
  assert.match(result.warnings.join('\n'), /未登记段落不发布：## 二/)

  const saved = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  assert.equal(saved.files[0].contentHash, hashText(generated))

  const ok = checkProjection({ manifest: saved, sourceDir: source, outDir: out })
  assert.deepEqual(ok.errors, [])
  assert.deepEqual(ok.drift, [])

  const strict = checkProjection({ manifest: saved, sourceDir: source, outDir: out, strict: true })
  assert.match(strict.errors.join('\n'), /未登记段落在严格模式下失败：## 二/)
})

void test('missing or renamed listed sections fail', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  write(source, 'a.md', '# A\n\n## 一\n')
  const data = manifest([
    { source: 'a.md', dest: 'a.md', sections: ['## 改名后'] },
  ])
  const result = checkProjection({ manifest: data, sourceDir: source, outDir: path.join(root, 'out') })
  assert.match(result.errors.join('\n'), /清单段落不存在：a\.md → ## 改名后/)
})

void test('duplicate headings are rejected', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  write(source, 'a.md', '# A\n\n## 一\n\n## 一\n')
  const data = manifest([
    { source: 'a.md', dest: 'a.md', sections: ['## 一'] },
  ])
  const result = checkProjection({ manifest: data, sourceDir: source, outDir: path.join(root, 'out') })
  assert.match(result.errors.join('\n'), /内有重复 H2 标题/)
})

void test('links to excluded sections are downgraded to labels', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  const out = path.join(root, 'out')
  const manifestPath = path.join(root, 'sync-manifest.json')
  write(
    source,
    'a.md',
    '# A\n\n## Included\n\n[to excluded](./a.md#excluded)\n\n## Excluded\n\n不应发布\n',
  )
  const data = manifest([
    { source: 'a.md', dest: 'a.md', sections: ['## Included'] },
  ])
  const result = writeProjection({ manifest: data, sourceDir: source, outDir: out, manifestPath })
  const generated = fs.readFileSync(path.join(out, 'a.md'), 'utf8')
  assert.match(generated, /to excluded/)
  assert.doesNotMatch(generated, /\]\(.*#excluded\)/)
  assert.match(result.warnings.join('\n'), /链接指向未发布段落/)
})

void test('links between published sections keep working', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  const out = path.join(root, 'out')
  const manifestPath = path.join(root, 'sync-manifest.json')
  write(source, 'a.md', '# A\n\n## One\n\n[to two](./a.md#two)\n\n## Two\n\n正文\n')
  const data = manifest([
    { source: 'a.md', dest: 'a.md', sections: ['## One', '## Two'] },
  ])
  writeProjection({ manifest: data, sourceDir: source, outDir: out, manifestPath })
  const generated = fs.readFileSync(path.join(out, 'a.md'), 'utf8')
  assert.match(generated, /\[to two\]\(a\.md#two\)/)
})

void test('integrity fails after a generated file is edited', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  const out = path.join(root, 'out')
  const manifestPath = path.join(root, 'sync-manifest.json')
  write(source, 'a.md', '# A\n\n## 一\n\n正文\n')
  const data = manifest([
    { source: 'a.md', dest: 'a.md', sections: ['## 一'] },
  ])
  writeProjection({ manifest: data, sourceDir: source, outDir: out, manifestPath })
  const saved = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  assert.deepEqual(checkIntegrity({ manifest: saved, outDir: out }), [])

  fs.appendFileSync(path.join(out, 'a.md'), '\n手改\n')
  assert.match(checkIntegrity({ manifest: saved, outDir: out }).join('\n'), /生成物被手改或清单未更新/)
})

void test('check exits 2 when the source is absent', () => {
  const root = workspace()
  const script = new URL('../scripts/sync-design-docs.mjs', import.meta.url).pathname
  try {
    execFileSync(
      process.execPath,
      [
        script,
        '--check',
        '--from',
        path.join(root, 'missing-source'),
        '--manifest',
        path.join(root, 'sync-manifest.json'),
      ],
      { stdio: 'pipe' },
    )
    assert.fail('check should exit 2 when source is absent')
  } catch (error) {
    assert.equal(error.status, 2)
  }
})

void test('initManifest records intro and current hashes', () => {
  const root = workspace()
  const source = path.join(root, 'source')
  const out = path.join(root, 'out')
  const manifestPath = path.join(root, 'sync-manifest.json')
  write(source, 'a.md', '# A\n\n> 定位\n\n前言\n\n## 一\n\n正文\n')
  write(out, 'a.md', '旧生成物\n')

  const data = initManifest({
    sourceDir: source,
    outDir: out,
    manifestPath,
    files: [['a.md', 'a.md']],
  })
  assert.equal(data.files[0].intro, true)
  assert.deepEqual(data.files[0].sections, ['## 一'])
  assert.equal(data.files[0].contentHash, hashText('旧生成物\n'))
})
