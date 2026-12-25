# Island memory budget, profilers, streaming and draw calls

> Summary: the memory budget that decides publishability (300 MiB, computed from cooked data), when to use which tool for runtime memory and time (Memory Calculation, Memory Snapshot, Spatial Profiler, Timing Insights, Verse Insights), reducing with streaming, HLOD and fewer draw calls, and how far AI (MCP) can measure. Read first when an island is heavy or cannot be published.
> Applies to: UEFN v44.10

## Problem / Background
- There are two memory budgets and their numbers differ. The publish memory budget decides whether you can publish and is a different metric from real memory during play.
- Slowness comes from memory, frame time, Verse (server) or draw calls, and each needs a different tool.

## Solution

### 1. The two budgets
| Budget | What it measures | Where to see | Tool |
|---|---|---|---|
| Publish memory budget (300 MiB) | Value computed from cooked data; over it you cannot publish | Game Performance report and **Map Memory Budget** on the Editor tab of Spatial Profiler | Memory Calculation (per asset) |
| Runtime memory budget (per platform) | What the client has loaded during play | Memory Usage in the Game Performance report, Live in Spatial Profiler | Memory Snapshot |

- They roughly correlate but differ. Memory Snapshot values cannot judge the publish budget.
- The calculation reruns on every cook (session start, Push Changes, Refresh Session). It checks whether the island's base usage fits and does not measure runtime memory. The same version and Fortnite build give the same value every time, Scene Graph included. Shown in MiB.
- Every asset the island references counts. You may exceed it while building but cannot publish. Collaborators entering an over-budget island from a console may be dropped by device memory limits.
- Changes through Live Edit or the phone tool do not update cooked data. Press Push Changes or Refresh Session. Without a session, use Upload Private Version from Launch Memory Calculation in the Project menu.

### 2. Finding heavy assets with Memory Calculation
- Tools > Memory Calculation, or pick a memory metric on the Spatial Profiler Editor tab and Open Memory Calculation.
- Look at the breakdown bar per asset type and click a type to filter. Selecting an asset shows referencers, so follow them to the actor or device loading it.
- The Editor tab has **Map Memory Budget** (value per sample point; clicking opens Memory Calculation for that point) and **Map Memory by Type** (per type and cell).
- Procedure: Map Memory Budget → find heavy places and types in Map Memory by Type → see large items and referencers in Memory Calculation → reduce, replace or delete → Refresh Session.
- The MCP `ValkyrieFortniteToolset.MemoryCalculationToolset` can read computed results (it cannot start a calculation).

### 3. When over budget
- Make textures streamable (power-of-two size, generate mips). Textures with MipGenSettings No Mipmaps fail validation.
- Turn on streaming in World Partition. Keep Is Spatially Loaded on for actors (off means always loaded; landscape streaming proxies have large collision data).
- Spread content across the island (concentrated content never streams out).
- Reduce devices (expensive among actors; extra copies of the same device cost little). Check heavy items on disk in Project > Project Size.
- Lower LODs of custom assets. Reuse assets (for 100 trees, duplicate 5 kinds). Use HLOD only for things seen from far. Use data layers for separately shown setups.
- For custom mesh complexity lower Keep Triangle Percent in Nanite Settings of the mesh editor. Heed static mesh vertex warnings ([Editor launch parameters and migrating assets between UE and UEFN](EditorLaunchAndMigration.md)).

### 4. Memory Snapshot (runtime memory breakdown)
- Select Memory Usage in Spatial Profiler and Take Snapshot. Using Spatial Profiler and Memory Snapshot requires **Monitor Performance** on (default) in the Launch Session menu, set before the session starts.
- Works for locally launched PC clients and mobile clients; not for remote PC or console sessions.
- Shows estimated memory, impact share, reference count and relations of loaded assets, plus engine and process memory.
- Filters: persistent level only, Scene Graph only (entities and components; relations between them are not shown), hide outside the project / without referencing actor / without estimated memory (all three on by default), hide under 1 MiB or under 1% impact.
- Reference By shows referencers; Jump to Asset and Jump to Actor navigate.
- Asset changes do not apply immediately (Push Changes updates). When testing Verse or devices, restart the session first.

### 5. Spatial Profiler (metrics by location)
- A 2D heat map of positioned measurements. Tools > Profile > Spatial Profiler or Game Performance in the bottom toolbar. It updates live as you move around in a local session. Exceeding thresholds shows viewport warnings.
- Metrics: Actor Count, Scene Graph Entity, UObject Count, Unique Collision Mesh Count, Building / Loot Container / Pickup Count, Available Memory, Memory Usage, Texture Streaming Memory Usage, Draw Call Count, Primitive Count, Shaders Loaded Count, Frame Time, Game Update Time, GPU Time, Render Time, RHI Time (times in microseconds). Read Actor Count together with time metrics. A high Shaders Loaded Count signals many or complex materials.
- Thresholds are per profile (Desktop, Console, Mobile, Default). Cell aggregation defaults to median. The heat map is oriented like the client minimap, not the editor. Double-click to go to a spot.
- Loading Range and similar displays do not follow World Settings automatically; update them by hand.
- Captures can be saved and reloaded to compare before and after. Metric views lead to Take Snapshot or Start Capture (Timing Insights).

### 6. Timing Insights and Verse Insights
- Timing Insights records a running island and breaks it down per frame. Tools > Profile > Timing Insights. Opening it starts recording; closing stops. Choose client or server.
- One heavy frame: pick the tall bar in Frames → pick a wide event in Timing View and press Enter to narrow → sort Timers and Callees by Incl (`GarbageCollection` can be the cause).
- Sustained load: set Timers Mode to Game Frame, select several frames and look at C.Avg and I.Avg. Large Incl with small Excl means the callees; large Excl means that timer itself. Callers show who causes the cost.
- **Verse Insights**: Verse runs on the server, so choose **Server** before recording. Heavy server Verse does not drop frame rate but shows as delayed reactions, such as doors opening late.
- Start Verse Insights with the Use Verse VM launch option on (if there is no such item, it works without it, [Switching "Use Verse VM" and checking which VM ran](UseVerseVmOption.md)). Look at wide, low-in-the-stack events → Incl / Excl in Timers → Callees.
- When the end of a hot path is a built-in function, the caller calling it too often is usually at fault. Reduce work per call, or run a few times per second instead of every frame. Re-record under the same conditions.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Run a heavy check a few times a second, not every frame
interval_scan_component<public> := class<final_super>(component):
    @editable
    ScansPerSecond:float = 4.0

    var LastCount:int = 0

    OnSimulate<override>()<suspends>:void =
        Interval := 1.0 / Max(ScansPerSecond, 0.1)
        loop:
            Count := CountDescendants(Entity)
            # Do the follow-up only on change
            if (Count <> LastCount):
                set LastCount = Count
                Print("[interval_scan] descendants: {Count}")
            Sleep(Interval)

    CountDescendants(Root:entity)<transacts>:int =
        var Total:int = 0
        for (Child : Root.GetEntities()):
            set Total += 1 + CountDescendants(Child)
        Total
```

An example of calling less often. Counting descendants runs 4 times a second instead of every frame, and the follow-up happens only when the value changes. Record before and after under the same conditions.

### 7. Streaming and HLOD
- If the widest landscape axis exceeds 1 km or an actor is more than 1 km from the origin, you are asked to enable streaming. Check Enable Streaming in Window > World Settings. When on, only cells around the player count as current memory (with exceptions).
- HLOD merges distant actor clusters into one mesh built from each asset's lowest LOD. Custom assets without LODs are built from full resolution and are very heavy.

| Streaming | HLOD | Distant appearance | Memory |
|---|---|---|---|
| Off | unused | always loaded | highest |
| On | built | visible at low detail | medium |
| On | not built | disappears | lowest |

- Build: turn streaming on and Build > Build HLODs (later only changed areas). The generated actors are not loaded in the editor, so search them in the Outliner and pin them.
- Exclude from HLOD: interiors, underground, small actors, and large actors (for tall buildings and mountains turn off Is Spatially Loaded). Turn off Include Actor in HLODs (Include Component in HLODs).
- If something does not become HLOD in the distance, check that it is not attached to a parent and that no actor moved far away sits in a prefab hierarchy.
- Pushing back the loading range (World Partition Setup > Runtime Settings > Grids) reduces size.
- To lighten editor work on large islands, uncheck "Disable Loading in Editor" under World Partition in Editor Preferences, reopen the project, and load and unload regions from the minimap. Build > Build World Partition Editor Minimap makes the minimap sharper.
- Data layers split actors into layers that are loaded, activated and unloaded at runtime, also controllable from Sequencer's Data Layer track.
- For large static scenery built with Scene Graph and PCG, keep entity counts down with packed mesh ([PCG and Scene Graph](PcgAndSceneGraph.md)).

### 8. Draw calls
- Count: select Draw Call Count in Spatial Profiler and Record during play, not edit mode (varies greatly with platform and Nanite). Also shown in game via Runtime Performance Stats under Settings > Game UI.
- Reduce: (1) fewer material slots (ideally one per mesh; 10 meshes × 5 materials = 50). Identical meshes and materials batch automatically. (2) Merge meshes in external tools (each variation adds a mesh and memory). (3) Instanced Static Mesh (Foliage tool, Scatter tool). (4) Packed mesh in Scene Graph. (5) LOD and HLOD (to merge slots in higher LODs import custom LODs; auto generation keeps material count). (6) Nanite (one per material).

### 9. Letting AI (MCP) measure
- The AI uses Spatial Profiler, Timing Insights and Memory Snapshot, and re-measures after fixes. A play session must be running.
- Flow: describe the symptom → AI measures and reports the cause → have it explain the fix, then approve → fix → re-measure → check by playing.
- The AI's own work can freeze the editor and disturb measurements. Verify odd values by opening the tools yourself.
- The official documentation says AI cannot check the publish memory budget (300 MiB). The v44.00 MCP, however, has a toolset that reads computed results (it cannot start the calculation). Have a person check the publish budget in Map Memory Budget.

### 10. Testing and measuring on a mobile device
- Install the official Fortnite app, update it and sign in with the same Epic account as your work PC.
- Open ⋮ next to Launch Session, enable **Connect To Platform** in the session options, Launch Session, then start Fortnite on the device.
- With Monitor Performance on, playing on the device feeds Spatial Profiler live, and Timing Insights and Memory Snapshot work too.

### 11. Scene Graph load (lighter since v43.00, per the v43.00 release notes)
- Bulk-spawned entities are cheaper, the server spends no time on idle entities, and per-frame cost of moving entities is lower. Compilation and re-instancing on Push Changes are shorter.
- Islands using many material parameters or Verse objects from Verse use less client memory after re-uploading on 43.00 or later (a re-cook may be needed).
- Account for this when comparing with measurements from v42 or earlier.

## Anti-patterns
- Judging the publish budget from Memory Snapshot values.
- Changing only via Live Edit and waiting for Map Memory Budget to update.
- Growing an island without streaming, or turning off Is Spatially Loaded on every actor.
- Building HLOD from custom assets without LODs.
- Investigating server Verse delays by looking at client frame rate.
- Suspecting the built-in function at the end of a hot path (fix the caller).

## Related
- [What MCP can and cannot do](McpCapabilityMatrix.md), [PCG and Scene Graph](PcgAndSceneGraph.md), [Switching "Use Verse VM" and checking which VM ran](UseVerseVmOption.md), [Editor launch parameters and migrating assets between UE and UEFN](EditorLaunchAndMigration.md)
- Official documentation (as of 2026-12-17): [Memory management](https://dev.epicgames.com/documentation/fortnite/memory-management-in-unreal-editor-for-fortnite), [Memory Snapshot](https://dev.epicgames.com/documentation/fortnite/memory-snapshot-in-unreal-editor-for-fortnite), [Spatial Profiler](https://dev.epicgames.com/documentation/fortnite/spatial-profiler-in-unreal-editor-for-fortnite), [Streaming and HLODs](https://dev.epicgames.com/documentation/fortnite/streaming-and-hlods-in-unreal-editor-for-fortnite), [Verse Insights](https://dev.epicgames.com/documentation/fortnite/verse-insights-in-uefn), [Reducing draw calls](https://dev.epicgames.com/documentation/fortnite/reducing-draw-calls-in-fortnite)
