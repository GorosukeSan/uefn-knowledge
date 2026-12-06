# fort_character.ReleaseFromStasis

> Summary: Release this `fort_character` from stasis.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Release this `fort_character` from stasis.
ReleaseFromStasis<public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PutInStasis → SetLinearVelocity(up 1500) → rise after 0.3 seconds → Release → again` → `inStasisRose=0.000000 releasedRose=0.000000`
