# shieldable.SetShield

> Summary: Sets the shield state of the object. * Shield state will be clamped between 0.0 and `MaxShield`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Sets the shield state of the object.
# * Shield state will be clamped between 0.0 and `MaxShield`.
SetShield<public>(Shield:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetShield(30) → restore` → `max=100.000000 set30=30.000000 before=0.000000`
