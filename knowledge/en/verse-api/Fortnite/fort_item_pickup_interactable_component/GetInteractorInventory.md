# fort_item_pickup_interactable_component.GetInteractorInventory

> Summary: fort_item_pickup_interactable_component.GetInteractorInventory
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
GetInteractorInventory<public>(Agent:agent)<transacts><decides>:inventory_component = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- Calling it on a player returned the untyped root inventory_component.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The kind of inventory returned by GetInteractorInventory[P]` → `interactorInventory=plain`
