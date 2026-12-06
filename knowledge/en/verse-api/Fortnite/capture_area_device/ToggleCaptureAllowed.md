# capture_area_device.ToggleCaptureAllowed

> Summary: Toggles between `AllowCapture` and `DisallowCapture`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `AllowCapture` and `DisallowCapture`.
ToggleCaptureAllowed<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GiveControl(P) on each ToggleCaptureAllowed` → `toggle1 events=1 toggle2 events=1`

## Notes
- In either state of ToggleCaptureAllowed, GiveControl(P) fired ControlChangeEvent once.
