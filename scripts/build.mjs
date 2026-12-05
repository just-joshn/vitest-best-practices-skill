#!/usr/bin/env node

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'
import { fromMarkdown } from 'mdast-util-from-markdown'

const root = resolve(import.meta.dirname, '..')
const skill = join(root, 'vitest-best-practices')
const skillPath = join(skill, 'SKILL.md')
const indexPath = join(skill, 'references/api/official-docs.md')
const sources = JSON.parse(readFileSync(join(root, 'sources.json'), 'utf8'))
const { values: { vitest, check } } = parseArgs({ options: {
  vitest: { type: 'string' },
  check: { type: 'boolean', default: false },
} })
if (!vitest) throw new Error('Usage: node scripts/build.mjs --vitest <official checkout> [--check]')

const git = (...args) => execFileSync('git', ['-C', vitest, ...args], { encoding: 'utf8' }).trim()
const head = git('rev-parse', 'HEAD')
if (head !== sources.commit) throw new Error(`Expected Vitest ${sources.commit}; found ${head}`)

const docPages = git('ls-tree', '-r', '--name-only', head, 'docs/guide', 'docs/api', 'docs/config')
  .split('\n')
  .filter(path => path.endsWith('.md') && !path.startsWith('docs/guide/examples/') && path !== 'docs/guide/cli-generated.md')
const pagePath = path => path.slice('docs'.length).replace(/\/index\.md$/, '/').replace(/\.md$/, '')
const normalizedPath = path => path.replace(/\.md$/, '').replace(/\/$/, '')
const officialPaths = new Set(docPages.map(path => normalizedPath(pagePath(path))))
const pagesByDirectory = Map.groupBy(docPages, dirname)
const groups = new Map([
  ['docs/guide', 'Guides'],
  ['docs/guide/learn', 'Learn'],
  ['docs/guide/recipes', 'Recipes'],
  ['docs/guide/mocking', 'Mocking'],
  ['docs/guide/browser', 'Browser Mode'],
  ['docs/guide/migration', 'Migration'],
  ['docs/guide/advanced', 'Tool authors'],
  ['docs/api', 'Runtime API'],
  ['docs/api/browser', 'Browser and framework API'],
  ['docs/api/advanced', 'Advanced API'],
  ['docs/config', 'Configuration'],
  ['docs/config/browser', 'Browser configuration and providers'],
])
for (const [directory, [path]] of pagesByDirectory) {
  if (!groups.has(directory)) throw new Error(`Add an index group for ${path}`)
}

const catalog = [
  '# Official Vitest documentation index',
  '',
  `This index covers the published Guide, API, and Config pages in [Vitest ${sources.ref}](${sources.repo}/tree/${head}/docs).`,
  'The published links track the current release. Use the pinned source above or the docs for your installed major when behavior differs.',
  'Regenerate this index with the repository build script.',
]
for (const [directory, heading] of groups) {
  catalog.push('', `## ${heading}`, '', ...(pagesByDirectory.get(directory) ?? []).map(path => {
    const label = basename(path) === 'index.md' ? `${heading} overview` : basename(path, '.md')
    return `- [${label}](${sources.site}${pagePath(path)})`
  }))
}
const rendered = `${catalog.join('\n')}\n`
if (check) {
  if (readFileSync(indexPath, 'utf8') !== rendered) throw new Error('Regenerate references/api/official-docs.md')
}
else {
  writeFileSync(indexPath, rendered)
}

const skillText = readFileSync(skillPath, 'utf8')
const [, frontmatter, body] = skillText.match(/^(---\r?\n[\s\S]+?\r?\n---\r?\n)([\s\S]*)$/) ?? []
if (!body) throw new Error('SKILL.md needs frontmatter followed by instructions')
const bodyLineOffset = frontmatter.split('\n').length - 1
if (!skillText.includes(`vitest-docs-ref: "${sources.ref}"`)) throw new Error('Update SKILL.md to the pinned Vitest release')
if (skillText.split('\n').length > 500) throw new Error('Keep SKILL.md under 500 lines')

function* nodes(node) {
  yield node
  for (const child of node.children ?? []) yield* nodes(child)
}

const references = readdirSync(join(skill, 'references'), { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
  .map(entry => join(entry.parentPath, entry.name))
  .sort()
const problems = []
const directRoutes = new Set()
const examples = []
for (const file of [skillPath, ...references]) {
  const name = relative(skill, file)
  const isSkill = file === skillPath
  let hasOfficialSource = false
  for (const node of nodes(fromMarkdown(isSkill ? body : readFileSync(file, 'utf8')))) {
    const line = node.position.start.line + (isSkill ? bodyLineOffset : 0)
    if (node.type === 'code') {
      if (node.lang === 'text' || node.lang === 'mermaid') continue
      const kind = node.meta?.match(/^example=(node|browser|bench)$/)?.[1]
      if (node.lang !== 'ts' || !kind || !node.value.trim()) {
        problems.push(`${name}:${line}: tag complete TypeScript examples with example=node, example=browser, or example=bench`)
        continue
      }
      examples.push({ file: name, line, kind, code: node.value })
      continue
    }
    if (node.type !== 'link' && node.type !== 'definition') continue
    if (node.url.startsWith(`${sources.site}/`)) {
      hasOfficialSource = true
      const { pathname } = new URL(node.url)
      if (!officialPaths.has(normalizedPath(pathname))) problems.push(`${name}:${line}: ${pathname} is absent from ${sources.ref}`)
      continue
    }
    if (node.url.startsWith('#') || /^[a-z][\w+.-]*:/i.test(node.url)) continue
    const path = resolve(dirname(file), decodeURIComponent(node.url.split(/[?#]/)[0]))
    if (!path.startsWith(`${skill}${sep}`) || !existsSync(path)) {
      problems.push(`${name}:${line}: missing or external local link ${node.url}`)
    }
    if (isSkill) directRoutes.add(path)
  }
  if (!isSkill && !hasOfficialSource) problems.push(`${name}: needs an official Vitest source link`)
}
for (const file of references) {
  if (!directRoutes.has(file)) problems.push(`${relative(skill, file)}: missing direct route from SKILL.md`)
}
if (!examples.some(example => example.kind === 'node') || !examples.some(example => example.kind === 'browser')) {
  problems.push('Need executable examples for both Node and Browser Mode')
}
if (problems.length) throw new Error(problems.join('\n'))
console.log(`Validated ${references.length} direct reference routes and ${docPages.length} indexed official pages`)

if (check) {
  const scratch = mkdtempSync(join(root, '.vitest-skill-'))
  try {
    const expectedRuns = new Set()
    for (const [index, { file, line, kind, code }] of examples.entries()) {
      const id = file.slice(0, -'.md'.length).replaceAll(sep, '-')
      const suffix = kind === 'bench' ? 'bench.ts' : `${kind}.test.ts`
      const filename = `${index + 1}-${id}-${line}.${suffix}`
      expectedRuns.add(filename)
      writeFileSync(join(scratch, filename), `${code}\n`)
    }
    writeFileSync(join(scratch, 'tsconfig.json'), JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        lib: ['ESNext', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        moduleResolution: 'Bundler',
        types: ['node'],
        strict: true,
        skipLibCheck: true,
        noEmit: true,
      },
      include: ['./*.ts'],
    }))
    writeFileSync(join(scratch, 'vitest.config.mts'), `
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  test: {
    allowOnly: false,
    projects: [
      { test: { name: 'node', include: ['*.node.test.ts'], benchmark: { enabled: true } } },
      { test: {
        name: 'browser',
        include: ['*.browser.test.ts'],
        browser: { enabled: true, provider: playwright(), headless: true, instances: [{ browser: 'chromium' }] },
      } },
    ],
  },
})
`)
    const run = (bin, ...args) => execFileSync(process.execPath, [join(root, 'node_modules', bin), ...args], {
      cwd: scratch,
      stdio: 'inherit',
    })
    run('typescript/bin/tsc', '--project', 'tsconfig.json')
    run('vitest/vitest.mjs', 'run', '--config', 'vitest.config.mts',
      '--reporter=default', '--reporter=json', '--outputFile.json=results.json')
    const { testResults } = JSON.parse(readFileSync(join(scratch, 'results.json'), 'utf8'))
    for (const result of testResults) {
      if (result.assertionResults.some(test => test.status === 'passed')) expectedRuns.delete(basename(result.name))
    }
    if (expectedRuns.size) throw new Error(`Examples without a passing test: ${[...expectedRuns].join(', ')}`)
    console.log(`Type-checked and ran all ${examples.length} local TypeScript examples`)
  }
  finally {
    rmSync(scratch, { recursive: true, force: true })
  }
}
