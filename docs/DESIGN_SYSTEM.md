# Public design system

The reference is the original workstation print. Carry its engraved strokes, crosshatching, muted light, paper grain and instrument details across the seven scenes. Cream belongs to pages and printed surfaces within a single dark environment. Preserve the original files, including the unused poses. No theme switch, custom cursor or public design settings.

## Token register

src/tokens.css defines shared values before the scene styles. Keep SVG coordinates and artwork-specific offsets local to the owning illustration. Reserve the workstation’s 3:2 ratio before the SVG mounts. The home shell preloads Barlow Condensed to limit heading shifts.

| Role | Value | Application |
| --- | --- | --- |
| --bg / --panel | #161a17 / #222920 | Environment and recessed surfaces |
| --forest / --paper | #243327 / #eee6cc | Forest field, paper ink and cream stock |
| --ink / --soft | #f0f0e5 / #bbc2b6 | Primary and secondary text on dark |
| --sage / --annotation | #b7edbe / #45604a | Action on dark and notes on paper |
| --rust / --copper | #923f29 / #f7a47e | Correction marks on paper and emphasis on dark |
| --line | #50594d | Decorative rules only |
| --cable-edge / --cable / --shine | #193a2d / #609b74 / #b0d496 | Existing material, with rib and shadow layers |
| --gauge | clamp(7px, .82vw, 14px) | One outer stroke across all scenes |
| --space-1 through --space-9 | 4, 8, 12, 16, 24, 32, 48, 64, 96px | Rhythm from inline marks to section spacing |
| --gutter / --section-gap | clamp(22px, 5vw, 88px) / clamp(48px, 7vw, 96px) | Shared side and vertical insets |
| --world / --content / --measure | 1640px / 1280px / 65ch | Centered scene, list and reading limits |
| --rule / --focus | 1px solid / 3px solid with 4px offset | Use sage on dark and rust on paper for focus |
| --radius-control / --radius-sheet | 4px / 8px | Restrained corners, no repeated floating cards |
| --shadow-sheet / --shadow-tool | 0 8px 24px #10191040 / 1px 3px 6px #10191055 | Physical depth |
| --z-ground, wire, art, copy, controls, nav | 0, 1, 2, 3, 4, 10 | Isolate each scene. Keep dialogs in the native top layer |
| --quick / --enter / --turn | 160ms / 320ms / 560ms | Hover, entrance, page turn with cubic-bezier(.22,.61,.36,1) |

Calculated foreground contrast on solid forest is 11.60 for ink, 7.29 for soft, 10.06 for sage and 6.70 for copper. On paper, forest is 10.66, annotation 5.56 and rust 5.67. Recheck actual textures, hover, focus and disabled states in the implementation. Keep text on a stable local field away from linework.

### Typography and layout

| Token | Face and weight | Size / line height |
| --- | --- | --- |
| --name | Barlow Condensed 800 | clamp(3rem, 11vw, 12rem) / .95 |
| --heading | Barlow Condensed 800 | clamp(2.5rem, 6vw, 6rem) / 1 |
| --entry | Barlow Condensed 800 | clamp(1.75rem, 3.5vw, 3.5rem) / 1.08 |
| --body | DM Sans 400 or 600 | clamp(1rem, .95rem + .25vw, 1.125rem) / 1.55 |
| --label | IBM Plex Mono 500 | .875rem / 1.45 |
| --note | Segoe Print, Bradley Hand, cursive | 1.125rem / 1.55, short margin annotations only |

Use existing local fonts for all essential copy. Review handwriting fallback on both machines before licensing or adding another font. Allow names and technology lists to wrap, including long unbroken text. Never horizontally scale type to fit.

Keep breakpoint definitions in one documented responsive block. Use compact through 760px, intermediate 761–1000px, wide above 1000px and cap the composition from 1600px. Add a small-screen adjustment through 390px only for space. Avoid pinning below 640px height or where content cannot fit. Use content height and test at 200% zoom.

## Scene specifications in reading order

1. **Introduction · #home** — Use “HELLO, I'M RHUTIK.” and “SOFTWARE DEVELOPER.” with the proposed line “I BUILD THE LOGIC AND EXPERIENCES BEHIND SOFTWARE.” Keep Python and JavaScript visible. Explore My Work links to #work and Explore My Skills to #toolkit. Wide layout reserves separate text and artwork columns. On narrow screens stack name, role, workstation and supporting actions. Position from measured bounds in [the audit](PROJECT_AUDIT.md), mapping the 1200×800 raster to the 1536×1024 SVG without stretching. Keep figure, chair and CRT clear of every glyph throughout motion. Retain masks, never invent hidden surfaces.
2. **Developer’s Notebook · #about** — A sketch and a reading leaf on wide screens, one complete page on compact screens. The Developer, How I Think and Beyond the Code each need approved copy. Use previous and next buttons with stable focus, announce page number and title, hide inactive pages from keyboard navigation. Turn from the spine without auto-advance. Show changes immediately with reduced motion.
3. **Technology Stack · #toolkit** — Stack category headings and ruled rows vertically. Lead with the large name, then description and optional contained art. Native disclosure for longer notes and escaped code. Never use proficiency meters or require hover to read. Keep a consistent route beside the list at all lengths.
4. **Project Archive · #work** — Each row is one real link containing custom illustration, name, technology names and short highlight only. Use a fixed 3:2 reserved art frame with contain sizing. Stack on phones. Use underline and focus outline, announce the new tab accessibly and use noopener. Detail pages reuse the frame, hierarchy and reading width. Skip empty sections. Provide a designed placeholder for failed media.
5. **Follow the Request · #interface** — Keep the industrial map and named buttons for Browser → Network → Backend → Database → Response. Show the selected explanation below the image. Use a matching accessible list if targets collide. Manual selection overrides scrolling until exit. No live metrics.
6. **How I Build · #approach** — Feed paper past the reader through Understand, Plan, Build and Test and refine. Use four equal progress intervals with direct controls. Keep the full sequence readable in document order without scrolling effects.
7. **Closing · #contact** — Retain the moonlit dish, invitation and return link. Publish only confirmed email, GitHub and LinkedIn. Omit CV until an actual document is supplied.

Use one skip link, a single h1, section h2s and entry h3s. Preserve existing anchors, align navigation with reading order, indicate the current location and keep focus clear of the header. Compact menu uses an expanded state, Escape and focus restoration. Aim for 44px touch targets. Every interactive state must work by keyboard.

## Cable and movement

Use shared seam coordinates for adjacent scenes in src/cable.js. The fractions of full scene width below preserve the original entry and exit near the workstation and dish. Check endpoints after changing anchors.

| Join | Wide | Compact |
| --- | ---: | ---: |
| Home → notebook | .64 | .95 |
| Notebook → stack | .72 | .93 |
| Stack → archive | .947 | .976 |
| Archive → map | .86 | .96 |
| Map → printer | .025 | .025 |
| Printer → dish | .76 | .92 |

Each join has the same x and vertical tangent on both sides. Keep the archive run in the margin with no per-row loops. Reserve a gutter independent of item count. Recalculate layout after fonts, image decoding, resize and content changes, batching reads before writes. Check sticky printer transitions in both directions. Use decorative SVG with pointer events disabled. Signal follows scroll. Pause and reduced motion disable decorative travel, parallax, pinned progress and smooth scrolling while retaining all controls. Dispose observers, frame callbacks and listeners on remount.

The [WAI carousel guidance](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) informs manual page controls. Compare [Motion scroll](https://motion.dev/docs/scroll) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) only if measured problems remain with the existing frame loop. No new motion dependency is planned.

The private editor uses straightforward forms, lists and status feedback. Only the preview surface renders these public visual rules.

## Stage 6 motion and scene review

- Keep the SVG workstation registered to the source raster. The boy and chair share a mask. The CRT, cloud, terrain, dial marks, keycap and splitter have separate motion. Moving the whole print would disconnect the socket.
- The notebook in src/notebook.js rotates a temporary two-sided sheet around a centered spine. Compact mode turns the reading leaf only. The copy is inert and hidden from assistive technology. When the viewport changes mode or motion is paused, remove the temporary leaf immediately. See [MDN on backface visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backface-visibility).
- Keep the project registration marks fixed to the frame and the hover offset on the image. Use identical link focus treatment. Never change frame geometry based on record count. The vertical skills list uses native details and exposes open notes visually.
- The map stays in normal document flow. The rider follows cached segment lengths. Selecting a stage keeps it selected until exit and reveals its explanation when below the fold. Announce deliberate selections only.
- The press uses the existing animation frame loop. Its stage stays in view for 145 small viewport height units of additional travel only when at least 640px tall and the complete layout fits. Each quarter has a reading stop. Start and end easing between steps advances the perforated strip and rotates the rollers together. Reverse scrolling feeds backward. Manual steps take priority until the section leaves view. Short screens, pause and reduced motion use direct selection without pinning.
- The night scene keeps the dish fixed to its socket. Only the sky layers respond to scroll. The cable takes the outside edge past the mobile printer and moon.

The existing Web Animations API, CSS transforms, SVG and shared frame loop cover these interactions. No animation library was installed.


## Refinement details

The hero uses a full-width background and shared stage width for the valley, shade and illustrated grid. A pair of gradients softens the landscape edges. Portrait tablets through 900px use the stacked hero and carry the cable down the right edge. The other compact layouts start at 760px. Check the 1902×868 and 1920×1080 views separately.

The title and figure reveal through clipping. Pointer response moves peripheral layers while the raster socket stays anchored. Short highlight passes on visible cables complement the scroll signal. Foreground sections reveal their heading or print along a diagonal edge. Notebook shadows follow the turning leaf, and manual map selection reveals a short explanation. Reduced motion and the pause control stop the scene effects. The night scene uses charcoal, forest and warm horizon tones.

The editor uses cream work surfaces and a dark forest masthead. It shares local typefaces with the public site. Project details use one article with a single heading, contained print, ruled story rows, screenshots and links. At compact widths the label and body stack.
