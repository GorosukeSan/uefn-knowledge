# Choosing among template islands and Feature Examples, and the flashing rules

> Summary: an index of what the Creative template islands and the UEFN Project Browser Feature Examples and Game Examples teach, plus the photosensitivity (flashing) rules on the official Game Examples page.
> Applies to: UEFN v44.10 | Confidence: Official docs

## Problem / Background
- If you do not know which template demonstrates what, you rebuild from scratch. Templates show mechanics and are not meant to be published as they are (similar islands get less exposure in Discover, see [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md)).

## Solution

### 1. Entry points
- **Creative**: Use Console at the golden rift → + Create New under Game Creation → the **Template Islands** tab of Select Type. Types such as zone wars, box fight and escape islands; some come with tutorials.
- **UEFN**: **Feature Examples** (features) and Game Examples (games) in the Project Browser. For starters with brand assets see [BrandIslands](BrandIslands.md).

### 2. Feature Examples
Intro to UEFN (asset museum), Animation (Animated Mesh device, Control Rig, Sequencer), Creative Playset, Day Sequence, Lighting, Scene Graph, Shadows of the Abbey (high-fidelity, memory-efficient environment), Talisman MetaHuman (MetaHuman import and Marvelous Designer clothing), User Interfaces, Verse Device (Verse Commander), VFX (Lava Cave), Modeling, Materials, Landscape, Greyboxing 101, Character, Cameras and NPCs.

### 3. Game Examples
| Example | What it teaches |
|---|---|
| Deserted Domination | Point control with the Capture Area device and Verse |
| Detonation / Elimination | Bomb planting and defusing / elimination matches, in Verse |
| Gunfight | 2V2 FPS: many small levels on one island, Outliner organization, Verse for join, late join and rejoin |
| My First Island | Basics of island building, playtesting and Verse |
| Parkour / Prop Hunt | Parkour / hiding with the Prop-O-Matic (standing still too long reveals you by heartbeat) |
| Speedway Race with Verse Persistence | Verse persistence with a leaderboard before the race and starting order |
| Stand Up | NPCs in front of an audience using Character, Chair and Input Trigger devices |
| Stronghold | AI NPCs defend a compound |
| Talisman: Environment | How to build a high-fidelity environment |
| Triad Infiltration | Asymmetric three-team fight over an objective |
| Village Starter | How to build your own game mode |
| Verse - Procedural Building | A building system written entirely in Verse ([ProceduralBuildingVoxelTemplate](ProceduralBuildingVoxelTemplate.md)) |

### 4. Photosensitivity (rule from the official documentation, checked 2026-12-17)
- No element may **flash more than 3 times per second** (up to 6 light/dark changes per second).
- Keep flashing areas small. The guideline is a total area of at most one quarter of a 10-degree field square (341×256 pixels on a 15 to 17 inch 1024×768 display viewed from 22 to 26 inches).
- Check flashing, strobing and pulsing parts with an online measuring tool.

## Anti-patterns
- Duplicating an example wholesale and publishing it with the same title and thumbnail (a similarity warning appears).
- Adding flashing effects (Niagara, lights, UI) without measuring their rate.

## Related
- Official documentation (checked 2026-12-17): [Template islands](https://dev.epicgames.com/documentation/fortnite/template-islands-in-fortnite-creative), [Feature Examples](https://dev.epicgames.com/documentation/fortnite/unreal-editor-for-fortnite-feature-examples), [Game Examples](https://dev.epicgames.com/documentation/fortnite/build-a-game-in-unreal-editor-for-fortnite)
