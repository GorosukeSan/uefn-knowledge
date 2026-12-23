# Conversations.GetConversationTarget

> Summary: Retrieve the persona and channel the player is currently bound to prompt.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Retrieve the persona and channel the player is currently bound to prompt.
(Player:player).GetConversationTarget<native><public>()<decides><reads>:tuple(persona_component, voice_channel(has_voice_member_info))
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)
- Extension function: call `X.GetConversationTarget(...)` on a value of `player`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetConversationTarget on a player with no conversation partner set` → `none`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Report(Player:player):void =
    if (Target := Player.GetConversationTarget[]):
        Print("talking to a persona")
    else:
        Print("no conversation")
```
