# fort_item_pickup_interactable_component.GetInteractorInventory

> Summary: fort_item_pickup_interactable_component.GetInteractorInventory
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
GetInteractorInventory<public>(Agent:agent)<transacts><decides>:inventory_component = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
