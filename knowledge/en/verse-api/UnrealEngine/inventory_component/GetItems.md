# inventory_component.GetItems

> Summary: Returns a list of items within this inventory only.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Returns a list of items within this inventory only.
GetItems<native><final><public>()<reads>:[]entity

# Returns a list of items (of a specific type) within this inventory only.
GetItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior summary
- `<reads>`.

## Behavior in the editor
- Still partially verified: narrowing by type (whether the count changes with a type other than item_component)
- Partially verified (v44.00, in the editor): `A different count and way of observing: number of GetItems / typed GetItems / FindItems on an Inv with 2 directly under it + a nested Sub (1 inside the Sub). Also after removing the item inside the nest with Inv.RemoveItem` → `Inv>[A,B,Sub] Sub>[C]: get(Inv)=3 getTyped(Inv)=3 get(Sub)=1 find(Inv)=4 | Inv.RemoveItem(C, a nested item)=ok: get(Inv)=3 get(Sub)=0 find(Inv)=3`
- Partially verified (v44.00, in the editor): `Round trip: move an item in Sub out of Sub directly under Inv, and see how the GetItems / FindItems counts change` → `C inside Sub: get(Inv)=1 get(Sub)=1 find(Inv)=2 | moved C: Sub.RemoveItem=ok Inv.AddItem=ok: get(Inv)=2 get(Sub)=0 find(Inv)=2 parentInvOfC=Inv`
- Partially verified (v44.00, in the editor): `GetItems() / GetItems(item_component) / FindItems() with one item` → `all=1 typed=1 find=1`
- Partially verified (v44.00, in the editor): `GetItems() and GetItems(item_component) after putting in 4 and removing 1` → `afterAdd4Remove1=3 typed=3 invContainsRemoved=f`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ItemCount(Bag:inventory_component)<reads>:int =
    # このインベントリの直下にあるアイテム
    Bag.GetItems().Length
```
