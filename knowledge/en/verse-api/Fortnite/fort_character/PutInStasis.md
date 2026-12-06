# fort_character.PutInStasis

> Summary: Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
PutInStasis<public>(Args:stasis_args)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetLinearVelocity during PutInStasis → movement after 0.3 seconds → Release` → `moved=0.000000`
