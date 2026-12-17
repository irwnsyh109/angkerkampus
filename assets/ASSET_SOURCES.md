# Angker Kampus — External 3D Asset Shortlist

This file tracks external models to complement the custom procedural props in `scripts/campus-props.js`.

## Preferred sources

1. **FreeGameUI — Classroom scene kits**  
   https://3d.freegameui.net/en/models/scene/classroom  
   Listed as CC0 and offers GLB downloads. Good candidates: student desk, student chair, school library shelf, school locker, mobile board, cleaning tools.

2. **FreeGameUI — School scene kits**  
   https://3d.freegameui.net/en/models/scene/school  
   Listed as CC0 and offers GLB downloads. Good candidates: office locker, school library shelf, lectern, lunch container, student chair and desk.

3. **Vinish.Dev — Free classroom models**  
   https://vinish.dev/free-3d-models/classroom  
   GLB/glTF/OBJ options; CC BY 4.0. Attribution is required. Good candidates: school desk, chair, old desk, teacher desk, blackboard, lockers, bookcase and notice board.

4. **Mint — School and classroom models**  
   https://mint.gg/free-3d-models/collection/school-and-classroom  
   Listed as CC0 with GLB downloads. Check each model's measured size, triangle count and embedded materials before choosing.

## Selected CC0 models for the next external-GLB integration pass

These are vetted candidate pages with a clearly stated CC0 licence. The live game does not hotlink them; the binary files still need to be downloaded, checked, optimized and committed locally before use.

- **School Desk (Mint)** — https://mint.gg/free-3d-models/school-desk  
  GLB, 1.6 MB, 19,862 triangles, 3 embedded PBR textures, CC0 1.0. Good first real asset for classroom dressing.
- **Rubble pile, mixed debris (Innerscene)** — https://www.innerscene.com/tools/library/3d-parts/rubble-pile-mixed-debris-49f597b5  
  GLB, 470 KB, textured materials, CC0. Use sparingly as a large environmental set piece; scale down substantially for corridor corners.
- **Cafeteria Table (Grab3D)** — https://grab3d.com/models/furniture/cafeteria-table/  
  GLB, 936 KB, 15,524 triangles, 2K textures, CC0 1.0. Candidate for cafeteria focal furniture.

## Import rules

- Prefer binary `.glb` with embedded materials and textures.
- Keep individual props reasonably lightweight; inspect triangle count and file size.
- Check each model's scale and orientation before placement.
- Record the exact model page and licence in this file before shipping.
- Do not hotlink third-party download URLs in the live game; store approved model files in this repository.
- External models are shortlisted, not yet copied into this repository. The first integrated prop set is generated procedurally in `scripts/campus-props.js`.

## Current integrated procedural set

- Information counter, notice board and waiting bench.
- Discussion table and chairs.
- Cafeteria tables, chairs, serving counter and bins.
- Library shelves, books, reading table and chairs.
- Corridor lockers, bench and bins.
- Three upper-floor classroom layouts with desks, chairs and chalkboards.
- Rubble, broken planks and conduit details.

All procedural props are generated in Three.js and participate in the game's raycast collision system, except explicitly decorative paper/cable details.
