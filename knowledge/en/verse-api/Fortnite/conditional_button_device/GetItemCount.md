# conditional_button_device.GetItemCount

> Summary: Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
GetItemCount<public>(Agent:agent, KeyItemIndex:int):int = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemCount(P, 0 / 1) (no items given)` → `0=0 1=0`
