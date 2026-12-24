# icon_component
> Summary: Gives an entity a picture. It represents the entity in inventories and shops.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to keep the picture of an item on the item itself. The list screen then needs no table of images per kind, and its code stays the same when you add items. Names and descriptions go into [description_component](../description_component/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/SceneGraph }

# Returns the picture of an item as a 64×64 widget. Fails if there is no icon_component
MakeIcon(Item:entity)<transacts><decides>:texture_block =
    Picture := Item.GetComponent[icon_component].Icon
    texture_block:
        DefaultImage := Picture
        DefaultDesiredSize := vector2{X := 64.0, Y := 64.0}
```

It fails for an item without an `icon_component`. Call it as `if (Icon := MakeIcon[Item])` and show only text when it fails.

## Declaration
```verse
# Component that holds an icon for an entity.
icon_component<native><public> := class<final_super>(component, has_icon):
    var Icon<override>:texture = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Icon` | `texture` | The picture. |

## Functions
| Function | Description |
| --- | --- |
| `OnBeginSimulation`, `OnEndSimulation` | Handle the start and end of the component. |
