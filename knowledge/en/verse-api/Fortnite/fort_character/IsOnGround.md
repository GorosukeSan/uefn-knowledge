# fort_character.IsOnGround

> Summary: Succeeds if this `fort_character` is standing on the ground.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Succeeds if this `fort_character` is standing on the ground.
IsOnGround<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Each Is...[] while standing` → `active=1 ground=1 air=0 falling=0 crouch=0 water=0 glide=0 fly=0 dbno=0`
