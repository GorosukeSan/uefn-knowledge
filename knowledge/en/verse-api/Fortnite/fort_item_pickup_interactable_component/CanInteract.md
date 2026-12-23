# fort_item_pickup_interactable_component.CanInteract

> Summary: fort_item_pickup_interactable_component.CanInteract
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
CanInteract<native><override>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior summary
- It succeeds on a held item placed in the world, fails after Disable, and succeeds again after Enable (verified (v44.00, in the editor): in 2 directions, disabling and restoring).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanInteract[P] of a held item placed in the world, after Disable, after Enable` → `inWorld canInteract=t disabled=f reEnabled=t`
- Partially verified (v44.00, in the editor): `CanInteract[P] of a held item in the inventory` → `inInventory canInteract=f`
