# PCG and Scene Graph (PCG makes the visuals; logic lives on separate entities)

> Summary: How to combine PCG (procedural generation), added to UEFN in v43, with Scene Graph entities when mass-producing level visuals. The conclusion: "**PCG makes only the visuals. Do not attach logic (Verse components) to PCG output; put it on separate entities.**" Read this before building PCG graphs through MCP or the editor.
> Applies to: UEFN v44.10 (Spawn Static Mesh Entities in section 4; the rest of sections 1–5 is v43.00) | Confidence: Partially verified (publishing and performance are unverified; sections 6–7 are from the official documentation only)

## Problem / Background
- What PCG can create has different conditions for "actors" and "entities". Entities cannot be created from Fortnite's built-in meshes.
- PCG output is entirely deleted and rebuilt on every rebuild (Regenerate). Components and @editable values added by hand do not survive.
- PCG node coordinates are world-based by default, so output does not follow when you move the volume.

## Solution

### 1. PCG can create entities only from "meshes loaded into the project"
- "Add Static Mesh Entity" creates an entity + `transform_component` + mesh component directly under the level.
- In v44.10 this node was replaced by `Spawn Static Mesh Entities` (section 4). The observations below are of the old node on v43.00.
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
- **Spawn Static Mesh Entities (v44.10)**: a node that creates, for each selected instance, a child entity with a `transform_component` and the mesh's `mesh_component` (editor only, per the description). It replaces "Add Static Mesh Entities" of v44.00 and earlier (release notes). It does not appear in `ListNativeNodes` on v44.10, but it could be added from editor Python with `graph.add_node_of_type(unreal.PCGSpawnStaticMeshEntitiesSettings)` (Partially verified (v44.10 editor)). Whether the same limit (nothing created for built-in meshes) applies is unverified.

```python
# fragment (`graph` is an already loaded PCG graph; editor Python)
import unreal

graph.add_node_of_type(unreal.PCGSpawnStaticMeshEntitiesSettings)
```
- `PCGToolset.ListNativeNodes` returns node names in **the editor's display language**. In a Japanese editor they come back as Japanese names, and passing the English name (`Weight`) gives not found (partially verified, v43.00). Some translations are off (the Japanese name for Weight is a mistranslation of the Wait node). Do not hard-code node names in scripts; take them from `ListNativeNodes` each time.
- AssetToolset.FindAssets hardly returns any Fortnite StaticMesh. GetDependencies also cannot be used for Fortnite assets.

### 5. Publishing and performance
- Running the created PCG graphs through ValidateAssets gave 0 warnings and errors (partially verified, v43.00).
- Whether PCG, as an experimental feature, blocks publishing is unverified (publishing was not validated). Run a publishing validation once before using it on an island you will publish.
- The memory and performance impact of the output is unverified.

### 6. Packed Mesh (Add Packed Mesh Entities node) (Official docs)
- Puts thousands of static mesh instances into one entity (named `PackedMeshEntity`, with `transform_component` and `mesh_component`). Instances with the same mesh, material and settings form one batch, and each batch is one instanced draw. For large amounts of scenery that does not change during play: trees, rocks, props, grass.
- How: connect points to **Add Packed Mesh Entities** (Spawner category) in a PCG graph, choose a Mesh Selector and Generate. Simple picks randomly from the Meshes list; By Attribute picks by a point attribute. Generate rebuilds, Cleanup removes. It does not become its own asset and does not appear in the Content Browser.
- Usable meshes: only those that have a Verse class (meshes added to the project, built-in shapes of Scene Graph's mesh_component). Not Fortnite assets. Build Verse once right after importing to create the class. Meshes without a class are skipped with the warning `Invalid asset component class ...`.
- A custom material is drawn as the default material unless **Used with Instanced Static Meshes** is on in its Usage.
- In Verse, `Enable()` / `Disable()` / `Visible` / `Collidable` / `Queryable` / `CanAffectNavigation` apply to the whole thing (Disable removes both drawing and collision). Being one entity it loads as a whole and is not streamed by World Partition.
- Not possible (as of v44.10): selecting, moving, adding or deleting a single instance (change the graph and rebuild). Hit results point to the packed mesh entity, not the individual mesh. The packed mesh's own `EntityEnteredEvent` / `EntityExitedEvent` do not fire. Moving it rebuilds all batches, so do not move it at runtime. It can only be generated while editing, not by PCG running during play. One per node (one per partition if Is Partitioned is on in the PCG component).
- Collision: by default every mesh that has collision collides. Memory is used per instance, so turn Collidable and Queryable off for grass and flowers (these two only remove collision, they cannot add it). The effect on navigation is off by default. Collision remains even with Visible off.
- Known issues: if the packed mesh entity is the only entity in the level it is not saved; add another empty entity before saving. With the built-in sphere, cylinder or cone, level validation fails on a reference to `/Engine/EngineMaterials/DefaultMaterial`; use a cube or your own mesh.
- Source: https://dev.epicgames.com/documentation/fortnite/packed-meshes

### 7. Building PCG with an LLM (Official docs)
- At the start of a session, have the LLM read the PCG skill `Skill_PCGGraphGeneration` (skills are project assets; read them with `ListSkills` / `GetSkills` of `ToolsetRegistry.AgentSkillToolset`). The documentation says that without it the model misunderstands PCG concepts, overcomplicates, and misuses nodes and parameters.
- Other skills: `Skill_PCGShapeGrammarDefinition` (rule-based module sequences such as facades), `Skill_PCGMeshPartition` (writing to mesh terrain with PCG), `Skill_PCGInstancingOnMeshActor` (scattering detail over a mesh surface), `Skill_PCGBiomeCore` (creating a new biome), `Skill_PCGBiomeCoreRefinement` (checks when nothing is generated), `Skill_PCGAssetZoo` (laying assets out in a grid to view them), `Skill_InstantLevelOperations` (one-off bulk operations without a graph).
- Workflow: point it at the example graphs (`Epic > PCG > SampleContent` and `Epic > PCG > Primitives > Examples`), and duplicate and modify a close graph. Select the assets and actors to use before asking. Have it show the plan and node list before running, run in small steps and stop along the way.
- For heavy operations (large graphs, lots of data, broad asset searches) ask for one graph at a time and name the point attributes and ranges.
- Check attributes with Data View (`PCGToolset.GetNodeDataView` in the v44.00 list). It returns the last run's output of one node. The first call only enables inspection, so run the graph again before reading. Nodes that run several times, such as loops, are not supported.
- Source: https://dev.epicgames.com/documentation/fortnite/working-with-pcg-and-llms-using-uefn-mcp-for-fortnite

## Anti-patterns
- Attaching a Verse component by hand to a PCG output entity and putting game logic there (it disappears on Regenerate).
- Using "Add Static Mesh Entity" with a Fortnite built-in mesh and not noticing nothing was made (only a warning).
- Thinking something placed with "Spawn Actor" is an entity and trying to find it with a Scene Graph search.
- Leaving the coordinate space as World and expecting the output to move with the volume.
- Writing output IDs or names into settings or records.

## Related
- [02_SceneGraphDesign/LogicVisualSeparation](../02_SceneGraphDesign/LogicVisualSeparation.md) (the general principle of separating logic and visuals)
- [McpCapabilityMatrix](McpCapabilityMatrix.md) (quick reference of what PCG can do), [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- According to the official documentation as of v44.10, PCG has no Verse API and runs only in the editor (https://dev.epicgames.com/documentation/fortnite/procedural-content-generation-overview-for-uefn)
