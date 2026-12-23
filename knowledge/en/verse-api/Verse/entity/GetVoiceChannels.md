# entity.GetVoiceChannels

> Summary: Returns the `voice_channel`s registered on the simulation this `entity` belongs to
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Returns the `voice_channel`s registered on the simulation this `entity` belongs to
(Entity:entity).GetVoiceChannels<native><public>()<reads>:[]voice_channel(has_voice_member_info)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)
- Extension function: call `X.GetVoiceChannels(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Number of voice and text channels for the player and the simulation entity` → `voice=1 text=0 sim=1`

## Specification
- UEFN editor record: calling with either the player or the simulation entity gives the same count (`voice=1 sim=1`). It is per simulation; calling with the player entity looks at the same simulation.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# ボイスチャンネルの数
VoiceCount(E:entity)<reads>:int =
    E.GetVoiceChannels().Length
```
