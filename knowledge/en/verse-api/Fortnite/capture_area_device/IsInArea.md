# capture_area_device.IsInArea

> Summary: Is true when `Agent` is in the Capture Area.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true when `Agent` is in the Capture Area.
IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsInArea[P] (the player is outside the area)` → `inArea=false`

## Notes
- `TeleportTo` to exactly the floor height at the center of the area failed. Shifting it up by 150 succeeded. When using it to test, send the target a little higher.
