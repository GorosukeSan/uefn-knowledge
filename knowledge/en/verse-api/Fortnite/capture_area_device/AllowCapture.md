# capture_area_device.AllowCapture

> Summary: Allows this device to be captured.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Allows this device to be captured.
AllowCapture<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DisallowCapture → AllowCapture → GiveControl(P)` → `giveControlAfterAllow events=1`
