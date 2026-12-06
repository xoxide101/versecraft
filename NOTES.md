# VerseCraft

A way to tell any story by letting people walk into it: fairy tales, books, board games, history, games from any year (text or not).
Runs in the browser on phones, tablets, computers and consoles. On GitHub from 2026-11-24 (save point); how the engine works: [docs/ENGINE.md](docs/ENGINE.md).

## The layers
| Layer | What it holds |
|---|---|
| **Craft Workbench** | The whole: the Craft apps make the materials (3DCraft models, ImageCraft textures and sprites, LogoCraft crests and signs, ClipArtCraft library, fonts, PressCraft books and maps, music later). |
| **StoryCraft** | The words: stories, storylines, characters, books, lore. |
| **TaleCraft** | The story made playable: quests, scenes, conversations, battles. |
| **RealmCraft** | A world: terrain, places, people with lives, time, weather, music, the look. |
| **VerseCraft** | Realms joined: worlds within worlds, shared servers, many players. |

Each layer needs the one before it; each is its own module with its own data format.

## What the engine must do
- **Views** that flow into each other: top-down, angled 2.5D, over the shoulder, first person, side-scrolling sections; rotate and zoom; talk zoom.
- **Realm basics:** a cast (players 1/2/4, important people, townsfolk; infants, children, adults, elderly; ageing), a calendar per world (hours per day, weeks, seasons 1/2/4/8/12, years), TerrainCraft (flat, slopes, cliffs, coasts, caves) and MapCraft (things placed, engine-made or custom).
- **Living worlds:** jobs and routines by time, weather and wind, birds and plants.
- **Systems you switch on:** gear (swords, shields, armour, magic) as data, gathering, Minecraft-like crafting and building, loot and collectables, growth, quests, economy (M.U.L.E.).
- **Battles:** in the world or cut away to a battle scene (Archon); real time or turns; Gauntlet dungeons (darkness, spawners, swarms, doors and keys); a pacing director against boredom.
- **Layers of scale:** what you do as one person decides what you command (RTS: town, colony, fleet; Armada later).
- **Players:** solo like the classics, 2 or 4 on one screen or online, later a server world.
- **Looks:** switchable drawing styles (painterly, ink and paper, watercolour, cut-out, sprites in 3D, hatching); hand-drawn maps.
- **Music:** real recordings in layers that follow place, time and tension (piano in town).
- **An editor** with a command layer, so people (and AI) build without code.

References (styles and ideas only): Ys (TurboGrafx-16 CD), Gauntlet 1/2/Dark Legacy, Sierra AGI/SCI, Ultima, Archon 1/2, M.U.L.E., Ori, Kena, The Last Campfire, Zelda, Xenoblade, Armada 1/2. Not liked: Pokémon's look.

## Start point
ArcadeEvo's town (see [docs/arcadeevo-map.md](docs/arcadeevo-map.md)): first match it side by side in RealmCraft, then grow.

## Detail rings (level of detail for everything, not just looks)
Around the player: **near** = full life every step and full animation; **mid** = thought about every 3rd step; **far** = every 8th, animated less.
Sized to the device (phone smaller, gaming PC bigger: `RC.quality`, or `?quality=low|high`), and shrunk while the frame rate is under 40.
Later the same rings decide drawing detail (simpler models, then stand-ins far away), sounds, which activities run in full or only as a summary
("the baker baked 40 loaves today"), and what a server keeps live when there are many players.

## RealmCraft (step 1, 2026-11-23)
Open `realmcraft/index.html` (works straight from the folder, no server). Keys: WASD move, Shift run, Space talk / use, Q E turn 90°, drag to turn,
wheel zoom, V view (close, Evo 2.5D, wide, whole map), R north, T +3 hours, G sky. `?realm=` picks the realm file.
| File | Job |
|---|---|
| `js/rc-core.js` | helpers, input, the loop (sim steps apart from drawing) |
| `js/rc-calendar.js` | the world's calendar: hours per day, week days, months, seasons, years |
| `js/rc-terrain.js` | TerrainCraft: painted ground letters + shaping steps (terraces, sea floor) → mesh, ground picture, water |
| `js/rc-map.js` | MapCraft: things on the land (8 building styles, trees, grass, piers, lamps, fountain, boats, shrubs, chests, gathering spots, stations) |
| `js/rc-cast.js` | the Cast: routines, jobs, reactions, going home at night, rain shelter; jointed bodies by age (infant to elder) with job props |
| `js/rc-view.js` | renderer, sky and sun by time of day, weather, ArcadeEvo's camera + side-on talk zoom, see-through buildings, lamp lights |
| `js/rc-play.js` | the sim: walking, bumping, talking, searching, chests, gathering, signs, weather and wind, detail rings |
| `js/rc-hud.js` | the HUD in HTML: card, minimap, view, clock, compass with wind, labels (nearest, no overlaps), prompt, dialogue |
| `data/wrenhaven.js` | the town as data (made by `tools/from_arcadeevo.py` from ArcadeEvo's town, names swapped; edit freely) |
| `lib/realm-libs.js` | three.js 0.186 in one plain script (`lib/build`: npm install, npm run build) |
Not yet: interiors, the land beyond the gate, crafting, combat, music, drawing styles, custom models, more players.

## Towns that grow (city-builder ideas)
From the owner's SimCity 3000 modding days and Citybound (Anselm's open-source city sim; AGPL-3.0, so ideas only, no code):
households with needs, plots that develop and change with land value, roads and services shaping growth, an economy of agents,
a simulation that scales (detail rings). Other open-source city builders: check each licence before borrowing code.

## Quality bar for art (2026-11-23)
The owner's reference: rich hand-made detail like a full RPG tileset (walls, fences, stairs, furniture, market goods, interiors)
and painted heroes, but in 3D and higher. Code-made models are the base; real quality comes from made models (GLB) dropped in by name:
from 3DCraft, from CC0 kits (ask before downloading), or commissioned. References are ideas only, never copied assets.

## Ground covers (2026-11-23)
`js/rc-covers.js`: 36 cover recipes (meadow, prairie, wheat, savanna, lawn, stylized, summer/autumn tall and wild, wildflowers, seed heads,
white and yellow flowers, tiny spinifex filler, reed marsh, pampas, elephant grass, rye and cornflowers, cotton bog, dune marram, spinifex,
frosted meadow, forest moss / ferns / floor / bracken, clover, broad leaf, kelp, corkscrew alien, crystal spires, blighted, burnt regrowth,
lavender, cel field, cozy pastel). A mask blends covers into each other, leaves bare ground, thickens near things. Wind rolls across in gusts
and bends stems by an angle (tall ones swing, tufts barely stir); rain weighs tips down. Labs: `lab/covers.html`, `lab/flora.html`, `lab/shrubs.html`.

## Open-source finds (licences checked)
MIT (code usable): ez-tree (procedural trees for three.js), anyCreature (text → rigged, animated GLB creatures, made for AI sessions),
SpatialTrees (C# quadtrees/octrees: the idea for detail rings and "what's near"). AGPL-3.0 (ideas only): Citybound, Kuso-Physics.

## Art direction (2026-11-23)
Photorealistic where we can. The paths lab is the gauge: real scanned materials (Poly Haven, CC0) with depth, gap shading and roughness. Everything new is judged against it.

## 2026-11-27: the Craft Hub
- launcher.json: this app's card in the Craft Hub (the launcher at /craft/: an expanding pie of every app, read from each folder's launcher.json)
- The Craft rail (the bar down the left) has the Craft Hub at the top, back to /craft/ from any page
- See every app: https://github.com/xoxide101

## 2026-12-06 — Forma props
- realmcraft/js/rc-forma.js: RC.Forma.make(name or code) → a solid three.js model from Forma-Pipe (the shared craft-forma.js engine). Six props: millstone, cart wheel, bell, mill cog, inn sign, water trough (all checked watertight).
- realmcraft/lab/forma.html: the workbench (all props on the ground, edit the code, Rebuild). Nothing in the town uses them yet: the user decides where they go.
