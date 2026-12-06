# player_counter_device.GetTargetCount

> Summary: Returns the number of players required for this counter to succeed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the number of players required for this counter to succeed.
GetTargetCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTargetCount as placed` → `2`
