# capture_area_device.GiveControl

> Summary: Gives control of this device to the capturing `agent`'s team.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gives control of this device to the capturing `agent`'s team.
GiveControl<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Reset → subscribe to ControlChangeEvent and GiveControl(P)` → `controlChangeEvents=1`
