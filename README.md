<div align="center">

# Rhutik Bhoir — Interactive Developer Portfolio

**A portfolio built as a small illustrated city. Explore the journey, meet the work, and see how the pieces fit together.**

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-All%20rights%20reserved-lightgrey)](#license)

[Portfolio](#) · [GitHub](https://github.com/rhutik123) · [LinkedIn](https://linkedin.com/in/rhutik-bhoir-b91442389) · [Résumé](public/Rhutik-Bhoir.pdf)

</div>

---

## About the project

This is the personal portfolio of **Rhutik Bhoir**, a developer focused on backend engineering, Python, Django, APIs, data persistence, and software testing.

Rather than presenting the work as a conventional sequence of static sections, the site is designed as an illustrated city that visitors travel through. Scrolling moves the camera across rooftops, a workshop, an API lab, a cinema, a station, and finally a contact area. Each location introduces a different part of the developer's work and background.

The experience combines hand-composed artwork, layered scenery, responsive layouts, custom character animation, and practical interactive details. The project is built with React and Vite; the city, camera movement, and animations run in the browser.

## The experience

| Stop | What you'll find |
| --- | --- |
| **Rooftop** | Introduction, developer focus, and a link into the portfolio. |
| **About** | A short introduction and areas of interest. |
| **Workshop / Skills** | Backend development, data and persistence, API testing, automation, and workflow tools. |
| **API Lab** | A simulated order API with example requests and response checks. |
| **Cinema / Work** | Six illustrated project case studies, presented in two groups. |
| **Station / Experience** | Internship experience and contributions at Technosistem Pvt. Ltd. |
| **Education** | Education details. |
| **Doorway / Contact** | Email, copy-email interaction, GitHub, LinkedIn, and résumé. |

### Interaction highlights

- **Scroll-driven city journey:** the page uses vertical scrolling as a timeline while the camera travels through a wider illustrated scene.
- **Animated courier:** an articulated SVG character moves between locations, with walking, jumping, cable, lift, and train-ride movement planned along the route.
- **City map:** visitors can open a map-style overview of the portfolio locations.
- **Project case studies:** project posters open detailed views; closing a case study returns focus to its trigger.
- **Project pagination:** the work area presents projects in two sets, with a control to move between them.
- **API demonstration:** a browser-only order example demonstrates response handling and five expected test scenarios.
- **Atmosphere controls:** visitors can change lighting, enable rain, and toggle generated ambient interaction sounds.
- **Navigation and accessibility:** section links, keyboard focus, Escape-to-close behavior, and reduced-motion handling support navigation beyond pointer interaction.
- **Responsive presentation:** the scene and content adapt to different viewport sizes.

> **Note:** The API demonstration is a front-end simulation. It does not make requests to a deployed backend or persist real orders.

## Project case studies

The portfolio currently contains these six projects. Their descriptions, technology labels, case-study content, and repository links are maintained in `src/projects.js`.

| Project | Focus | Technology shown |
| --- | --- | --- |
| **TestPilot** | Chained API test collections, scheduled runs, and result inspection. | Django, HTTPX, Celery, Redis, HTMX |
| **CoreCraftr** | PC component compatibility, guided building, and inventory/order workflows. | Django, PostgreSQL, Tailwind CSS, Pytest |
| **StudyBud** | Collaborative study rooms, shared posts, attachments, and polls. | Django, SQLite, Tailwind CSS, JavaScript |
| **HomePilot** | Shared household bills, payment tracking, document intake, and reminders. | Django, Django REST Framework, Celery, Redis |
| **InsightLab** | Dataset preparation, exploration, anomaly review, and forecasting. | Django, Pandas, scikit-learn |
| **SignaVision AI** | Traffic-sign classification, robustness checks, and Grad-CAM visual explanations. | TensorFlow, Keras, OpenCV, Streamlit |

Project descriptions in the site explain the problem, contribution, key engineering decisions, example workflows, and selected technical details. Some projects may have restricted source access; the portfolio presentation can indicate that instead of exposing a repository link.

## Technology stack

### Frontend

- **React 19** — component-based interface and interactive UI state.
- **JavaScript (ES modules)** — application logic, camera calculations, animation planning, and browser interactions.
- **Vite 8** — local development server and production build tooling.
- **CSS** — scene composition, responsive layouts, typography, transitions, and visual effects.
- **SVG** — illustrated interface elements and the articulated courier character.
- **WebP assets** — layered scene artwork and visual props.

### Fonts and assets

- [Anybody](https://fonts.google.com/specimen/Anybody) variable font.
- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) variable font.
- Custom illustrations and scene assets stored in `public/` and `src/`.

### Development and tests

- npm for dependency management.
- Node.js built-in test runner (`node:test`) for unit tests.
- `assert/strict` for test assertions.

## How it works

At a high level, the application is organized around a few cooperating parts:

```mermaid
flowchart TD
    A[Browser entry: index.html] --> B[src/main.jsx]
    B --> C[React sections and UI]
    B --> D[useCamera: src/camera.js]
    D --> E[City layout and section positions]
    D --> F[Courier route planning]
    F --> G[src/stride.js]
    C --> H[src/projects.js]
    C --> I[src/orderDemo.js]
    C --> J[Illustrations and CSS]
    J --> K[public WebP assets]
    J --> L[src CSS and SVG files]
```

### Camera and movement

`src/camera.js` defines the journey stops and calculates the scene layout from the available viewport dimensions. It coordinates the camera position, scroll progress, and the courier's route between sections.

`src/stride.js` contains reusable movement-planning logic. It calculates character poses along a path and supports movement modes used by the scene, including jumps and lifts. The tests verify foot placement, direction changes, and movement transitions.

### Projects and case studies

`src/projects.js` is the content source for the project cinema. The UI reads this array to render project posters and case-study details. The `art` value selects the corresponding poster illustration in `src/Scenery.jsx`, while `flow` supplies the case-study architecture flow.

### API demo

`src/orderDemo.js` contains the simulated order lookup and response-checking logic. The API lab in the interface calls this local module; it is not a real server endpoint. Its expected behavior is covered by `tests/orderDemo.test.js`.

## Getting started

### Prerequisites

Install:

- [Node.js](https://nodejs.org/) (use a current version compatible with Vite 8).
- npm, which is included with Node.js.
- Git, if you plan to clone the repository.

### 1. Clone the repository

```bash
git clone https://github.com/rhutik123/Portfolio.git
cd Portfolio
```

### 2. Install dependencies

```bash
npm ci
```

`npm ci` installs the exact dependency versions recorded in `package-lock.json`.

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your browser (typically `http://localhost:5173`). The development server supports hot module replacement while you edit the source.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the optimized static site into `dist/`. |
| `npm run preview` | Serve the production build locally for a final check. |
| `node --test` | Run the Node.js test files in `tests/`. |

Example production check:

```bash
npm run build
npm run preview
```

There is currently no dedicated `npm test` script in `package.json`; run the tests with `node --test`.

## Repository structure

```text
.
├── public/
│   ├── Rhutik-Bhoir.pdf       # Résumé served by the portfolio
│   └── *.webp                # Layered scene artwork and illustrations
├── src/
│   ├── main.jsx               # React application and page sections
│   ├── Architecture.jsx       # Architecture illustration components
│   ├── Courier.jsx            # Courier character and articulated SVG rig
│   ├── Districts.jsx          # District, education, map, and house scenes
│   ├── Scenery.jsx             # City scenery, train, posters, and props
│   ├── camera.js              # Journey stops, camera, and scene layout
│   ├── stride.js              # Character movement and stride planning
│   ├── projects.js             # Project data and case-study content
│   ├── orderDemo.js            # Local simulated order API and checks
│   ├── *.css                   # Scene, layout, typography, and responsive styles
│   └── *.svg                   # Additional vector illustrations
├── tests/
│   ├── orderDemo.test.js       # API demo behavior tests
│   └── stride.test.js          # Courier movement tests
├── FRONTEND.md                # Frontend implementation and art notes
├── index.html                 # HTML entry point and page metadata
├── package.json               # Dependencies and npm scripts
└── package-lock.json           # Locked dependency tree
```

## Updating the portfolio

The project is designed so that much of the portfolio content can be changed without rewriting the scene layout.

### Add, edit, or reorder projects

1. Open `src/projects.js`.
2. Add or edit an object in the exported `projects` array.
3. Set the `title`, `summary`, and `stack` values.
4. Update `problem`, `contribution`, `decision`, and `example` to describe the project clearly.
5. Edit the `technical` array to add or revise the case-study sections.
6. Update `flow` to describe the project's high-level architecture.
7. Set `code` to the repository URL when it can be shared. Use `restricted: true` when the repository should not be presented as publicly accessible.
8. Set `art` to a supported poster subject from `posterSubjects` in `src/Scenery.jsx`.
9. Save the file and check the cinema view at desktop and mobile widths.

The order of objects in `projects` controls their display order. The current interface presents the six projects in two sets of three.

### Update the résumé

Replace `public/Rhutik-Bhoir.pdf` with the latest résumé, keeping the same filename so the existing links continue to work. Check the résumé links in both the navigation and contact section after replacing it.

### Update skills and experience

The skills and work summary are currently defined near the top of `src/main.jsx`. The internship and education content is rendered in the relevant sections of that file and the scene components imported from `src/Districts.jsx`.

### Replace artwork

- Place image assets in `public/` and reference them using the existing asset naming pattern.
- Keep transparent padding tight when replacing character or scene sprites.
- Preserve the reference dimensions and alignment for layered portrait artwork.
- Check responsive positioning after changing any illustration.

The scene uses independent visual layers, so replacing one asset may affect alignment with neighboring elements. `FRONTEND.md` contains additional implementation notes about artwork, the courier, portrait layers, and layout review.

## Testing and quality checks

Run the test suite with:

```bash
node --test
```

The existing tests cover:

- **Order demo:** successful owner lookup, authentication and authorization failures, invalid identifiers, missing orders, and the five displayed example checks.
- **Courier movement:** foot placement across stride changes, movement in both directions, jumps, and lift transitions.

Before publishing, manually review:

- Wide desktop and narrow mobile layouts.
- Navigation links, direct section hashes, and browser back/forward behavior.
- Keyboard tab order and focus visibility.
- Opening and closing project case studies, including focus restoration.
- Forward and reverse scrolling through the city.
- Window resizing and scene alignment.
- Reduced-motion behavior.
- Readability and contrast at each stop.
- Email, GitHub, LinkedIn, and résumé links.

## Build and deployment

Create the production build:

```bash
npm run build
```

Vite writes the generated static site to `dist/`. The contents of this directory can be deployed to a static hosting provider that supports single-page application routing or serves the generated `index.html` entry point.

To verify the production output locally:

```bash
npm run preview
```

No backend service or environment variables are required by the portfolio frontend as currently implemented. The API lab is simulated in the browser. If a real backend is connected in the future, document its setup, environment variables, and deployment separately.

## Accessibility and motion

The portfolio includes keyboard-oriented navigation behavior, semantic section structure, focus handling for project dialogs, and a reduced-motion presentation. When changing animations or interactions, preserve these behaviors and test with a keyboard as well as a pointer. Avoid making essential information available only through animation.

## Further documentation

For additional implementation notes—especially the camera journey, scene artwork, courier rig, order demo, and visual review checklist—see [`FRONTEND.md`](FRONTEND.md).

## Contact

**Rhutik Bhoir**

- Email: [rhutikbhoir@gmail.com](mailto:rhutikbhoir@gmail.com)
- GitHub: [github.com/rhutik123](https://github.com/rhutik123)
- LinkedIn: [linkedin.com/in/rhutik-bhoir-b91442389](https://linkedin.com/in/rhutik-bhoir-b91442389)
- Résumé: [`public/Rhutik-Bhoir.pdf`](public/Rhutik-Bhoir.pdf)

## License

No open-source license is currently included in this repository. Unless a license is added, the source code and original artwork remain subject to their respective copyright holders; do not assume permission to reuse or redistribute them.

---

<div align="center">

**Thanks for exploring. Take the scenic route.**

</div>
