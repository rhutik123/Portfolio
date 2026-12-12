# Artwork and fonts

All 21 original files were moved byte-for-byte from public/assets into the subdirectories below. The [baseline inventory](PROJECT_AUDIT.md) records their original dimensions, alpha bounds and bytes. ART-DIRECTION.md describes the historical prototype. Use this guide for current paths.

| Directory below public/assets | Files and use |
| --- | --- |
| workstation | workstation.webp supplies the figure, CRT and bench via src/drawings.js masks. valley.webp also supplies the closing ridge. |
| character | technician.webp floats through the notebook and request landscape. Preserve repair.webp for the original Parts Bench pose. |
| notebook | splitter.webp, disk.webp and chip.webp illustrate the leaves. Splitter also floats near the hero. |
| instruments | cargo.webp, crt.webp, optic.webp, radio.webp and server.webp are retained original prints. |
| projects | forge.webp and sign.webp are illustrations. dataforge-relational.jpg, signavision-overview.jpg and sign-samples.png are detail images. |
| request | map.webp spans the 2:1 landscape. Hotspot coordinates use percentages of the full print. |
| printer | reader.webp anchors the left edge of the paper strip. |
| contact | closing.webp supplies the dish and seated character. |
| icons | mark.svg is the brand and favicon. |

Preserve aspect ratios, visible bounds, SVG viewBox and mask alignment. Recheck both compact and wide layouts after artwork changes. The archive reserves a 3:2 frame with contain sizing. Gallery dimensions come from the record. Essential fonts are local Fontsource imports in src/main.js. Hand annotations use the system fallback in src/tokens.css.

The projects folder is temporary public prototype content. Never copy private or draft uploads there. During integration import reviewed content into protected storage and remove controlled copies from the public build. Keep original artwork in a separate archive. Previously public copies cannot be recalled.
