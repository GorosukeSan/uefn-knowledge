# shieldable.GetShield

> Summary: Returns the shield state of the object. This value will be between 0.0 and `MaxShield`
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the shield state of the object. This value will be between 0.0 and `MaxShield`
GetShield<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetShield(25) → GetShield → restore` → `set25=25.000000 restored=0.000000`
