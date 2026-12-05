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
  'CONTRIBUTING.md',
  'SECURITY.md',
  'docs/README.md',
  'docs/USAGE.md',
  'docs/language/README.md',
  'docs/language/color.md',
  'docs/language/text.md',
  'docs/language/layout.md',
  'docs/language/typesetting.md',
  'docs/language/boundary.md',
  'docs/language/surface.md',
  'docs/language/light-shadow.md',
  'docs/language/motion.md',
  'docs/language/structure.md',
  'docs/rules/README.md',
  'docs/rules/principles.md',
  'docs/rules/process.md',
  'docs/rules/states.md',
  'docs/rules/review.md',
  'docs/rules/a11y.md',
  'docs/guides/README.md',
  'docs/guides/color-selection.md',
  'docs/experience/README.md',
  'docs/experience/composition.md',
  'docs/experience/style.md',
  'docs/experience/style-replication.md',
  'docs/experience/perceived-quality.md',
  'docs/practice/README.md',
  'docs/practice/patterns.md',
  'docs/practice/project-types.md',
  'platforms/web/README.md',
  'platforms/web/units-and-breakpoints.md',
  'platforms/web/page-layout.md',
  'platforms/web/state-primitives.md',
  'platforms/web/scaled-containers.md',
  'platforms/web/icon-delivery.md',
  'platforms/miniprogram/README.md',
  'scripts/check-knowledge.mjs',
  'scripts/sync-design-docs.mjs',
  'scenarios/review-typography.md',
  'scenarios/audit-design-system.md',
  'scenarios/review-color.md',
  'scenarios/review-structure.md',
  'scenarios/review-depth.md',
  'scenarios/review-motion.md',
  'scenarios/review-states.md',
  'scenarios/review-content.md',
  'scenarios/review-critique.md',
  'scenarios/review-quality.md',
  'scenarios/compose-page.md',
  'scenarios/compose-component.md',
  'scenarios/build-style.md',
  'scenarios/reproduce-style.md',
  'scenarios/configure-brand-color.md',
  'scenarios/check-contrast-audit.md',
  'scenarios/refine.md',
  'prompts/output.md',
  'templates/review-report.md',
  'templates/brand-color-check.md',
  'templates/design-spec.md',
  'templates/critique-report.md',
  'templates/style-brief.md',
  'templates/option-set.md',
  'evals/golden-tasks.md',
  'evals/review-ordering/README.md',
  'evals/review-ordering/01-checkout.md',
  'evals/review-ordering/02-dashboard.md',
  'evals/review-ordering/03-settings.md',
  'evals/review-ordering/real/README.md',
  'evals/review-ordering/real/01-mobile-form.md',
  'evals/review-ordering/real/02-component-gallery.md',
  'evals/review-ordering/real/03-device-paper.md',
]

/**
 * 手写正文目录：由本 skill 维护，必须保持纯设计知识，不出现产品名 / 实现术语 / CSS 名。
 * 生成投影目录（docs/{language,rules,guides,experience}）由 sync-design-docs.mjs 从设计系统同步，
 * 真源本身就用 core / token / spec / CSS 属性名讨论实现归属，故不走这两条纯知识门禁；
 * 它们的发布安全由 release-check 的内容扫描 + 下方「生成投影」测试保证。
 */
const PURE_KNOWLEDGE_DIRS = ['scenarios', 'prompts', 'templates', 'docs/practice']
const GENERATED_DIRS = ['docs/language', 'docs/rules', 'docs/guides', 'docs/experience']
const FORBIDDEN_TERMS = [
  'core',
  'kit',
  'viewer',
  'token',
  'seed',
  'manifest',
  'pnpm',
  'configurator',
  '门禁',
  'Ultime',
  '@ultime',
  'packages/',
  '设计规范',
  'spec/',
]

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8')
}

function markdownFiles(dir) {
  const files = []
  if (!fs.existsSync(dir)) return files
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
  assert.match(frontmatter[1], /^name:\s*designcraft\s*$/m)
  assert.match(frontmatter[1], /^description:\s*\S+/m)
})

void test('VERSION, package.json and CHANGELOG agree', () => {
  const version = read('VERSION').trim()

  assert.match(version, /^\d+\.\d+\.\d+$/)
  assert.equal(JSON.parse(read('package.json')).version, version)
  assert.match(read('CHANGELOG.md'), new RegExp(`^## ${version.replace(/\./g, '\\.')}\\b`, 'm'))
})

void test('README and docs index mention the current version family', () => {
  const version = read('VERSION').trim()
  const family = version.split('.').slice(0, 2).join('.')

  assert.ok(read('README.md').includes(version), `README.md misses current version ${version}`)
  assert.ok(read('docs/README.md').includes(`${family}.x`), `docs/README.md should use the ${family}.x family`)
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
  // 分层结构下 SKILL.md 直连常用维度，其余由 docs/README.md 与各层 README 索引；
  // 因此按链接图做可达性校验，而不是要求 SKILL.md 逐字列出全部文件。
  const all = markdownFiles(path.join(ROOT, 'docs')).map((file) =>
    path.relative(ROOT, file).split(path.sep).join('/'),
  )
  const visited = new Set()
  const queue = ['SKILL.md']
  while (queue.length) {
    const rel = queue.shift()
    if (visited.has(rel)) continue
    visited.add(rel)
    const text = read(rel)
    const targets = []
    for (const match of text.matchAll(/\]\(([^)]+)\)/g)) targets.push(match[1])
    for (const match of text.matchAll(/`((?:docs|scenarios|prompts|templates|evals)\/[A-Za-z0-9._/-]+\.md)`/g)) targets.push(match[1])
    for (const target of targets) {
      const clean = target.split('#')[0]
      if (!clean || /^(https?:|mailto:)/.test(clean)) continue
      const resolved = path.relative(ROOT, path.resolve(path.dirname(path.join(ROOT, rel)), clean))
        .split(path.sep).join('/')
      if (all.includes(resolved) && !visited.has(resolved)) queue.push(resolved)
    }
  }
  const missing = all.filter((rel) => !visited.has(rel))
  assert.deepEqual(missing, [], `docs 文件不可从 SKILL.md 经链接到达: ${missing.join(', ')}`)
})

void test('every docs page except the index declares its scope', () => {
  for (const file of markdownFiles(path.join(ROOT, 'docs'))) {
    const rel = path.relative(ROOT, file).split(path.sep).join('/')
    if (rel === 'docs/README.md') continue
    assert.match(fs.readFileSync(file, 'utf8'), /^> 适用：/m, `${rel} must declare its scope`)
  }
})

void test('authored knowledge dirs stay pure knowledge', () => {
  for (const dir of PURE_KNOWLEDGE_DIRS) {
    for (const file of markdownFiles(path.join(ROOT, dir))) {
      const text = fs.readFileSync(file, 'utf8')
      for (const term of FORBIDDEN_TERMS) {
        assert.ok(
          !text.includes(term),
          `${path.relative(ROOT, file)} must not contain product/implementation term: ${term}`,
        )
      }
    }
  }
})

void test('authored knowledge dirs avoid CSS property names', () => {
  const CSS_TERMS = [
    '`opacity`',
    '`transform`',
    '`overflow`',
    '`box-shadow`',
    '`line-height`',
    '`font-size`',
    '`font-weight`',
    '`letter-spacing`',
    '`margin`',
    '`padding`',
    '`inset`',
    '`gap`',
    '`clip-path`',
    '`transition: all`',
    '`100vw`',
    '`100dvh`',
    '`:focus-visible`',
    '`oklch()`',
    '`inline-flex`',
    '`solid`',
    '`dashed`',
    '`dotted`',
    '`infinite`',
  ]
  for (const dir of PURE_KNOWLEDGE_DIRS) {
    for (const file of markdownFiles(path.join(ROOT, dir))) {
      const text = fs.readFileSync(file, 'utf8')
      for (const term of CSS_TERMS) {
        assert.ok(
          !text.includes(term),
          `${path.relative(ROOT, file)} must use design language instead of CSS term: ${term}`,
        )
      }
    }
  }
})

void test('generated projections carry a marker and no product identity', () => {
  const PRODUCT_IDENTITY = ['Drafter', 'viewer', 'Ultime', '@ultime', 'packages/', '/Users/']
  const AUTHORED = new Set([
    'docs/experience/README.md',
    'docs/experience/perceived-quality.md',
    'docs/experience/style-replication.md',
  ])
  for (const dir of GENERATED_DIRS) {
    for (const file of markdownFiles(path.join(ROOT, dir))) {
      const relFile = path.relative(ROOT, file).split(path.sep).join('/')
      const text = fs.readFileSync(file, 'utf8')
      if (!AUTHORED.has(relFile)) {
        assert.match(text, /^<!-- 生成文件，勿手改/m, `${relFile} must carry the generated marker`)
      }
      assert.match(text, /^> 适用：/m, `${relFile} must declare its scope`)
      for (const term of PRODUCT_IDENTITY) {
        assert.ok(!text.includes(term), `${relFile} must not contain product identity: ${term}`)
      }
    }
  }
})

void test('generated projections carry no source-only paths', () => {
  const SOURCE_ONLY = ['design-philosophy', 'spec/']
  for (const dir of GENERATED_DIRS) {
    for (const file of markdownFiles(path.join(ROOT, dir))) {
      const relFile = path.relative(ROOT, file).split(path.sep).join('/')
      const text = fs.readFileSync(file, 'utf8')
      for (const term of SOURCE_ONLY) {
        assert.ok(!text.includes(term), `${relFile} must not contain source-only path: ${term}`)
      }
    }
  }
})

void test('sync script reads the section manifest', () => {
  const script = read('scripts/sync-design-docs.mjs')
  assert.ok(script.includes('--check'), 'sync script must support --check drift mode')
  assert.ok(script.includes('sync-manifest.json'), 'sync script must read the section manifest')
  const manifest = JSON.parse(read('scripts/sync-manifest.json'))
  assert.equal(manifest.version, 1)
  assert.ok(manifest.files.length > 0, 'section manifest must list generated files')
})

void test('pattern entries keep the five required fields', () => {
  const blocks = read('docs/practice/patterns.md')
    .split(/^### /m)
    .slice(1)
    .filter((block) => /^S\d+/.test(block))

  assert.ok(blocks.length >= 10, `patterns.md should declare at least 10 entries, got ${blocks.length}`)

  for (const field of ['**适用**', '**结构**', '**代价**', '**反例**', '**窄屏**']) {
    for (const block of blocks) {
      const name = block.split('\n')[0].trim()
      assert.ok(block.includes(field), `${name} misses ${field}`)
    }
  }
})

void test('project-types.md declares 8 type cards and 10 role cards with required fields', () => {
  const text = read('docs/practice/project-types.md')
  const blocks = text.split(/^### /m).slice(1)
  const typeBlocks = blocks.filter((block) => /^T\d+\s/.test(block))
  const roleBlocks = blocks.filter((block) => /^R\d+\s/.test(block))

  assert.equal(typeBlocks.length, 8, `expected 8 type cards, got ${typeBlocks.length}`)
  assert.equal(roleBlocks.length, 10, `expected 10 role cards, got ${roleBlocks.length}`)
  assert.ok(text.split('\n').length <= 320, 'project-types.md should stay within the complexity budget')

  const typeFields = ['**目标与阶段**', '**首屏**', '**典型二级页**', '**倾向**', '**常见错误**', '**不适用**']
  const roleFields = [
    '**要回答**',
    '**必需元素**',
    '**常见结构**',
    '**对应条目**',
    '**平台差异**',
    '**常见错误**',
    '**业务可自定**',
  ]

  for (const block of typeBlocks) {
    const name = block.split('\n')[0].trim()
    const body = block.split('\n## ')[0]
    const bullets = body.split('\n').filter((line) => line.startsWith('- '))
    assert.ok(bullets.length <= 6, `${name} exceeds the type card line budget`)
    for (const field of typeFields) {
      assert.ok(body.includes(field), `${name} misses ${field}`)
    }
    for (const term of ['必须', '禁止']) {
      assert.ok(!body.includes(term), `${name} should stay a tendency, not a rule: ${term}`)
    }
  }

  for (const block of roleBlocks) {
    const name = block.split('\n')[0].trim()
    const body = block.split('\n## ')[0]
    const bullets = body.split('\n').filter((line) => line.startsWith('- '))
    assert.ok(bullets.length <= 7, `${name} exceeds the role card line budget`)
    for (const field of roleFields) {
      assert.ok(body.includes(field), `${name} misses ${field}`)
    }
    for (const term of ['必须', '禁止']) {
      assert.ok(!body.includes(term), `${name} should stay a tendency, not a rule: ${term}`)
    }
  }
})

void test('project-types.md supports read-only details and compound types', () => {
  const text = read('docs/practice/project-types.md')
  const r4 = text.split(/^### /m).find((block) => block.startsWith('R4 '))
  const s1 = read('docs/practice/patterns.md')
    .split(/^### /m)
    .find((block) => block.startsWith('S1 '))

  assert.ok(r4?.includes('只读详情'), 'R4 should allow a read-only detail without a main action')
  assert.ok(r4?.includes('明确出口'), 'R4 should ask for an explicit exit when there is no main action')
  assert.ok(s1?.includes('只读详情'), 'S1 should cover read-only details')
  assert.ok(text.includes('类型可复合'), 'project-types.md should explain compound types')
  assert.ok(text.includes('不叠加卡片'), 'compound types should not stack type cards')
})

void test('foundations.md keeps P18 self-description', () => {
  const foundations = read('docs/rules/principles.md') + read('docs/rules/process.md')

  assert.ok(foundations.includes('P18'), 'foundations.md should list P18')
  assert.ok(foundations.includes('自描述'), 'P18 should be named self-description')
  assert.ok(foundations.includes('可访问名称'), 'P18 should keep necessary accessible names')
})

void test('refine.md keeps the diagnosis gate and report boundary', () => {
  const refine = read('scenarios/refine.md')
  const output = read('prompts/output.md')
  const template = read('templates/option-set.md')

  for (const term of ['诊断三证', '默认套路', '没有值得改的结构问题', '落地校验', '不产出 HTML']) {
    assert.ok(refine.includes(term), `refine.md misses ${term}`)
  }
  for (const term of ['诊断三证', '落地校验', '不产出 HTML']) {
    assert.ok(output.includes(term), `prompts/output.md misses ${term}`)
    assert.ok(template.includes(term), `templates/option-set.md misses ${term}`)
  }
})

void test('feedback round design contracts are present', () => {
  const skill = read('SKILL.md')
  for (const term of ['纯文本设计知识 skill', '整体设计审计 / 过一遍', 'audit-design-system.md']) {
    assert.ok(skill.includes(term), `SKILL.md misses ${term}`)
  }

  const audit = read('scenarios/audit-design-system.md')
  for (const term of ['设计值', '颜色', '字阶与文字', '间距 / 圆角 / 边界', '布局 / 面 / 光影', '状态', '动效 / 交互', '感知质量', '收口检查', '状态矩阵', '窄屏 / 长文案', '视觉回归快照', '已知例外', '仅源码静态取证', '热区', '面阶']) {
    assert.ok(audit.includes(term), `audit-design-system.md misses ${term}`)
  }

  const states = read('scenarios/review-states.md')
  for (const term of ['媒体与画布', '破图', 'Canvas / 二维码', '重试', '空白容器']) {
    assert.ok(states.includes(term), `review-states.md misses ${term}`)
  }

  for (const file of ['prompts/output.md', 'scenarios/review-quality.md', 'templates/review-report.md']) {
    const text = read(file)
    assert.ok(text.includes('仅源码'), `${file} misses 仅源码`)
    assert.ok(text.includes('需真机确认'), `${file} misses 需真机确认`)
  }

  const usage = read('docs/USAGE.md')
  for (const term of ['批量计算脚本归用户侧', '不生成设计值', '不改文件']) {
    assert.ok(usage.includes(term), `USAGE.md misses ${term}`)
  }
})

void test('miniprogram platform guide stays design-level', () => {
  const file = 'platforms/miniprogram/README.md'
  const text = read(file)
  for (const term of ['Taro', 'uni-app', '单位换算', '安全区', '原生层级', '胶囊', '系统保留区', '窗口模式', '按项目平台与版本核实']) {
    assert.ok(text.includes(term), `${file} misses ${term}`)
  }
  assert.ok(!/```/.test(text), `${file} must not include code blocks`)
  for (const term of ['wx.', 'Taro.', 'uni.', 'navigationStyle', 'getMenuButtonBoundingClientRect']) {
    assert.ok(!text.includes(term), `${file} must stay design-level: ${term}`)
  }
})

void test('project-types.md only cites existing structure entries', () => {
  const patterns = read('docs/practice/patterns.md')
  const ids = new Set([...read('docs/practice/project-types.md').matchAll(/S(\d+)/g)].map((match) => `S${match[1]}`))

  assert.ok(ids.size > 0, 'project-types.md should map role cards to structure entries')
  for (const id of ids) {
    assert.match(patterns, new RegExp(`^### ${id} `, 'm'), `project-types.md cites missing entry ${id}`)
  }
})

void test('project-types.md separates platform limits from experience', () => {
  const text = read('docs/practice/project-types.md')

  for (const term of [
    '## 4 平台约束',
    '## 5 规范硬要求',
    '## 6 适老与无障碍：经验与写法',
    '小程序',
    'WCAG',
    '不能互换',
    '业务可自定',
  ]) {
    assert.ok(text.includes(term), `project-types.md misses ${term}`)
  }
})

void test('color projection keeps the current targets and drops stale claims', () => {
  const color = read('docs/language/color.md')

  for (const target of ['1.16', '1.45', '3.0', '4.5', '7', 'target', 'gate']) {
    assert.ok(color.includes(target), `color.md misses target ${target}`)
  }
  // 真源会在「info 退役」「不再用 X」这类否定句里提到旧值，故只断言新合同存在。
  assert.ok(color.includes('配对前景'), 'color.md must name the paired foreground')
  assert.ok(color.includes('不是第四种用途'), 'color.md must state that the paired foreground is a slot')
  assert.ok(color.includes('信息由中性面'), 'color.md must state info was retired in favor of neutral surfaces')
  assert.ok(color.includes('语义实心面的浅深切换中点'), 'color.md must carry the CIE L* midpoint rule')
})

void test('authored layers carry no retired contrast targets', () => {
  // 场景 / 模板 / README 不同步自设计系统，取值要人工跟；这条把「跟丢了」变成红灯。
  const RETIRED = ['7.2', 'isOpen', 'apca-w3', '15 Lc', '30 Lc', '45 Lc', '60 Lc', '75 Lc', '90 Lc']
  const files = [
    'README.md',
    'SKILL.md',
    ...['scenarios', 'prompts', 'templates', 'docs/practice'].flatMap((dir) =>
      markdownFiles(path.join(ROOT, dir)).map((file) => path.relative(ROOT, file).split(path.sep).join('/')),
    ),
  ]
  for (const rel of files) {
    const text = read(rel)
    for (const term of RETIRED) {
      assert.ok(!text.includes(term), `${rel} still carries a retired value: ${term}`)
    }
  }
})

void test('reproduce-style keeps the reference reproduction contract', () => {
  const scenario = read('scenarios/reproduce-style.md')
  const style = read('docs/experience/style-replication.md')

  for (const term of ['风格特征', '交互逻辑', '参数', '组合', '缺层', '不新增设计值']) {
    assert.ok(scenario.includes(term), `reproduce-style.md misses ${term}`)
  }
  for (const term of ['维度映射', '归因', '缺层', '骨架']) {
    assert.ok(style.includes(term), `style-replication.md misses ${term}`)
  }
})

void test('SKILL and docs index declare knowledge layers', () => {
  for (const file of ['SKILL.md', 'docs/README.md']) {
    const text = read(file)
    for (const term of ['知识分层', '平台实现', '平台中立知识']) {
      assert.ok(text.includes(term), `${file} misses ${term}`)
    }
  }
})

void test('review-critique keeps the default ordering', () => {
  const text = read('scenarios/review-critique.md')

  for (const term of [
    '默认排序',
    '先修缺陷',
    '共享规则优先',
    '跨切',
    '共享规则',
    '任务',
    '结构',
    '对齐',
    '层级',
    '交互',
    '适配',
  ]) {
    assert.ok(text.includes(term), `review-critique.md misses ${term}`)
  }
})

void test('review-ordering samples are labelled and complete', () => {
  const index = read('evals/review-ordering/README.md')
  assert.ok(index.includes('构造样本'), 'review-ordering index should label samples as constructed')

  for (const file of ['01-checkout.md', '02-dashboard.md', '03-settings.md']) {
    const text = read(`evals/review-ordering/${file}`)
    for (const term of ['构造样本', '结论', '范围', '判据', '证据', '修改顺序']) {
      assert.ok(text.includes(term), `${file} misses ${term}`)
    }
  }
})

void test('review-ordering real samples are labelled', () => {
  const index = read('evals/review-ordering/real/README.md')
  assert.ok(index.includes('不是历史项目报告'), 'real samples must state they are not historical reports')

  for (const file of ['01-mobile-form.md', '02-component-gallery.md', '03-device-paper.md']) {
    const text = read(`evals/review-ordering/real/${file}`)
    for (const term of ['真实页面样本', '证据', '建议修改顺序']) {
      assert.ok(text.includes(term), `${file} misses ${term}`)
    }
  }
})

void test('palette direction lives in the guides projection', () => {
  const text = read('docs/guides/color-selection.md')
  for (const term of ['冷暖', '轻重', '动静', '方向验证']) {
    assert.ok(text.includes(term), `color-selection.md misses ${term}`)
  }
})

void test('SKILL declares modification routing and self-check order', () => {
  const skill = read('SKILL.md')

  for (const term of [
    '修改任务入口',
    '先查下限',
    '再查维度',
    '最后给建议',
    '改弹出层',
    '改响应式 / 窄屏',
  ]) {
    assert.ok(skill.includes(term), `SKILL.md misses ${term}`)
  }
})

void test('depth and review keep root surface and spacing scope', () => {
  const depth = read('docs/language/surface.md') + read('docs/language/light-shadow.md')
  const review = read('docs/rules/review.md')

  for (const term of ['先找层级容器', '根面']) {
    assert.ok(depth.includes(term), `depth.md misses ${term}`)
  }
  for (const term of ['层级容器与根面', '间距档适用范围']) {
    assert.ok(review.includes(term), `review.md misses ${term}`)
  }
})

void test('perceived-quality keeps the diagnosis contract', () => {
  const doc = read('docs/experience/perceived-quality.md')

  for (const term of ['质量推断', '六类', '诊断单', '先修缺陷', '不新增轴']) {
    assert.ok(doc.includes(term), `perceived-quality.md misses ${term}`)
  }

  const scenario = read('scenarios/review-quality.md')

  for (const term of ['主信号', '完成度', '修改顺序', '不产出风格配方', '不下阻断性结论']) {
    assert.ok(scenario.includes(term), `review-quality.md misses ${term}`)
  }
})
