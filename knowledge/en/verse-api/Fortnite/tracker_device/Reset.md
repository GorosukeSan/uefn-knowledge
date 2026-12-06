# tracker_device.Reset

> Summary: Resets the progress for `Agent` (and any `agent`s sharing progress).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the progress for `Agent` (and any `agent`s sharing progress).
(/Fortnite.com/Devices/tracker_device:)Reset<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetValue(P, 3) → Reset(P) → GetValue(P)` → `afterReset=0`
