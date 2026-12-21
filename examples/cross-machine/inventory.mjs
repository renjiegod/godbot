import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'

test('inventory has five units', async () => {
  const file = new URL('./case.json', import.meta.url)
  const item = JSON.parse(await readFile(file, 'utf8'))
  assert.equal(item.inStock, 5)
})
