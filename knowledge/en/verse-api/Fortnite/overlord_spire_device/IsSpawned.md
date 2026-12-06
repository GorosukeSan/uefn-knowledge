# overlord_spire_device.IsSpawned

> Summary: Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
IsSpawned<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsSpawned[]` → `true`
