import test from 'node:test'
import assert from 'node:assert/strict'
import { applyPermitsAndPlansAllowance } from './permitsAllowance.ts'

test('permits and plans allowance is 2% of the project total, rounded to $500', () => {
  const range = applyPermitsAndPlansAllowance(100000, 150000)
  assert.deepEqual(range, { low: 102000, high: 153000 })
})

test('allowance rounds half-steps to the existing $500 presentation increment', () => {
  // 39,000 * 1.02 = 39,780 → 40,000; 59,500 * 1.02 = 60,690 → 60,500
  const range = applyPermitsAndPlansAllowance(39000, 59500)
  assert.deepEqual(range, { low: 40000, high: 60500 })
})

test('high stays at least $500 above low after rounding', () => {
  const range = applyPermitsAndPlansAllowance(30000, 30000)
  assert.equal(range.low, 30500)
  assert.ok(range.high >= range.low + 500)
})
