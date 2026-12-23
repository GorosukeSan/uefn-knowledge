# PCG in UE6: main nodes, Scene Graph integration, MCP operation and pitfalls

> Summary: Basic PCG nodes for scattering on terrain and their default-value traps, entity generation through PCGEntityFrameworkInterop, and the MCP tool flow. Node names are given by display (localized) name, and entity nodes cannot be placed with AddNode.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read (items checked in the editor say so)

## What it does

PCG (Procedural Content Generation) generates content in a level from a node graph. The core `PCG` plugin is enabled by default. Extensions are separate plugins under `PCGInterops`, disabled by default.

| Plugin | Contents | State |
|---|---|---|
| `PCG` | Core | Enabled by default |
| `PCGEntityFrameworkInterop` | Scene Graph entities and Verse tags | Off, Beta |
| `PCGGeometryScriptInterop` | Dynamic Mesh, Mesh Sampler | Off, Beta |
| `PCGExternalDataInterop` | External data import | Off, Beta |
| `PCGPythonInterop` | Python nodes | Off, Beta |
| `PCGToolset` | Toolset for AI (MCP) | Off, Experimental |

The bundled AI guide says runtime generation is not supported in UEFN.

## How to use it

### Basic shape: scatter on the ground

```
Get Landscape Data → Surface Sampler → Transform Points → Static Mesh Spawner
```

### Common nodes

| Node | Main settings (defaults) | Notes |
|---|---|---|
| Surface Sampler | `PointsPerSquaredMeter` 0.1, `PointExtents` 50, `Looseness` 1 | Density cap, see "How it works" |
| Spline Sampler | On the line or inside; subdivision, distance or count | Can fill the inside of a closed spline |
| Create Points Grid | `CellSize` 100, coordinates are World | With World, moving the volume does not move the points |
| Density Filter | 0.5 to 1.0 | Thin out together with density noise |
| Self Pruning | Keeps the larger | Judged by overlap of point Bounds |
| Difference | | For "do not place on the road" |
| Transform Points | Rotation 0, scale 1, uniform scale | Randomness comes from the point Seed |
| Static Mesh Spawner | Single, weighted or by attribute | |
| Spawn Actor | Collapse / merge PCG only / no merging | Collapsed actors do not remain as actors |
| Subgraph / Loop / Branch | | Drive conditions from graph parameters |

To exclude steep slopes use Normal To Density → Density Filter; for patchiness use Spatial Noise or Attribute Noise. Without a landscape, connecting a World Ray Hit Query with no input to the `Surface` pin of Surface Sampler scatters points on a floor with collision (Checked in the editor).

### Building over MCP

`PCGEditor.PCGEditorSubsystem` in the core exposes graph creation, adding and connecting nodes, parameters, placing volumes, execution and inspecting intermediate data.

1. `CreateGraph`
2. `ListNativeNodes` → `GetNativeNodeSchema` to check names and pins
3. `AddNode` → `ConnectNodePins` (a conversion node is inserted when types differ)
4. `SetGraphParams` for override parameters
5. `SpawnGraphInstance` → `ExecuteGraphInstance` → wait, then `GetNodeDataView`

The `JsonParams` of `AddNode` is JSON keyed by property name.

```json
{"PointsPerSquaredMeter": 0.05}
```

### Generating entities

Enable `PCGEntityFrameworkInterop` (and `VerseTags`) and restart the editor (Checked in the editor).

| Node | What it does |
|---|---|
| Create Target Entity | Creates one entity under a parent (specified → execution target → level entity) |
| Add Static Mesh Entities | Creates an entity with a mesh component per point |
| Get Entity Data | Turns entities into PCG points or references; can filter by Verse tag or component type |

Add Static Mesh Entities works **only with meshes covered by Verse asset reflection**. Put the mesh in the Content of a plugin whose `.uplugin` sets `CanContainContent`, `CanContainVerse`, `EnableVerseAssetReflection` and `VersePath`, then build Verse (Checked in the editor; [ProjectSetup](../SceneGraph/ProjectSetup.md)). A mesh in `/Game` produces a warning and nothing is created.

## How it works

- Graphs run asynchronously with a frame budget: `pcg.FrameTime` (game, 5 ms), `pcg.EditorFrameTime` (editor, 15 ms).
- Results for the same inputs and settings are cached.
- The node Seed combined with the component Seed (default 42) determines the result. Many samplers derive point seeds from position, so moving the volume changes the result.
- A Surface Sampler cell is never smaller than twice `PointExtents`. With Extents 50 the cap is one point per square metre; reduce Extents for higher density.
- Generation triggers are on load, on demand and at runtime. According to the bundled guide, runtime generation is not supported in UEFN.
- Large worlds are split into cells with partitioning and hierarchical generation (Change Grid Size).
- Keep GPU-capable nodes next to each other to reduce transfers to and from the CPU.
- In 6.0 mesh selectors changed from UObjects to structs. Old instructions that write `MeshSelectorParameters` presumably fail (Unverified).
- No API to start PCG from Verse was found in this source.

## Pitfalls

- **The name for `AddNode` is the localized display name.** A Japanese editor uses Japanese names. Always use what `ListNativeNodes` returns.
- Extension nodes such as those in `PCGEntityFrameworkInterop` cannot be placed with `AddNode` (Checked in the editor). Python can place them (Checked in the editor).

```python
import unreal
graph = unreal.load_asset("/Game/PCG/PCG_Sample")
node, settings = graph.add_node_of_type(unreal.PCGAddVerseStaticMeshComponent)
```

- The `default` values from `GetNativeNodeSchema` may differ from the real ones (shown as 0 or false; Checked in the editor).
- `ExecuteGraphInstance` returns immediately; nothing advances unless the editor ticks.
- Regeneration deletes and recreates the generated ISMs, actors and entities. Manually added components and values are lost, and entity names (IDs) change (checked in the editor for entities).
- Put logic on separate entities, not on generated ones.
- The actual size of a `SpawnGraphInstance` volume is 200 cm × Scale: (25, 25, 10) is 50 m × 50 m × 20 m.
- If you paused with `SetGraphAutomaticRegenerationPaused`, resume even on failure.

## Related

- [Dataflow](Dataflow.md)
- [Scene Graph Overview](../SceneGraph/Overview.md)
- [uefn: PcgAndSceneGraph](../../uefn/05_Tooling_AIWorkflow/PcgAndSceneGraph.md)
