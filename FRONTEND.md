# Rhutik’s rooftop portfolio

Run `npm install` and `npm run dev`. Use `npm run build` for the static dist folder.

## Camera and interaction

The page uses native vertical scrolling as a timeline. Each section owns a physical position in the same scene. The camera moves right from the hero past the introduction, dips to the workshop, rises to the cinema and descends to the station and street. Each stop has a reading interval. Short viewports can scroll through the full height of each scene. Hash navigation and keyboard focus move the camera to the corresponding stop. Reduced motion switches to a linear page.

| Stop | Content and action | Motion |
| --- | --- | --- |
| Rooftop | Name, backend focus, work link | Portrait breathes, courier balances on palm |
| Intro | Development interests | Courier hops along the parapet |
| Skills | APIs, data, tests, frontend, AI and workflow | Lamp and workshop props |
| Cinema | Three editable sample projects | Camera pushes toward the selected screen. Closing returns focus to its trigger |
| Station | Technosistem internship and contributions | Train and platform lights |
| Doorway | Email, GitHub, LinkedIn and résumé | Courier delivers the letter, porch light glows |

## Art and content

The sky, clouds, repeated skyline, train, architectural surfaces, portrait, courier, props and foreground foliage are independent layers. Transparent WebP files live in public. Keep transparent padding tight when replacing a sprite. The courier follows anchors measured in the rendered layout. Its poses use whole-sprite movement. The portrait is one illustrated layer.

Edit src/projects.js to replace sample copy, set sample to false, and supply optional demo and code URLs. The flow array supplies the architecture diagram. Replace public/Rhutik-Bhoir.pdf when updating the résumé. Before publishing, verify links, contact details and the final project descriptions.

## Review

Check wide and narrow layouts, tab order, direct links, browser back, reverse scrolling, resizing, the cinema dialog and reduced motion. Look for seams at the stairways and confirm that text stays readable at each stop.
