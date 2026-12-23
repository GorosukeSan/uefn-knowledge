# Modeling Mode / Geometry Script: build meshes in the editor and from scripts

> Summary: In UE6 Geometry Script is production ready while Modeling Mode and its tools are Beta; both were usable in a plain editor. Python can build a DynamicMesh and turn it into a Static Mesh. The MCP GeometryToolset only has six shape-appending functions.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
| Layer | Contents |
|---|---|
| Mesh data | `UDynamicMesh`, `UDynamicMeshComponent`, `DynamicMeshActor` (part of the engine, always available) |
| On-screen tools | Modeling Mode (about 100: add shapes, PolyEdit, booleans, remesh, sculpt, UV, bake, LOD and more) |
| Scripting | Geometry Script (Blueprint and Python) |

A skeletal mesh editing plugin that is enabled by default pulls them in, so Modeling Mode and Geometry Script worked in a project with nothing added.

## How to use it
### Build a mesh from Python and make a Static Mesh
(`Checked in the editor`, as are the MCP section and the notes on origin and Nanite.)

```python
import unreal

Primitives = unreal.GeometryScript_Primitives
mesh = unreal.DynamicMesh()
options = unreal.GeometryScriptPrimitiveOptions()
origin = unreal.Transform()

# Box and cylinder have their origin at the base; start the cutting cylinder a bit lower
Primitives.append_box(mesh, options, origin, 200, 200, 100)
tool = unreal.DynamicMesh()
Primitives.append_cylinder(tool, options, unreal.Transform(location=[0, 0, -50]), 50, 300)
unreal.GeometryScript_MeshBooleans.apply_mesh_boolean(
    mesh, origin, tool, origin,
    unreal.GeometryScriptBooleanOperation.SUBTRACT,
    unreal.GeometryScriptMeshBooleanOptions())

unreal.GeometryScript_Normals.recompute_normals(mesh, unreal.GeometryScriptCalculateNormalsOptions())

# Make an asset (editor only). Returns a tuple; saving is a separate step
path = "/Game/Modeling/SM_Drilled"
asset, outcome = unreal.GeometryScript_NewAssetUtils.create_new_static_mesh_asset_from_mesh(
    mesh, path, unreal.GeometryScriptCreateNewStaticMeshAssetOptions())
unreal.EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)
```

- To place it directly in the level, spawn a `DynamicMeshActor` and append to its `get_dynamic_mesh_component().get_dynamic_mesh()`. Saving the level keeps the mesh.
- For reusable temporary meshes use `DynamicMeshPool`'s `request_mesh` / `return_all_meshes`.
- For an actor that rebuilds whenever parameters change, make a Blueprint derived from `GeneratedDynamicMeshActor` (editor only, `Source-read`).
- The default strength of `apply_perlin_noise_to_mesh2` is weak (it moves only a few units). Change `base_layer`.

### What Modeling Mode produces
By default generated assets go to an automatic folder (`_GENERATED`) and are **not auto saved**. Change location and type in the editor settings. The tools are interactive and cannot be driven from Python; use Geometry Script in scripts.

### MCP GeometryToolset
Experimental but enabled by default. It appends box, cylinder, sphere, cone, torus and disc to a `DynamicMeshComponent`.
- The toolset name is `geometry_toolset.geometry_ops.GeometryTools`. `component` and `transform` are required.
- Negative sizes are rejected.
- The plugin description also mentions spawning and booleans, but only the six append functions exist. For the rest, call Geometry Script from a Python execution tool.

## How it works
Geometry Script functions take a `UDynamicMesh` and return the same mesh, so operations chain. In C++ read with `ProcessMesh` and write with `EditMesh` or `SetMesh`.

UE6 changes (`Source-read`):
- Attached attributes of a DynamicMesh are now looked up by a name-and-scope key. The old function always returns empty (use `GetAllAttachedAttributes()`).
- Mesh selection in the tools was rebuilt on GPU picking, and CPU raycast selection was removed. Custom tools using the old functions get warnings.

## Pitfalls
- The origin of `append_box` / `append_cylinder` is the base, so boolean placement is easy to get wrong.
- Nanite is off by default for meshes made with `create_new_static_mesh_asset_from_mesh` (import through [Interchange](Interchange.md) enables it by default).
- The asset-creation functions are editor only and unavailable in packaged builds.
- No DynamicMesh or Geometry Script API was found in Verse. To use results in Scene Graph, make a Static Mesh asset first (an inference).

## Related
- [Interchange](Interchange.md)
- [Landscape](Landscape.md)
