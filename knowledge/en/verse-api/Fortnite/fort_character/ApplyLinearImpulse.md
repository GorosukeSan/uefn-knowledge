# fort_character.ApplyLinearImpulse

> Summary: Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
ApplyLinearImpulse<public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `ApplyLinearImpulse of 50000 upward → velocity after 0.1 seconds` → `v0=(L=0.000000,U=0.000000,F=0.000000) v1=(L=0.000000,U=0.000000,F=0.000000)`
