# Dataflow in UE6: building assets with nodes and driving it from Python / MCP

> Summary: Dataflow builds the contents of assets such as Geometry Collections and Cloth Assets with a graph. DataflowScriptingSubsystem edits graphs but neither evaluates nor saves, so call regenerate_asset_from_dataflow and save. Includes a Voronoi fracture of a static mesh.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read (items checked in the editor say so)

## What it does

PCG places things in a level; Dataflow builds **what is inside an asset** (meshes, attributes, simulation settings).

| Area | Plugin state |
|---|---|
| Dataflow editor | Enabled by default |
| Geometry Collection (destruction) | Beta |
| Cloth Asset | Separate plugin |
| Flesh, GeometryDataflow, StrokeField, Mutable integration | Experimental |
| Volumes (SDF, Volume Texture) | Separate plugin |

For Skeletal Meshes and the like, a graph can be attached afterwards.

## How to use it

### Concepts

- **Construction graph**: builds the asset in the editor; basically it does not run in the game.
- **Simulation graph**: evaluated every frame on the physics side.
- **Terminal node**: the only kind of node that writes into the asset.

### Scripting

Functions of `DataflowScriptingSubsystem` are available both from Python and as MCP tools (toolset `DataflowEditor.DataflowScriptingSubsystem`).

| Group | Examples |
|---|---|
| Assets | `create_dataflow`, `create_asset_with_dataflow`, `list_dataflow_templates` |
| Inspect | `list_node_types`, `get_node_type_info`, `get_graph_info` |
| Edit | `add_node`, `set_node_properties`, `add_link`, `add_variable`, `add_graph` (subgraph) |
| Instance | `set_dataflow_terminal`, `set_variable_override` |

How to address things:

- The main graph is `""`, subgraphs by name. A pin is `"NodeName.PinName"`. The node name differs from the display name.
- Node types are struct names (`FVoronoiFractureDataflowNode_v2` etc.). `Variable/<name>` and `SubGraph/<name>` also work.
- Values use Unreal text form (`"1.5"`, `"(X=1.0,Y=0.0,Z=0.0)"`, assets as `"/Game/...X.X"`).

### Fracture a static mesh from a template

Checked in the editor.

```python
import unreal
dfs = unreal.get_editor_subsystem(unreal.DataflowScriptingSubsystem)
gc = dfs.create_asset_with_dataflow(unreal.GeometryCollection, "/Game/GC/GC_Rock",
        "/GeometryCollectionPlugin/DataflowTemplates/DF_GC_Template_StaticMesh.DF_GC_Template_StaticMesh")
unreal.DataflowBlueprintLibrary.regenerate_asset_from_dataflow(gc, False)
unreal.EditorAssetLibrary.save_asset("/Game/GC/GC_Rock", only_if_is_dirty=False)
```

The template is: static mesh (Cube by default) → to collection → UniformFracture → terminal.

### Build it yourself

These connections were run in the editor (the single `InstancedMeshes` link to the terminal is unverified in a hand-built graph).

```python
import unreal
dfs = unreal.get_editor_subsystem(unreal.DataflowScriptingSubsystem)
gc = dfs.create_asset_with_dataflow(unreal.GeometryCollection, "/Game/GC/GC_Custom", "")
df = dfs.get_dataflow_from_asset(gc)

def add(node_type, name, x):
    dfs.add_node(df, "", node_type, name, unreal.Vector2D(x, 0))

add("FStaticMeshToCollectionDataflowNode_v2", "SM", 0)
add("FDataflowGetCollectionBoundsNode", "Bounds", 300)
add("FUniformScatterPointsDataflowNode_v2", "Scatter", 600)
add("FCollectionSelectionAllDataflowNode", "SelAll", 600)
add("FVoronoiFractureDataflowNode_v2", "Voronoi", 900)
add("FGeometryCollectionTerminalDataflowNode_v2", "GeometryCollectionTerminal", 1200)

dfs.set_node_properties(df, "SM", {"StaticMesh": "/Game/Meshes/SM_Rock.SM_Rock"})
dfs.set_node_properties(df, "Scatter", {"MinNumberOfPoints": "30", "MaxNumberOfPoints": "50"})

for out_pin, in_pin in [
        ("SM.Collection", "Bounds.Collection"),
        ("Bounds.Bounds", "Scatter.BoundingBox"),
        ("SM.Collection", "SelAll.Collection"),
        ("SelAll.Collection", "Voronoi.Collection"),
        ("SelAll.Selection", "Voronoi.TransformSelection"),
        ("Scatter.Points", "Voronoi.Points"),
        ("Voronoi.Collection", "GeometryCollectionTerminal.Collection"),
        ("SM.Materials", "GeometryCollectionTerminal.Materials"),
        ("SM.InstancedMeshes", "GeometryCollectionTerminal.InstancedMeshes"),
        ("SM.RootProxyMeshes", "GeometryCollectionTerminal.RootProxyMeshes")]:
    dfs.add_link(df, out_pin, in_pin)

dfs.set_dataflow_terminal(gc, "GeometryCollectionTerminal")
unreal.DataflowBlueprintLibrary.regenerate_asset_from_dataflow(gc, False)
unreal.EditorAssetLibrary.save_asset("/Game/GC/GC_Custom", only_if_is_dirty=False)
```

After saving, check the piece count in the asset's `NumTransforms` tag.

### Making a Cloth Asset

`ChaosClothAsset` has Skeletal Mesh, Static Mesh, USD and empty templates. Create from a template, check node names with `get_graph_info`, set the mesh on the import node and regenerate (Unverified).

## How it works

- Evaluation pulls backwards from outputs; only nodes with stale caches recompute.
- Changing a property or link invalidates that node and everything downstream. A **Freeze**-d output is fixed and does not update when upstream changes.
- Any-type pins take the type of what they connect to. A conversion node is inserted for mismatched connections.
- The main data passed around is `FManagedArrayCollection` (a container with array attributes per group).
- Variables can be overridden per asset. Subgraphs can run ForEach over array elements.

## Pitfalls

- The scripting API **neither evaluates nor saves**. The result is empty until you call `regenerate_asset_from_dataflow` (Checked in the editor).
- Set the terminal node with `set_dataflow_terminal`.
- Old and `_v2` versions share display names; check the deprecation flag in `get_node_type_info`. `FBoundingBoxDataflowNode` and `FCollectionTransformSelectionAllDataflowNode` are deprecated in 5.8 (Checked in the editor).
- A wrong pin name returns an error listing the node's pins (Checked in the editor).
- Evaluation is synchronous and blocks the game thread; repeatedly regenerating a heavy graph freezes the editor for a while.
- An unconnected any-type output takes a default type. Set it first with `set_pin_type`.
- If a node is not listed, check that its plugin is enabled.
- Dataflow is an editor feature and does not appear in UEFN Verse or devices. Do not assume it is usable in UEFN (Unverified).

## Related

- [PCG](PCG.md)
- [Scene Graph ProjectSetup](../SceneGraph/ProjectSetup.md)
