export const coreCraftrDemo = 'https://corecraftr-frontend.vercel.app/'

export const projects = [
  {
    title: 'CoreCraftr',
    art: 'hardware',
    summary: 'PC builder & hardware marketplace',
    stack: 'Django REST Framework · PostgreSQL · React · TypeScript',
    problem: 'A buyer may know their budget and favourite games but have no way to tell whether the suggested parts fit together.',
    contribution: 'I built a hardware storefront, a guided PC builder and an inventory portal. An AI assistant helps buyers turn a budget and use case into a shortlist of parts.',
    decision: 'The assistant can query five read-only tools. Explicit hardware rules decide compatibility and flag missing specifications for review.',
    example: 'A buyer chooses a graphics card. The builder checks the case clearance and power supply before the buyer commits to the build.',
    technical: [
      [
        'Compatibility rules',
        'The CompatibilityEngine compares the CPU socket, chipset and board-specific support data. Rules distinguish confirmed matches, conflicts, warnings and missing information.'
      ],
      [
        'Inventory controls',
        'Django REST Framework exposes the catalogue to React. Role checks restrict inventory changes and an audit trail records stock updates.'
      ],
      [
        'Local evaluation',
        'The assistant extracted 80 of 80 expected fields across 40 local benchmark cases. The compatibility benchmark reported zero known incompatible pairs marked as compatible.'
      ]
    ],
    flow: [
      'Budget',
      'Parts',
      'Checks'
    ],
    code: 'https://github.com/rhutik123/CoreCraftr',
    demo: coreCraftrDemo
  },
  {
    title: 'HomePilot',
    art: 'bills',
    summary: 'Household finance & bill automation',
    stack: 'Django · DRF · PostgreSQL · Celery · Redis',
    problem: 'When several people share bills, it’s easy to miss a due date or pay the same bill twice.',
    contribution: 'I built household accounts with shared bills, partial payments, OCR-assisted bill entry and automatic reminders. The assistant can only use approved tools within the active household.',
    decision: 'I wrap payments in database transactions and lock the bill row while updating its balance. A second payment waits for the first one to finish.',
    example: 'Two people can pay different parts of one bill. The household sees how much each paid and the balance still due.',
    technical: [
      [
        'Document intake',
        'HomePilot reads embedded PDF text and uses Tesseract OCR for scans. A configurable extractor, including Gemini, proposes fields for review. Matching provider, amount and due date trigger a duplicate warning.'
      ],
      [
        'Payment ledger',
        'The ledger derives the outstanding balance from individual payments and reversals. Transactions and row locks protect balance updates when two members record payments at the same time.'
      ],
      [
        'Reminder delivery',
        'Celery handles scheduled work through Redis. Reminder milestones include seven, three and one day before the due date. Members choose which milestones and delivery channels they want.'
      ]
    ],
    flow: [
      'Scan',
      'Review',
      'Pay'
    ],
    code: 'https://github.com/rhutik123/HomePilot'
  },
  {
    title: 'EstatePilot AI',
    art: 'estate',
    summary: 'Multilingual real estate assistant',
    stack: 'FastAPI · LangGraph · Ollama · pgvector · Celery · Redis · React · TypeScript',
    problem: 'Sales teams answer questions in several languages and need to find the right details across similar property brochures.',
    contribution: 'I built a CRM that qualifies leads, answers questions from indexed brochures and helps sales teams schedule follow-ups.',
    decision: 'I limit retrieval to the selected project and include source pages with answers. The assistant proposes changes for a person to approve before it updates the CRM.',
    example: 'A buyer asks about parking in Marathi. The agent can check the cited brochure page and review a proposed follow-up before saving it.',
    flow: [
      'Question',
      'Source',
      'Review'
    ],
    technical: [
      [
        'Document indexing',
        'Celery workers extract PDF text, use OCR for scanned pages and store embeddings in PostgreSQL with pgvector.'
      ],
      [
        'Multilingual enquiries',
        'Local Ollama models help qualify leads in English, Hindi and Marathi. Project filters keep evidence tied to the right property.'
      ],
      [
        'Approval workflow',
        'LangGraph routes requests to approved tools. Role checks control access and proposed writes wait for human approval. Redis and Celery support scheduled follow-ups.'
      ]
    ],
    code: 'https://github.com/rhutik123/Estatepilot-AI'
  },
  {
    title: 'PropNexus',
    art: 'propnexus',
    summary: 'Real estate CRM & operations',
    stack: 'Django · Django ORM · HTMX · TOTP · RapidOCR',
    problem: 'Real estate teams often juggle property inventory, sales follow-ups, bookings, employee attendance, payroll and financial documents in disconnected spreadsheets.',
    contribution: 'I built a CRM that links enquiries and booking approvals to property inventory. Staff can also record attendance, process payroll and review scanned bills.',
    decision: 'I scoped permissions by project and site. Reservations lock the unit during the transaction, and concurrency tests check competing requests.',
    example: 'A sales executive logs a customer enquiry and submits a reservation, an authorized manager approves it, and accounts tracks the associated bill with OCR-extracted fields.',
    technical: [
      [
        'Inventory and bookings',
        'Organizes properties across projects, sites, towers, floors and units with CSV import and availability tracking. Reservations enforce expiry rules, concurrency protection and delegated manager approvals.'
      ],
      [
        'Workforce and documents',
        'Captures employee attendance with selfie and location records, computes policy-based payroll and salaries, and stores bills with RapidOCR and PyMuPDF document field extraction.'
      ],
      [
        'Access and audit history',
        'Employee accounts use role-based permissions and TOTP multi-factor authentication. Audit records show who changed operational data.'
      ]
    ],
    flow: [
      'Enquiry',
      'Booking',
      'Operations'
    ],
    code: 'https://github.com/rhutik123/PropNexus'
  },
  {
    title: 'TestPilot',
    art: 'tests',
    summary: 'API testing & automation',
    stack: 'Django · HTTPX · Celery · Redis · HTMX',
    problem: 'Testing a multi-step API flow by hand means copying values between requests and checking every response.',
    contribution: 'I built a workspace for importing OpenAPI 3.x specifications, chaining requests and scheduling collections with retries and execution history.',
    decision: 'Tests store checks as data. A runner evaluates the status, headers, JSON fields and timing without executing user-written Python.',
    example: 'A collection can create an order, extract its ID and use it in a second request to check the saved order.',
    technical: [
      [
        'Request chaining',
        'The runner resolves environment variables before each HTTPX request. Extraction rules copy response values into later steps. Each collection can stop on failure or continue to collect more results.'
      ],
      [
        'Scheduled runs',
        'Celery workers run collections in the background with Redis as the broker. A database lock on the schedule prevents two workers from dispatching the same run.'
      ],
      [
        'Request and result handling',
        'The runner validates outbound URLs and limits execution time. It redacts sensitive values from stored results so developers can inspect failures.'
      ]
    ],
    flow: [
      'Request',
      'Checks',
      'History'
    ],
    code: 'https://github.com/rhutik123/TestPilot'
  },
  {
    title: 'SignaVision AI',
    art: 'vision',
    summary: 'Traffic sign recognition',
    stack: 'TensorFlow · Keras · Grad-CAM · FastAPI · Streamlit',
    problem: 'A traffic sign classifier can give a confident answer even when a photo is blurry or poorly lit.',
    contribution: 'I trained a neural network to classify 43 German traffic signs. It achieved 96.45% top-1 accuracy on the official GTSRB test set. FastAPI serves predictions and Streamlit displays the results.',
    decision: 'Grad-CAM heatmaps highlight the regions that influenced the prediction. Comparing them with the top three scores helps explain ambiguous results.',
    example: 'For a blurred sign, the viewer can compare the three most likely classes and see which pixels influenced the top prediction.',
    technical: [
      [
        'Training pipeline',
        'The network takes 64 × 64 RGB images from the German Traffic Sign Recognition Benchmark. I trained it for 40 epochs on 27,419 images and saved the Keras model with its class names and preprocessing settings.'
      ],
      [
        'Robustness checks',
        'The app applies controlled changes to lighting, blur, noise and occlusion. Comparing the predictions and Grad-CAM heatmaps shows how a change in the input affects the classifier.'
      ],
      [
        'Benchmark results',
        'On 12,630 official test images, the first prediction was correct 96.45% of the time. The correct class appeared in the top three for 99.01% of images. These scores describe the benchmark dataset.'
      ]
    ],
    flow: [
      'Image',
      'CNN',
      'Scores'
    ],
    code: 'https://github.com/rhutik123/SignaVision-AI'
  },
  {
    title: 'DataForge',
    art: 'forge',
    summary: 'Synthetic data generation',
    stack: 'Django · Python · Faker · SQLite · Tailwind CSS',
    problem: 'Finding realistic datasets that match specific schemas, relational constraints or edge-case data issues is difficult.',
    contribution: 'I built a generator for linked tables with repeatable random seeds. Developers can introduce missing values or broken foreign keys to test how an application handles imperfect data.',
    decision: 'I generate rows in batches and stream them to the export file so large datasets don’t have to fit in memory.',
    example: 'A user can define related tables with foreign keys, inject missing values or duplicates, save the random seed and export to CSV, JSON or XLSX.',
    technical: [
      [
        'Schema and relations',
        'Supports domain templates and custom schemas with column types, ranges and distributions. Relational generation models primary keys, foreign keys and one-to-one, one-to-many and many-to-many links.'
      ],
      [
        'Quality simulation',
        'Can intentionally inject missing values, duplicate records, numerical outliers, invalid emails and broken foreign keys for testing data pipelines and dashboards.'
      ],
      [
        'Streaming and seeds',
        'Batch processing and disk-backed relationship lookups support large jobs across five export formats. Named random seeds can be saved and reused for reproducible runs.'
      ]
    ],
    flow: [
      'Schema',
      'Forge',
      'Export'
    ],
    code: 'https://github.com/rhutik123/DataForge'
  },
  {
    title: 'InsightLab',
    art: 'forecast',
    summary: 'Data exploration and forecasting',
    stack: 'Django · Pandas · scikit-learn',
    problem: 'Comparing forecasts is difficult when each model uses a different slice of historical data.',
    contribution: 'I built an analytics workspace for cleaning datasets, spotting anomalies, comparing forecasts and exporting findings as PDF reports.',
    decision: 'I split observations by date and evaluate each model on the same later period. This keeps future observations out of training.',
    example: 'For a monthly sales forecast, the workspace can compare a trained model with the simple prediction that next month will match the last one.',
    technical: [
      [
        'Data preparation',
        'The workspace accepts CSV, Excel and JSON files. Users can inspect columns, clean records and review unusual observations against a rolling historical baseline.'
      ],
      [
        'Forecast features',
        'Linear regression and random forest models use prior observations and calendar features. For a multi-step forecast, each predicted value feeds into the next step.'
      ],
      [
        'Model evaluation',
        'A last-value forecast sets the baseline. Mean absolute error shows the typical miss in the original units. Root mean squared error gives larger misses more weight.'
      ]
    ],
    flow: [
      'Dataset',
      'Models',
      'Forecast'
    ],
    code: 'https://github.com/rhutik123/InsightLab'
  },
  {
    title: 'RecallBox',
    art: 'knowledge',
    summary: 'Personal knowledge workspace',
    stack: 'Django · Python · SQLite · JavaScript',
    problem: 'Standard note apps keep notes isolated in folders, making it hard to see how concepts, code snippets and links relate.',
    contribution: 'I built a notebook that connects resources, notes and code snippets in a searchable graph. Readers can revisit earlier versions and restore edits.',
    decision: 'Explicit note-to-note links power both incoming and outgoing connection panels and a force-directed graph view.',
    example: 'A developer can save a code snippet, tag it, link it to a concept note, explore the graph and restore an earlier revision if needed.',
    technical: [
      [
        'Typed knowledge items',
        'Supports text notes, code snippets with associated programming languages, and external links. Notes can be tagged, archived, searched by title or content and filtered by type.'
      ],
      [
        'Knowledge Graph',
        'An interactive force-directed graph visualizes relationships between linked notes so users can trace connected ideas across their library.'
      ],
      [
        'Revision history',
        'Edits record previous versions of a note, allowing users to review changes over time and restore earlier content.'
      ]
    ],
    flow: [
      'Capture',
      'Link',
      'Graph'
    ],
    code: 'https://github.com/rhutik123/RecallBox'
  },
  {
    title: 'StudyBud',
    art: 'rooms',
    summary: 'Collaborative study rooms',
    stack: 'Django · SQLite · Tailwind CSS · JavaScript',
    problem: 'In a busy study group, shared files and polls can get separated from the discussion that explains them.',
    contribution: 'I built public and restricted study rooms where learners can share resources, post voice messages and run polls. Room managers review membership requests and moderate discussions.',
    decision: 'Text, files and polls share a common post model. Each room can show them in one chronological conversation.',
    example: 'A study group can post a voice note, vote on the next session and revisit the original discussion after the poll closes.',
    technical: [
      [
        'Conversation history',
        'Each timeline entry is a Post linked to a room. Attachments and polls belong to the post. Pagination loads older messages in batches so a long conversation stays manageable.'
      ],
      [
        'Voting rules',
        'A poll accepts two to six options. Members can change their vote while it’s open. Once the creator or a moderator closes the poll, further votes are blocked.'
      ],
      [
        'Browser interaction',
        'Django templates render the room. JavaScript handles attachment previews and voice recording. Reactions use small JSON responses so the conversation stays in place.'
      ]
    ],
    flow: [
      'Room',
      'Posts',
      'Timeline'
    ],
    code: 'https://github.com/rhutik123/StudyBud'
  }
]
