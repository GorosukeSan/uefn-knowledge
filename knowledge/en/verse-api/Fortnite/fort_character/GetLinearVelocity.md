# fort_character.GetLinearVelocity

> Summary: Returns a ‘fort_character’s linear velocity in meters/second.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns a ‘fort_character’s linear velocity in meters/second.
GetLinearVelocity<public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetLinearVelocity while standing still` → `standing=(L=0.000000,U=0.000000,F=0.000000)`
