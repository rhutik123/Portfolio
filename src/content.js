export const github = 'https://github.com/rhutik123'
export const notes = [
  ['Backend', 'I’m Rhutik Bhoir.', 'I’m a Python backend developer. I like tracing a click through a program, from the first input to the data that comes back. That curiosity led me to build tools like DataForge.'],
  ['Data', 'Start with a row', 'I like working with the shape of data. Building DataForge meant thinking about a row on its own, then asking what has to stay true when that row belongs to several related tables.'],
  ['Learning', 'Change one thing', 'When a system is unfamiliar, I start small. I trace an input, change one thing, and see what comes back. Linux, networking and local language models give me plenty to explore this way.']
]
export const toolkit = [
  ['Python','Programming','Primary focus','I use Python for backend services and data processing. DataForge generates records in batches. SignaVision AI prepares images and passes them to a trained classifier.'],
  ['JavaScript','Programming','Familiar with','I use JavaScript with HTML and CSS to link controls, update page content and coordinate the cable animation on this portfolio.'],
  ['Django','Backend','Used in projects','DataForge uses Django to take a schema from the browser, create a generation job and make the resulting files available.'],
  ['SQL + SQLite','Databases','Used in projects','I use SQL to work with related records. SQLite stores DataForge seeds and keeps a local history of predictions in SignaVision AI.'],
  ['Git + GitHub','Development tools','Used in projects','I keep source files, setup instructions and changes together so a project can be picked up again.'],
  ['Docker','Development tools','Familiar with','I’m interested in how containers package a program and the environment it expects.'],
  ['Linux + networking','Systems','Currently exploring','I’m learning how processes, files and network connections fit together underneath a running application.'],
  ['Local LLMs','Technical interests','Currently exploring','Running a language model locally raises practical questions for me about memory, model size and what a machine can handle.'],
  ['Machine learning','Technical interests','Used in projects','SignaVision AI gave me a concrete way to study classification, from preparing road-sign images to examining a model’s predictions.']
]
export const route = [
  ['Browser','Opening an order page tells the browser which record you want. It sends an HTTP GET request with the order ID in the address.','HTTP · GET /orders/42/'],
  ['Network','DNS finds the server’s address. An HTTPS connection encrypts the request in transit so the order details stay private on the network.','DNS · HTTPS · TLS'],
  ['Backend service','Django matches the URL to a Python view. The view checks who can see the order before asking the database for it.','Python · Django · Access control'],
  ['Database','The Django ORM translates the lookup into SQL. An index on the primary key lets SQLite find order 42 without scanning every order.','SQL · SQLite · Primary key'],
  ['Response','The view returns the order as JSON. JavaScript reads the response and updates the page. If the record is missing, the service can return a 404 instead.','HTTP status · JSON · JavaScript']
]
export const projects = [
  {name:'DataForge',kind:'Data generation',repo:'DataForge',intro:'Practice data, built to order.',summary:'A Python and Django tool for generating synthetic datasets with relationships that hold across tables.',problem:'A single random spreadsheet is easy to find. Related tables with the right columns, keys and deliberately messy values are harder to come by.',implementation:'I built schema builders for choosing column types and defining relationships. A worker generates records in batches and streams them to export files.',stack:'Python · Django · SQLite',status:'Local application with documented setup and worker startup.',architecture:'Schema → Django job → generation worker → exported dataset.'},
  {name:'SignaVision AI',kind:'Traffic sign recognition',repo:'SignaVision-AI',intro:'From pixels to a prediction.',summary:'A local traffic-sign classification application with a trained 43-class convolutional neural network and visual explanations.',problem:'Recognising a road sign means finding the features that survive changes in scale, lighting and blur.',implementation:'I worked through image preparation, a custom TensorFlow/Keras classifier and a Streamlit interface. Grad-CAM visualisations show which regions influenced a prediction.',stack:'Python · TensorFlow/Keras · Streamlit · SQLite',status:'Trained model and local application available in the repository.',architecture:'RGB image → preprocessing → classifier → ranked predictions and heatmap.'}
]
export const processSteps = [
  ['Understand the problem','For DataForge, I started with a question. How can someone practise SQL joins without first assembling a dataset?'],
  ['Define the structure','Sketch two tables and decide which key connects them. A customer ID on an order should point to an existing customer.'],
  ['Build incrementally','Generate one table, check a few rows, then connect a second table. Add the export step once the keys line up.'],
  ['Test and refine','Try a missing value or a duplicate row. Check the exported file against the schema and refine the generator.']
]