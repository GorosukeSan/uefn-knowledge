# entity.GetTextChannels

> Summary: Returns the `text_channel`s registered on the simulation this `entity` belongs to
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Specification
- Whether called with the player entity, a new entity or the simulation entity, the result is the same within the same simulation (UEFN editor record: `sim=0 fresh=0 player=0`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 全テキストチャンネルを止める
DisableAllText(E:entity):void =
    for (T : E.GetTextChannels()):
        T.Disable()
```
