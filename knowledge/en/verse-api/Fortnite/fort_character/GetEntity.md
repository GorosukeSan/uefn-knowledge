# fort_character.GetEntity

> Summary: Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
GetEntity<public>()<transacts><decides>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Number of components, parent, and children of the character's entity` → `ok comps=7 parentIsSim=true children=0`
- Partially verified (v44.00, in the editor): `Which movement components the character's entity has (GetComponent one by one)` → `locomotion=y sprint=y crouch=y jump=y skydive=y glide=y swim=y slide=y mantle=y hurdle=y boosted_jump=y down_but_not_out=y strafe=y`
