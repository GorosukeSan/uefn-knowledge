# shieldable.GetMaxShield

> Summary: Returns the maximum shield state of the object. This value will be between 0.0 and Inf.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the maximum shield state of the object. This value will be between 0.0 and Inf.
GetMaxShield<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetMaxShield / GetShield right after spawning` → `maxShield=100.000000 shield=0.000000`
