# creative_prop assets, SpawnProp and swapping appearance

> Summary: For when you create a prop Blueprint (`creative_prop_asset`), spawn it from Verse, swap its appearance, or build floors and walls out of props. Covers the field that MCP cannot save, the difference between the two versions of SpawnProp, per-placement materials that have no effect, and collision pitfalls. The save-time `Illegal reference to private object` and error 3512 when `SpawnProp` is called inside an `if` are also here.
> Applies to: UEFN v43.10 | Confidence: mostly Partially verified. Items seen on v43.12 carry their version

## Problem / Background
- `creative_prop_asset` is an `<epic_internal>` type and cannot be created from Verse. You can only receive the value through an `@editable`, and that field cannot be saved from MCP (section 1).
- A prop's look in the editor and its look in the game can differ (section 5). You cannot judge from the editor display.
- For how to move physics props see [PhysicsPropControl](PhysicsPropControl.md).

## Solution

### 1. A person fills in the `creative_prop_asset` `@editable` in the details panel (Partially verified (v43.10))
- When written via MCP (`SetComponentProperty` / `ObjectToolset`) or Python, it reads back in the editor but is not saved, and returns to the default (a pink box = `DefaultCreativePropAsset`) after reloading (details in section 6 of [05_Tooling_AIWorkflow/McpEditableTypeMatrix](../05_Tooling_AIWorkflow/McpEditableTypeMatrix.md)).
- The same field inside a Prefab (including arrays) behaves the same, and goes empty again when the component is placed again. Running it unset spawns the default prop (no physics), so things you meant to move with physics do not move.
- Division of work: a person fills in only the asset fields in the details panel, and the rest (numbers, entities, references to placed actors) is set through MCP. When asking a person, hand over a table of "field / asset to set", and state clearly when to do it (after re-placing the component).
- To check whether it was saved, do not rely on the editor read-back; check whether the binary of the saved file (.umap / the external actor's .uasset) contains `<BP name>_C`.

```python
data = open(saved_level_or_actor_path, "rb").read()
for name in [b"PropA_C", b"PropB_C"]:
    print(name, data.find(name))   # -1 means it was not saved
```
- In contrast, **a reference to a `creative_prop` or device placed in the level** (`@editable P:creative_prop`) survives saving and reloading if you pass the actor's path from MCP. If you want to finish the wiring with MCP alone, you can reuse placed props by hiding and showing them (stop physics when hiding).

### 2. Do not place a Prefab that has a `creative_prop_asset` field in the level (Partially verified (v43.10); runtime behaviour after the workaround Unverified as of v43.10)
- When Verse was rebuilt with the Prefab still placed in the level, saving showed `Illegal reference to private object: 'Devices_creative_prop_asset ... Default__<Prefab>_C:...'` and the level could not be saved (the references tried through MCP were partly to blame).
- Recreating the Prefab and generating it from Verse at runtime instead of placing it in the level made saving work.
- You can find the save failure by searching `Illegal reference|Can't save` with `LogsToolset` (`Engine.LogSubsystem` in v44.10).

### 3. Use the "position + rotation" version of SpawnProp (Official docs (v43.10 digest declaration))
- `SpawnProp(Asset, Position, Rotation)` "applies the relative scale defined in the `creative_prop_asset`" (digest description). Spawning with `SpawnProp(Asset, Transform)` reset the scale set on the prop's BP side to 1x (Partially verified (v43.10)).
- Position and rotation are in cm (`/UnrealEngine.com/Temporary/SpatialMath`). The limit is 100 per script device and 200 for the whole island (`spawn_prop_result.TooManyProps`).
- `SpawnProp` itself is `<transacts>`, but a wrapping function of your own without a specifier defaults to no_rollback, and calling it inside an `if` condition gave 3512 (receive it in an ordinary statement outside the condition, then test it; section 1 of [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /UnrealEngine.com/Temporary/SpatialMath }

# Spawn a prop at this device when the button is pressed
prop_spawn_device := class(creative_device):
    # A person sets this in the Details panel
    @editable
    PropAsset:creative_prop_asset = DefaultCreativePropAsset

    @editable
    SpawnButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        SpawnSubscription := SpawnButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            SpawnSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        Here := GetTransform()
        # Position + rotation version. Call outside the condition, then test
        Result := SpawnProp(PropAsset, Here.Translation, Here.Rotation)
        if (Prop := Result(0)?):
            Print("spawned")
        else if (Result(1) = spawn_prop_result.TooManyProps):
            Print("prop limit exceeded")
        else:
            Print("spawn failed")
```

`SpawnProp` is called outside the condition and its return value is checked with `if`. When no prop comes back, the result enum separates the limit case from the others.

### 4. Set the prop BP's mesh in both places (Partially verified (v43.10))
- A prop's Blueprint has mesh settings in two places, on the actor and on the component. Fixing only one did not change the appearance (different kinds looked the same, all kinds were the same box). Match both, and fit the collision to the shape too.

### 5. Per-placement material overrides have no effect in the game → keep the color in the mesh (Partially verified (v43.12))
- Coloring a prop placed in the level with `override_materials` / `set_material` looked right in the editor, but in the game everything used the mesh's default material (apparently because it is rebuilt from the mesh's default material at runtime).
- For color variants, make meshes per "shape × color" (duplicates with a different default in the material slot) and a prop BP for each. To change at runtime, use Verse's `SetMaterial` (section 7 of [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)).
- You cannot judge from the editor display, so check in a session.

### 6. Build floors and walls with props that have collision (that it collides after the replacement is Partially verified (v43.12); why it did not collide before is Unverified)
- On a floor of static mesh actors (`FortStaticMeshActor`) placed with Python, collision was not working (we did not separate whether the actor type or the missing collision on the mesh was responsible). After replacing them with a physics-off, collision-on prop BP, physics props stopped on the floor and cargo also rested on it (checked in the game). A physics-off prop is also not counted in the "number of physics props" warning.
- Make the generation script place props too (so it does not revert when regenerated). Scene Graph collision queries (`FindSweepHits`) also pass through static mesh actors ([02_SceneGraphDesign/SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)).

### 7. Re-importing a mesh into the same asset adds collision automatically (Partially verified (v43.10))
- When a mesh that had no collision was rebuilt and imported again into the same asset, collision was added and players could no longer enter it. Remove it on the mesh side with `RemoveCollisions` (plus `SetCollisionComplexity`) of `StaticMeshToolset`, and set NoCollision on the placed side too.
- Re-importing into the same asset is itself useful because level and Verse references are kept (the appearance is also kept if the UV layout matches the original).

### 8. Swap appearance with "pre-parented props + SetMesh / SetMaterial" (Partially verified (v43.12))
- For cosmetics such as headwear and tails, parent one collision-free prop per body part to the player's prop in advance, and at runtime only swap with `SetMesh` / `SetMaterial`. Do the alignment on the mesh side (build them offset toward "above the head" or "behind").
- When nothing is worn, use a tiny invisible mesh (such as a 0.1 cm triangle). `Show()` also enables collision (digest description), so do not use it to show or hide.
- Changing the mesh leaves the previous material overrides, so reapply all material slots every time you swap. Remember the last applied look and apply only when it changes.
- There is no API to parent a Scene Graph entity to a `creative_prop` (as of v43.12). Put things that come with a prop (such as Niagara) in the prop's BP and parent them in the level (section 6 of [03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# One look
prop_look := class<concrete>:
    @editable
    Mesh:?mesh = false

    # In material slot order
    @editable
    Materials:[]material = array{}

# Cycle the look of a pre-attached prop with a button
prop_look_device := class(creative_device):
    @editable
    Looks:[]prop_look = array{}

    @editable
    Target:creative_prop = creative_prop{}

    @editable
    ChangeButton:button_device = button_device{}

    var LookIndex:int = 0

    OnBegin<override>()<suspends>:void =
        ChangeSubscription := ChangeButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            ChangeSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if:
            Look := Looks[LookIndex]
            NewMesh := Look.Mesh?
        then:
            Target.SetMesh(NewMesh)
            # Old overrides remain, so reapply every slot
            for (Index -> NewMaterial : Look.Materials):
                Target.SetMaterial(NewMaterial, ?Index := Index)
        if (Looks.Length > 0, Next := Mod[LookIndex + 1, Looks.Length]):
            set LookIndex = Next
```

An example of the swap in section 8. After `SetMesh`, it reapplies the listed materials to every slot. Meshes and materials come in through `@editable`, so set your project's assets in the Details panel.

### 9. Getting the list of props that can go into `creative_prop_asset` (Partially verified (v43.12))
- Prop assets do not appear in the Verse digest (no project's Assets digest had a `creative_prop_asset` value). As of v43.10 there is no way to reference one by name from Verse.
- What is inside, in the editor: the type of a `creative_prop_asset` field is `/VerseDevices/_Verse/VNI/VerseDevices.Devices_creative_prop_asset` (a reference to an object). The prop's Blueprint class (`..._C`) is in that object's `assetForEditor`. The default value is `/VerseDevices/_Verse/VNI/VerseDevices.Default__Devices:__verse_0x88F30926_DefaultCreativePropAsset` (`assetForEditor` is empty).
- A prop Blueprint is a class whose native parent derives from `BuildingProp`. Query `BlueprintGeneratedClass` in the asset registry and narrow to those whose `NativeParentClass` tag derives from BuildingProp to get the list (run it in the editor's Python).
- Result on v43.10: 21,743 classes. Native parents: BuildingProp 19,938, BuildingPropWall 1,171, FortCreativeDeviceProp 484 (devices), and a few others. About 12,000 are under `/Game` and the rest in the plugins (WildEstate, Hera, Hermes, CRG_Props, etc.). Prop Blueprints made in a project's Content are included under the same condition.
- Which of these the details panel's picker shows (whether device props can also be chosen) is Unverified as of v43.10.
- It cannot be set from MCP (verified): passing a Blueprint class path to `SetDeviceProperty` gives "is not valid Devices_creative_prop_asset", and creating a new wrapper object with `ObjectToolset.SetProperties` gives the same error. The value is a reference to an existing `Devices_creative_prop_asset` object, and only the two defaults existed in memory. → As in section 1, a person fills in the field in the details panel. Use the list as a table to hand to the person saying "which one to put in".

## Anti-patterns
- Writing `creative_prop_asset` via MCP and judging it "set" from the editor read-back.
- Rebuilding Verse and saving with a Prefab that has a `creative_prop_asset` field still placed in the level.
- Spawning with `SpawnProp(Asset, Transform)` and assuming the prop BP scale applies.
- Color-coding with per-placement material overrides and checking only by the editor appearance.
- Building a floor for physics props to rest on out of static mesh actors.

## Related
- [PhysicsPropControl](PhysicsPropControl.md)
- [05_Tooling_AIWorkflow/McpEditableTypeMatrix](../05_Tooling_AIWorkflow/McpEditableTypeMatrix.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
