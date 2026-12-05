#!/usr/bin/env node
/**
 * sync-design-docs.mjs — 从设计系统文档生成 designcraft 的知识投影
 * ---------------------------------------------------------------------------
 * 真源是设计系统文档（language / spec / guides / experience）；本脚本按
 * `scripts/sync-manifest.json` 的段落清单，把正文同步到 docs/ 对应分层，作为
 * 提交进 skills 仓、随 npm 包发布的生成物。
 *
 * 默认拒绝：清单里没有登记的 H2 段落不会进入生成物。新增段落要发布，必须
 * 先登记；清单里列出的段落缺失或改名时直接失败，不静默跳过。
 *
 * 不做外链引用：skill 发布后不依赖任何外部仓库，所以生成物自包含——
 *   - 集合内的相对链接重写到生成后的路径（spec/ → rules/）；
 *   - 指向集合外的链接降级为纯文本标签，不留不可解析的链接；
 *   - 指向未发布段落的锚点也降级为标签，并在摘要里列出。
 *
 * 用法：
 *   node scripts/sync-design-docs.mjs                 写入生成物并更新 hash
 *   node scripts/sync-design-docs.mjs --check         只比对，漂移即失败（需要源）
 *   node scripts/sync-design-docs.mjs --integrity     只校验已提交生成物（不需要源）
 *   node scripts/sync-design-docs.mjs --emit-manifest 生成基线清单（迁移用）
 *   --from <dir> / --out <dir> / --manifest <file>    覆盖默认路径
 *   --strict-sections                                 未登记段落也失败
 *
 * 源目录不存在时：--check 退出码 2（本次未校验）；--integrity 不受影响。
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const PKG = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const DEFAULT_SOURCE = path.resolve(PKG, '../../../../docs/design-system')
const DEFAULT_MANIFEST = path.join(PKG, 'scripts', 'sync-manifest.json')
const DEFAULT_OUT = path.join(PKG, 'docs')

const HEADER = [
  '<!-- 生成文件，勿手改。 -->',
  '> 适用：本文件是 Designcraft 的设计知识；取值、公式与判据以本包正文为准。',
  '',
]

/** 迁移基线用的文件清单；迁移完成后由 sync-manifest.json 取代。 */
const DEFAULT_FILES = [
  ['language/README.md', 'language/README.md'],
  ['language/color.md', 'language/color.md'],
  ['language/text.md', 'language/text.md'],
  ['language/layout.md', 'language/layout.md'],
  ['language/typesetting.md', 'language/typesetting.md'],
  ['language/boundary.md', 'language/boundary.md'],
  ['language/surface.md', 'language/surface.md'],
  ['language/light-shadow.md', 'language/light-shadow.md'],
  ['language/motion.md', 'language/motion.md'],
  ['language/structure.md', 'language/structure.md'],
  ['spec/README.md', 'rules/README.md'],
  ['spec/principles.md', 'rules/principles.md'],
  ['spec/process.md', 'rules/process.md'],
  ['spec/states.md', 'rules/states.md'],
  ['spec/criteria.md', 'rules/criteria.md'],
  ['spec/invariants.md', 'rules/invariants.md'],
  ['spec/a11y.md', 'rules/a11y.md'],
  ['spec/review.md', 'rules/review.md'],
  ['spec/appendix.md', 'rules/appendix.md'],
  ['spec/contract.md', 'rules/contract.md'],
  ['guides/README.md', 'guides/README.md'],
  ['guides/color-selection.md', 'guides/color-selection.md'],
  ['experience/composition.md', 'experience/composition.md'],
  ['experience/separation-composition.md', 'experience/separation-composition.md'],
  ['experience/style.md', 'experience/style.md'],
]

/** 只描述来源关系、不进入发布物的段落。 */
const INTERNAL_SECTIONS = [/^## designcraft 映射/]

const EXTERNAL = /^(?:https?:|mailto:|tel:|#)/i
const covers = (prefix, file) => file === prefix || file.startsWith(`${prefix}/`)
const normalize = (target) => path.posix.normalize(target)

export const hashText = (text) => `sha256:${crypto.createHash('sha256').update(text).digest('hex')}`

/** 把源文切成前言 + H2 段落；代码块里的 `##` 不算标题。 */
export function parseSource(raw) {
  const lines = raw.split('\n')
  const firstH1 = lines.findIndex((line) => line.startsWith('# '))
  const bodyLines = firstH1 >= 0 ? lines.slice(firstH1 + 1) : lines

  let start = 0
  while (start < bodyLines.length) {
    const line = bodyLines[start]
    if (line === '' || line.startsWith('> ')) {
      start += 1
      continue
    }
    break
  }

  const body = bodyLines.slice(start).join('\n')
  const headings = []
  let offset = 0
  let fence = null

  for (const line of body.split('\n')) {
    const fenceMatch = line.match(/^\s*(```+|~~~+)/)
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0]
      else if (fenceMatch[1][0] === fence) fence = null
    } else if (!fence && /^## (?!#)/.test(line)) {
      headings.push({ start: offset, heading: line.trimEnd() })
    }
    offset += line.length + 1
  }

  const preamble = body.slice(0, headings[0]?.start ?? body.length)
  const sections = headings.map((heading, index) => ({
    heading: heading.heading,
    text: body.slice(heading.start, headings[index + 1]?.start ?? body.length),
  }))

  return { preamble, sections }
}

/** GitHub 风格锚点，用来判断链接是否指向被排除的段落。 */
function slugOf(heading) {
  return heading
    .replace(/^##\s+/, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
}

export function loadManifest(file = DEFAULT_MANIFEST) {
  if (!fs.existsSync(file)) {
    throw new Error(`清单不存在：${file}；先运行 --emit-manifest 生成基线`)
  }
  const data = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (data.version !== 1) throw new Error('sync-manifest.json 的 version 必须是 1')
  if (!Array.isArray(data.files)) throw new Error('sync-manifest.json 的 files 必须是数组')
  if (data.files.length === 0) throw new Error('sync-manifest.json 的 files 不能为空')

  const sources = new Set()
  const dests = new Set()
  for (const entry of data.files) {
    if (typeof entry.source !== 'string' || typeof entry.dest !== 'string') {
      throw new Error('sync-manifest.json 的每项必须有 source / dest')
    }
    if (!Array.isArray(entry.sections) || entry.sections.some((heading) => typeof heading !== 'string')) {
      throw new Error(`sync-manifest.json 的 ${entry.source} 缺少 sections 字符串数组`)
    }
    if (typeof entry.contentHash !== 'string') {
      throw new Error(`sync-manifest.json 的 ${entry.source} 缺少 contentHash`)
    }
    if (sources.has(entry.source)) throw new Error(`sync-manifest.json 重复 source：${entry.source}`)
    if (dests.has(entry.dest)) throw new Error(`sync-manifest.json 重复 dest：${entry.dest}`)
    sources.add(entry.source)
    dests.add(entry.dest)
  }
  return data
}

function readSource(sourceDir, source) {
  return fs.readFileSync(path.join(sourceDir, source), 'utf8')
}

function sectionSlugs(text) {
  return new Set(parseSource(text).sections.map((section) => slugOf(section.heading)))
}

function manifestIndex(manifest) {
  const sourceToDest = new Map()
  const bySource = new Map()
  for (const entry of manifest.files) {
    sourceToDest.set(entry.source, entry.dest)
    bySource.set(entry.source, entry)
  }
  return { sourceToDest, bySource }
}

function createLinkContext(manifest, sourceDir) {
  const { sourceToDest, bySource } = manifestIndex(manifest)
  const cache = new Map()

  const infoOf = (source) => {
    if (!cache.has(source)) {
      const text = readSource(sourceDir, source)
      const entry = bySource.get(source)
      cache.set(source, {
        all: sectionSlugs(text),
        included: new Set((entry?.sections ?? []).map((heading) => slugOf(heading))),
      })
    }
    return cache.get(source)
  }

  const excludedAnchor = (source, anchor) => {
    if (!bySource.has(source)) return false
    let decoded = anchor
    try {
      decoded = decodeURIComponent(anchor)
    } catch {
      return false
    }
    const info = infoOf(source)
    return info.all.has(decoded) && !info.included.has(decoded)
  }

  return { sourceToDest, excludedAnchor }
}

function mapLink(rawTarget, sourceRel, destRel, context) {
  const target = rawTarget.split('#')[0]
  if (!target) return rawTarget
  if (/^(https?:|mailto:)/.test(target)) return rawTarget

  const resolved = normalize(path.posix.join(path.posix.dirname(sourceRel), target))
  const dest = context.sourceToDest.get(resolved)
  if (!dest) return null

  const destDir = path.posix.dirname(destRel)
  const relative = path.posix.relative(destDir, dest)
  const hash = rawTarget.includes('#') ? rawTarget.slice(rawTarget.indexOf('#')) : ''
  return `${relative}${hash}`
}

function transformLinks(text, sourceRel, destRel, context, warnings) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (whole, label, target) => {
    if (/^(https?:|mailto:)/.test(target)) return whole
    const mapped = mapLink(target, sourceRel, destRel, context)
    if (mapped === null) return label

    const [targetPath, anchor] = target.split('#')
    if (anchor) {
      const resolved = normalize(path.posix.join(path.posix.dirname(sourceRel), targetPath))
      if (context.excludedAnchor(resolved, anchor)) {
        warnings.add(`${sourceRel}: 链接指向未发布段落，已降级为标签：${target}`)
        return label
      }
    }
    return `[${label}](${mapped})`
  })
}

function mapSourcePaths(text) {
  return text.replace(/(?<![\w/:.])spec\//g, 'rules/')
}

/** 按清单渲染一个生成物；清单段落缺失时抛错。 */
export function renderEntry(entry, sourceDir, context, warnings = new Set()) {
  const { preamble, sections } = parseSource(readSource(sourceDir, entry.source))
  const byHeading = new Map(sections.map((section) => [section.heading, section.text]))

  for (const heading of entry.sections) {
    if (!byHeading.has(heading)) {
      throw new Error(`清单段落不存在：${entry.source} → ${heading}`)
    }
  }

  const include = new Set(entry.sections)
  const parts = []
  if (entry.intro && preamble.trim()) parts.push(preamble)
  for (const section of sections) {
    if (include.has(section.heading)) parts.push(section.text)
  }
  if (parts.length === 0) throw new Error(`没有可投影内容：${entry.source}`)

  let output = HEADER.concat(parts.join('').split('\n')).join('\n').replace(/\n{3,}/g, '\n\n')
  output = mapSourcePaths(transformLinks(output, entry.source, entry.dest, context, warnings))
  return `${output.trimEnd()}\n`
}

function validateManifest(manifest, sourceDir) {
  const errors = []
  const warnings = []
  const seen = new Map()

  for (const entry of manifest.files) {
    const sourcePath = path.join(sourceDir, entry.source)
    if (!fs.existsSync(sourcePath)) {
      errors.push(`源文件不存在：${entry.source}`)
      continue
    }

    const parsed = parseSource(fs.readFileSync(sourcePath, 'utf8'))
    const headings = parsed.sections.map((section) => section.heading)
    const unique = new Set(headings)
    if (unique.size !== headings.length) {
      errors.push(`${entry.source} 内有重复 H2 标题`)
    }

    for (const heading of entry.sections) {
      const count = headings.filter((item) => item === heading).length
      if (count === 0) errors.push(`清单段落不存在：${entry.source} → ${heading}`)
      if (count > 1) errors.push(`清单段落重复：${entry.source} → ${heading}`)
    }

    const unregistered = headings.filter((heading) => !entry.sections.includes(heading))
    if (unregistered.length > 0) {
      warnings.push(...unregistered.map((heading) => `${entry.source}: 未登记段落不发布：${heading}`))
      seen.set(entry.source, unregistered)
    }
  }

  return { errors, warnings, unregistered: seen }
}

export function checkProjection({ manifest, sourceDir, outDir, strict = false }) {
  const validation = validateManifest(manifest, sourceDir)
  const errors = [...validation.errors]
  const warnings = [...validation.warnings]
  if (strict) {
    for (const [source, headings] of validation.unregistered) {
      for (const heading of headings) errors.push(`${source}: 未登记段落在严格模式下失败：${heading}`)
    }
  }
  if (errors.length > 0) return { errors, drift: [], warnings }

  const context = createLinkContext(manifest, sourceDir)
  const drift = []
  const linkWarnings = new Set()
  for (const entry of manifest.files) {
    const expected = renderEntry(entry, sourceDir, context, linkWarnings)
    const destPath = path.join(outDir, entry.dest)
    if (!fs.existsSync(destPath)) {
      drift.push(`生成物缺失：${entry.dest}`)
      continue
    }
    const actual = fs.readFileSync(destPath, 'utf8')
    if (actual !== expected) drift.push(`生成物已漂移：${entry.dest}`)
    if (entry.contentHash !== hashText(actual)) drift.push(`contentHash 过期：${entry.dest}`)
  }
  warnings.push(...linkWarnings)

  return { errors, drift, warnings }
}

export function checkIntegrity({ manifest, outDir }) {
  const errors = []
  for (const entry of manifest.files) {
    const destPath = path.join(outDir, entry.dest)
    if (!fs.existsSync(destPath)) {
      errors.push(`生成物缺失：${entry.dest}`)
      continue
    }
    const actual = fs.readFileSync(destPath, 'utf8')
    if (entry.contentHash !== hashText(actual)) {
      errors.push(`生成物被手改或清单未更新：${entry.dest}`)
    }
  }
  return errors
}

export function writeProjection({ manifest, sourceDir, outDir, manifestPath }) {
  const { errors, warnings } = validateManifest(manifest, sourceDir)
  if (errors.length > 0) return { errors, warnings }

  const context = createLinkContext(manifest, sourceDir)
  const rendered = new Map()
  const linkWarnings = new Set()
  for (const entry of manifest.files) {
    rendered.set(entry, renderEntry(entry, sourceDir, context, linkWarnings))
  }

  for (const [entry, text] of rendered) {
    const destPath = path.join(outDir, entry.dest)
    fs.mkdirSync(path.dirname(destPath), { recursive: true })
    fs.writeFileSync(destPath, text)
    entry.contentHash = hashText(text)
  }
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)

  return { errors: [], warnings: [...warnings, ...linkWarnings] }
}

export function initManifest({ sourceDir, outDir, manifestPath, files = DEFAULT_FILES }) {
  const manifest = {
    version: 1,
    files: files.map(([source, dest]) => {
      const { preamble, sections } = parseSource(readSource(sourceDir, source))
      const headings = sections.map((section) => section.heading)
      const unique = new Set(headings)
      if (unique.size !== headings.length) {
        throw new Error(`${source} 内有重复 H2 标题`)
      }
      const published = headings.filter(
        (heading) => !INTERNAL_SECTIONS.some((pattern) => pattern.test(heading)),
      )
      const destPath = path.join(outDir, dest)
      return {
        source,
        dest,
        intro: preamble.trim().length > 0,
        sections: published,
        contentHash: fs.existsSync(destPath) ? hashText(fs.readFileSync(destPath, 'utf8')) : '',
      }
    }),
  }
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true })
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
  return manifest
}

function argValue(args, name) {
  const index = args.indexOf(name)
  return index >= 0 ? args[index + 1] : undefined
}

function main() {
  const args = process.argv.slice(2)
  const sourceDir = path.resolve(argValue(args, '--from') ?? DEFAULT_SOURCE)
  const outDir = path.resolve(argValue(args, '--out') ?? DEFAULT_OUT)
  const manifestPath = path.resolve(argValue(args, '--manifest') ?? DEFAULT_MANIFEST)
  const check = args.includes('--check')
  const integrity = args.includes('--integrity')
  const emit = args.includes('--emit-manifest')
  const strict = args.includes('--strict-sections')

  if (emit) {
    if (!fs.existsSync(sourceDir)) {
      console.error(`✗ 源目录不存在：${sourceDir}`)
      process.exitCode = 2
      return
    }
    initManifest({ sourceDir, outDir, manifestPath })
    console.log(`✓ 已生成基线清单：${manifestPath}`)
    console.log('  先 review 清单，再运行 --check 确认生成物逐字节一致。')
    return
  }

  if (integrity) {
    const manifest = loadManifest(manifestPath)
    const errors = checkIntegrity({ manifest, outDir })
    if (errors.length > 0) {
      console.error(`✗ 生成物完整性检查失败（${errors.length}）：`)
      for (const error of errors) console.error(`- ${error}`)
      process.exitCode = 1
      return
    }
    console.log(`integrity check ok: ${manifest.files.length} 个生成物与清单一致`)
    return
  }

  if (!fs.existsSync(sourceDir)) {
    if (check) {
      console.log('sync-design-docs check skipped: 设计系统文档不在本仓库（独立 checkout）')
      console.log('本次未校验；用 --integrity 在无源环境验证已提交生成物。')
      process.exitCode = 2
      return
    }
    console.error(`✗ 源目录不存在：${sourceDir}（用 --from 指定设计系统文档目录）`)
    process.exitCode = 1
    return
  }

  const manifest = loadManifest(manifestPath)

  if (check) {
    const { errors, drift, warnings } = checkProjection({ manifest, sourceDir, outDir, strict })
    for (const warning of warnings) console.warn(`! ${warning}`)
    if (errors.length > 0 || drift.length > 0) {
      if (errors.length > 0) console.error(`✗ 清单校验失败（${errors.length}）：`)
      for (const error of errors) console.error(`- ${error}`)
      if (drift.length > 0) console.error(`✗ 生成物漂移（${drift.length}）：`)
      for (const item of drift) console.error(`- ${item}`)
      console.error('运行 node scripts/sync-design-docs.mjs 重新同步。')
      process.exitCode = 1
      return
    }
    console.log(`sync-design-docs check ok: ${manifest.files.length} 个生成物与真源一致`)
    return
  }

  const { errors, warnings } = writeProjection({ manifest, sourceDir, outDir, manifestPath })
  for (const warning of warnings) console.warn(`! ${warning}`)
  if (errors.length > 0) {
    console.error(`✗ 同步失败（${errors.length}）：`)
    for (const error of errors) console.error(`- ${error}`)
    process.exitCode = 1
    return
  }
  console.log(`sync-design-docs ok: ${manifest.files.length} 个生成物已写入 ${outDir}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main()
  } catch (error) {
    console.error(`✗ ${error instanceof Error ? error.message : String(error)}`)
    process.exitCode = 1
  }
}
