# inventory_component.AddItemDistribute

> Summary: Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
AddItemDistribute<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior summary
- In an Inv with a nested Sub, without doing anything it went into Inv itself. When a component on the Sub entity chose Sub with find_inventory_event, it went into Sub (verified (v44.00, in the editor): 2 directions, Inv when not choosing and Sub when choosing).
- AddItemDistribute of an assault rifle / held item into the player's root inventory errored, and it went nowhere.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItemDistribute to an Inv that has a nested inventory Sub` → `subAdded=ok distribute=ok added=1 placedIn=Inv invItems=2 subItems=0`
- Partially verified (v44.00, in the editor): `AddItemDistribute on an inventory without nesting (does it become the same as AddItem?) and events` → `ret=added=1 parent=Inv events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- Partially verified (v44.00, in the editor): `A component of the nested Sub chooses Sub with priority 5 in find_inventory_event → AddItemDistribute` → `ret=ok placedIn=Sub spy: find=1:set(prio=1.000000) addQ=2(mine) removeQ=0 equipQ=0 unequipQ=0`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Pick(Bag:inventory_component, Item:entity)<transacts>:void =
    # 入れ子のインベントリも含めて入れる
    R := Bag.AddItemDistribute(Item, ?AllowMergeItems := true)
    if (Added := R.GetSuccess[]):
        Print("added: {Added.AddedItems.Length}")
    else:
        Print("could not add")
```
