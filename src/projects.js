export const projects = [
  {
    title: 'PropNexus',
    art: 'propnexus',
    summary: 'Real estate CRM & operations',
    stack: 'Django · PostgreSQL · HTMX · Tailwind CSS · RapidOCR',
    problem:
      'Real estate teams often juggle property inventory, sales follow-ups, bookings, employee attendance, payroll and financial documents in disconnected spreadsheets.',
    contribution:
      'I built a centralized, role-based CRM and operations platform connecting hierarchical property inventory, sales pipelines, bookings, workforce attendance, payroll and OCR-assisted billing.',
    decision:
      'Inventory follows a Project → Site → Tower → Floor → Unit hierarchy with scoped role permissions, reservation expiry and concurrency-protected booking transitions.',
    example:
      'A sales executive logs a customer enquiry and submits a reservation, an authorized manager approves it, and accounts tracks the associated bill with OCR-extracted fields.',
    technical: [
      [
        'Inventory and bookings',
        'Organizes properties across projects, sites, towers, floors and units with CSV import and availability tracking. Reservations enforce expiry rules, concurrency protection and delegated manager approvals.',
      ],
      [
        'Workforce and documents',
        'Captures employee attendance with selfie and location records, computes policy-based payroll and salaries, and stores bills with RapidOCR and PyMuPDF document field extraction.',
      ],
      [
        'Security and auditability',
        'Enforces role-based permissions alongside django-axes and django-otp protections. Provides PDF and CSV reporting, audit history and backup and restore workflows.',
      ],
    ],
    flow: ['Enquiry', 'Booking', 'Operations'],
    code: 'https://github.com/rhutik123/PropNexus',
  },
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
    example:
      'Two people can pay different parts of one bill. The household sees how much each paid and the balance still due.',
    technical: [
      [
        'Document intake',
        'HomePilot reads embedded PDF text and uses Tesseract OCR for scans. A configurable extractor, including Gemini, proposes fields for review. Matching provider, amount and due date trigger a duplicate warning.',
      ],
      [
        'Payment ledger',
        'The ledger derives the outstanding balance from individual payments and reversals. Transactions and row locks protect balance updates when two members record payments at the same time.',
      ],
      [
        'Reminder delivery',
        'Celery handles scheduled work through Redis. Reminder milestones include seven, three and one day before the due date. Members choose which milestones and delivery channels they want.',
      ],
    ],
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
    example:
      'A CPU may fit the motherboard socket but need a newer BIOS. The builder surfaces that condition before checkout.',
    technical: [
      [
        'Compatibility rules',
        'The CompatibilityEngine compares the CPU socket, chipset and board-specific support data. Rules distinguish confirmed matches, conflicts, warnings and missing information.',
      ],
      [
        'Power and clearance',
        'The builder compares estimated peak draw against the power supply’s capacity and checks the connectors. Cooler height and radiator clearance catch physical fit problems.',
      ],
      [
        'Order consistency',
        'Django recalculates cart totals and rechecks stock at checkout. A database transaction protects stock deductions. The order saves a snapshot of each product’s name and price.',
      ],
    ],
    flow: ['Parts', 'Rules', 'Verdict'],
    code: 'https://github.com/rhutik123/CoreCraftr',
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
    example:
      'For a monthly sales forecast, the workspace can compare a trained model with the simple prediction that next month will match the last one.',
    technical: [
      [
        'Data preparation',
        'The workspace accepts CSV, Excel and JSON files. Users can inspect columns, clean records and review unusual observations against a rolling historical baseline.',
      ],
      [
        'Forecast features',
        'Linear regression and random forest models use prior observations and calendar features. For a multi-step forecast, each predicted value feeds into the next step.',
      ],
      [
        'Model evaluation',
        'A last-value forecast sets the baseline. Mean absolute error shows the typical miss in the original units. Root mean squared error gives larger misses more weight.',
      ],
    ],
    flow: ['Dataset', 'Models', 'Forecast'],
    code: 'https://github.com/rhutik123/InsightLab',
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
    example:
      'A collection can create an order, extract its ID and use it in a second request to check the saved order.',
    technical: [
      [
        'Request chaining',
        'The runner resolves environment variables before each HTTPX request. Extraction rules copy response values into later steps. Each collection can stop on failure or continue to collect more results.',
      ],
      [
        'Scheduled runs',
        'Celery workers run collections in the background with Redis as the broker. A database lock on the schedule prevents two workers from dispatching the same run.',
      ],
      [
        'Result inspection',
        'Each run keeps its execution history. The dashboard compares pass rates and average response times, and a side-by-side view helps trace a regression to a specific request.',
      ],
    ],
    flow: ['Request', 'Checks', 'History'],
    code: 'https://github.com/rhutik123/TestPilot',
    restricted: true,
  },
  {
    title: 'DataForge',
    art: 'forge',
    summary: 'Synthetic data generation',
    stack: 'Django · Python · Faker · SQLite · Tailwind CSS',
    problem:
      'Finding realistic datasets that match specific schemas, relational constraints or edge-case data issues is difficult.',
    contribution:
      'I built a synthetic data platform to design schemas, generate multi-table datasets, simulate imperfections and export files.',
    decision:
      'Python generators, batch processing and streaming exporters keep memory usage bounded even when generating up to ten million rows.',
    example:
      'A user can define related tables with foreign keys, inject missing values or duplicates, save the random seed and export to CSV, JSON or XLSX.',
    technical: [
      [
        'Schema and relations',
        'Supports domain templates and custom schemas with column types, ranges and distributions. Relational generation models primary keys, foreign keys and one-to-one, one-to-many and many-to-many links.',
      ],
      [
        'Quality simulation',
        'Can intentionally inject missing values, duplicate records, numerical outliers, invalid emails and broken foreign keys for testing data pipelines and dashboards.',
      ],
      [
        'Streaming and seeds',
        'Batch processing and disk-backed relationship lookups support large jobs across five export formats. Named random seeds can be saved and reused for reproducible runs.',
      ],
    ],
    flow: ['Schema', 'Forge', 'Export'],
    code: 'https://github.com/rhutik123/DataForge',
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
    example:
      'For a blurred sign, the viewer can compare the three most likely classes and see which pixels influenced the top prediction.',
    technical: [
      [
        'Training pipeline',
        'The network takes 64 × 64 RGB images from the German Traffic Sign Recognition Benchmark. I trained it for 40 epochs on 27,419 images and saved the Keras model with its class names and preprocessing settings.',
      ],
      [
        'Robustness checks',
        'The app applies controlled changes to lighting, blur, noise and occlusion. Comparing the predictions and Grad-CAM heatmaps shows how a change in the input affects the classifier.',
      ],
      [
        'Benchmark results',
        'On 12,630 official test images, the first prediction was correct 96.45% of the time. The correct class appeared in the top three for 99.01% of images. These scores describe the benchmark dataset.',
      ],
    ],
    flow: ['Image', 'CNN', 'Scores'],
    code: 'https://github.com/rhutik123/SignaVision-AI',
  },
  {
    title: 'RecallBox',
    art: 'knowledge',
    summary: 'Personal knowledge workspace',
    stack: 'Django · Python · SQLite · JavaScript',
    problem:
      'Standard note apps keep notes isolated in folders, making it hard to see how concepts, code snippets and links relate.',
    contribution:
      'I built a personal knowledge workspace with typed notes, tags, revision history and an interactive Knowledge Graph.',
    decision:
      'Explicit note-to-note links power both incoming and outgoing connection panels and a force-directed graph view.',
    example:
      'A developer can save a code snippet, tag it, link it to a concept note, explore the graph and restore an earlier revision if needed.',
    technical: [
      [
        'Typed knowledge items',
        'Supports text notes, code snippets with associated programming languages, and external links. Notes can be tagged, archived, searched by title or content and filtered by type.',
      ],
      [
        'Knowledge Graph',
        'An interactive force-directed graph visualizes relationships between linked notes so users can trace connected ideas across their library.',
      ],
      [
        'Revision history',
        'Edits record previous versions of a note, allowing users to review changes over time and restore earlier content.',
      ],
    ],
    flow: ['Capture', 'Link', 'Graph'],
    code: 'https://github.com/rhutik123/RecallBox',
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
    example:
      'A study group can post a voice note, vote on the next session and revisit the original discussion after the poll closes.',
    technical: [
      [
        'Conversation history',
        'Each timeline entry is a Post linked to a room. Attachments and polls belong to the post. Pagination loads older messages in batches so a long conversation stays manageable.',
      ],
      [
        'Voting rules',
        'A poll accepts two to six options. Members can change their vote while it’s open. Once the creator or a moderator closes the poll, further votes are blocked.',
      ],
      [
        'Browser interaction',
        'Django templates render the room. JavaScript handles attachment previews and voice recording. Reactions use small JSON responses so the conversation stays in place.',
      ],
    ],
    flow: ['Room', 'Posts', 'Timeline'],
    code: 'https://github.com/rhutik123/StudyBud',
  },
]
