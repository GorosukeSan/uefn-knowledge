# A building system written only in Verse (design of the Procedural Building template)

> Summary: the structure of a Verse-only building system that edits a voxel grid and re-places meshes on each change: building with Shape Grammar (3D buildings) and Wave Function Collapse (flat parks), a workaround for referencing `creative_prop_asset`, and handling large arrays. A design reference for building something similar.
> Applies to: UEFN v44.10

## Problem / Background
- Fortnite's standard building uses floor, ceiling and wall presets, and you cannot change how pieces are assembled. The template (Feature Examples > Game Examples > **Verse - Procedural Building** in the Project Browser) builds with Verse only and lets you decide the mesh assembly.

## Solution

### 1. Two stages
- Stage 1: add and remove two voxel kinds, Building and Park, in a voxel grid (3D cells).
- Stage 2: whenever the grid changes, generate the needed meshes in the right places from the voxel information. The result depends only on the input, and only what is needed is removed and spawned.
- Each build area has a `build_zone` device (size in cells; its position is the origin), `build_system`, `spawner_device` and a `spawner_asset_references` device, and holds `voxel_grid`, `mesh_grid` and `wfc_system`. When a player enters the build_zone through a Volume device, `player_data` for input and voxel editing is created (these names are from the template).

### 2. Grid and input
- Voxel coordinates are `vector3i` (integer X, Y, Z). The grid is a one-dimensional array of option `voxel_cell` with a function converting 3D coordinates to the index. Adding kinds means extending the enum.
- `ray_caster` finds which voxel face (of six) was hit: it converts the camera position to grid-local coordinates, divides by the cell size and steps to the next cell while checking for solidity. Needed for highlighting and for the new voxel adjacent to that face.
- Every frame `SelectModeTick_Trace` handles editing and the cursor. Two **Input Trigger** devices (Fire and Aim) switch between placing and removing. Park voxels are "surface only": they do not block the ray and can only be placed on solid ones (add kinds in `CategoryIsSurfaceOnly`). Holding Fire places continuously on the plane. It checks that no player overlaps before placing.

### 3. Spawning props at runtime
- At the time of the template documentation, `creative_prop_asset` does not appear automatically in the Verse manifest. It is referenced by a **proxy object** (`piece_type` in `piece_type_dir`), connected through `@editable` properties of the `spawner_asset_references` device and a table from proxy to real asset. To add a mesh: create a `BuildingProp` → add a proxy → add a property to the device → update the table → rebuild and point the property at the real asset.

### 4. Two generation methods
- **Shape Grammar** (3D buildings): group same-kind voxels into large convex boxes; rules split boxes into smaller ones and hand them to the next rule. A rule is a Verse class derived from `vo_base` that overrides `Operate` to choose the next rule (`vo_pass` / `vo_fail`) by box size and so on. Build the rule tree in `setupRules` of a class derived from `rs_base` with the root as `VO_root`. Create rule sets in `InitRuleSets` and assign them to kinds with `SelectRuleSet`. Applying a different rule to the same voxels gives a different look.
- **Wave Function Collapse** (flat parks): define tiles and which may neighbor which. Label each edge (clockwise from +Y); only tiles with matching labels can be placed. Pick a position, choose one candidate at random, and propagate the effect to the candidates of other positions until the whole area is decided. `wfc_system` holds all tile states and `vo_wfc` reads them to emit meshes.
- Extending: for a new kind, add to the `build_category` enum, fix the `case` expressions, create a rule set derived from `rs_base` and add it to `SelectRuleSet`. To add park meshes: a prop, labels, a `wfc_mesh` definition and `Model.AddMesh`. `ClearRegion` and `AddRegion` also let you emit voxels procedurally, a starting point for random level generation.

### 5. Verse speed
- (This section follows the official documentation.) To return an array, building it with `for` is faster than appending one element at a time (each append copies the array, O(N²) in the worst case).
- Do not pass large arrays by value; put them in an object and call methods, or pass the object. Multidimensional arrays are slow because the first `[]` passes a copy to the next.
- According to the official documentation, `.Length` makes a copy, so tracking the length yourself can be faster for large arrays.
- Measure hot spots with `profile`.

## Anti-patterns
- Trying to reference `creative_prop_asset` without a proxy and a table.
- Passing large arrays by value every time, or returning them by appending elements.

## Related
- [Choosing among template islands and Feature Examples, and the flashing rules](FeatureExamplesAndTemplates.md)
- [creative_prop assets, SpawnProp and swapping appearance](CreativePropAssetsAndSpawn.md)
- [01_VerseLanguage/MutabilityAndContainers](../01_VerseLanguage/MutabilityAndContainers.md)
- Official documentation (as of 2026-12-17): [Procedural Building template](https://dev.epicgames.com/documentation/fortnite/procedural-building-template-in-unreal-editor-for-fortnite)
