import assert from 'node:assert/strict'
import { test } from 'node:test'
import { settleWithin } from '#settleWithin.js'

test('every run settling ends the wait, a failed one included', async () => {
  const started = performance.now()
  await settleWithin([Promise.resolve(), Promise.reject(new Error('refused'))], 5_000)

  assert.ok(performance.now() - started < 1_000)
})

test('a run that hangs holds the caller no longer than the limit', async () => {
  const started = performance.now()
  await settleWithin([new Promise(() => undefined)], 50)

  assert.ok(performance.now() - started < 1_000)
})

test('nothing to wait for is not waited for', async () => {
  const started = performance.now()
  await settleWithin([], 5_000)

  assert.ok(performance.now() - started < 1_000)
})
