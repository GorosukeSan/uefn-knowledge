# Conversations (module)

> Summary: The module for talking with AI characters by voice. It covers a character's personality and voice, and whom each player is talking to.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## How to use it
A player can only talk to the partner chosen with `SetConversationTarget`. This picks the NPC for a player who comes near and clears it when they leave.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

talk_member := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

talk_spot := class:
    Persona:persona_component
    Channel:voice_channel(talk_member)

    OnNear(Player:player):void =
        Player.SetConversationTarget(Persona, Channel)

    OnLeft(Player:player):void =
        Player.ClearConversationTarget()
```

Both the player and the NPC must be in the channel. If either is missing, there is no error; the NPC simply never answers.

## Behavior and notes
It left Experimental in v41.30, so islands that use it can be published, except brand islands. The characters answer only in English.

For making the channel and the project settings you need, see [talking with AI characters](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md).

## Functions
| Function | Description |
| --- | --- |
| `SetConversationTarget` (extension) | Chooses whom the player talks to |
| `ClearConversationTarget` (extension) | Clears the partner. No error if there is none |
| `GetConversationTarget` (extension) | Returns the current partner and channel. Fails if there is none |
| `ai_description` | Attribute that explains a field to the AI |

## Related
- [persona_component](../persona_component/README.md)
- [ai_session](../ai_session/README.md)
- [voice_model](../voice_model/README.md)
