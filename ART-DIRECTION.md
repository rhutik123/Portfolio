# Behind the Interface

A cable leaves Rhutik’s floating workstation and becomes the thread of an open notebook, the edge of a parts turntable, the route across a mountain valley, and the lead into a project archive. At the end of the trip the developer sits on a satellite dish overlooking the valley at night.

The reference video’s change of scale informed the composition. The figure intersects the name at the opening, grows smaller as the visitor discovers the world, and comes to rest in the final frame. Paper, graphite, celadon and copper recur in the landscape, hardware and typography.

## Illustration layers

The approved workstation and floating technician remain in `public/assets/workstation.webp` and `public/assets/technician.webp`. Masks traced in `src/drawings.js` separate the seated figure and chair, CRT, and remaining bench pixels at render time. Their motion is deliberately small because the source contains only the visible surfaces of the objects. A foreground cable splitter, drifting cloud, keycap and background terrain have separate transforms.

The parts bench uses a separate kneeling repair pose. Nine individually cropped instrument illustrations give each technology a physical object. The atlas pairs a painted background with a separate traveller, selectable landmarks and a moving request. The archive presents the two projects as a punch-card machine and an optical analyser. Both are labelled as conceptual illustrations. The traffic-sign case study also includes the genuine sample sheet from the repository.

## Motion and control

Scroll updates are coalesced into a single frame callback and applied to the visible scenes. Idle loops pause offscreen. Desktop scrolling holds the map briefly and advances through the five request stops. Selecting a stop gives the visitor control until they leave the map. Small screens and reduced-motion mode use direct selection. Case studies use native modal dialogs with Escape dismissal and focus restoration.

## Asset production

Built-in image generation used the approved workstation as a visual reference for every new print. Production exports are local WebP files in `public/assets/`.

| Image or set | Generation direction |
| --- | --- |
| valley | Panoramic charcoal sky above sage circuitry cliffs, distant towers, low engraved clouds and a winding jade river. |
| reader, crt, server, disk, splitter, cargo, radio, chip, optic | Nine evenly spaced transparent engravings of distinct hardware. Separate exports retain each object’s contour and warm-ivory highlights. |
| repair | The approved technician kneels with a screwdriver facing an independently composited instrument. |
| map | An aerial valley containing a CRT building, suspension bridge, service building and circular disk archive. |
| forge | A mechanical data loom with brass rollers and a curling ribbon of punched records. |
| sign | A vermilion road sign caught in the articulated lenses of a vintage optical analyser. |
| closing | The same technician in headphones and a sage jacket sitting on a moonlit satellite dish. |
