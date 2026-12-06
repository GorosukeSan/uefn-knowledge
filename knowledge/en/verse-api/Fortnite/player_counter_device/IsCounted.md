# player_counter_device.IsCounted

> Summary: Is true if `Agent` is currently counted by this device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if `Agent` is currently counted by this device.
IsCounted<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsCounted[P] before and after Register` → `before=false afterRegister=true`
