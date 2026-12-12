# Prototype audit · 12 December 2026

This document records the original prototype at ba1e7bf. For the integrated site see [current architecture](ARCHITECTURE_PLAN.md) and [current artwork paths](ASSET_GUIDE.md). Stage 8 compared all 21 original artwork blobs against the Git index and found 21 matches.

## Recoverable baseline

The workspace root belongs to rhutik123/portfolio-proto-1 at aedae55 with 19 pre-existing unstaged deletions. They were left untouched. Portfolio is an independent nested clone. The parent sees an untracked Portfolio/ directory. Never stage it from the parent. Use the child as the project root or clone separately on the second computer.

Origin for fetch and push is https://github.com/rhutik123/Portfolio.git. Clean main matched origin/main at ba1e7bfb161e844dd7a0d6c19676431bd472479c. History in descending order is ba1e7bf and 2fec47d (prototype 2), then aa90565 (prototype 1). Only main existed, with no tags. Local codex/production-portfolio starts at this baseline. Inspect the baseline with `git show ba1e7bf`. No history changes, remote writes or deployment.

## Source and runtime

Vanilla ES modules and HTML, Vite 8.4.2, npm lockfile v3. The lockfile still names new-folder-(2) while package.json names rhutik-bhoir-portfolio. npm ci succeeds. Leave metadata reconciliation for a reviewed dependency change. Local Latin Fontsource packages supply Barlow Condensed 800 and DM Sans 400/600 (5.3.1), IBM Plex Mono 500 (5.3.2). No framework, router, animation library, server application, database, environment template, CI or deployment manifest. Only dev, build and preview scripts.

index.html supplies metadata, navigation and hero. main.js mounts chapters, observes visible scenes and coalesces scroll work with requestAnimationFrame. chapters.js combines templates and event handlers. content.js and examples.js hold static copy and examples. drawings.js handles masked layers. cable.js measures scene anchors and draws SVG. style.css, chapters.css, refinement.css and skills.css overlap across breakpoints including 760 and 1000px. Partial colour variables exist. Consolidate values and cascade before expanding scene rules.

## Scene decisions

| Area | Evidence and action after approval |
| --- | --- |
| Introduction | Desktop 1440 screenshot shows workstation covering the lower part of BHOIR. ART-DIRECTION.md previously invited intersection. Preserve the layered boy, chair, CRT and bench. Reserve clearance through motion using visible bounds. Replace backend-only metadata, role and copy with approved Software Developer positioning, emphasize Python and JavaScript and change About me to Explore My Skills. |
| Notebook | Preserve cream spread, technician, sketches and live pager. Existing Backend, Data and Learning topics need approved replacement copy, a physical turn and a single readable mobile page. At 390 the left leaf is mostly obscured. |
| Technology | Preserve instrument assets and examples. Replace the horizontal index and three-visible-object turntable with vertical groups. Nine positional entries couple icons, examples and project references. Use stable identities and remove proficiency labels. |
| Archive | Currently fifth, two staggered DataForge and SignaVision AI buttons with modal cases. Move to fourth, retain illustrations and screenshots. Replace index-specific screenshots, case branches and positional links with ordered entries and real new-tab detail links. Existing claims require review. |
| Follow the Request | Currently fourth. Move intact to fifth. Preserve five annotated map stops, selectable controls and scroll progression. Recheck manual selection, keyboard and cable joins after moving. |
| How I Build | Preserve reader.webp and perforated strip. Four pager steps update feed state manually. Add scroll feed and direct accessible fallback with agreed wording. |
| Closing | Preserve moon, dish, night scene and back link. Only GitHub appears. Verify contact details before release. No invented email, LinkedIn or CV. |
| Cable | Preserve ResizeObserver and per-scene SVG paths. Compact geometry switches at 760px. Recalculate joins after scene reorder, content resizing and image loads. Nonzero path lengths alone cannot prove continuity. |
| Navigation and motion | Preserve skip link, focus styles, native dialog behavior, motion preference and pause control. Four header anchors lack active-section indication. Review target sizes, contrast, focus order and mobile navigation. Check sticky map and timing on ordinary devices. |

## Artwork inventory

All 21 files under public/assets decoded in Edge. Bounds are inclusive left, top, right, bottom in pixels with alpha at least 16/255. The SVG row describes browser rasterization. Bounds measure visible pixels, not semantic object outlines. Workstation has 105px left and 31px right padding. Keep its 1536×1024 mask coordinates proportional to the 1200×800 raster. The 370px server and disk prints differ substantially in visible width. Avoid positioning by canvas alone.

File | Canvas | Bounds | Bytes
--- | --- | --- | ---:
cargo.webp | 370x370 | 16,12,352,341 | 33846
chip.webp | 370x370 | 46,16,313,328 | 31246
closing.webp | 950x475 | 5,4,898,468 | 135504
crt.webp | 370x370 | 24,31,343,344 | 29790
dataforge-relational.jpg | 1240x850 | 0,0,1239,849 | 99480
disk.webp | 370x370 | 14,14,355,369 | 35412
forge.webp | 880x587 | 9,4,865,582 | 246972
map.webp | 1600x800 | 0,0,1599,799 | 576980
mark.svg | 150x150 | 0,0,149,149 | 218
optic.webp | 370x370 | 11,11,355,354 | 36552
radio.webp | 370x370 | 29,0,340,353 | 38670
reader.webp | 370x370 | 27,16,342,345 | 36396
repair.webp | 550x367 | 60,3,459,364 | 31850
server.webp | 370x370 | 74,14,299,345 | 27220
sign-samples.png | 2100x2100 | 0,0,2099,2099 | 386763
sign.webp | 880x587 | 49,5,837,584 | 154470
signavision-overview.jpg | 1440x900 | 0,0,1439,899 | 121371
splitter.webp | 370x370 | 19,25,323,328 | 26764
technician.webp | 570x380 | 11,5,564,375 | 45878
valley.webp | 1800x600 | 0,0,1799,599 | 148642
workstation.webp | 1200x800 | 105,0,1168,796 | 262568

Map is the largest file. Reserve dimensions for lazy images, measure layout shifts and network cost before converting assets. Five offscreen turntable images remained unloaded during the scroll sample but decoded independently. Preserve originals and verify all selectors later.
