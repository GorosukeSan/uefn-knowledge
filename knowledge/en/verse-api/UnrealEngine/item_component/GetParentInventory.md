# item_component.GetParentInventory

> Summary: Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Returns the inventory_component this item currently resides in. Fails if it cannot find a valid parent inventory.
GetParentInventory<native><final><public>()<decides><reads>:inventory_component
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetParentInventory before and after AddItem` → `before=none after=Inv`
- Partially verified (v44.00, in the editor): `GetParentInventory after AddItem → RemoveItem, and the item's parent entity` → `inInv=Inv afterRemove=none parentEntity=none`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Owner(Item:item_component)<reads>:?inventory_component =
    if (Inv := Item.GetParentInventory[]):
        option{Inv}
    else:
        false
```
