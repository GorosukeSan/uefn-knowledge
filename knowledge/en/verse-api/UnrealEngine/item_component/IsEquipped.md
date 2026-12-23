# item_component.IsEquipped

> Summary: Succeeds if this item is considered currently within an inventory and equipped.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Succeeds if this item is considered currently within an inventory and equipped.
IsEquipped<native><final><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `IsEquipped while outside the inventory / equipped / after RemoveItem while equipped` → `outside=false equipped=true afterRemoveFromInventory=false`
- v44.00: `IsEquipped after moving it, still equipped, to another inventory with AddItem` → `equippedInA=t afterMoveToB=f bEquipped=0`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Item:item_component):void =
    if (Item.IsEquipped[]):
        Print("equipped")
    else:
        Print("not equipped")
```
