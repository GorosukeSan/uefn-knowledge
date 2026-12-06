# disguise_device.IsAnyDisguiseApplied

> Summary: Succeeds if the provided `player` has any disguise applied. Includes disguises applied by any disguise device, or by a disguise kit.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Succeeds if the provided `player` has any disguise applied.
# Includes disguises applied by any disguise device, or by a disguise kit.
IsAnyDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
