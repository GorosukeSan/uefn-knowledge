# World Partition: streaming, Data Layers and HLOD defaults and traps in UE6

> Summary: World Partition streams a large world cell by cell. New maps in UE6 default to RuntimeHashSet; watch for the Data Layer asset type, dedicated servers loading everything, and references to spatially loaded actors.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
Saves one large world as one file per actor (OFPA), loads only the needed area in the editor and streams by grid cells at runtime. It is part of the engine, not a plugin.

| Element | Role |
|---|---|
| Runtime Hash | Cell partitioning at runtime. UE6 new maps default to `WorldPartitionRuntimeHashSet` |
| Streaming Source | What to load around (players or any component) |
| Data Layer | Switches groups of actors between Unloaded / Loaded / Activated |
| HLOD | Proxy meshes for the distance |
| Level Instance | Places another level as a part |

Using World Partition for new maps is false by default (changeable in Project Settings). Scene Graph entities use **a separate streaming** system and are not affected by Data Layers or HLOD.

## How to use it
### Choosing the grid
In World Settings, set the partition's `CellSize` and `LoadingRange` under Runtime Hash. New maps default to CellSize 12800, LoadingRange 25600, 2D. The Open World template uses 25200 / 76800, so the grid depends on how the map was made (`Checked in the editor`). You can add a finer partition for small props and route actors with `RuntimeGrid`.

`wp.Runtime.ToggleDrawRuntimeHash2D` in PIE shows cells and loading range. Generation errors appear in the Message Log under "Streaming Generation".

### Toggling areas from events
1. Create a Data Layer asset and check its Type is **Runtime**.
2. Add an instance to the world and assign actors. The initial state is Unloaded.
3. On the server call the Data Layer Manager's `SetDataLayerRuntimeState` (`Activated`, or `Loaded` to load only).
4. Wait for visibility with `IsStreamingCompleted`.

### Preloading a destination
Add `WorldPartitionStreamingSourceComponent` to an actor at the destination and enable it before switching. Move once `IsStreamingCompleted` is true, then disable it.

### HLOD and batch work
Create an HLOD Layer, set it as the default in World Settings, and build from the Build menu or Python `build_hlods`. Grid settings belong to the partition, not the HLOD Layer.

### Scripts and MCP
The MCP LevelToolset (Experimental, editor only) creates World Partition maps (`bWorldPartition=true`), finds actors including unloaded ones and reads Data Layers (`Checked in the editor` up to here); it can also load and unload actors and operate Level Instances (`Source-read`).

## How it works
Loading at runtime is per cell. **A dedicated server does not stream by default** (`wp.Runtime.EnableServerStreaming` = 0 loads everything). If you enable it, note that server-side AI and physics far from players disappear.

Actors that reference each other are grouped into the same cell. A manager actor referencing everything tends to create a huge cell (an inference).

### Changes from UE5
- The default Runtime Hash moved from the SpatialHash family to RuntimeHashSet.
- Old label-based Data Layers are deprecated; a Data Layer asset is required (5.8).
- HLOD grid settings are on the partition (5.7).
- `UDataLayerSubsystem` became `UDataLayerManager`.

## Pitfalls
- **A Data Layer asset of type Editor cannot be switched at runtime.** Creating it in the Content Browser gives Runtime, but creating it directly from code or MCP can give Editor (`Checked in the editor`).
- Assigned actors vanishing in PIE is because the initial state is Unloaded.
- Turning off `Is Spatially Loaded` keeps an actor always loaded; heavy use raises memory. Conversely, a spatially loaded rules actor disappears at a distance.
- Referencing a spatially loaded actor directly from an always-loaded actor, World Settings or the Level Blueprint is a generation error. Use soft references and wait for loading.
- `bBlockOnSlowStreaming` stalls the game thread when loading falls behind.
- A default (Embedded) Level Instance distributes its contents into the main cells, so it cannot be toggled as a unit. Use Standalone for that.
- Unloaded actors are not targets of search or bulk edits.
- OFPA file names are hashes, so take care not to miss commits (deleted files).

## Related
- [Landscape](Landscape.md)
- [Water](Water.md)
- [SmartObjects](SmartObjects.md)
- [Iris](Iris.md)
