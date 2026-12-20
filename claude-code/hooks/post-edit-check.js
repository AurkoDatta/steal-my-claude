#!/usr/bin/env node
// PostToolUse (Edit|Write|MultiEdit): Prettier, tsc, and console.log check for JS/TS files.
// Findings go to Claude as additionalContext. Never blocks.
const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')
const { spawnSync } = require('child_process')

const JS_TS = /\.(ts|tsx|js|jsx)$/
const TS = /\.tsx?$/
// A real call, not the words in a comment or string. Same rule as stop-console-log-audit.js.
const CONSOLE_LOG_CALL = /\bconsole\.log\s*\(/
const COMMENT_LINE = /^\s*(\/\/|\/?\*)/
const PRETTIER_CONFIGS = [
  '.prettierrc',
  '.prettierrc.json',
  '.prettierrc.yaml',
  '.prettierrc.yml',
  '.prettierrc.json5',
  '.prettierrc.js',
  '.prettierrc.cjs',
  '.prettierrc.mjs',
  '.prettierrc.toml',
  'prettier.config.js',
  'prettier.config.cjs',
  'prettier.config.mjs',
  'prettier.config.ts',
]

// Walks up from the file's folder; returns the first folder where test(dir) is true.
function findUp(file, test) {
  let dir = path.dirname(file)
  while (dir !== path.dirname(dir)) {
    if (test(dir)) return dir
    dir = path.dirname(dir)
  }
  return null
}

function hasPrettierConfig(dir) {
  if (PRETTIER_CONFIGS.some((name) => fs.existsSync(path.join(dir, name)))) return true
  const pkg = path.join(dir, 'package.json')
  if (!fs.existsSync(pkg)) return false
  try {
    return Boolean(JSON.parse(fs.readFileSync(pkg, 'utf8')).prettier)
  } catch {
    return false
  }
}

function runPrettier(file) {
  if (!findUp(file, hasPrettierConfig)) return
  spawnSync('npx', ['--no-install', 'prettier', '--write', file], {
    cwd: path.dirname(file),
    timeout: 30000,
  })
}

function typeErrors(file) {
  const dir = findUp(file, (d) => fs.existsSync(path.join(d, 'tsconfig.json')))
  if (!dir) return []
  // Incremental build info in the temp dir makes repeat checks fast without touching the project.
  const key = crypto.createHash('sha1').update(dir).digest('hex').slice(0, 12)
  const buildInfo = path.join(os.tmpdir(), `claude-tsc-${key}.tsbuildinfo`)
  const result = spawnSync(
    'npx',
    ['--no-install', 'tsc', '--noEmit', '--pretty', 'false', '--incremental', '--tsBuildInfoFile', buildInfo],
    { cwd: dir, encoding: 'utf8', timeout: 90000 }
  )
  const rel = path.relative(dir, file)
  return (result.stdout || '').split('\n').filter((line) => line.startsWith(rel)).slice(0, 10)
}

function consoleLogLines(file) {
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .map((text, i) => ({ n: i + 1, text: text.trim() }))
    .filter(({ text }) => CONSOLE_LOG_CALL.test(text) && !COMMENT_LINE.test(text))
    .slice(0, 5)
    .map(({ n, text }) => `${n}: ${text}`)
}

function run(input) {
  const file = input.tool_input && input.tool_input.file_path
  if (!file || !JS_TS.test(file) || !fs.existsSync(file)) return

  runPrettier(file)

  const notes = []
  if (TS.test(file)) {
    const errors = typeErrors(file)
    if (errors.length) notes.push(`TypeScript errors in ${file}:\n${errors.join('\n')}`)
  }
  const logs = consoleLogLines(file)
  if (logs.length) notes.push(`console.log found in ${file}, remove before committing:\n${logs.join('\n')}`)

  if (notes.length) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: notes.join('\n\n') },
      })
    )
  }
}

let raw = ''
process.stdin.on('data', (chunk) => (raw += chunk))
process.stdin.on('end', () => {
  try {
    run(JSON.parse(raw))
  } catch (error) {
    process.stderr.write(`post-edit-check failed: ${error.message}\n`)
  }
})
