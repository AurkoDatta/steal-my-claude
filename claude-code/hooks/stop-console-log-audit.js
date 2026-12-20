#!/usr/bin/env node
// Stop: warn the user if changed JS/TS files (unstaged, staged, or new untracked) still
// contain console.log. Works in repos with no commits yet. Never blocks.
const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const JS_TS = /\.(ts|tsx|js|jsx)$/
// A real call, not the words in a comment or string. Same rule as post-edit-check.js.
const CONSOLE_LOG_CALL = /\bconsole\.log\s*\(/
const COMMENT_LINE = /^\s*(\/\/|\/?\*)/

function hasConsoleLog(file) {
  return fs
    .readFileSync(file, 'utf8')
    .split('\n')
    .some((line) => CONSOLE_LOG_CALL.test(line) && !COMMENT_LINE.test(line))
}

function git(args, cwd) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8' })
  return result.status === 0 ? result.stdout : null
}

function run(input) {
  const cwd = input.cwd || process.cwd()
  const root = git(['rev-parse', '--show-toplevel'], cwd)
  if (root === null) return
  const top = root.trim()

  const lists = [
    git(['diff', '--name-only'], top),
    git(['diff', '--name-only', '--cached'], top),
    git(['ls-files', '--others', '--exclude-standard'], top),
  ]
  const names = new Set(lists.filter(Boolean).join('\n').split('\n').filter((name) => JS_TS.test(name)))

  const dirty = [...names]
    .map((name) => path.join(top, name))
    .filter((file) => fs.existsSync(file) && hasConsoleLog(file))

  if (dirty.length) {
    process.stdout.write(
      JSON.stringify({ systemMessage: `console.log still present in: ${dirty.join(', ')}` })
    )
  }
}

let raw = ''
process.stdin.on('data', (chunk) => (raw += chunk))
process.stdin.on('end', () => {
  try {
    run(JSON.parse(raw))
  } catch (error) {
    process.stderr.write(`stop-console-log-audit failed: ${error.message}\n`)
  }
})
