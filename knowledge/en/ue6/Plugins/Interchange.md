# Interchange: the new import path for FBX, glTF and more (UE6)

> Summary: Normal imports in UE6 go through Interchange. Specifying a factory explicitly falls back to the legacy FBX importer, which changes the Nanite and material results. From Python, `InterchangeManager` imports without any dialog.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were imported in the editor and the results read back.

## What it does

A common import/export framework replacing the old per-format `UFactory` classes.

1. A Translator reads the file into intermediate nodes
2. A Pipeline looks at the nodes and decides what to build and how
3. A Factory creates the assets and actors

Interchange, Interchange Editor and Interchange Assets are released and enabled by default. Extensions such as OpenUSD, OpenVDB and cloth assets are Experimental and disabled by default.

## How to use it

### Which path you get

Ordinary drag and drop and the Import button use Interchange. The legacy path is used in these cases.

- `AssetImportTask.factory` set to something like `unreal.FbxFactory()` (both FBX and OBJ go legacy; Checked in the editor)
- The MCP tools `StaticMeshToolset.ImportFile` (FBX / OBJ) and `SkeletalMeshToolset.ImportFile`
- Audio (Interchange audio translators are off by default)

Differences when the same mesh is re-imported (Checked in the editor):

| Path | Nanite | Material |
|---|---|---|
| Interchange | On | `MaterialInstanceConstant` and similar |
| Legacy FBX importer | Off | `Material` |

You can tell which was used from the type of `asset_import_data` (`InterchangeAssetImportData` or `FbxStaticMeshImportData`), or from whether the log says `LogInterchange*` or `LogFbx`.

### Defaults per format

| Format | Interchange | Import into level (ToLevel) |
|---|---|---|
| FBX | On | On |
| OBJ | On | Off |
| glTF / glb | Always on | |
| Images (PNG, EXR, TGA, PSD, ...) | On | |
| Audio (WAV, MP3, OGG, ...) | Off | |
| USD | Plugin disabled by default | Off |

Switch with the CVars `Interchange.FeatureFlags.Import.<format>`.

### Automated import from Python

This example is our own (Unverified as written; the calls in it were Checked in the editor).

```python
import unreal

manager = unreal.InterchangeManager.get_interchange_manager_scripted()
source = unreal.InterchangeManager.create_source_data("C:/Import/chair.fbx")

params = unreal.ImportAssetParameters()
params.is_automated = True          # no dialog
params.replace_existing = False     # defaults to True (overwrite)
params.destination_name = "SM_Chair"

for path in manager.import_asset("/Game/Props", source, params):
    unreal.log(path)                # synchronous; returns created object paths
```

`AssetTools.import_asset_tasks` also goes through Interchange when `factory` is left empty. `AssetImportTask.result` cannot be read from Python, so use `imported_object_paths` (Checked in the editor).

### Swapping pipelines

Put the `SoftObjectPath` of a pipeline asset into `params.override_pipelines`. The standard one for assets is `/Interchange/Pipelines/DefaultAssetsPipeline`. To write one in Python, derive from `unreal.InterchangePythonPipelineBase`, override `scripted_execute_pipeline`, and assign the class to `PythonClass` of an `InterchangePythonPipelineAsset` (Unverified). A Python pipeline class is transient, so keep its default settings in the script.

## How it works

- Imports run asynchronously. If you need the result immediately, use the synchronous `import_asset` or wait with `wait_until_all_tasks_done(False)`.
- The MCP EditorToolset has no Interchange-specific tools. `TextureToolset.ImportFile` uses Interchange with normal-map auto-detection turned off. The FBX / OBJ mesh import tools use the legacy path, so Interchange presets and pipeline settings do not apply to them.
- With the 6.0 deprecations, the joint node became `UInterchangeBoneNode` and the mesh bundle node became `UInterchangeLODContainerNode`. Check these when porting your own pipelines.

## Pitfalls

- Specifying a factory takes the legacy path and leaves Nanite off (checked with StaticMesh; SkeletalMesh not checked).
- `bBuildNanite` is on by default, so even small low-poly props become Nanite (Checked in the editor).
- `replace_existing` defaults to True. Set False if you do not want overwrites.
- glTF lands in subfolders such as `<folder>/<file name>/StaticMeshes/`, and the order of returned paths is not fixed. Select by type.
- Interchange cannot be called from Verse.

## Related

- [Chaos](Chaos.md)
- [ModelingTools](ModelingTools.md)
