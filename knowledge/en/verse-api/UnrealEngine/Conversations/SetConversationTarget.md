# Conversations.SetConversationTarget

> Summary: Sets the persona the player will attempt to prompt when they use the relevant hotkey. The persona must be in the voice channel with the player in order for the player to be able to successfully prompt.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Sets the persona the player will attempt to prompt when they use the relevant hotkey.
# The persona must be in the voice channel with the player in order for the player to be able to successfully prompt.
(Player:player where member_info:subtype(has_voice_member_info)).SetConversationTarget<native><public>((local:)Persona:persona_component, Channel:voice_channel(member_info))<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)
- Extension function: call `X.SetConversationTarget(...)` on a value of `player`

## Notes
- You cannot talk to a persona unless it is in the same voice channel as the player.

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Talk(Player:player, Persona:persona_component, Channel:voice_channel(has_voice_member_info))<transacts>:void =
    # このプレイヤーの声を、この persona との会話として扱う
    Player.SetConversationTarget(Persona, Channel)
```
