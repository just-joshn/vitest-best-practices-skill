import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { appendFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { test } from 'node:test'

const root = resolve(import.meta.dirname, '..')
const docs = resolve(root, process.env.VITEST_DOCS_CHECKOUT ?? '.vitest')

function fixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'vitest-skill-validator-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  for (const path of ['scripts/build.mjs', 'sources.json', 'vitest-best-practices']) {
    const destination = join(cwd, path)
    mkdirSync(dirname(destination), { recursive: true })
    cpSync(join(root, path), destination, { recursive: true })
  }
  symlinkSync(join(root, 'node_modules'), join(cwd, 'node_modules'), 'junction')
  const skill = join(cwd, 'vitest-best-practices')
  return { cwd, skill, manifest: join(skill, 'SKILL.md') }
}

function check(cwd) {
  return spawnSync(process.execPath, ['scripts/build.mjs', '--vitest', docs, '--check'], { cwd, encoding: 'utf8' })
}

test('checks both examples when their reference paths flatten to the same name', (t) => {
  const { cwd, skill, manifest } = fixture(t)
  const examples = [
    ['checks-collision/sample.md', 'must report the failing example', 2],
    ['checks/collision-sample.md', 'checks the passing example too', 1],
  ]
  for (const [path, title, expected] of examples) {
    const reference = join(skill, 'references', path)
    mkdirSync(dirname(reference), { recursive: true })
    writeFileSync(reference, [
      '# Example',
      '',
      '[Test API](https://vitest.dev/api/test)',
      '',
      '```ts example=node',
      "import { expect, test } from 'vitest'",
      `test('${title}', () => expect(1).toBe(${expected}))`,
      '```',
      '',
    ].join('\n'))
    appendFileSync(manifest, `\n[${title}](references/${path})\n`)
  }

  const result = check(cwd)
  assert.equal(result.status, 1, 'The validator accepted a failing example')
  assert.match(result.stdout + result.stderr, /FAIL .*must report the failing example/)
})

test('reports the physical line of an invalid SKILL.md example', (t) => {
  const { cwd, manifest } = fixture(t)
  const line = readFileSync(manifest, 'utf8').split('\n').length + 1
  appendFileSync(manifest, '\n```ts\nconst value = 1\n```\n')

  const result = check(cwd)
  assert.equal(result.status, 1)
  assert.match(result.stderr, new RegExp(`SKILL\\.md:${line}: tag complete TypeScript examples`))
})
