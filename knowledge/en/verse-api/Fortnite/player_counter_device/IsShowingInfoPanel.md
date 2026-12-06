# player_counter_device.IsShowingInfoPanel

> Summary: Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
IsShowingInfoPanel<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsShowingInfoPanel[] as placed` → `false`
