// Generates src/styles/tailwind.css (a Tailwind v4 @theme block) from the first :root block of tokens.css.
import { readFileSync, writeFileSync } from 'node:fs'

const tokens = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8')
const root = tokens.match(/:root,\n\.theme-dark \{([\s\S]*?)\n\}/)?.[1] ?? ''
const lines = root
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l.startsWith('--color-') || l.startsWith('--font-') || l.startsWith('--text-') || l.startsWith('--shadow-'))
const out =
  '/* GENERATED from tokens.css by `npm run build:tailwind`. Do not edit by hand. */\n' +
  '@theme {\n' + lines.map((l) => '  ' + l).join('\n') + '\n}\n'
const target = new URL('../src/styles/tailwind.css', import.meta.url)

if (process.argv.includes('--check')) {
  let current = ''
  try { current = readFileSync(target, 'utf8') } catch {}
  if (current !== out) { console.error('tailwind.css is out of date. Run: npm run build:tailwind'); process.exit(1) }
} else {
  writeFileSync(target, out)
}
