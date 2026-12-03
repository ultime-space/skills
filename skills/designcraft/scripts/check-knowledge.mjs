#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const problems = []

const read = (file) => fs.readFileSync(path.isAbsolute(file) ? file : path.join(ROOT, file), 'utf8')
const rel = (file) => path.relative(ROOT, file).split(path.sep).join('/')

function walk(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full.endsWith('.md') ? full : []]
  }).flat()
}

const ABSTRACT_ROOTS = ['docs', 'scenarios', 'prompts', 'templates']
const PLATFORM_ROOTS = ['platforms']

const ABSTRACT_FENCES = new Set(['', 'text', 'md', 'markdown', 'mermaid'])
const ENTRY_FENCES = new Set(['', 'text', 'md', 'markdown', 'bash', 'sh'])
const PLATFORM_FENCES = new Set(['', 'text', 'md', 'markdown', 'css', 'scss', 'html', 'js', 'jsx', 'ts', 'tsx', 'vue', 'svelte', 'bash', 'sh', 'json'])

const INTERNAL_TERMS = [
  { re: /\bDrafter\b/gi, label: 'Drafter' },
  { re: /\bviewer\b/gi, label: 'viewer' },
  { re: /\bUltime\b/gi, label: 'Ultime' },
  { re: /@ultime\//gi, label: '@ultime/' },
  { re: /docs\/roadmap/gi, label: 'docs/roadmap' },
  { re: /docs\/design-system/gi, label: 'docs/design-system' },
  { re: /docs\/references/gi, label: 'docs/references' },
  { re: /packages\//gi, label: 'packages/' },
  { re: /\.trae\//gi, label: '.trae/' },
]

const GENERATION_TERMS = [
  { re: /真源/g, label: '真源' },
  { re: /同步投影/g, label: '同步投影' },
  { re: /生成物/g, label: '生成物' },
  { re: /派生块/g, label: '派生块' },
  { re: /上游/g, label: '上游' },
  { re: /不反向同步/g, label: '不反向同步' },
  { re: /知识同步脚本/g, label: '知识同步脚本' },
]

const IMPLEMENTATION_TERMS = [
  { re: /\bcore\b/gi, label: 'core' },
  { re: /\bkit\b/gi, label: 'kit' },
  { re: /\btoken\b/gi, label: 'token' },
  { re: /\bseed\b/gi, label: 'seed' },
  { re: /\bDTCG\b/gi, label: 'DTCG' },
  { re: /\bAPI\b/gi, label: 'API' },
  { re: /\bderive[A-Z][A-Za-z0-9]*/g, label: 'derive*' },
  { re: /\bcolor-mix\b/gi, label: 'color-mix' },
  { re: /\boklch\(\)/gi, label: 'oklch()' },
  { re: /\bvar\(/g, label: 'var(' },
  { re: /\bcalc\(/g, label: 'calc(' },
  { re: /:hover\b/gi, label: ':hover' },
  { re: /:focus\b/gi, label: ':focus' },
  { re: /:active\b/gi, label: ':active' },
  { re: /\baria-/gi, label: 'aria-*' },
  { re: /\bprefers-/gi, label: 'prefers-*' },
  { re: /\bforced-colors\b/gi, label: 'forced-colors' },
  { re: /\bbox-shadow\b/gi, label: 'box-shadow' },
  { re: /\bfont-size\b/gi, label: 'font-size' },
  { re: /\bfont-weight\b/gi, label: 'font-weight' },
  { re: /\bline-height\b/gi, label: 'line-height' },
  { re: /\bletter-spacing\b/gi, label: 'letter-spacing' },
  { re: /\boverflow\b/gi, label: 'overflow' },
  { re: /\btransform\b/gi, label: 'transform' },
  { re: /\bclip-path\b/gi, label: 'clip-path' },
  { re: /\bposition\s*:/gi, label: 'position:' },
  { re: /\bdisplay\s*:/gi, label: 'display:' },
  { re: /\bSVG\b/gi, label: 'SVG' },
  { re: /\bsymbol\b/gi, label: 'symbol' },
  { re: /交付/g, label: '交付' },
  { re: /产物/g, label: '产物' },
  { re: /运行时/g, label: '运行时' },
  { re: /所有端/g, label: '所有端' },
  { re: /旧基线/g, label: '旧基线' },
  { re: /旧组件库/g, label: '旧组件库' },
  { re: /已归档/g, label: '已归档' },
  { re: /退役/g, label: '退役' },
  { re: /本系统/g, label: '本系统' },
  { re: /官方产物/g, label: '官方产物' },
  { re: /下游扩展/g, label: '下游扩展' },
  { re: /组件库/g, label: '组件库' },
  { re: /行为层/g, label: '行为层' },
  { re: /样式层/g, label: '样式层' },
  { re: /实验包/g, label: '实验包' },
  { re: /\blab\b/gi, label: 'lab' },
]

const CROSS_PLATFORM_TERMS = [
  { re: /所有端/g, label: '所有端' },
  { re: /跨端通用/g, label: '跨端通用' },
  { re: /全平台/g, label: '全平台' },
]

const DATE_RE = /20\d{2}-\d{2}/g

function add(file, line, rule, message) {
  problems.push(`${file}:${line} [${rule}] ${message}`)
}

function scanTerms(file, text, terms) {
  const findings = []
  text.split('\n').forEach((line, index) => {
    for (const term of terms) {
      term.re.lastIndex = 0
      if (term.re.test(line)) {
        findings.push({ line: index + 1, message: `禁止出现：${term.label}` })
        break
      }
    }
  })
  return findings
}

function scanCodeFences(file, text, allowed) {
  let fence = null
  const findings = []
  text.split('\n').forEach((line, index) => {
    const match = line.match(/^\s*(```+|~~~+)\s*([A-Za-z0-9_-]*)/)
    if (!match) return
    if (!fence) {
      fence = match[1][0]
      const language = (match[2] ?? '').toLowerCase()
      if (!allowed.has(language)) {
        findings.push({ line: index + 1, message: `不允许的代码块语言：${language || '未标注'}` })
      }
    } else if (match[1][0] === fence) {
      fence = null
    }
  })
  return findings
}

function scanDates(file, text) {
  const findings = []
  text.split('\n').forEach((line, index) => {
    DATE_RE.lastIndex = 0
    if (DATE_RE.test(line)) findings.push({ line: index + 1, message: '不写日期' })
  })
  return findings
}

function scanLinks(file, text) {
  const findings = []
  const fileRel = rel(file)
  text.split('\n').forEach((line, index) => {
    for (const match of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      const target = match[1]
      if (!target || /^(?:https?:|mailto:|tel:|#)/i.test(target)) continue
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(fileRel), target.split('#')[0]))
      if (resolved.startsWith('..') || path.posix.isAbsolute(resolved)) {
        findings.push({ line: index + 1, message: `链接越出包：${target}` })
      }
    }
  })
  return findings
}

function checkAbstract(file) {
  const text = read(file)
  const fileRel = rel(file)
  const isEntry = fileRel === 'README.md' || fileRel === 'SKILL.md'
  const allowed = isEntry ? ENTRY_FENCES : ABSTRACT_FENCES
  const internalTerms = isEntry
    ? INTERNAL_TERMS.filter((term) => !['Ultime', '@ultime/'].includes(term.label))
    : INTERNAL_TERMS
  const findings = [
    ...scanCodeFences(fileRel, text, allowed),
    ...scanDates(fileRel, text),
    ...scanTerms(fileRel, text, internalTerms),
    ...scanTerms(fileRel, text, GENERATION_TERMS),
    ...scanTerms(fileRel, text, IMPLEMENTATION_TERMS),
    ...scanLinks(file, text),
  ]
  for (const finding of findings) add(fileRel, finding.line, '抽象知识', finding.message)
}

function checkPlatform(file) {
  const text = read(file)
  const fileRel = rel(file)
  const head = text.split('\n').slice(0, 10).join('\n')
  const findings = []
  if (!/^> 平台：/m.test(head)) findings.push({ line: 1, message: '平台实现文档必须在头部声明「> 平台：」' })
  findings.push(...scanCodeFences(fileRel, text, PLATFORM_FENCES))
  findings.push(...scanDates(fileRel, text))
  findings.push(...scanTerms(fileRel, text, INTERNAL_TERMS))
  findings.push(...scanTerms(fileRel, text, GENERATION_TERMS))
  findings.push(...scanTerms(fileRel, text, CROSS_PLATFORM_TERMS))
  findings.push(...scanLinks(file, text))
  for (const finding of findings) add(fileRel, finding.line, '平台实现', finding.message)
}

for (const root of ABSTRACT_ROOTS) {
  for (const file of walk(path.join(ROOT, root))) checkAbstract(file)
}
for (const file of ['README.md', 'SKILL.md']) {
  if (fs.existsSync(path.join(ROOT, file))) checkAbstract(file)
}
for (const root of PLATFORM_ROOTS) {
  for (const file of walk(path.join(ROOT, root))) checkPlatform(file)
}

if (problems.length > 0) {
  console.error(`知识边界检查失败（${problems.length} 项）：`)
  for (const problem of problems) console.error(`- ${problem}`)
  process.exit(1)
}

console.log('知识边界检查通过：抽象知识与平台实现分层正确。')
