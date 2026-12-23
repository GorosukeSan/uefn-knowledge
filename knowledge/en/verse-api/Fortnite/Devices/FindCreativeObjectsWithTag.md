# Devices.FindCreativeObjectsWithTag

> Summary: Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `entity` that is not in the scene.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.FindCreativeObjectsWithTag(...)` on a value of `entity`
- `@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With a tag attached nowhere, search by type / search by value (from an entity)` → `byType=0 byValue=0`

## Notes
- The overload that takes a tag instance is deprecated

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

door_tag := class(tag){}

# シミュレーション entity から、door_tag を持つオブジェクトを探す。
findcreativeobjectswithtag_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        if (Entity := GetSimulationEntity[]):
            var Count:int = 0
            for (Object : Entity.FindCreativeObjectsWithTag(door_tag)):
                set Count += 1
            Print("door_tag のオブジェクト: {Count} 個")
```
