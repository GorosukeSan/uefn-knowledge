# capture_area_device.GetHeight

> Summary: Returns the *Capture Height* (in meters) of the capture area.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Capture Height* (in meters) of the capture area.
GetHeight<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetHeight as placed` → `0.250000`
