// In-memory data for the portfolio demo. No requests leave the browser.
const orders = [{ id: 42, owner: 7, status: 'In transit' }]

export function getOrder(user, id) {
  if (user == null) return { status: 401, message: 'Sign in to view an order.' }
  if (!Number.isSafeInteger(id) || id < 1)
    return { status: 400, message: 'Use a positive integer for the order ID.' }
  const order = orders.find((item) => item.id === id)
  if (!order) return { status: 404, message: 'Order not found.' }
  if (user !== order.owner)
    return { status: 403, message: 'This order belongs to another account.' }
  return { status: 200, data: { id: order.id, status: order.status } }
}

export const scenarios = [
  { label: 'Owner', user: 7, id: 42, expected: 200 },
  { label: 'Guest', user: null, id: 42, expected: 401 },
  { label: 'Other user', user: 8, id: 42, expected: 403 },
  { label: 'Invalid ID', user: 7, id: 0, expected: 400 },
  { label: 'Missing order', user: 7, id: 99, expected: 404 },
]

export function runChecks() {
  return scenarios.map(({ user, id, label, expected }) => {
    const result = getOrder(user, id)
    const pass =
      result.status === expected &&
      (expected === 200
        ? result.data?.id === id &&
          result.data.status === 'In transit' &&
          !('owner' in result.data)
        : !('data' in result))
    return { label, expected, actual: result.status, pass }
  })
}
