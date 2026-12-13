# Rhutik’s rooftop portfolio

Run `npm ci` and `npm run dev`. Run `node --test` for the API and courier tests. Use `npm run build` for the static dist folder.

## Camera and interaction

The page uses native vertical scrolling as a timeline. Each section owns a physical position in the same scene. The camera moves right from the hero past the introduction, dips to the workshop, rises to the cinema and descends to the station and street. Each stop has a reading interval. Short viewports can scroll through the full height of each scene. Hash navigation and keyboard focus move the camera to the corresponding stop. Reduced motion switches to a linear page.

| Stop | Content and action | Motion |
| --- | --- | --- |
| Rooftop | Name, backend focus, work link | Portrait breathes, courier balances on palm |
| Intro | Development interests | Courier hops along the parapet |
| Skills | APIs, data, tests, frontend, AI and workflow | Cable trolley and workshop props |
| API Demo | Simulated order request, five test cases | Server lights and request stages |
| Cinema | Six illustrated projects in two sets of three | More work switches sets. Each poster opens a case study and closing it returns focus to its trigger |
| Station | Technosistem internship and contributions | Train and platform lights |
| Education | Degree details | Train crosses the bridge |
| Doorway | Email, copy address, GitHub, LinkedIn and résumé | Courier hands off the letter and a paper plane flies away |

## Art and content

The sky, clouds, repeated skyline, train, architectural surfaces, portrait, courier, props and foreground foliage are independent layers. Transparent WebP files live in public. Keep transparent padding tight when replacing a sprite. The courier follows anchors measured in the rendered layout. The courier uses an articulated SVG rig. The stair geometry and foot placements share the tread calculations in src/stride.js. The portrait uses clipped copies of hero.webp with separate hair, shirt, palm and eyelid layers. Keep the seating ledge and blink overlay aligned with the portrait’s 553 × 606 reference frame. See src/journey.css for the responsive adjustments.

The order demo runs entirely in the browser. Edit src/orderDemo.js for its scenarios and tests/orderDemo.test.js for the corresponding expected results. The delivery animation is decorative. The email link opens a mail client.

Edit src/projects.js to reorder projects, update case studies and set repository links. The art key selects a drawing from posterSubjects in src/Scenery.jsx. The flow array supplies the architecture diagram. Set restricted to true for private repositories. Optional screenshots use an array of objects with src and alt fields. Replace public/Rhutik-Bhoir.pdf when updating the résumé. Before publishing, verify links, contact details and the final project descriptions.

## Review

Check wide and narrow layouts, tab order, direct links, browser back, reverse scrolling, resizing, the cinema dialog and reduced motion. Look for seams at the stairways and confirm that text stays readable at each stop.
