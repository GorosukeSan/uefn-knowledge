# item_component.PickUp

> Summary: Fails if this item is already in an inventory, or the inventory cannot accept the item.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Fails if this item is already in an inventory, or the inventory cannot accept the item.
PickUp<native><public>(Inventory:inventory_component)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- A held item placed in the world is picked up by the player with `fort_item_pickup_interactable_component` (from Verse it can also be put in with PickUp).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PickUp[Inv] an item placed in the scene` → `pickup=ok items=1`
- Partially verified (v44.00, in the editor): `PickUp[Inv] an item put out with Drop[] → again (does it fail because it is already in?)` → `pickUp=ok again=ok parent=Inv events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Take(Item:item_component, Bag:inventory_component)<transacts>:void =
    if (Item.PickUp[Bag]):
        Print("picked up")
```
