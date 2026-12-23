# voice_channel

> Summary: A `voice_channel` defines a group of agents who can communicate via voice chat. An agent can be a member of more than one `voice_channel`.Voice channels can accommodate 80 members of the channel's `Group`. Agents beyond this limit are not included in the chat.A chat participant in a `voice_channel` may be restricted from voice chat based on parental controls and/or user settings.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# A `voice_channel` defines a group of agents who can communicate via voice chat.
# An agent can be a member of more than one `voice_channel`.Voice channels can accommodate 80 members of the channel's `Group`. Agents beyond this limit are not included in the chat.A chat participant in a `voice_channel` may be restricted from voice chat based on parental controls and/or user settings.
voice_channel<native><public>(member_info:subtype(has_voice_member_info)) := class<final>(chat_channel(member_info)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Chat/voice_channel:)Chat_voice_channel_Variance_Inherited<private>():tuple(member_info) = external {}

    (/Verse.org/Chat/voice_channel:)Chat_voice_channel_Variance<private>(:member_info, :member_info, :member_info):tuple() = external {}

    # Allows users to communicate on the channel.
    Enable<override><native>():void

    # Disables users from communicating on the channel.
    Disable<override><native>():void

    # Returns if any user can communicate on the channel.
    IsEnabled<override><native>()<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4220}
    # Checks to see if a given member is speaking on the `voice_channel`.
    # Fails if the agent is not a member of the channel, or is not currently speaking.
    IsMemberSpeaking<native><public>(Agent:agent)<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4220}
    # Signalled when a member of this channel starts speaking on it.
    # Returns a subscribable with a payload of the speaking `agent`.
    BeginBroadcastEvent<public>():listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4220}
    # Signalled when a member of this channel stops speaking on it.
    # Returns a subscribable with a payload of the `agent` that stopped speaking.
    EndBroadcastEvent<public>():listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4220}
    # Signalled when a member's `CanBroadcast` changes while they hold one of the channel's slots.
    # Returns a subscribable with a payload of the member and their new `CanBroadcast` value.
    CanBroadcastChangeEvent<public>():listenable(tuple(agent, logic)) = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Chat_voice_channel_Variance_Inherited](Chat_voice_channel_Variance_Inherited.md) |  |
| [Chat_voice_channel_Variance](Chat_voice_channel_Variance.md) |  |
| [Enable](Enable.md) | Allows users to communicate on the channel. |
| [Disable](Disable.md) | Disables users from communicating on the channel. |
| [IsEnabled](IsEnabled.md) | Returns if any user can communicate on the channel. |
| [IsMemberSpeaking](IsMemberSpeaking.md) | Checks to see if a given member is speaking on the `voice_channel`. Fails if the agent is not a member of the channel, o |
| [BeginBroadcastEvent](BeginBroadcastEvent.md) | Signalled when a member of this channel starts speaking on it. Returns a subscribable with a payload of the speaking `ag |
| [EndBroadcastEvent](EndBroadcastEvent.md) | Signalled when a member of this channel stops speaking on it. Returns a subscribable with a payload of the `agent` that |
| [CanBroadcastChangeEvent](CanBroadcastChangeEvent.md) | Signalled when a member's `CanBroadcast` changes while they hold one of the channel's slots. Returns a subscribable with |

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

team_voice_info := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

TeamName<localizes>:message = "Team"

# チャンネルを作って entity に登録する
OpenChannel(E:entity, G:agent_group(team_voice_info)):void =
    Channel := voice_channel(team_voice_info){Name := TeamName, Group := G}
    Result := E.AddChatChannel(Channel)
    if (Result.GetError[]):
        Print("add failed")
```
