# overlord_spire_device.IsActivated

> Summary: If this Spire is currently activated. * Succeeds if activated. Fails if deactivated * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsActivated[] with activation distance 0` → `false`
