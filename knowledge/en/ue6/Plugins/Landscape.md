# Landscape: edit layers, Nanite and Python control (UE6)

> Summary: In UE6 every Landscape uses edit layers. The new `LandscapeEditorSubsystem` manipulates edit layers from Python but cannot create a terrain (you get a `LandscapePlaceholder`). Set Nanite on the parent `Landscape` actor.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were run in the editor.

## What it does

Landscape is part of the engine itself and needs no plugin. These plugins are related.

| Plugin | Role | Status |
|---|---|---|
| Landscape Patch | Attach to a mesh or similar; the terrain follows when you move it | Released |
| Landmass | Terrain brushes (Water depends on it) | Lives in the Experimental folder |
| Virtual Heightfield Mesh | Draws detail far into the distance from RVT height; holds no terrain data | Experimental, disabled by default |
| Mesh Partition | Large-scale mesh terrain, a separate system from Landscape | Experimental |

## How to use it

### Edit layers

Non-edit-layer landscapes were deprecated in 5.7; every landscape has edit layers.

| Type | Hand-paintable | Notes |
|---|---|---|
| Normal layer | Yes | |
| Procedural | No | Output of brushes and patches |
| Splines | No | Only one per landscape |
| Patch | No | Drawn by Landscape Patch |

The layer limit is the project setting `MaxNumberOfLayers` (default 8). A ninth layer, or a second Splines layer, fails (Checked in the editor).

### Managing layers from Python

`LandscapeEditorSubsystem` is a script-facing API added in UE6 (Experimental, explicitly allowed to change without deprecation). Run the example on a map that has a landscape (Unverified as one script; each call was Checked in the editor).

```python
import unreal

ss = unreal.get_editor_subsystem(unreal.LandscapeEditorSubsystem)
land = ss.get_landscapes()[0]

name = ss.create_edit_layer(land, "Roads")      # added on top; returns the name
ss.rename_edit_layer(land, "Roads", "Paths")
ss.move_edit_layer(land, "Paths", 0)            # 0 is the bottom
ss.set_edit_layer_heightmap_alpha(land, "Paths", 0.5)  # range -1 to 1
ss.set_active_edit_layer(land, "Paths")

for layer in ss.get_edit_layer_names(land):     # bottom to top
    unreal.log(layer)
```

Failures raise `RuntimeError` with a readable reason (duplicate name, unknown name, changing alpha while locked, value out of range, and so on). It does not appear in the MCP tool list, so from MCP call it through a Python execution tool (Checked in the editor).

### Creating a terrain

Neither Python's `spawn_actor_from_class(unreal.Landscape, ...)` nor adding an actor over MCP creates a terrain: a `LandscapePlaceholder` appears and soon disappears (Checked in the editor). Create it with the Create button of the New Landscape panel in Landscape mode.

### Enabling Nanite

- The property `bEnableNanite` (`enable_nanite` in Python) is off by default.
- Setting it on a World Partition streaming proxy has no effect. Set it on the parent `Landscape` and all proxies follow (Checked in the editor).
- Turning it on does not build the Nanite mesh. Set CVar `landscape.Nanite.LiveRebuildOnModification` to 1, then toggle `enable_nanite` from False to True to start the build (about 70 seconds for 64 proxies). Set it back to 0 afterwards (Checked in the editor).

| CVar | Default | Meaning |
|---|---|---|
| `landscape.RenderNanite` | 1 | Render with Nanite |
| `landscape.Nanite.LiveRebuildOnModification` | 0 | Rebuild after every edit |
| `landscape.Nanite.MultithreadBuild` | 1 | Parallel build |
| `landscape.Nanite.UpdateLag` | 0.25 | Seconds from a change to the build |

If seams show, add a skirt with `bNaniteSkirtEnabled` and `NaniteSkirtDepth`.

### Landscape Patch

Attach a `ULandscapeCircleHeightPatch` (circular height) or `ULandscapeTexturePatch` (height and weights from textures) to an actor. Point it at a landscape and layer with `AssignToLandscape`, and order overlaps with `SetPriority`. The old Patch Manager (brush based) is gone.

## How it works

- Edit layer merging is consolidated into Batched Merge; the old Local / Global Merge CVars are deprecated. `landscape.ShowDirty` highlights what changed.
- List the targets in `RuntimeVirtualTextures` to write into RVT. `VirtualTextureRenderPassType` chooses whether the terrain also renders normally or only into the RVT.
- On World Partition maps the terrain is split into `ALandscapeStreamingProxy` actors, each in its own actor file.
- PCG reads the terrain. `Get Landscape Data` plus `Surface Sampler` places points on it (Checked in the editor). No PCG node that writes to the terrain was found on main as of 2026-11. By default a `UPCGComponent` regenerates when the terrain changes.

## Pitfalls

- Procedural, Splines and Patch layers cannot be painted; create a normal layer for painting.
- By default the Nanite representation is not rebuilt on every edit.
- `get_landscapes()` returns only parent `Landscape` actors, not streaming proxies.
- Carving terrain with Water needs a landscape with edit layers and a registered brush ([Water](Water.md)).
- Many things in the landscape headers were deprecated in 5.7; check deprecation warnings when porting old code.
- The public Verse API has no type for manipulating terrain (as of main, 2026-11).

## Related

- [Water](Water.md)
- [WorldPartition](WorldPartition.md)
