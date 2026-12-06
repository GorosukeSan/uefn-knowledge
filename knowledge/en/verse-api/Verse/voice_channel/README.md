# voice_channel

> Summary: A `voice_channel` defines a group of agents who can communicate via voice chat. An agent can be a member of more than one `voice_channel`.Voice channels can accommodate 80 members of the channel's `Group`. Agents beyond this limit are not included in the chat.A chat participant in a `voice_channel` may be restricted from voice chat based on parental controls and/or user settings.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Chat`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# A `voice_channel` defines a group of agents who can communicate via voice chat.
# An agent can be a member of more than one `voice_channel`.Voice channels can accommodate 80 members of the channel's `Group`. Agents beyond this limit are not included in the chat.A chat participant in a `voice_channel` may be restricted from voice chat based on parental controls and/or user settings.
voice_channel<native><public>(member_info:subtype(has_voice_member_info)) := class<final>(chat_channel(member_info)):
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
