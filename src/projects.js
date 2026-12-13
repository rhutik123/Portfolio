export const projects = [
  {
    title: 'HomePilot',
    art: 'bills',
    summary: 'Shared household bills',
    stack: 'Django · Django REST Framework · Celery · Redis',
    problem:
      'When several people share bills, it’s easy to miss a due date or pay the same bill twice.',
    contribution:
      'I built a shared workspace for assigning bills, tracking partial payments and scheduling reminders.',
    decision:
      'Each recurring bill has a unique schedule and billing period. Retrying a background job can’t create a second bill for the same period.',
    flow: ['Schedule', 'Worker', 'Bill'],
    code: 'https://github.com/rhutik123/HomePilot',
  },
  {
    title: 'CoreCraftr',
    art: 'hardware',
    summary: 'PC compatibility checker',
    stack: 'Django · PostgreSQL · Tailwind CSS · Pytest',
    problem:
      'A shopper can pick individually good components that won’t work together.',
    contribution:
      'I connected a hardware storefront, a guided PC builder and an inventory workbench in one Django app.',
    decision:
      'The compatibility engine checks component specifications against explicit rules. It flags missing data separately so an unknown match never looks like a confirmed fit.',
    flow: ['Parts', 'Rules', 'Verdict'],
    code: 'https://github.com/rhutik123/CoreCraftr',
  },
  {
    title: 'TestPilot',
    art: 'tests',
    summary: 'API test automation',
    stack: 'Django · HTTPX · Celery · Redis · HTMX',
    problem:
      'Testing a multi-step API flow by hand means copying values between requests and checking every response.',
    contribution:
      'I built a request editor, chained collections, scheduled test runs and a dashboard for comparing results.',
    decision:
      'Tests store checks as data. A runner evaluates the status, headers, JSON fields and timing without executing user-written Python.',
    flow: ['Request', 'Checks', 'History'],
    code: 'https://github.com/rhutik123/TestPilot',
    restricted: true,
  },
  {
    title: 'InsightLab',
    art: 'forecast',
    summary: 'Data exploration and forecasting',
    stack: 'Django · Pandas · scikit-learn',
    problem:
      'Comparing forecasts is difficult when each model uses a different slice of historical data.',
    contribution:
      'I built a workspace to clean uploaded datasets, chart patterns, investigate anomalies and export PDF reports.',
    decision:
      'I split observations by date and evaluate each model on the same later period. This keeps future observations out of training.',
    flow: ['Dataset', 'Models', 'Forecast'],
    code: 'https://github.com/rhutik123/InsightLab',
  },
  {
    title: 'SignaVision AI',
    art: 'vision',
    summary: 'Traffic sign recognition',
    stack: 'TensorFlow · Keras · OpenCV · Streamlit',
    problem:
      'A traffic sign classifier can give a confident answer even when a photo is blurry or poorly lit.',
    contribution:
      'I trained a convolutional neural network to classify 43 types of German traffic signs and built a Streamlit app to inspect predictions.',
    decision:
      'Grad-CAM heatmaps highlight the regions that influenced the prediction. Comparing them with the top three scores helps explain ambiguous results.',
    flow: ['Image', 'CNN', 'Scores'],
    code: 'https://github.com/rhutik123/SignaVision-AI',
  },
  {
    title: 'StudyBud',
    art: 'rooms',
    summary: 'Collaborative study rooms',
    stack: 'Django · SQLite · Tailwind CSS · JavaScript',
    problem:
      'In a busy study group, shared files and polls can get separated from the discussion that explains them.',
    contribution:
      'I built topic-based rooms where learners can post questions, share resources and vote in polls.',
    decision:
      'Text, files and polls share a common post model. Each room can show them in one chronological conversation.',
    flow: ['Room', 'Posts', 'Timeline'],
    code: 'https://github.com/rhutik123/StudyBud',
  },
]
