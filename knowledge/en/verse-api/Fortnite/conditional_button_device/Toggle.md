# conditional_button_device.Toggle

> Summary: Toggles the conditional button state. `Agent` is used as the instigator of the action.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles the conditional button state. `Agent` is used as the instigator of the action.
Toggle<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Toggle(P) → number of ActivatedEvent / NotEnoughItemsEvent` → `activated=0 notEnough=0`
