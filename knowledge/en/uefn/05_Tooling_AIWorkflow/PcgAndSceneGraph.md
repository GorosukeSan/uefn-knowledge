# PCG and Scene Graph (PCG makes the visuals; logic lives on separate entities)

> Summary: How to combine PCG (procedural generation), added to UEFN in v43, with Scene Graph entities when mass-producing level visuals. The conclusion: "**PCG makes only the visuals. Do not attach logic (Verse components) to PCG output; put it on separate entities.**" Read this before building PCG graphs through MCP or the editor.
> Applies to: UEFN v43.00 | Confidence: Partially verified (v43.00; publishing and performance are unverified)

## Problem / Background
- What PCG can create has different conditions for "actors" and "entities". Entities cannot be created from Fortnite's built-in meshes.
- PCG output is entirely deleted and rebuilt on every rebuild (Regenerate). Components and @editable values added by hand do not survive.
- PCG node coordinates are world-based by default, so output does not follow when you move the volume.

## Solution

### 1. PCG can create entities only from "meshes loaded into the project"
- "Add Static Mesh Entity" creates an entity + `transform_component` + mesh component directly under the level.
- Only meshes loaded into the project work (those for which a `mesh_component` class is generated in the Assets digest).
- Specifying a mesh that ships with Fortnite gives the warning "no Verse class corresponds to the mesh" and **nothing is created** (it is not an error, so it is easy to miss).
- "Spawn Actor" can place Fortnite props (such as GrayBox) by specifying the class directly. But what is placed is an **actor**, not an entity (it is not found by Scene Graph searches and cannot take components).
- "Create Target Entity", which places a prefab (entity class), is unverified.

| What you want to place | Node | Result |
|---|---|---|
| Entity of a loaded mesh | Add Static Mesh Entity | An entity is created |
| Entity of a Fortnite built-in mesh | Add Static Mesh Entity | Only a warning; nothing is created |
| A Fortnite prop | Spawn Actor | An actor is created (not an entity) |
| A prefab (entity class) | Create Target Entity | Unverified |

### 2. Do not add anything by hand to the output
- In the editor you can attach your own Verse component to an entity PCG created with EntityToolset.AddComponent and write @editable values.
- But on Regenerate (re-running ExecuteGraphInstance), the entities are **all deleted and recreated with new IDs**, and neither the hand-attached components nor the @editable values survive.
- Therefore:
  - **Do not put logic on PCG output.** Put components that hold game decisions, state and events on separate entities unrelated to PCG (hand-placed, or created at runtime in Verse).
  - If you really need a component per output item, **attach it every time** with a PCG node (such as add component) so the result is the same after a rebuild.
  - Do not refer to the IDs or names of output entities from Verse, MCP settings or records (they change on rebuild).
- Whether Verse can find PCG-made entities at runtime with `FindDescendantComponents` or tags is unverified (the runtime part has not been checked).

### 3. Using Scene Graph entities as PCG input
- "Get Entity Data" (dataSource = All, PointPerEntity, your own component as componentClass) reads **only entities that have that component** as points. You can place props at the points (of 3, only the one with the component got one).
- Keep the direction "logic entity -> PCG": attach a marker component to the logic-side entity and let PCG read it and decorate. Do not do the reverse (attaching logic to PCG output).

### 4. Tool notes
- Coordinates of "Create Points" and "Create Point Grid" are world-based by default (coordinateSpace = World). Unless you set `LocalComponent`, the points do not move when you move the volume (the output piles up at the origin).
- Output does not go into the PCG volume's outliner folder (it appears at the root). Organise into folders after generation; you have to redo it after every rebuild.
- Deleting the PCG volume deletes its output too. Running ExecuteGraphInstance again deletes the previous output and rebuilds it.
- Graph parameters (Get Graph Parameter) can override node settings (example: switch a branch with a bool to produce fences and arches per edge).
- `PCGToolset.ListNativeNodes` returns node names in **the editor's display language**. In a Japanese editor they come back as Japanese names, and passing the English name (`Weight`) gives not found (partially verified, v43.00). Some translations are off (the Japanese name for Weight is a mistranslation of the Wait node). Do not hard-code node names in scripts; take them from `ListNativeNodes` each time.
- AssetToolset.FindAssets hardly returns any Fortnite StaticMesh. GetDependencies also cannot be used for Fortnite assets.

### 5. Publishing and performance
- Running the created PCG graphs through ValidateAssets gave 0 warnings and errors (partially verified, v43.00).
- Whether PCG, as an experimental feature, blocks publishing is unverified (publishing was not validated). Run a publishing validation once before using it on an island you will publish.
- The memory and performance impact of the output is unverified.

## Anti-patterns
- Attaching a Verse component by hand to a PCG output entity and putting game logic there (it disappears on Regenerate).
- Using "Add Static Mesh Entity" with a Fortnite built-in mesh and not noticing nothing was made (only a warning).
- Thinking something placed with "Spawn Actor" is an entity and trying to find it with a Scene Graph search.
- Leaving the coordinate space as World and expecting the output to move with the volume.
- Writing output IDs or names into settings or records.

## Related
- [02_SceneGraphDesign/LogicVisualSeparation](../02_SceneGraphDesign/LogicVisualSeparation.md) (the general principle of separating logic and visuals)
- [McpCapabilityMatrix](McpCapabilityMatrix.md) (quick reference of what PCG can do), [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
