# fort_character.GetViewRotation

> Summary: Returns the rotation where this `fort_character` is looking or aiming at.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the rotation where this `fort_character` is looking or aiming at.
GetViewRotation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `GetViewLocation and the character's position` → `viewLoc=(X=-459.000000,Y=126.000000,Z=171.000000) charLoc=(X=-245.795120,Y=3.283064,Z=102.849461)`
