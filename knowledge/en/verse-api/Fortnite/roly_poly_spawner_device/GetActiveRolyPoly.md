# roly_poly_spawner_device.GetActiveRolyPoly

> Summary: roly_poly_spawner_device.GetActiveRolyPoly
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
