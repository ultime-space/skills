#!/usr/bin/env node
/**
 * release-verify.mjs — 发布后从 registry 下载同版本 tarball，复扫 + 安装 smoke
 * ---------------------------------------------------------------------------
 * 与 release-check 的区别：release-check 扫本地 pack 出的 tarball；本脚本扫
 * registry 上真实可安装的那一份，防止「本地通过、发出去不是同一个东西」。
 *
 * 退出码：0 通过 / 1 扫描或安装失败 / 2 网络或 registry 不可用。
 */
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { scanFileName, scanLinks, scanText } from './check-package-content.mjs'

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const NAME = PKG.name
const VERSION = PKG.version
const DIR = path.join(ROOT, '.release', 'verify')

const TEXT_EXTENSIONS = new Set([
  '.md', '.mdx', '.txt', '.json', '.mjs', '.js', '.cjs', '.ts', '.tsx',
  '.css', '.html', '.yml', '.yaml', '.svg',
])

class VerifyError extends Error {
  constructor(message, code = 1) {
    super(message)
    this.code = code
  }
}

const isNetworkError = (text) =>
  /ENOTFOUND|EAI_AGAIN|ETIMEDOUT|ECONNRESET|ECONNREFUSED|network|503/i.test(text)

function run(command, args, options = {}) {
  try {
    return execFileSync(command, args, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      ...options,
    })
  } catch (error) {
    const stderr = error.stderr ? String(error.stderr) : ''
    const stdout = error.stdout ? String(error.stdout) : ''
    throw new VerifyError(
      `命令失败：${command} ${args.join(' ')}\n${stderr || stdout || error.message}`,
      isNetworkError(stderr + stdout) ? 2 : 1,
    )
  }
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
}

function waitForRegistry() {
  for (let attempt = 1; attempt <= 40; attempt += 1) {
    try {
      run('npm', ['view', '--prefer-online', `${NAME}@${VERSION}`, 'version'])
      return
    } catch {
      if (attempt < 40) sleep(15_000)
    }
  }
  throw new VerifyError(`${NAME}@${VERSION} 发布后 10 分钟仍查不到`, 2)
}

function reset(dir) {
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
}

function listFiles(root, prefix = '') {
  const files = []
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name
    if (entry.isDirectory()) files.push(...listFiles(path.join(root, entry.name), relative))
    else if (entry.isFile()) files.push(relative)
  }
  return files.sort()
}

function readText(file) {
  if (!TEXT_EXTENSIONS.has(path.extname(file).toLowerCase())) return null
  if (fs.statSync(file).size > 1024 * 1024) return false
  return fs.readFileSync(file, 'utf8')
}

waitForRegistry()
reset(DIR)

const raw = run('npm', ['pack', `${NAME}@${VERSION}`, '--json', '--pack-destination', DIR])
const info = JSON.parse(raw.slice(raw.indexOf('[')))[0]
const tarball = path.join(DIR, info.filename)

const unpacked = path.join(DIR, 'unpacked')
reset(unpacked)
run('tar', ['-xzf', tarball, '-C', unpacked])
const packageRoot = path.join(unpacked, 'package')

const findings = []
const files = listFiles(packageRoot)
for (const file of files) {
  findings.push(...scanFileName(file))
  const text = readText(path.join(packageRoot, file))
  if (text === false) {
    findings.push(`文件检查 ${file} [unscanned] 文本超过 1 MB，未扫描`)
  } else if (text !== null) {
    findings.push(...scanText(file, text))
    findings.push(...scanLinks(file, text, files))
  }
}

const installedPkg = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'))
if (installedPkg.name !== NAME || installedPkg.version !== VERSION) {
  findings.push(`内容检查 package.json [identity] 包名或版本不一致：${installedPkg.name}@${installedPkg.version}`)
}

const smoke = path.join(DIR, 'smoke')
fs.mkdirSync(smoke, { recursive: true })
run('npm', ['init', '-y'], { cwd: smoke })
run('npm', ['install', '--no-audit', '--no-fund', tarball], { cwd: smoke })

const installed = path.join(smoke, 'node_modules', NAME)
if (!fs.existsSync(path.join(installed, 'SKILL.md'))) {
  findings.push('安装 smoke [missing-skill] 安装后缺少 SKILL.md')
}
const smokePkg = JSON.parse(fs.readFileSync(path.join(installed, 'package.json'), 'utf8'))
if (smokePkg.version !== VERSION) {
  findings.push(`安装 smoke [version] 安装版本 ${smokePkg.version} != ${VERSION}`)
}

if (findings.length > 0) {
  console.error(`release-verify failed: ${NAME}@${VERSION}`)
  for (const finding of findings) console.error(`- ${finding}`)
  process.exit(1)
}

console.log(`release-verify ok: ${NAME}@${VERSION}（${files.length} files，安装 smoke 通过）`)
