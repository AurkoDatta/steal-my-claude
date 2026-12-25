#!/usr/bin/env node
// Stop: run tsc once per project for the TS files edited this turn (queued by post-edit-check.js).
// Errors in those files go back to Claude once. If they survive that, the user is warned instead,
// so this can never loop.
const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')
const { spawnSync } = require('child_process')

function takeQueue(sessionId) {
  const key = String(sessionId || 'default').replace(/[^\w-]/g, '')
  const queue = path.join(os.tmpdir(), `claude-ts-queue-${key}.txt`)
  if (!fs.existsSync(queue)) return []
  const files = fs.readFileSync(queue, 'utf8').split('\n').filter(Boolean)
  fs.unlinkSync(queue)
  return [...new Set(files)].filter((file) => fs.existsSync(file))
}

function projectRoot(file) {
  let dir = path.dirname(file)
  while (dir !== path.dirname(dir)) {
    if (fs.existsSync(path.join(dir, 'tsconfig.json'))) return dir
    dir = path.dirname(dir)
  }
  return null
}

function typeErrors(dir, files) {
  const key = crypto.createHash('sha1').update(dir).digest('hex').slice(0, 12)
  const buildInfo = path.join(os.tmpdir(), `claude-tsc-${key}.tsbuildinfo`)
  const result = spawnSync(
    'npx',
    ['--no-install', 'tsc', '--noEmit', '--pretty', 'false', '--incremental', '--tsBuildInfoFile', buildInfo],
    { cwd: dir, encoding: 'utf8', timeout: 90000, shell: process.platform === 'win32' }
  )
  const names = files.map((file) => path.relative(dir, file).split(path.sep).join('/'))
  return (result.stdout || '').split('\n').filter((line) => names.some((name) => line.startsWith(`${name}(`)))
}

function run(input) {
  const files = takeQueue(input.session_id)
  const roots = [...new Set(files.map(projectRoot).filter(Boolean))]
  const errors = roots
    .flatMap((dir) => typeErrors(dir, files.filter((file) => projectRoot(file) === dir)))
    .slice(0, 20)
  if (!errors.length) return

  const text = `TypeScript errors in files edited this turn:\n${errors.join('\n')}`
  const output = input.stop_hook_active
    ? { systemMessage: text }
    : { decision: 'block', reason: `${text}\nFix these, then finish. Do not re-run the test suite for a type-only fix.` }
  process.stdout.write(JSON.stringify(output))
}

let raw = ''
process.stdin.on('data', (chunk) => (raw += chunk))
process.stdin.on('end', () => {
  try {
    run(JSON.parse(raw))
  } catch (error) {
    process.stderr.write(`stop-typecheck failed: ${error.message}\n`)
  }
})
