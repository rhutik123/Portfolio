// Compact teaching examples. Source links and application captures live in the case studies.
export const examples = {
  python: {
    label: 'Python 3.12 · Batch processing',
    code: `from itertools import batched

def export(rows, writer):
    for batch in batched(rows, 500):
        writer.writerows(batch)`,
    detail: 'A generator supplies one batch at a time. The writer can start exporting before the last row exists.'
  },
  javascript: {
    label: 'JavaScript · Browser events',
    code: `const menu = document.querySelector("#menu")
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded")
  menu.setAttribute("aria-expanded", String(open !== "true"))
})`,
    detail: 'A button can announce whether its navigation links are expanded.'
  },
  django: {
    label: 'Django · Looking up a record',
    code: `from django.http import JsonResponse
from django.shortcuts import (
    get_object_or_404,
)

def order_detail(request, pk):
    order = get_object_or_404(
        Order, pk=pk
    )
    data = {"id": order.pk}
    return JsonResponse(data)`,
    detail: 'In this example, a Django view asks the ORM for one order. A missing record produces an HTTP 404.'
  },
  sql: {
    label: 'SQL · Related tables',
    code: `SELECT c.name, COUNT(o.id) AS orders
FROM customers AS c
LEFT JOIN orders AS o
  ON o.customer_id = c.id
GROUP BY c.id, c.name;`,
    detail: 'A left join keeps customers who haven’t ordered. Counting only non-null order IDs gives them a total of zero.'
  },
  git: {
    label: 'Git · Reviewing a change',
    code: `git diff --stat
git diff -- generator/services/
git log -1 --oneline`,
    detail: 'Start with the files that changed, inspect the service code, then look at the most recent commit.'
  },
  docker: {
    label: 'Docker · Container lifecycle',
    code: `Dockerfile → image → container`,
    detail: 'An image packages the runtime and dependencies. Each running container gets its own writable layer.'
  },
  networking: {
    label: 'Linux · Local networking',
    code: `127.0.0.1:8000 → Django`,
    detail: 'The loopback address keeps a development server local. The port tells the operating system which listener should receive the connection.'
  },
  inference: {
    label: 'Local inference · Memory',
    code: `weights + context + runtime`,
    detail: 'Quantisation reduces the space used by model weights. A longer context can still increase the memory needed while generating text.'
  },
  keras: {
    label: 'TensorFlow / Keras · Classification',
    code: `scores = model.predict(batch)
labels = scores.argmax(axis=1)`,
    detail: 'The classifier returns a score for each of 43 sign classes. Taking the highest score in each row gives one label per image.'
  }
}
