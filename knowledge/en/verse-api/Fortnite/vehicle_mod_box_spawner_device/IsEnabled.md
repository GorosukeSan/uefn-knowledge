# vehicle_mod_box_spawner_device.IsEnabled

> Summary: Succeeds if the object is enabled, fails if it's disabled.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the object is enabled, fails if it's disabled.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled[] as placed` → `true`
