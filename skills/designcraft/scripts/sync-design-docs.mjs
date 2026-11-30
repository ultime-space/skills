#!/usr/bin/env node
/**
 * sync-design-docs.mjs — 从设计系统文档生成 designcraft 的知识投影
 * ---------------------------------------------------------------------------
 * 真源是设计系统文档（language / spec / guides / experience）；本脚本按白名单
 * 把正文同步到 docs/ 对应分层，作为提交进 skills 仓、随 npm 包发布的生成物。
 *
 * 不做外链引用：skill 发布后不依赖任何外部仓库，所以生成物自包含——
 *   - 集合内的相对链接重写到生成后的路径（spec/ → rules/）；
 *   - 指向集合外的链接（core / references / engineering / 哲学）降级为纯文本标签，
 *     不留不可解析的链接，也不写内部仓库路径。
 *
 * 用法：node scripts/sync-design-docs.mjs [--from <设计系统文档目录>]
 * 检查：node scripts/sync-design-docs.mjs --check   （只比对，不写盘，漂移即失败）
 *
 * 源目录默认相对包根解析；设计系统文档在宿主仓库 docs/design-system。
 * 脚本在 scripts/，不随包发布，故内部路径只出现在不发布的文件里。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PKG = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const args = process.argv.slice(2)
const check = args.includes('--check')
const fromIndex = args.indexOf('--from')
const DEFAULT_SOURCE = path.resolve(PKG, '../../../../docs/design-system')
const SOURCE = fromIndex >= 0 ? path.resolve(PKG, args[fromIndex + 1]) : DEFAULT_SOURCE

/** 白名单：源（相对 design-system/）→ 目标（相对 designcraft/docs/）。 */
const MANIFEST = [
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
  ['spec/computation.md', 'rules/computation.md'],
  ['spec/invariants.md', 'rules/invariants.md'],
  ['spec/a11y.md', 'rules/a11y.md'],
  ['spec/review.md', 'rules/review.md'],
  ['spec/appendix.md', 'rules/appendix.md'],
  ['spec/contract.md', 'rules/contract.md'],
  ['guides/README.md', 'guides/README.md'],
  ['guides/color-selection.md', 'guides/color-selection.md'],
  ['guides/page-layout.md', 'guides/page-layout.md'],
  ['guides/scaled-containers.md', 'guides/scaled-containers.md'],
  ['experience/README.md', 'experience/README.md'],
  ['experience/composition.md', 'experience/composition.md'],
  ['experience/separation-composition.md', 'experience/separation-composition.md'],
  ['experience/style.md', 'experience/style.md'],
  ['experience/style-replication.md', 'experience/style-replication.md'],
  ['experience/perceived-quality.md', 'experience/perceived-quality.md'],
  ['experience/styles/README.md', 'experience/styles/README.md'],
]

/** 源相对 design-system 的路径 → 目标相对 docs 的路径。 */
const srcToDest = new Map(MANIFEST)
const destSet = new Set(MANIFEST.map(([, dest]) => dest))

/** 源目录缺失时：独立仓 / 单仓 CI 没有根仓设计系统文档，跳过同步检查；工作区内必须存在。 */
const sourceAvailable = fs.existsSync(SOURCE)
if (!sourceAvailable) {
  if (!check) {
    console.error(`✗ 源目录不存在：${SOURCE}（用 --from 指定设计系统文档目录）`)
    process.exit(1)
  }
  console.log('sync-design-docs check skipped: 设计系统文档不在本仓库（独立 checkout）')
  process.exit(0)
}

for (const [src] of MANIFEST) {
  if (!fs.existsSync(path.join(SOURCE, src))) {
    console.error(`✗ 源文件不存在：${path.join(SOURCE, src)}（用 --from 指定设计系统文档目录）`)
    process.exit(1)
  }
}

/** 把链接目标从源坐标系映射到目标坐标系；集合外返回 null（降级为纯文本）。 */
function mapLink(rawTarget, sourceRel, destRel) {
  const target = rawTarget.split('#')[0]
  if (!target) return rawTarget // 纯锚点，保留
  if (/^(https?:|mailto:)/.test(target)) return rawTarget
  const fromDir = path.posix.dirname(sourceRel)
  const resolved = path.posix.normalize(path.posix.join(fromDir, target))
  const dest = srcToDest.get(resolved)
  if (!dest || !destSet.has(dest)) return null
  const destDir = path.posix.dirname(destRel)
  const rel = path.posix.relative(destDir, dest)
  const hash = rawTarget.includes('#') ? rawTarget.slice(rawTarget.indexOf('#')) : ''
  return `${rel}${hash}`
}

/** 重写相对链接：集合内改路径，集合外降级为标签文本。 */
function transformLinks(text, sourceRel, destRel) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (whole, label, target) => {
    if (/^(https?:|mailto:)/.test(target)) return whole
    const mapped = mapLink(target, sourceRel, destRel)
    if (mapped === null) return label
    return `[${label}](${mapped})`
  })
}

/**
 * 产品身份与内部路径中和：发布物必须产品无关，不能带内部产品名与仓库路径。
 * 只处理发布门禁真正拦截的项（Drafter / viewer / Ultime 与 packages/… 路径），
 * 其余设计语言词汇（token / 门禁 / CSS 名）属设计系统真源用词，按投影保留。
 */
const NEUTRALIZE = [
  ['文档 viewer', '文档预览'],
  ['Drafter 产品规范', '产品规范'],
  ['Drafter 内容组件指南', '内容组件指南'],
  ['packages/drafter/src/content/base.css', '设备壳样式入口'],
  ['Drafter', '设备壳产物'],
  ['viewer', '预览产物'],
  ['Ultime', '本系统'],
  ['docs/core/usage.md', '产物文档'],
  ['core/api`，seed 与产物见 `core/usage', '实现文档'],
  ['（core/usage、core/tools）', '（实现文档）'],
  ['core/usage 与 core/tools', '实现文档'],
  ['`core/usage` §4.2', '`实现文档` §4.2'],
  ['（`产物文档`、`tools.md`）', '（seed 与工具说明）'],
  ['core/api', '实现文档'],
  ['core/usage', '实现文档'],
  ['core/tools', '实现文档'],
  ['pnpm core:check', '实现侧检查'],
  ['pnpm core:test', '实现侧检查'],
  ['（产物文档、产物文档）', '（实现文档）'],
  ['见 产物文档 与 产物文档', '见实现文档'],
  ['`实现侧检查` 与 `实现侧检查`', '实现侧检查'],
  ['`core` 与 `engineering`', '实现文档与工程规范'],
  ['core 谁实现', '谁实现'],
  ['core 实现', '实现侧'],
  ['不是 core 的实现说明', '不是实现说明'],
  ['design-philosophy.md', '设计哲学'],
  ['design-philosophy', '设计哲学'],
  ['见 设计哲学', '见设计哲学'],
  ['spec/', 'rules/'],
  ['core ', '实现层'],
  ['core', '实现层'],
  ['engineering', '工程文档'],
  ['指向 实现层', '指向实现层'],
  ['再改 实现层', '再改实现层'],
  ['是 实现层', '是实现层'],
  ['对应 实现层', '对应实现层'],
  ['重跑 实现侧检查', '重跑实现侧检查'],
  ['归 实现文档', '归实现文档'],
  ['见 实现文档', '见实现文档'],
  ['当 实现层', '当实现层'],
  ['等 实现层', '等实现层'],
  ['为 实现层', '为实现层'],
  ['约束 实现层', '约束实现层'],
  ['实现层/ ', '实现层 / '],
  ['；3.0 起为唯一对比判据', '；为唯一对比判据'],
  ['已于 3.0 退役，不再作为目标或依赖', '已退役，不再作为目标或依赖'],
]

/** 公式索引的「实现」列只保留实现侧能力，不公开函数名与模块路径。 */
function sanitizeComputation(text) {
  return text
    .split('\n')
    .map((line) => {
      if (!line.startsWith('|')) return line
      const cells = line.split('|')
      if (cells.length !== 7) return line
      if (/`model\/|`[a-zA-Z][a-zA-Z0-9]*`|derive[A-Z]|solve[A-Z]|easingFamily|neutralAxisPath/.test(cells[4])) {
        cells[4] = ' 实现侧派生 '
      }
      if (/`[^`]*\d+\.\d+[^`]*`\s*测试/.test(cells[5])) {
        cells[5] = ' 实现侧测试 '
      }
      return cells.join('|')
    })
    .join('\n')
}

function sanitize(text) {
  let out = text
  for (const [from, to] of NEUTRALIZE) out = out.split(from).join(to)
  return out
}

/** 去掉跨仓映射节：它描述设计系统 → skill 的来源关系，不属于发布给消费者的知识正文。 */
function stripInternalSections(text) {
  return text.replace(/\n## designcraft 映射[\s\S]*$/m, '\n')
}

/** 去掉源三行头（含内部路径），换成本包生成头。 */
function replaceHeader(text, sourceRel) {
  const lines = text.split('\n')
  const firstH1 = lines.findIndex((line) => line.startsWith('# '))
  const body = firstH1 >= 0 ? lines.slice(firstH1 + 1) : lines
  // 丢弃 H1 之后紧邻的引用块三行头（> 定位 / > 状态 / > 关系）与空行。
  let start = 0
  while (start < body.length) {
    const line = body[start]
    if (line === '') { start += 1; continue }
    if (line.startsWith('> ')) { start += 1; continue }
    break
  }
  const header = [
    '<!-- 生成文件，勿手改：由知识同步脚本从上游设计知识生成。 -->',
    '> 适用：本文件是设计知识投影；维度取值、公式与判据以包内规则正文为准。',
    '> 生成：勿手改；修改上游真源后重跑同步。',
    '',
  ]
  return header.concat(body.slice(start)).join('\n').replace(/\n{3,}/g, '\n\n')
}

function render(sourceRel, destRel) {
  const raw = fs.readFileSync(path.join(SOURCE, sourceRel), 'utf8')
  const piped = transformLinks(stripInternalSections(replaceHeader(raw, sourceRel)), sourceRel, destRel)
  const sanitized = sanitize(piped)
  return (sourceRel === 'spec/computation.md' ? sanitizeComputation(sanitized) : sanitized).trimEnd() + '\n'
}

if (check) {
  const drift = []
  for (const [src, dest] of MANIFEST) {
    const destPath = path.join(PKG, 'docs', dest)
    const expected = render(src, dest)
    if (!fs.existsSync(destPath) || fs.readFileSync(destPath, 'utf8') !== expected) {
      drift.push(dest)
    }
  }
  if (drift.length) {
    console.error(`✗ 生成物已漂移（${drift.length}）：${drift.join(', ')}`)
    console.error('运行 node scripts/sync-design-docs.mjs 重新同步。')
    process.exit(1)
  }
  console.log(`sync-design-docs check ok: ${MANIFEST.length} 个生成物与真源一致`)
} else {
  let count = 0
  for (const [src, dest] of MANIFEST) {
    const destPath = path.join(PKG, 'docs', dest)
    fs.mkdirSync(path.dirname(destPath), { recursive: true })
    fs.writeFileSync(destPath, render(src, dest))
    count += 1
  }
  console.log(`sync-design-docs ok: ${count} 个生成物已写入 docs/`)
}
