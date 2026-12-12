export const github = 'https://github.com/rhutik123'
export const notes = [
  ['The Developer', 'I’m Rhutik Bhoir.', 'I like tracing a click from the interface through the code to the data that comes back. That curiosity drew me to both frontend and backend development.', 'Follow the input', 'splitter'],
  ['How I Think', 'Start with a row.', 'When a problem feels big, I start with one record. For DataForge, I had to ask what makes a row valid on its own, then what must stay true when it links to another table.', 'Trace the links', 'disk'],
  ['Beyond the Code', 'Change one thing.', 'Linux, networking and local language models give me plenty to explore. I like changing one thing at a time and comparing what comes back.', 'Compare the results', 'chip']
]
export const route = [
  ['Browser','Opening an order page tells the browser which record you want. It sends an HTTP GET request with the order ID in the address.','HTTP · GET /orders/42/'],
  ['Network','DNS finds the server’s address. An HTTPS connection encrypts the request in transit so the order details stay private on the network.','DNS · HTTPS · TLS'],
  ['Backend','Django matches the URL to a Python view. The view checks who can see the order before asking the database for it.','Python · Django · Access control'],
  ['Database','The Django ORM translates the lookup into SQL. An index on the primary key lets SQLite find order 42 without scanning every order.','SQL · SQLite · Primary key'],
  ['Response','The view returns the order as JSON. JavaScript reads the response and updates the page. If the record is missing, the service can return a 404 instead.','HTTP status · JSON · JavaScript']
]
export const processSteps = [
  ['Understand','For DataForge, I started with a question. How can someone practise SQL joins without first assembling a dataset?'],
  ['Plan','Sketch two tables and decide which key connects them. A customer ID on an order should point to an existing customer.'],
  ['Build','Generate one table, check a few rows, then connect a second table. Add the export step once the keys line up.'],
  ['Test and refine','Try a missing value or a duplicate row. Check the exported file against the schema and refine the generator.']
]
