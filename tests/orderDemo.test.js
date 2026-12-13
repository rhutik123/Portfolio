import test from 'node:test'
import assert from 'node:assert/strict'
import { getOrder, runChecks } from '../src/orderDemo.js'

test('the owner gets the delivery status without the internal owner ID', () => {
  assert.deepEqual(getOrder(7, 42), {
    status: 200,
    data: { id: 42, status: 'In transit' },
  })
})

test('rejects a guest before lookup, separates missing and forbidden orders', () => {
  for (const [account, id, status] of [
    [null, 42, 401],
    [null, 99, 401],
    [8, 42, 403],
    [7, 99, 404],
    [null, 0, 401],
    [7, -1, 400],
    [7, 1.5, 400],
    [7, '42', 400],
  ]) {
    const response = getOrder(account, id)
    assert.equal(response.status, status)
    assert.ok(!('data' in response))
  }
})

test('the test panel reports the results for all five examples', () => {
  assert.deepEqual(
    runChecks().map((c) => [c.actual, c.pass]),
    [
      [200, true],
      [401, true],
      [403, true],
      [400, true],
      [404, true],
    ],
  )
})
