export const github = 'https://github.com/rhutik123'
export const notes = [
  ['Backend', 'The part I look for first', 'I like following one click through a program. Where does the input go? Which part decides what happens next? Following that thread is what drew me to Python and backend development.'],
  ['Data', 'Start with a row', 'I like working with the shape of data. Building DataForge meant thinking about a row on its own, then asking what has to stay true when that row belongs to several related tables.'],
  ['Learning', 'Change one thing', 'When a system is unfamiliar, I start small. I trace an input, change one thing, and see what comes back. Linux, networking and local language models give me plenty to explore this way.']
]
export const toolkit = [
  ['Python','Programming','Primary focus','I use Python to build programs that move and transform data. It connects my Django work with my experiments in image classification.'],
  ['JavaScript','Programming','Familiar with','I use JavaScript for the browser side of a project, from responding to a selection to updating what the visitor sees.'],
  ['Django','Backend','Used in projects','DataForge uses Django to take a schema from the browser, create a generation job and make the resulting files available.'],
  ['SQL + SQLite','Databases','Used in projects','I use SQL to work with related records. SQLite stores DataForge seeds and keeps a local history of predictions in SignaVision AI.'],
  ['Git + GitHub','Development tools','Used in projects','I keep source files, setup instructions and changes together so a project can be picked up again.'],
  ['Docker','Development tools','Familiar with','I’m interested in how containers package a program and the environment it expects.'],
  ['Linux + networking','Systems','Currently exploring','I’m learning how processes, files and network connections fit together underneath a running application.'],
  ['Local LLMs','Technical interests','Currently exploring','Running a language model locally raises practical questions for me about memory, model size and what a machine can handle.'],
  ['Machine learning','Technical interests','Used in projects','SignaVision AI gave me a concrete way to study classification, from preparing road-sign images to examining a model’s predictions.']
]
export const route = [
  ['Browser','You click a link. The browser puts the address and the information it needs into a request.'],
  ['Network','The request travels across a network to the machine that hosts the service. The network also carries the reply back.'],
  ['Backend service','The service reads the request and decides what to do. For a saved record, it asks the database for the matching data.'],
  ['Database','The database finds the requested record and returns it to the service, which shapes it into a reply.'],
  ['Response','The reply travels back to the browser. The browser uses it to show the page or update the part you clicked.']
]
export const projects = [
  {name:'DataForge',kind:'Data generation',repo:'DataForge',intro:'Practice data, built to order.',summary:'A Python and Django tool for generating synthetic datasets with relationships that hold across tables.',problem:'A single random spreadsheet is easy to find. Related tables with the right columns, keys and deliberately messy values are harder to come by.',implementation:'I built schema builders for choosing column types and defining relationships. A worker generates records in batches and streams them to export files.',stack:'Python · Django · SQLite',status:'Local application with documented setup and worker startup.',architecture:'Schema → Django job → generation worker → exported dataset.'},
  {name:'SignaVision AI',kind:'Traffic sign recognition',repo:'SignaVision-AI',intro:'From pixels to a prediction.',summary:'A local traffic-sign classification application with a trained convolutional neural network and visual explanations.',problem:'Recognising a road sign means finding the features that survive changes in scale, lighting and blur.',implementation:'I worked through image preparation, a custom TensorFlow/Keras classifier and a Streamlit interface. Grad-CAM visualisations show which regions influenced a prediction.',stack:'Python · TensorFlow/Keras · Streamlit · SQLite',status:'Trained model and local application available in the repository.',architecture:'RGB image → preprocessing → classifier → ranked predictions and heatmap.'}
]
export const processSteps = [
  ['Understand the problem','Pick one input and describe what a useful output would look like.'],
  ['Define the structure','Sketch the data, its relationships and the pieces that need to talk.'],
  ['Build incrementally','Connect a small working path first. Add the next piece when that path holds.'],
  ['Test and refine','Try an awkward input, follow the result, and improve the part that breaks.']
]
