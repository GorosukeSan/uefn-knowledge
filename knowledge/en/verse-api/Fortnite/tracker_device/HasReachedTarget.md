# tracker_device.HasReachedTarget

> Summary: Is true if `Agent` has reached the *TargetValue* for the tracker.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if `Agent` has reached the *TargetValue* for the tracker.
HasReachedTarget<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTarget(2) → HasReachedTarget[P] at each of SetValue(P, 1) / (P, 2)` → `value1=false value2=true`
