# fort_character.SetLinearVelocity

> Summary: Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetLinearVelocity of 1500 upward → GetLinearVelocity and height after 0.05 seconds` → `velUpAfter0.05=0.000000 roseAfter0.35=0.000000`

## Notes
- No effect if physics is disabled
