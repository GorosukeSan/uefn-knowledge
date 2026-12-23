# entity.AddChatChannel

> Summary: Registers a `chat_channel` to the simulation this `entity` belongs to. Fails if the channel's `agent_group` already has more members than the channel type's limit. * Voice Chat Max Size = 80 participants. * Text Chat Max Size = 100 participants.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Registers a `chat_channel` to the simulation this `entity` belongs to.
# Fails if the channel's `agent_group` already has more members than the channel type's limit.
# * Voice Chat Max Size = 80 participants.
# * Text Chat Max Size = 100 participants.
(Entity:entity where MemberInfo:subtype(member_info_interface)).AddChatChannel<native><public>(Channel:chat_channel(MemberInfo)):result(void, add_channel_error)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)
- Extension function: call `X.AddChatChannel(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddChatChannel the first text_channel of the simulation entity to a new entity (twice, and remove at the end)` → `no channel on sim entity`

## Specification
- The procedure of taking a text_channel from the simulation entity and passing it is not verified in the UEFN editor (`no channel on sim entity`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

member_info := class(has_voice_member_info){}

# シミュレーションにボイスチャンネルを登録する
Register(E:entity, Channel:voice_channel(member_info)):void =
    if (Sim := E.GetSimulationEntity[]):
        Result := Sim.AddChatChannel(Channel)
        if (Failure := Result.GetError[]):
            Print("AddChatChannel failed")
```
