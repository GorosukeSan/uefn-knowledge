# fort_projectile_component.GetSource

> Summary: The entity this projectile originated from (e.g. the weapon/launcher or ability effect).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The entity this projectile originated from (e.g. the weapon/launcher or ability effect).
GetSource<native><public>()<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
