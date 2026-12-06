# item_component.Drop

> Summary: Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory. Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Drop[] an item from the inventory` → `drop=ok items=0 parentInv=none`
