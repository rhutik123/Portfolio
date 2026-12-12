# Artwork and fonts

All 21 original files are preserved byte for byte. Ten fixed assets ship from public/assets. Five project files live in backend/prototype and six unused prints in backend/prototype/originals. The [baseline inventory](PROJECT_AUDIT.md) records dimensions, alpha bounds and bytes. ART-DIRECTION.md describes the historical prototype.

| Directory below public/assets | Files and use |
| --- | --- |
| workstation | workstation.webp supplies the figure, CRT and bench via src/drawings.js masks. valley.webp also supplies the closing ridge. |
| character | technician.webp floats through the notebook and request landscape. |
| notebook | splitter.webp, disk.webp and chip.webp illustrate the leaves. Splitter also floats near the hero. |
| ../../backend/prototype/originals | cargo.webp, crt.webp, optic.webp, radio.webp, server.webp and repair.webp are retained original prints outside the public build. |
| ../../backend/prototype | forge.webp and sign.webp are illustrations. dataforge-relational.jpg, signavision-overview.jpg and sign-samples.png are detail images. |
| request | map.webp spans the 2:1 landscape. Hotspot coordinates use percentages of the full print. |
| printer | reader.webp anchors the left edge of the paper strip. |
| contact | closing.webp supplies the dish and seated character. |
| icons | mark.svg is the brand and favicon. |

Preserve aspect ratios, visible bounds, SVG viewBox and mask alignment. Recheck both compact and wide layouts after artwork changes. The archive reserves a 3:2 frame with contain sizing. Gallery dimensions come from the record. Essential fonts are local Fontsource imports in src/main.js. Hand annotations use the system fallback in src/tokens.css.

The original five project images and records.json are retained in backend/prototype for one-time draft import. They must never be served by a static web root. Only deploy dist/assets as public static files. Remove outdated static project copies when switching releases. Previously public Git copies cannot be made private retroactively.

New images enter private storage from the owner editor. Public JSON uses /media/{id} only for a current published use. For smaller displays the application offers 480px and 960px WebP variants when the source is wider. The private preview uses the same resizing logic after owner authorization. A short-lived internal thumbnail cache is consulted only after a fresh access check. Original filenames and storage keys are excluded from public JSON.
