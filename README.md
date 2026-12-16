<div align="center">

# Rhutik Bhoir — Interactive Developer Portfolio

### A developer portfolio designed as an illustrated city you can explore.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node](https://img.shields.io/badge/Node.js-Compatible-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Status](https://img.shields.io/badge/Status-Active-success)](#)

[GitHub](https://github.com/rhutik123) · [LinkedIn](https://linkedin.com/in/rhutik-bhoir-b91442389) · [Résumé](public/Rhutik-Bhoir.pdf)

</div>

---

## Overview

This repository contains the source code for my personal developer portfolio. Instead of using a conventional page of stacked sections, the portfolio is presented as a small illustrated city. Visitors move through the city to discover my introduction, technical interests, an interactive API demonstration, selected projects, experience, education, and contact details.

The experience is built with **React 19, JavaScript, and Vite 8**. A custom scroll-driven camera coordinates the scene, while an animated courier character travels between locations. The visual environment is composed from individual image, SVG, and CSS layers.

The portfolio is also a frontend engineering project: it includes responsive layouts, keyboard-accessible interactions, reduced-motion support, project case studies, and automated tests for selected application logic.

## Explore the portfolio

| Area | Content |
| --- | --- |
| **Rooftop / Introduction** | Name, developer introduction, and primary navigation. |
| **About** | Background and development interests. |
| **Workshop / Skills** | Backend development, APIs, data, testing, and automation skills. |
| **API Lab** | Interactive browser-side order API simulation with example response checks. |
| **Cinema / Selected Work** | Illustrated project posters and detailed project case studies. |
| **Experience** | Internship experience and work at Technosistem Pvt. Ltd. |
| **Education** | Academic background. |
| **Contact** | Email, GitHub, LinkedIn, and résumé links. |

### Interaction highlights

- **Scroll-driven navigation:** vertical scrolling advances the camera through a wider illustrated environment.
- **Animated courier:** an articulated SVG character follows a route through the city, using walking, jumping, and lift movement.
- **City map:** a map-style overview helps visitors navigate between portfolio locations.
- **Project case studies:** project posters open detailed views containing the problem, contribution, engineering decisions, examples, and architecture flow.
- **Project pagination:** the cinema displays projects in groups of three and allows visitors to move between groups.
- **API demonstration:** a local simulation shows order lookup behavior and five example checks.
- **Atmosphere controls:** lighting, rain, and ambient interaction sounds can be adjusted in the experience.
- **Responsive and accessible interaction:** keyboard focus, Escape-to-close behavior, and reduced-motion handling are supported.

> **Important:** The API Lab is a frontend simulation. It does not connect to a deployed backend, create real orders, or persist order data.

## Featured projects

Project content is maintained in [`src/projects.js`](src/projects.js). The current source snapshot contains these six project case studies:

| Project | Overview | Technology shown |
| --- | --- | --- |
| **TestPilot** | API test automation with chained request collections, scheduled runs, and result inspection. | Django, HTTPX, Celery, Redis, HTMX |
| **CoreCraftr** | Hardware storefront and PC builder with component compatibility checks. | Django, PostgreSQL, Tailwind CSS, Pytest |
| **StudyBud** | Collaborative study rooms with posts, shared attachments, and polls. | Django, SQLite, Tailwind CSS, JavaScript |
| **HomePilot** | Shared household bills, payment tracking, document intake, and reminders. | Django, Django REST Framework, Celery, Redis |
| **InsightLab** | Dataset preparation, exploration, anomaly review, and forecasting. | Django, Pandas, scikit-learn |
| **SignaVision AI** | Traffic-sign classification with robustness checks and Grad-CAM explanations. | TensorFlow, Keras, OpenCV, Streamlit |

The project descriptions and technology labels are portfolio content, not a claim that every listed technology is part of this portfolio website's own runtime stack.

## Technology stack

### Application

- **React 19** — UI components and application state.
- **JavaScript (ES modules)** — application logic, camera calculations, movement planning, and browser interactions.
- **Vite 8** — development server and production bundler.
- **CSS** — scene composition, typography, responsive layout, transitions, and visual effects.
- **SVG** — vector illustrations and the articulated courier character.
- **WebP** — layered scene artwork and visual assets.

### Fonts

- [Anybody](https://fonts.google.com/specimen/Anybody) variable font.
- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) variable font.

### Testing

- Node.js built-in test runner (`node:test`).
- Node.js strict assertions (`node:assert/strict`).

## Architecture

The application is a client-side React experience. There is no separate backend service required to run the portfolio.

```mermaid
flowchart TD
    A[Browser: index.html] --> B[src/main.jsx]
    B --> C[React sections and UI]
    B --> D[src/camera.js]
    D --> E[Scene layout and camera position]
    D --> F[Courier route planning]
    F --> G[src/stride.js]
    C --> H[src/projects.js]
    C --> I[src/orderDemo.js]
    C --> J[Scene components and styles]
    J --> K[public WebP assets]
    J --> L[CSS and SVG assets]
```

### Main modules

| File | Responsibility |
| --- | --- |
| `src/main.jsx` | Main React application, page sections, navigation, and interactive UI. |
| `src/camera.js` | Journey stops, scene dimensions, scroll progress, camera positioning, and courier route coordination. |
| `src/stride.js` | Character movement planning, foot placement, stride transitions, jumps, and lift movement. |
| `src/projects.js` | Project summaries, technology labels, case-study content, architecture flow, and repository visibility. |
| `src/orderDemo.js` | Local simulated order lookup and example response-checking logic. |
| `src/Scenery.jsx` | City scenery, train, project poster artwork, and visual props. |
| `src/Courier.jsx` | Courier character and articulated SVG rig. |
| `src/Districts.jsx` | District scenes, map, education, and house-related components. |
| `src/Architecture.jsx` | Architecture diagram components used in project case studies. |
| `src/*.css` | Scene layout, typography, responsive rules, and visual styling. |
| `tests/` | Automated tests for the order simulation and courier movement logic. |

### Camera and courier movement

`src/camera.js` treats the page's vertical scroll position as progress through a larger city scene. It calculates the position of the camera and coordinates the courier's route between scene locations.

`src/stride.js` contains reusable movement-planning functions. It calculates character poses along a path and supports movement transitions used by the scene. The tests check foot placement, direction changes, jumps, and lift transitions.

### Project cinema

`src/projects.js` is the content source for the project cinema. The application reads the exported `projects` array to render posters and case studies. The `art` field selects an illustration supported by `posterSubjects` in `src/Scenery.jsx`; the `flow` field supplies the project's high-level architecture flow. The order of entries in the array controls their display order.

### API Lab

`src/orderDemo.js` implements an in-browser order lookup simulation. It returns sample responses for authentication, authorization, invalid identifiers, and missing orders. The test panel runs five expected checks. This module is intentionally local and is not an HTTP API server.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) with a version compatible with Vite 8.
- npm (included with Node.js).
- Git (only required if cloning the repository).

### 1. Clone the repository

```bash
git clone https://github.com/rhutik123/Portfolio.git
cd Portfolio
```

### 2. Install dependencies

```bash
npm ci
```

`npm ci` installs the dependency versions recorded in `package-lock.json`.

### 3. Run the development server

```bash
npm run dev
```

Open the local address printed by Vite in your terminal. The default address is usually:

```text
http://localhost:5173
```

Vite's development server provides hot module replacement while you edit the source files.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Generate the optimized production site in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `node --test` | Run the automated Node.js tests in `tests/`. |

There is no `npm test` script defined in the current `package.json`; use `node --test` to run the tests.

### Create a production build

```bash
npm run build
npm run preview
```

The generated `dist/` directory contains the static files that can be deployed to a static hosting provider.

## Testing

Run the automated tests with:

```bash
node --test
```

The current tests cover:

**Order simulation (`tests/orderDemo.test.js`)**
- Successful order lookup by the owner.
- Authentication and authorization failures.
- Invalid order identifiers.
- Missing orders.
- The five expected example checks shown in the API Lab.

**Courier movement (`tests/stride.test.js`)**
- Foot placement across stride changes in both directions.
- Alternating foot placement while walking across a surface.
- Jump crouching, foot tucking, and landing.
- Lift transitions between walking surfaces.

## Repository structure

```text
.
├── public/
│   ├── Rhutik-Bhoir.pdf       # Résumé linked from the portfolio
│   └── *.webp                # City, character, and scene artwork
├── src/
│   ├── main.jsx              # Main React application
│   ├── Architecture.jsx      # Project architecture visuals
│   ├── Courier.jsx           # Articulated courier character
│   ├── Districts.jsx         # District, map, education, and house scenes
│   ├── Scenery.jsx           # City scenery, train, posters, and props
│   ├── camera.js             # Scroll-driven camera and route logic
│   ├── stride.js             # Courier movement planning
│   ├── projects.js           # Project and case-study data
│   ├── orderDemo.js          # Local API demonstration logic
│   ├── *.css                 # Layout, scene, typography, and responsive styles
│   └── *.svg                 # Vector illustrations
├── tests/
│   ├── orderDemo.test.js     # API simulation tests
│   └── stride.test.js        # Courier movement tests
├── FRONTEND.md               # Additional frontend and art implementation notes
├── index.html                # HTML entry point and metadata
├── package.json              # Dependencies and scripts
└── package-lock.json         # Locked dependency tree
```

## Customizing the portfolio

### Add, edit, or reorder a project

1. Open `src/projects.js`.
2. Add a project object to the exported `projects` array, or edit an existing entry.
3. Update `title`, `summary`, and `stack`.
4. Describe the project using `problem`, `contribution`, `decision`, and `example`.
5. Add or revise the `technical` sections.
6. Set `flow` to the short sequence used by the architecture visual.
7. Set `code` to the repository URL when it can be shared. Use `restricted: true` for a repository that should not be presented as publicly accessible.
8. Set `art` to a supported poster subject defined in `src/Scenery.jsx`.
9. Run the site and verify the poster, case study, links, and responsive layout.

The project array controls display order. The current cinema component displays up to three projects at a time and uses pagination when more projects are available.

### Update résumé and profile details

- Replace `public/Rhutik-Bhoir.pdf` with the updated résumé, keeping the same filename so existing links continue to work.
- Review the introduction, skills, experience, education, and contact content in `src/main.jsx` and the related scene components.
- Verify email, GitHub, LinkedIn, and résumé links before publishing.

### Update artwork

- Add image assets to `public/` and reference them using the existing asset paths.
- Keep transparent padding consistent when replacing character or scene sprites.
- Preserve reference dimensions and alignment for layered portrait artwork.
- Check the scene at desktop and mobile widths after changing any illustration.

The city is composed of independent visual layers, so changing one image can affect alignment with adjacent elements. See [`FRONTEND.md`](FRONTEND.md) for additional camera, art, courier, and layout notes.

## Deployment

The project builds to a static `dist/` directory and does not require a backend server for the portfolio experience.

For a typical Vite deployment:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Install command | `npm install` or `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

Connect the Git repository to a static hosting platform, configure the build settings, and deploy. Subsequent pushes to the configured production branch can trigger new deployments, depending on the hosting provider's Git integration.

## Accessibility and responsive review

Before publishing changes, check:

- Wide desktop, tablet, and narrow mobile layouts.
- Navigation links, direct section hashes, and browser back/forward behavior.
- Keyboard tab order and visible focus states.
- Opening and closing project case studies, including focus restoration.
- Forward and reverse scrolling through the city.
- Window resizing and scene alignment.
- Reduced-motion behavior.
- Text readability and contrast at each location.

## Additional documentation

[`FRONTEND.md`](FRONTEND.md) contains focused notes about the camera journey, city composition, courier animation, artwork alignment, and review process.

## License

This repository is a personal portfolio project. Unless a separate license is added, the source code, design, illustrations, and other original assets are reserved by the author. Third-party libraries and fonts remain subject to their respective licenses.

---

<div align="center">

**Designed and built by Rhutik Bhoir**

</div>
