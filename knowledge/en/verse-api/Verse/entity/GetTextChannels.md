# entity.GetTextChannels

> Summary: Returns the `text_channel`s registered on the simulation this `entity` belongs to
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4240}
# Returns the `text_channel`s registered on the simulation this `entity` belongs to
(Entity:entity).GetTextChannels<native><public>()<reads>:[]text_channel(has_text_member_info)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4240}` (usable in projects uploaded with v42.40 or later)
- Extension function: call `X.GetTextChannels(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTextChannels().Length of the simulation entity, a new entity and a player` → `sim=0 fresh=0 player=0`
