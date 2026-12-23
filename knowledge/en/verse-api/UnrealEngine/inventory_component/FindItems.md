# inventory_component.FindItems

> Summary: Returns a list of all items within this inventory and its descendant inventories.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 2930}
# Returns a list of all items within this inventory and its descendant inventories.
FindItems<native><final><public>()<reads>:generator(entity)

# Returns a list of all items (of a specific type) within this inventory and its descendant inventories.
FindItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 2930}` (usable in projects uploaded with v29.30 or later)

## Behavior summary
- `<reads>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With nested Inv > Sub > Item, FindItems() / FindItems(item_component) / GetItems() on Inv` → `findGenerator=2 findTyped=2 getItems=1 subGetItems=1`
- Partially verified (v44.00, in the editor): `A different nesting depth: three levels (Inv > Sub1 > Sub2, with an item directly under each) and the number of FindItems (generator / typed), GetItems and FindInventories` → `3 levels, Inv>[Sub1,X] Sub1>[Sub2,Y] Sub2>[Z]: find(Inv)=5 findTyped(Inv)=5 get(Inv)=2 get(Sub1)=2 get(Sub2)=1 find(Sub1)=3 findInventories(Inv)=2`
- Partially verified (v44.00, in the editor): `Another build order and round trip: add leaves first and stack from the bottom. Then remove Sub1 from Inv and see how the FindItems counts on Inv and Sub1 change` → `built bottom-up: find(Inv)=2 get(Inv)=2 find(Sub1)=0 | Inv.RemoveItem(Sub1)=ok: find(Inv)=1 get(Inv)=1 find(Sub1)=0`
- Partially verified (v44.00, in the editor): `FindItems on Inv > Sub > Item (is the nested inventory itself counted as an item?)` → `invFind=2 invGet=1 subGet=1 subFind=1`

## Notes
- With a nested Inv > Sub > Item, FindItems returns 2 items and GetItems returns 1.

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CountAll(Bag:inventory_component)<transacts>:int =
    # 子孫のインベントリの中も含めて数える
    var Count:int = 0
    for (Item : Bag.FindItems()):
        set Count += 1
    Count
```
