# Designing @editable fields that MCP can set (device references, arrays, avoiding nesting)

> Summary: For Verse components / devices that assume AI or automation scripts feed in values through MCP, shape the @editable types into "forms MCP can write". If you use a type that cannot be written, prepare from the start a procedure that leaves it as editor work.
> Applies to: UEFN v43.00 | Confidence: Partially verified (per-type measurements are in [McpEditableTypeMatrix](McpEditableTypeMatrix.md))

## Problem / Background
- In v44.00, `SetComponentProperty` is not in the tool list. Re-check the per-type results through `ObjectToolset` ([McpCapabilityMatrix](McpCapabilityMatrix.md)). The `SetComponentProperty` descriptions on this page are the v43.x procedure.
@editable fields that MCP (v43.00) cannot write, or whose writing needs care (the master list per type is [McpEditableTypeMatrix](McpEditableTypeMatrix.md)):
- Arrays: arrays of assets (`[]material` / `[]texture`), arrays of devices (`[]audio_player_device`) and arrays of Verse class instances (`[]some_verse_class`) accept not even one element. An array of entities (`[]entity`) can be written.
- Abstract device references (`?creative_device_base`): cannot be written ("holds no instance"). A concrete type (such as `?audio_player_device`) can be written even as an option.
- Nested @editable settings classes: `SetComponentProperty` silently ignores them. Use `ObjectToolset.SetProperties` on the sub-object.
- Tags of `tag_component`.
- Partially verified (v43.00 editor): unset asset references and device references can be set by passing a refPath to `SetComponentProperty` even without a wrapper (the v42 restriction is gone).

## Solution

### 1. Device references: "non-option, with a default value, one device per field"
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Devices }

my_component<public> := class<final_super>(component):
    # A form where MCP can write savedActor: non-option + default value
    @editable
    Target<public>:audio_player_device = audio_player_device{}

    # For several devices, line up individual fields instead of an array, and make the array in code
    @editable
    Reference01<public>:audio_player_device = audio_player_device{}

    @editable
    Reference02<public>:audio_player_device = audio_player_device{}

    # Callers (OnBeginSimulation and so on) receive them as an array through this entry point
    GetReferences<public>()<transacts>:[]audio_player_device =
        array{Reference01, Reference02}
```
(type-checked, v44.00)
- Writing: pass `{"refPath":"<actor path>"}` to `SetComponentProperty`. A wrapper (`__verse_0x<hash>_<Field>` or `<type>_0`) is created automatically and goes into `savedActor`. It could be written even for a field never set in the editor (Partially verified (v43.00 editor)).
- A concrete option type (`?audio_player_device`) can be written the same way. An abstract type (`?creative_device_base`) cannot.
- The reason not to use an array for several devices remains (arrays of devices cannot be written through MCP).

### 2. Design so that the device does not have to be obtained
- Give the device a Verse tag and look it up by tag at runtime. No wiring is needed either in MCP or in the editor.
- Hold only a single device.

### 3. Substitutes for instance arrays
| What you want | Alternative MCP can write |
|---|---|
| A list of kinds | enum / preset enum ("if the list is empty, use the preset") |
| A list of IDs | strings (such as `id_component.ID`) |
| An ordered list | child entities + components (1 element = 1 entity, an `Order` field) |
| A list of colors or numbers | line up @editable scalars, one value each |
| A full set of numeric settings | reduce to double / bool / int, or an @editable JSON string ([CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)) |

### 4. Merge code defaults + @editable (editor wins)
Write arrays MCP cannot set (such as input actions) as defaults in Verse code, and if the same key exists on the @editable side, prefer that one. The editor can still replace them.
```verse
# fragment
@editable
InputActions:[]input_action = array{}

CodeInputActions:[]input_action = array{ input_action{Key := key_type.Jump}, input_action{Key := key_type.Crouch} }

GetActions()<transacts>:[]input_action =
    var Result:[]input_action = InputActions
    for (C : CodeInputActions, not HasKey[InputActions, C.Key]):
        set Result += array{C}
    Result
```
(`input_action` / `key_type` / `HasKey` are generic names. Adapt the key-equality check to your project's types.)

### 5. Write nested settings classes through the sub-object
- If you hold a `class<concrete>` settings class as `@editable Settings:my_settings = my_settings{}`, `SetComponentProperty` cannot write it (and shows no error). Use `ObjectToolset.SetProperties` on the sub-object obtained with `GetComponentProperty`. Because it adds one step, values that are injected automatically and often are easier to handle directly under the component.
- Note that moving a directly held value into Settings returns values overridden in the level or prefab to their defaults.

### 6. Output an "editor work list" for values that cannot be written
- The automation script outputs the values it could not write as a list of "what to put into what on which entity". When they are in place on a rerun, they disappear from the list, making it an idempotent checklist.
- Asset references (animation and so on) have no initial value instead of being options, but also list that, if left unset, validation reports Uninitialized property and the session cannot be updated.

### 7. Reduce fields that are hard to set from MCP in an existing project (Partially verified (v43.10))
- Listing every `@editable` showed that the ones hard to fill through MCP were arrays of Verse classes and assets, arrays of devices, arrays of entities, and arrays of numbers and strings. The policy is "an array becomes 1 element = 1 child entity + component" and "an array of devices is found by tag", moving after reading the current placement values through MCP.
- Placed values may be held on the prefab side (not the placement side). Past values can be retrieved from an older revision in version control and restored.
- When you make one more copy of a block of settings that holds an array of Verse classes somewhere else, do not try to copy the values through MCP; **duplicate the whole entity tree and shift its position**. References inside are rewired to the copy, and only references to the outside need re-attaching. For devices looked up by tag from the whole world, separate them with a per-location tag and a number field.
- Before changing or deleting an `@editable`, read the placement values through MCP. Fields that nobody reads and fields left at their defaults may be deleted.

## Anti-patterns
- Adding `[]my_class` or `?device` @editable fields to a component meant for automation. **Generated code drifts easily toward this form** (unverified). Make "@editable is non-option, arrays are child entities" a convention, and count violations with lint.
- Treating "`SetComponentProperty` returned no error" as "written" (nested classes are silently ignored).
- Keeping only code defaults and removing the way to replace them in the editor.

## Related
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)
- [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md)
