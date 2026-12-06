# conditional_button_device.Activate

> Summary: Activates this device. `Agent` is used as the instigator of the action.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Activates this device. `Agent` is used as the instigator of the action.
Activate<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to ActivatedEvent / NotEnoughItemsEvent and Activate(P)` → `activated=0 notEnough=1`
