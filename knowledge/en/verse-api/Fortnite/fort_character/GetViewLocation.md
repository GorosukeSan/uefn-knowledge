# fort_character.GetViewLocation

> Summary: Returns the location where this `fort_character` is looking or aiming from.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the location where this `fort_character` is looking or aiming from.
GetViewLocation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetViewLocation and the position of the character's entity` → `view=(X=-459.000000,Y=126.000000,Z=171.000000) entity=(L=-3.283064,U=102.849461,F=-245.795120)`
