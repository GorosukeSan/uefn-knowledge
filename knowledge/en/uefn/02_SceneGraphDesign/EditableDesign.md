# @editable design (types, keys, device references, MCP editability)

> Summary: Shape @editable so it can be set safely from both the editor and MCP / AI. Prefer `<castable>` classes over string keys, scalars or child entities over arrays, and tag search over device references, and always add ToolTip, range and unit. Add new enum values only at the end.
> Applies to: UEFN v43.00 | Confidence: Partially verified (each section gives its own confidence)

## Problem / Background
- As of v43.00, arrays of Verse class instances (`[]some_class`) cannot have elements added through MCP. The contents of a nested settings class (an @editable of `class<concrete>`) cannot be written by MCP's generic property setting ("could not be set"), and cannot be read by the Entity tools either (`is not valid BaseComponent`).
- A typo in a string key goes unnoticed.
- From an @editable on a Scene Graph component, you sometimes cannot pick a device in the level, or the assignment is not saved.

## Solution

### 1. Choose types with MCP / AI editability in mind
| Goal | Recommended | Avoid |
|---|---|---|
| Three colors | Scalars `Color1` `Color2` `Color3` | `[]color` |
| Ordered list / list of strings, etc. | Child entities + element components (+ `Order`) ([ChildEntitiesAsData](ChildEntitiesAsData.md)) | `[]class` / `[]string` |
| Choice | enum / logic / `concrete_subtype(base)` | Verse class instance |
| A choice where each kind has different settings | Swap derived components (section 7 below) | An @editable instance of an inherited class (when MCP automation is needed) |
| Default input definitions, etc. | Write them in Verse as code defaults, and prefer the @editable side if present | Building arrays through MCP |
- Sub-objects of an existing instance can sometimes be read and written directly by a hashed property name (`__verse_0x<hash>_<Name>`) (find the hash in the .uasset; it appears only for fields changed from the default).
- A nested settings class has the advantage that "two components can share the settings definition", but MCP cannot touch it and it becomes editor work. When adopting it, say so in the class header comment. Unverified (the MCP toolset was expanded in v43, so this may have changed since v43).
- A polymorphic list that is fine to keep editor-only (`@editable Items:[]abstract_base`, where you pick and line up kinds in the editor) is convenient for humans. Use it only when you can accept that it will not be edited through MCP.

### 2. Let keys be chosen with a `<castable>` class
```verse
# fragment
event_key<public> := class<abstract><castable>:
    @editable
    RequiredStates<public>:[]state_reference = array{}
unassigned_key<public> := class<final>(event_key){}   # default that matches nothing

route<public> := class<final>:
    @editable
    Key<public>:concrete_subtype(event_key) = unassigned_key
    Matches<public>(Target:event_key)<decides><transacts>:void =
        Key[Target]        # match by whether the cast succeeds
```
- Typos are impossible and you choose from a dropdown in the editor. If several Routes have the same key, all of them are processed.

### 3. Use tag search together with device references
`FindCreativeObjectsWithTag` is an extension function of `creative_device` (declared in the digest), so call it inside a class that derives from `creative_device`. A component's `Entity` (an `entity`) does not have it.
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Verse }

spawner_tag<public> := class(tag){}

spawner_finder_device<public> := class(creative_device):
    @editable
    SearchRadius<public>:float = 5000.0

    FindNearestSpawner<public>(Position:vector3)<transacts>:?npc_spawner_device =
        var Best:?npc_spawner_device = false
        var BestDistance:float = SearchRadius
        for (Obj : FindCreativeObjectsWithTag(spawner_tag{}), Candidate := npc_spawner_device[Obj]):
            Gap := Distance(Obj.GetTransform().Translation, Position)
            if (Gap <= BestDistance):
                set Best = option{Candidate}
                set BestDistance = Gap
        Best
```
(type-checked, v44.00)
- Give devices referenced from Verse a common prefix in the outliner name (for example `<prefix>_<kind>_`) so it is clear they are "used from Verse".
- Unverified (may have changed since v43): the v43 release notes announce fixes for "putting a device in an option-typed @editable crashes", "editables are shared between instances of a prefab" and "pasting a device shares the reference". Device references through @editable may now be usable.

### 4. ToolTip, category, range, unit
- Always add `MinValue` / `MaxValue` with `@editable_number`.
- In the ToolTip, write the unit, what 0 means, the default, related settings and pitfalls ([SystemKitFolderConvention](SystemKitFolderConvention.md)).
- Hold sizes as an @editable in cm, not as scale ([RuntimeEntityConstruction](RuntimeEntityConstruction.md)).

### 5. Prefer entity references to hand-typed string IDs
Provide an abstract `id_ref` class that refers to an entity holding the ID (an entity-reference version and a string version), so it follows renames. The UI shows only a "slot number", and the mapping from number to product and so on is held by a `[]id_ref` on the Scene Graph side (do not manage a UI ID and a persistent ID separately).

### 6. Asset references are option @editable
Make textures and similar assets a `?texture` @editable rather than hard-coding them (an asset in an internal folder cannot be referenced from Verse and the build fails). For an asset that must be set, a component can also declare it non-option with no default, such as `Icon:texture`; then the code needs no unset check. Leaving it unset is said to make the editor report a property that needs initialization (unverified, as of a 2026-07 post).

### 7. "Choose a kind and have settings per kind": write it differently for humans and for MCP
- If only a human operates it in the editor, putting a derived class of an abstract class in an @editable lets you choose the kind from a dropdown in the details panel and have separate @editable fields per chosen kind.
```verse
# fragment
flow_action<public> := class<abstract>{}
flow_next<public> := class(flow_action):
    @editable
    Target<public>:?entity = false
flow_reset<public> := class(flow_action){}
flow_finish<public> := class(flow_action){}
```
- But with MCP as of v43.00, these nested instances are hard to operate (the constraint in section 1 above). If you want to build through MCP / Python, **write the same shape as derived components**, and choose the kind by "which derived component is attached".
```verse
# fragment
flow_action_component<public> := class<abstract><final_super>(component){}   # base of the family
flow_next_component<public> := class(flow_action_component):                # do not put <final_super> on derived classes
    @editable
    Target<public>:?entity = false
flow_reset_component<public> := class(flow_action_component){}
flow_finish_component<public> := class(flow_action_component){}

Run(Node:entity):void =
    if (Action := Node.GetComponent[flow_action_component]):
        if (Next := flow_next_component[Action]):
            GoTo(Next.Target)
        else if (flow_reset_component[Action]):
            Reset()
```
- Whether `GetComponent[flow_action_component]` on the base type returns the derived component is unverified (the digest does not say). The code above is written on that assumption.
- With a single base for the family, "one kind per entity" is guaranteed in the editor and MCP. With `AddComponents` at runtime, two derived components of the same base can both be attached (regardless of `<final_super>` on the derived side; Partially verified (v43.00); see [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)), so when attaching from Verse, check with `GetComponent[base]` before attaching.
- Moreover, if per-kind processing becomes an abstract method of the base, the cast branches are no longer needed ([AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)).

### 8. After swapping an entity that an @editable references, check the referencing components
After you replace an entity in the editor, check the components that referenced it through an @editable and confirm the references are not broken.

### 9. Add values to an @editable enum only at the end (Partially verified (v43.10 editor))
- When a value was added in the middle of an @editable enum, the saved values of components placed in the level shifted (three values turned into the two added values and `<enum>_MAX`). The save appears to be done by value order.
- Add values at the end. If you added one in the middle, read back every placed value via MCP after adding and fix them. Assume deleting or reordering values has the same effect.
- Changing a default value in code does not change the values of components already placed (section 3 of [04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md)).

### 10. Use an option @editable only when "unset = off / default" (Partially verified (v43.00; confirmed it can be written with `SetComponentProperty`))
- `SetComponentProperty`, `ActorToolset` and `ObjectToolset` below are tool names of an MCP that drives UEFN. In the v43.x versions that were checked, the tool names can differ from today's (in v44.00 `ObjectToolset` is `EditorToolset.ObjectToolset`; up to v43.12 it was `ObjectTools`). Confirm names against the tool list of the version you use.
- In v43.00, an option's concrete-type reference became writable from MCP, which removed the ground for "no options": MCP could not write them. The rule was changed to "choose by meaning", and an option is used only when unset means "self / default". Report unset with Print.
- When placed components were surveyed, only a few of the empty references were suspected to be forgotten settings; the rest were optional settings where empty means default behavior. Of the options, only a few, where "unset = self / default", need a type change. Hold arrays of Verse classes as child entities ([ChildEntitiesAsData](ChildEntitiesAsData.md)).
- There is also a record that treats device references as non-option (a device in an option @editable crashed the moment it was put in. Announced as fixed in v43, and awaiting re-verification as in section 3).

### 11. Absorb what MCP cannot write on the component side (Partially verified (v43.x; reproduced over several attempts))
- Cannot write a tag (`tag_component`) on an entity: have the component `AddTag` itself in `OnBeginSimulation` (section 6 of [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)).
- Cannot change an enum: separate cases by inheritance (derived components) (section 7).
- There is an example where a prefab's `Categories` could not be written and was saved empty (went away after switching versions).
- When a classic device has no `VerseTagMarkup`, attach it with `ActorToolset`'s `AddComponent` (`VerseTagMarkupComponent`) and write with `ObjectToolset`'s `SetProperties` in the order "empty list, then full list". For tag settings, initialize with an empty list once and then write the whole.

### 12. To make a struct @editable, declare it `struct<concrete>` (type-checked only; how the editor shows it is unverified)
Make the struct `<concrete>` and put `@editable` on the fields you want to edit; then the struct or an array of it can be edited in the Details panel. If MCP must edit it, check the limits in section 1 first (avoid nesting and arrays).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

row_data := struct<concrete>:
    @editable
    Name:string = ""
    @editable
    Count:int = 0

table_component := class<final_super>(component):
    @editable
    Rows:[]row_data = array{}

    OnSimulate<override>()<suspends>:void =
        for (Row : Rows):
            Print("{Row.Name}: {Row.Count}")
```
(type-checked, v44.10)

### 13. @editable maps (official docs; not checked in the editor)
- The v44.00 release notes (Editor section) say "[Verse] Added allowable @editable maps". Which key and value types work, how the editor shows them and whether MCP can write them are not stated (unverified).
- Do not design around `@editable` maps. If you use one, first check display and saving in the editor, and whether MCP can write it.

## Anti-patterns
- Making a Verse class array @editable although MCP automation is assumed (as of v43.00, MCP cannot add elements).
- Dispatching by matching string keys.
- Shipping device @editable assignments to production without confirming they were saved.

## Related
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)
- [04_Gameplay_Platform/IslandAndProjectSettings](../04_Gameplay_Platform/IslandAndProjectSettings.md)
