# overlord_spire_device.IsDestroyed

> Summary: Succeeds if this Spire's health has reached 0. Fails otherwise
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if this Spire's health has reached 0. Fails otherwise
IsDestroyed<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsDestroyed[]` → `false`
