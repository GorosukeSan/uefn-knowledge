# scout_spire_device.IsSpawned

> Summary: Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
IsSpawned<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
