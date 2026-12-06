# pulse_trigger_device.GetLoopCount

> Summary: Returns the total number of times this pulse will complete before ending. `0` indicates the pulse will continue indefinitely.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total number of times this pulse will complete before ending.
# `0` indicates the pulse will continue indefinitely.
GetLoopCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetLoopCount` → `1`
