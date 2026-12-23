# inventory_component.GetInventories

> Summary: Returns a list of sub-inventories of this inventory only.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Returns a list of sub-inventories of this inventory only.
GetInventories<native><final><public>()<reads>:[]inventory_component
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior summary
- 9 on the player's root inventory (the 9 fort kinds).
- `<reads>`.

## Behavior in the editor
- v44.00: `AddItem an entity that is both an inventory and an item → GetInventories` → `addSub=ok inventories=1`
- v44.00: `GetInventories / FindInventories on an Inv that has a Sub put in as an item and an inventory Child attached to a plain child entity` → `getInventories=2 findInventories=2`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SubCount(Bag:inventory_component)<reads>:int =
    # 直下のインベントリだけ
    Bag.GetInventories().Length
```
