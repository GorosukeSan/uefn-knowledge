# item_component.Drop

> Summary: Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory. Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>()<transacts><decides>:void

# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already in the world. The transform of the dropped item will be set to WorldTransform.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>(WorldTransform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- **Dropping again also succeeded** (the digest says "fails if already in the world") (verified (v44.00, in the editor): 2 ways, the version with a position and the one without).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Drop[] an item from the inventory` → `drop=ok items=0 parentInv=none`
- Partially verified (v44.00, in the editor): `Drop[WorldTransform] at a specified position → Drop again` → `dropAt=ok pos=(L=333.000000,U=0.000000,F=0.000000) inScene=t parentInv=none dropAgain=ok events: add=1 remove=1 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- Partially verified (v44.00, in the editor): `Drop[] an item that is in nothing (outside the scene) → again` → `orphanDrop=ok inScene=t again=ok`

## Example
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Throw(Item:item_component)<transacts>:void =
    # インベントリから出して世界に置く
    if (Item.Drop[]):
        Print("dropped")
```
