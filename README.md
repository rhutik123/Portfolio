<div align="center">
  <img src="public/hero.webp" width="220" alt="Rhutik holding the little orange courier that guides visitors through the city" />
  <h1>Rhutik Bhoir</h1>
  <p><strong>Django Developer · Python Full-Stack Developer</strong></p>
  <p>
    <a href="public/Rhutik-Bhoir.pdf">Résumé</a> ·
    <a href="https://corecraftr-frontend.vercel.app/">Try CoreCraftr</a> ·
    <a href="https://github.com/rhutik123">GitHub</a> ·
    <a href="https://linkedin.com/in/rhutik-bhoir-b91442389">LinkedIn</a> ·
    <a href="mailto:rhutikbhoir@gmail.com">Email</a>
  </p>
</div>

## A city you can scroll through

I built my portfolio as an illustrated city. Follow the orange courier down from the rooftop, try an order lookup in the server room, then take a seat at the cinema. Each poster opens a project case study.

**[Meet the courier](#meet-the-courier)** · **[Explore the projects](#project-cinema)** · **[Run the portfolio](#run-locally)** · **[See how it works](#how-the-city-works)**

## Meet the courier

Scroll slowly to walk with her, then scroll faster to see her run. Try stopping halfway down the stairs or turning back toward the rooftop.

| Try this | What happens |
| --- | --- |
| Start down from the rooftop | Once she jumps from my hand, she finishes the arc even if you stop scrolling. A small puff of dust marks the landing. |
| Speed up on a level path | She leans forward, lifts her knees and swings her arms more widely. A few dust puffs trail her boots. |
| Reverse direction | She turns around and leads with the opposite foot. On stairs, her supporting boot stays on its tread. |
| Pause for a few seconds | She plants both boots and cycles through six gestures, including a wave, a tap on her envelope, a curious head tilt, a stretch, a heart and a sleepy nod. |
| Click or tap her | She responds with a gesture. Keep tapping to see the hop. |

Use **City map** to skip to a destination, or try the lighting and rain controls to change the scene. With reduced motion enabled on your device, the portfolio switches to a linear layout.

## About me

I’m a Python and Django developer with three years of full-time experience building CRM features and automating work like billing, inventory updates and sales follow-ups. I work across REST APIs, PostgreSQL databases and React interfaces.

Two questions I’ve explored in recent projects are how to keep a balance accurate when two payments arrive together, and how to let someone check an AI-generated answer against the original document. [HomePilot](https://github.com/rhutik123/HomePilot) and [EstatePilot AI](https://github.com/rhutik123/Estatepilot-AI) show my approaches.

| Area | Tools and skills |
| --- | --- |
| Backend | Python, Django, Django REST Framework, Django ORM, Django Forms, authentication and role-based access |
| Data and background jobs | PostgreSQL, SQLite, transactions, row locking, Celery and Redis |
| Interfaces | React, TypeScript, JavaScript, HTMX, Tailwind CSS and Django templates |
| AI integration | Ollama, LangGraph, pgvector, OCR, embeddings, retrieval-augmented generation and tool calling |
| Testing and delivery | pytest, Django TestCase, HTTPX, Git, Docker and GitHub Actions |

## Experience

- **CRM & AI Automation Specialist · Bhavani Enterprises** — Three years full-time. I worked on CRM features across Django, Node.js and Vue, automated sales and billing workflows, and integrated WhatsApp messaging.
- **Junior Technology Developer Intern · Technosistem Pvt. Ltd.** — November 2025 to April 2026. I helped build backend features for invoices, recurring reports and delivery assignments.

## Project cinema

The cinema presents ten illustrated projects across four pages. **More work** takes you beyond the opening three. Select a poster to see the problem, a design decision, a worked example and technical details.

### 01 · [CoreCraftr](https://github.com/rhutik123/CoreCraftr) · [Open live demo ↗](https://corecraftr-frontend.vercel.app/)

**Django REST Framework · PostgreSQL · React · TypeScript**

A PC builder and hardware marketplace. The assistant helps buyers narrow down parts by budget and use case. Five read-only tools give it access to product information. Explicit rules check whether the components fit and flag missing specifications for review.

### 02 · [HomePilot](https://github.com/rhutik123/HomePilot)

**Django · Django REST Framework · PostgreSQL · Celery · Redis**

A shared household ledger for bills, payments and reminders. When two people pay the same bill, the payment service locks the bill row inside a transaction so each update uses the latest balance.

### 03 · [EstatePilot AI](https://github.com/rhutik123/Estatepilot-AI)

**FastAPI · Ollama · LangGraph · pgvector · React**

A multilingual sales assistant for real estate teams. It searches brochures for the selected property and cites the pages behind its answers. A team member reviews proposed CRM changes before the assistant can apply them.

### More on screen

| Project | Engineering focus |
| --- | --- |
| 04 · [PropNexus](https://github.com/rhutik123/PropNexus) | Scope staff access by property and site, and protect reservations from competing booking requests. |
| 05 · [TestPilot](https://github.com/rhutik123/TestPilot) | Import OpenAPI specifications, chain requests and schedule API checks with redacted execution logs. |
| 06 · [SignaVision AI](https://github.com/rhutik123/SignaVision-AI) | Classify 43 traffic sign categories and inspect which image regions influenced a prediction with Grad-CAM. |
| 07 · [DataForge](https://github.com/rhutik123/DataForge) | Generate repeatable relational datasets with deliberately missing values and broken foreign keys. |
| 08 · [InsightLab](https://github.com/rhutik123/InsightLab) | Compare forecasts on a later time period to keep future observations out of model training. |
| 09 · [RecallBox](https://github.com/rhutik123/RecallBox) | Explore links between notes as a graph and restore earlier revisions. |
| 10 · [StudyBud](https://github.com/rhutik123/StudyBud) | Manage study room membership, moderate discussions and share resources, voice messages and polls. |

## Run locally

The portfolio uses **React 19, Vite 8 and JavaScript**. It runs independently of the applications featured above. You only need Git, npm and a supported Node.js version (20.19+ on the 20.x line, or 22.12+).

```sh
git clone https://github.com/rhutik123/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. For an existing checkout, start with `npm ci` in the repository root.

| Command | Purpose |
| --- | --- |
| `node --test` | Run the order access and courier movement tests. |
| `npm run build` | Create the static site in `dist/`. |
| `npm run preview` | Serve the production build locally after building. |

To publish the site, serve the contents of `dist/` at the domain root. The artwork and résumé use root-relative URLs.

## How the city works

### Camera and movement

Vertical scrolling moves the camera through eight stops, from the rooftop to the contact doorway. The camera measures each destination from the rendered layout, so the route adapts to the screen size.

- [Camera](src/camera.js) smooths uneven scroll input and tracks the courier through stair switchbacks, the cable ride, the lift and the train journey.
- [Stride](src/stride.js) shares tread geometry with [the staircase artwork](src/Architecture.jsx). On long, fast runs it limits how far the visible step cycle can advance per frame. On stairs it uses the actual tread positions.
- [Courier](src/Courier.jsx) poses the SVG joints, smooths arm reversals and coordinates idle and tap gestures. Dust stays where a boot touched the ground as the camera moves away.
- [Scenery](src/pacific.css) groups sky and lighting updates in a separate layer to reduce style recalculation across the rest of the city.

### Order permissions demo

Try order 42 as its owner, then switch to another account. The owner sees “In transit” and the other account receives `403` without order data. The demo runs entirely in browser memory.

| Scenario | Expected response |
| --- | --- |
| Owner requests order 42 | `200 OK` |
| Guest requests order 42 | `401 Unauthorized` |
| Another account requests order 42 | `403 Forbidden` |
| Signed-in user requests order 0 | `400 Bad Request` |
| Signed-in user requests missing order 99 | `404 Not Found` |

## Checking movement

Run `node --test` for the order checks and [movement tests](tests/stride.test.js). These cover stair clearance, foot placement, weight transfer, jump completion, direction changes, running cadence and scroll smoothing at simulated 30, 60 and 120 Hz.

For a visual check, try the same route on a wide screen and a phone. Scroll quickly from Skills toward the API demo, reverse on the stairs, then stop on a landing. Check that the courier faces the direction of travel, her feet settle on the steps and the dust fades. Try the route again with reduced motion enabled.

## Updating the portfolio

| Change | Where to start |
| --- | --- |
| About, skills, experience and contact | [main.jsx](src/main.jsx) |
| Education, city map and API demo interface | [Districts.jsx](src/Districts.jsx) |
| Project order, copy, demo links and repository URLs | [projects.js](src/projects.js) |
| Illustrated posters | [ProjectArt.jsx](src/ProjectArt.jsx) |
| Camera route and courier movement | [camera.js](src/camera.js), [Courier.jsx](src/Courier.jsx) and [stride.js](src/stride.js) |
| Order rules and expected results | [orderDemo.js](src/orderDemo.js) and [orderDemo.test.js](tests/orderDemo.test.js) |
| Page title and sharing metadata | [index.html](index.html) |
| Résumé | Replace [Rhutik-Bhoir.pdf](public/Rhutik-Bhoir.pdf) using the same filename. |

To add a project, copy an entry in `projects.js` and match its `art` key to a drawing in `projectIllustrations`. The gallery calculates page sizes from the project count. Check the poster and expanded view on both a phone and a desktop before publishing.

---

© Rhutik Bhoir. All rights reserved for original code, artwork and design. Third-party libraries and fonts retain their respective licenses.
