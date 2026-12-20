#!/usr/bin/env node
// PreToolUse (Write): ask for confirmation before creating a stray .md/.txt file.
// Allowed without asking: existing files, README, CLAUDE, AGENTS, CONTRIBUTING, SKILL,
// MEMORY files, anything under ~/.claude/, or a docs/ directory.
const fs = require('fs')
const DOC_FILE = /\.(md|txt)$/
const ALLOWED_NAME = /(README|CLAUDE|AGENTS|CONTRIBUTING|SKILL|MEMORY)\.md$/
// [\\/] so both POSIX and Windows path separators match.
const ALLOWED_DIR = /([\\/]\.claude[\\/]|[\\/]docs[\\/])/

function run(input) {
  const file = (input.tool_input && input.tool_input.file_path) || ''
  if (!DOC_FILE.test(file) || ALLOWED_NAME.test(file) || ALLOWED_DIR.test(file)) return
  if (fs.existsSync(file)) return

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'ask',
        permissionDecisionReason: `Creating a new doc file: ${file}. Approve only if you asked for it.`,
      },
    })
  )
}

let raw = ''
process.stdin.on('data', (chunk) => (raw += chunk))
process.stdin.on('end', () => {
  try {
    run(JSON.parse(raw))
  } catch (error) {
    process.stderr.write(`ask-before-doc-file failed: ${error.message}\n`)
  }
})
