# fort_character.IsInAir

> Summary: Succeeds if this `fort_character` is standing in the air.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is standing in the air.
IsInAir<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `TeleportTo the character 20m up and call Is...[] after 0.1 seconds (in the air) → after 2 seconds (landed)` → `air=1 falling=1 ground=0 velUp=-7.645139 | later air=0 ground=1`
