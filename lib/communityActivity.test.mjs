// Who is grouped under COC Concertz. Run: npm test.
// communityActivity.ts uses bundler-style imports (no extension, bare JSON) that
// node cannot load directly, so compile it with the repo's own typescript.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

function load(name) {
  if (name.endsWith('.json')) return JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'))
  const source = readFileSync(new URL(`${name}.ts`, import.meta.url), 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  })
  const mod = { exports: {} }
  new Function('require', 'module', 'exports', outputText)(load, mod, mod.exports)
  return mod.exports
}

const { ORIGINS, activityFor } = load('./communityActivity')

test('a member whose only record is a COC show lands in the coc group', () => {
  assert.deepEqual(activityFor('joseph-goats').origins, ['coc'])
})

test('members who played COC shows are in the coc group alongside their others', () => {
  for (const slug of ['fellenz', 'stilo', 'godcloud']) {
    assert.ok(activityFor(slug).origins.includes('coc'), slug)
  }
})

test('the group titles use the glossary spellings', () => {
  const title = (key) => ORIGINS.find((o) => o.key === key).title
  assert.equal(title('coc'), 'COC Concertz')
  assert.equal(title('friends'), 'Friends of The ZAO')
})
