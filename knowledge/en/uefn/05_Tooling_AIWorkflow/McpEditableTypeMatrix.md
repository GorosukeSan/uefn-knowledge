# MCP write support per @editable type (measured on v43.00)

> Summary: The master list of results from writing a Verse component's @editable fields per type through MCP (EntityToolset / ObjectToolset) and reading them back. It covers materials, meshes, textures, Niagara, entities, components, devices, class references, nested classes and arrays. Check it before deciding the types of components that will be filled automatically. Design guidance is in [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md).
> Applies to: UEFN v43.00 | Confidence: Partially verified (37 fields were lined up on a test component and checked with `SetComponentProperty` → `GetComponentProperty`, reading the wrapper back with `ObjectToolset.GetProperties` where needed. Sections 5 and 6 are from the v43.10 editor)

## Problem / Background
- In v44.00, `SetComponentProperty` is not in the tool list. Re-check the per-type results through `ObjectToolset` ([McpCapabilityMatrix](McpCapabilityMatrix.md)).
- On v42, unset asset references and device references could not be created through MCP and needed human editor work. Behavior changed in v43.00, so every type was measured again.
- `SetComponentProperty` may return no error even when the write failed (nested classes). You do not notice the failure unless you read it back.

## Solution

### 1. How to write (common)
- `EntityToolset.SetComponentProperty {component, propertyName: <Verse name>, value: <JSON string>}`.
- For reference types (assets, entities, components, actors, classes), pass `{"refPath": "<path>"}` as JSON in `value`.
- Read back with `GetComponentProperty`. For asset and device types it returns the refPath of the wrapper sub-object, so read that object with `ObjectToolset.GetProperties` (`assetForEditor` for assets, `savedActor` for devices). The wrapper name is `__verse_0x…` for asset types with a default value and `<component>.Assets_<type>_0` for option asset types (such as `?texture`). A tool that diffs values must convert both forms to the real path before comparing (otherwise it says "different" every time. Partially verified (v43.00 editor)).

### 2. Result list (Partially verified (v43.00 editor))
Legend: ○ written with `SetComponentProperty` and the read-back matches / △ can be written by another means / × cannot be written

| Type | Declaration example | Result | Value / note |
|---|---|---|---|
| logic / int / float / string | `@editable P:int = 0` | ○ | `true` / `42` / `1.5` / `"text"` |
| enum | `@editable P:my_enum = my_enum.A` | ○ | `"B"` (the value name as a string) |
| color | `@editable P:color = color{}` | ○ | `{"r":1,"g":0.5,"b":0.25}` (lower-case keys) |
| vector3 (/Verse.org/SpatialMath) | `@editable P:vector3 = vector3{}` | ○ | `{"forward":10,"left":20,"up":30}` (LUF keys) |
| rotation | `@editable P:rotation = rotation{}` | ○ | `{"quaternion":{"x":0,"y":0,"z":0.7071,"w":0.7071}}` |
| transform | `@editable P:transform = transform{}` | ○ | `{"translation":{...},"rotation":{"quaternion":{...}},"scale":{...}}` |
| Generic asset (unset, non-option) | `@editable P<public>:material` (same for mesh / texture / particle_system) | ○ | `{"refPath":"/<Proj>/.../M_X.M_X"}`. The wrapper `Assets_<type>_0` is created automatically and goes into `assetForEditor` |
| Generic asset (option) | `@editable P:?material = false` | ○ | Same as above |
| Generated material type (option / unset) | `@editable P:?M_X = false` | ○ | `{"refPath": <the M_X asset>}` |
| Generated material type (with default) | `@editable P:M_X = M_X{}` | △ | The value is the sub-object `__verse_0x<hash>_<Field>`. Material parameters (for example `Color`, `Intensity`) could be written per instance with `ObjectToolset.SetProperties` |
| entity | `@editable P:?entity = false` | ○ | refPath of the entity |
| Array of entity | `@editable P:[]entity = array{}` | ○ | `[{"refPath":...}]` |
| Built-in component | `@editable P:?mesh_component = false` (same for particle_system_component) | ○ | refPath of an attached component (subclasses go in too) |
| Generated Niagara component type | `@editable P:?NS_X = false` | ○ | refPath of the NS_X component |
| subtype(component) | `@editable P:subtype(component) = component` | ○ | `{"refPath":"/<Proj>/_Verse.<Module>-<class>"}` (the classPath from ListComponentClasses) |
| concrete_subtype(entity) | `@editable P:concrete_subtype(entity) = entity` | ○ | classPath of the entity class |
| Concrete device (non-option) | `@editable P:audio_player_device = audio_player_device{}` | ○ | refPath of a placed device. Goes into the wrapper's `savedActor`. It could be written even for a field never set in the editor |
| Concrete device (option) | `@editable P:?audio_player_device = false` | ○ | Same as above. A wrapper `<type>_0` is created |
| Abstract device (option) | `@editable P:?creative_device_base = false` | × | "abstract type … holds no instance". Use a concrete type |
| Nested settings class | `@editable P:my_settings = my_settings{}` | △ | Passing a dict to `SetComponentProperty` **changes nothing, with no error**. It can be written with `ObjectToolset.SetProperties {"Speed":4.0}` on the sub-object obtained with `GetComponentProperty` |
| Array of assets | `@editable P:[]material = array{}` (same for []texture) | × | An array of refPaths gives "not valid Assets_<type>". `[{"assetForEditor":...}]` leaves the elements null |
| Array of devices | `@editable P:[]audio_player_device = array{}` | × | "not valid audio_player_device" |
| Array of Verse class instances | `@editable P:[]my_settings = array{}` | × | The elements are null |

### 3. Compile-time constraints (Build-verified (v43.00))
- An @editable without an initial value (for example `RMaterial:material`) needs `<public>` (error 3593, because it cannot be constructed if its access is narrower than the constructor).
- A component cannot be `<concrete>` (the base `Entity` member has no initial value, error 3519). → An @editable of `concrete_subtype(component)` cannot hold a default value. Use `subtype(component)` or `concrete_subtype(entity)`.
- `creative_device_base` is an abstract class, so `creative_device_base{}` cannot be written as a default (error 3571).
- Creating a material generates a `material` subclass on the Verse side with the same name as the material, and its parameters become `@editable var`. For Niagara, two things are generated: the subclass `NS_X` of `particle_system_component` and `NS_X_asset:particle_system`.

### 4. Unverified (v43.10)
- Whether written values survive saving and reloading (not done because it involves saving the level; the `creative_prop_asset` in section 6 was not saved).
- Whether the value Verse reads at runtime (in a session) matches.
- sound_wave (searching for SoundWave was also rejected by the AssetToolset class filter). animation_sequence is confirmed in section 5.

### 5. Additional measurements (Partially verified (v43.10 editor))
- **When writing a device reference with `ObjectToolset.SetProperties`**, putting an actor path directly into the field fails with "is not valid <device type> for property '__verse_0x…_<Field>'". The field's value is the wrapper object, and the real thing is its `savedActor`. Write with a dotted key `{"<field>.savedActor": "<actor path>"}` on the component, or use the wrapper's refPath as `instance` and write `savedActor`. Read back by reading the wrapper's `savedActor`. The argument names of `ObjectToolset` are `instance`, `values` (a JSON string) and `properties` (not `object`).
```python
# fragment
# call(toolset, tool, args) is a helper you write that calls an MCP tool
import json
vals = {f"counter{90 + i}.savedActor": path for i, path in enumerate(device_paths)}
call("EditorToolset.ObjectToolset", "SetProperties", {"instance": comp, "values": json.dumps(vals)})
w = call("EditorToolset.ObjectToolset", "GetProperties", {"instance": comp, "properties": ["counter90"]})
call("EditorToolset.ObjectToolset", "GetProperties", {"instance": w["counter90"], "properties": ["savedActor"]})
```
- For an **`animation_sequence` field**, pass the plain asset path (`/<Proj>/<Folder>/AS_X.AS_X`) to `SetComponentProperty`. Passing the container Verse generates (`/<Proj>/_Verse/Assets.Default__<Folder>:__verse_0x…_AS_X`) is rejected with "is the holder … keeps its reference in, not something it can point at". When it passes, a container `Assets_animation_sequence_0` is created inside the component.
- After `RenameEntity`, the paths of the entity and its components change. Calling with an old reference gives "is not valid BaseComponent". Re-acquire references after renaming.
- A Verse behavior inside an NPC definition (under the character modifier) cannot be passed to the `Component` argument of `EntityToolset`; it gives "not valid BaseComponent". Inside a prefab it can be read with the refPath `<pkg>.Default__<Name>_C:...`.

### 6. `creative_prop_asset` is not saved even if written (Partially verified (v43.10 editor))
- Writing `@editable P:creative_prop_asset = DefaultCreativePropAsset` with `SetComponentProperty` / `ObjectToolset` (the `_C` of the prop BP into `assetForEditor` of the wrapper `Devices_creative_prop_asset`) / Python can be read back in the editor, but it does not go into the saved file, and after reloading it returned to the default (the pink box). Passing the BP directly gives a type mismatch, and the default object is rejected by the "asset reference policy". All of 8 or more approaches failed, and only what was entered in the Details panel was saved. The same field inside a Prefab behaves the same.
- Check whether it was saved not by reading back but by whether `<BP name>_C` is in the binary of the saved file (.umap / the .uasset of the external actor).
- On the other hand, a reference to a `creative_prop` placed in the level (`@editable P:creative_prop`) is a `savedActor` wrapper just like devices, and passing the actor path survived saving and reloading (all of the ones tried).
- For how to choose and operate, see item 1 of [04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md).

## Anti-patterns
- Treating "`SetComponentProperty` returned no error" as "written" (nested classes are silently ignored).
- Making assets or devices an array @editable (MCP accepts not even one element). Line up individual fields, or use an array of entities.
- Making an abstract-type @editable such as `?creative_device_base` a target of automatic filling.

## Related
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)
