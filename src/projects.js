// Keep sample: true until the content is real. Optional fields:
// screenshots: [{ src, alt }], code: GitHub URL, demo: live URL.
export const projects = [
  {
    title: 'Inventory API',
    stack: 'Python · Django REST Framework · PostgreSQL',
    problem: 'Several locations need a reliable way to track stock changes.',
    contribution:
      'Product endpoints, location-based permissions and API tests.',
    decision:
      'Record each adjustment as an event to keep an audit trail. Calculating current stock then requires aggregating those events.',
    flow: ['Client', 'API', 'Database'],
    sample: true,
  },
  {
    title: 'Booking app',
    stack: 'React · Next.js · Django',
    problem: 'Two people can choose the same time slot before either confirms.',
    contribution: 'An availability calendar and a booking confirmation flow.',
    decision:
      'Check availability again when saving the booking. If another user took the slot, offer the next available time.',
    flow: ['Calendar', 'Booking API', 'Slots'],
    sample: true,
  },
  {
    title: 'Report runner',
    stack: 'Python · HTTPX · PostgreSQL',
    problem: 'Teams need a daily report even when a data source times out.',
    contribution: 'A scheduled import, data validation and a report history.',
    decision:
      'Use a unique key for each daily run so retrying a failed import avoids duplicate records.',
    flow: ['Import', 'Validate', 'Report'],
    sample: true,
  },
]
