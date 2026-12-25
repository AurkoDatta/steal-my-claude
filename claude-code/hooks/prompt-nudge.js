#!/usr/bin/env node
// UserPromptSubmit: adds a short instruction when a prompt is a vague follow-up, a redo,
// or describes something visual with no image attached. Never blocks a prompt.
const MAX_WORDS = 25
const VAGUE =
  /^(please |can you |now |ok(ay)?,? )*((make|get) (it|this|that|these|them)( all)?( look| feel| sound)? (a bit |much |even |way )?(better|nicer|cleaner|good|great)|(improve|polish|refine|enhance|clean up) (it|this|that|these|them)|(do |take )?(another|one more) (pass|round))\b/i
const REDO = /\b(make|do|build|write|generate|create|render)\b.{0,40}\bagain\b|\bredo\b/i
const VISUAL =
  /\b(overlap\w*|misaligned|cut off|clipped|looks? (off|wrong|weird|bad|broken|ugly)|layout is|not cent(er|re)ed|too (small|big|close|wide|narrow)|on my screen|blurry)\b/i

const CONTEXT = {
  vague:
    'This follow-up names no specific change. Use the round-two skill on the last output: look at the rendered result, say in one line what is worst, fix that first. Do not ask what "better" means.',
  redo:
    'This is a redo. Change only what the user named. Everything unmentioned stays as it was, and the earlier version is kept so the two can be compared.',
  visual:
    'The user is describing something visual and attached no image. If you can open it, take the screenshot yourself before changing anything. If you cannot, ask for one screenshot.',
}

function classify(prompt, attachments) {
  const text = prompt.trim()
  if (!text || /^[/<!#]/.test(text) || text.split(/\s+/).length > MAX_WORDS) return []
  const hasImage = attachments.some((a) => a && a.type === 'image')
  const isVague = VAGUE.test(text) && text.split(/\s+/).length <= 10
  return [
    isVague && 'vague',
    !isVague && REDO.test(text) && 'redo',
    VISUAL.test(text) && !hasImage && 'visual',
  ].filter(Boolean)
}

function run(input) {
  const kinds = classify(String(input.prompt || ''), Array.isArray(input.attachments) ? input.attachments : [])
  if (!kinds.length) return
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'UserPromptSubmit',
        additionalContext: kinds.map((kind) => CONTEXT[kind]).join('\n'),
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
    process.stderr.write(`prompt-nudge failed: ${error.message}\n`)
  }
})
