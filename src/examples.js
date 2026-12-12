// Compact teaching examples. Source links and application captures live in the case studies.
export const examples = [
  {
    label: 'Python 3.12 · Batch processing',
    code: `from itertools import batched

def export(rows, writer):
    for batch in batched(rows, 500):
        writer.writerows(batch)`,
    detail: 'A generator supplies one batch at a time. The writer can start exporting before the last row exists.'
  },
  {
    label: 'JavaScript · Browser events',
    code: `const parts = document
  .querySelectorAll('[data-tool]')

parts.forEach((part, i) => {
  part.onclick = () => setTool(i)
})`,
    detail: 'Each object closes over its own index. Clicking it selects the matching example and updates the equipment on this bench.'
  },
  {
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
  {
    label: 'SQL · Related tables',
    code: `SELECT c.name, COUNT(o.id) AS orders
FROM customers AS c
LEFT JOIN orders AS o
  ON o.customer_id = c.id
GROUP BY c.id, c.name;`,
    detail: 'A left join keeps customers who haven’t ordered. Counting only non-null order IDs gives them a total of zero.'
  },
  {
    label: 'Git · Reviewing a change',
    code: `git diff --stat
git diff -- generator/services/
git log -1 --oneline`,
    detail: 'Start with the files that changed, inspect the service code, then look at the most recent commit.'
  },
  {
    label: 'Docker · Container lifecycle',
    code: `Dockerfile → image → container`,
    detail: 'An image packages the runtime and dependencies. Each running container gets its own writable layer.'
  },
  {
    label: 'Linux · Local networking',
    code: `127.0.0.1:8000 → Django`,
    detail: 'The loopback address keeps a development server local. The port tells the operating system which listener should receive the connection.'
  },
  {
    label: 'Local inference · Memory',
    code: `weights + context + runtime`,
    detail: 'Quantisation reduces the space used by model weights. A longer context can still increase the memory needed while generating text.'
  },
  {
    label: 'TensorFlow / Keras · Classification',
    code: `scores = model.predict(batch)
labels = scores.argmax(axis=1)`,
    detail: 'The classifier returns a score for each of 43 sign classes. Taking the highest score in each row gives one label per image.'
  }
]

function highlight(source) {
  const keywords = /\b(from|import|def|for|in|return|const|SELECT|COUNT|AS|FROM|LEFT|JOIN|ON|GROUP|BY|git)\b|('[^']*'|"[^"]*")|\b\d+\b/g
  return source.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(keywords,
    (token,keyword,quoted)=>`<span class="${keyword?'keyword':quoted?'literal':'number'}">${token}</span>`)
}

export function exampleMarkup(index) {
  const {label,code,detail}=examples[index]
  return `<figure class="example"><figcaption>${label}</figcaption><pre><code>${highlight(code)}</code></pre><p>${detail}</p></figure>`
}