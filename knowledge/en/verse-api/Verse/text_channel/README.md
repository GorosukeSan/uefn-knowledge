# text_channel
> Summary: A text chat room for chosen members, for example a team or spectators only.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

spectator_text_member := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

SpectatorRoomName<localizes>:message = "Spectators"

spectator_chat_component<public> := class<final_super>(component):
    Spectators:agent_group(spectator_text_member) = agent_group(spectator_text_member){}
    var ActiveChannel:?text_channel(spectator_text_member) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Channel := text_channel(spectator_text_member):
            Name := SpectatorRoomName
            Group := Spectators
        Added := Entity.AddChatChannel(Channel)
        if (Added.GetSuccess[]):
            set ActiveChannel = option{Channel}
        else:
            Print("Could not register the channel")

    OnEndSimulation<override>():void =
        if (Channel := ActiveChannel?):
            Removed := Entity.RemoveChatChannel(Channel)
            if (Removed.GetError[]):
                Print("Could not remove the channel")
        set ActiveChannel = false
        (super:)OnEndSimulation()

    Join<public>(Agent:agent):void =
        Spectators.AddMember(Agent, spectator_text_member{})

    Leave<public>(Agent:agent):void =
        Spectators.RemoveMember(Agent)
```

Three things are needed: a set of members ([agent_group](../agent_group/README.md)), registration with `AddChatChannel`, and adding the members. A channel that is only created cannot be used by anyone. To close the room, take the registration back with `RemoveChatChannel`.

## Behavior and notes
### Members who cannot write
Set `CanSend` in the member info to `false` for read-only members. To let eliminated players only watch, call `AddMember` again for them with `CanSend := false`. To silence everyone for a while, use `Disable`; the members stay.

This only stops this channel. Players can still write in the standard chat of the island, so it does not fully mute anyone.

### When messages do not arrive
With *Text Chat Scope* set to *None* in the island settings, no text chat works on the island. With *Team*, members of another island team do not see the messages even in the same channel. Players whose parental controls or settings turn chat off receive nothing.

The limit is 100 members. The v44.10 digest has no function to read what was written, so passwords typed into chat are not possible; use buttons or similar instead.

`MessageStyle` changes colors and the label; the style of a member takes precedence ([complete guide](../../../uefn/04_Gameplay_Platform/ChatChannels.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4240}
# A `text_channel` defines a group of agents who can communicate via text chat.
# An agent can be a member of more than one `text_channel`.
# Text channels can accommodate 100 members of the channel's `Group`. Agents beyond this limit are not included in the chat.
# A chat participant in a `text_channel` may be restricted from text chat based on parental controls and/or user settings.
text_channel<native><public>(member_info:subtype(has_text_member_info)) := class<final>(chat_channel(member_info)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Chat/text_channel:)Chat_text_channel_Variance_Inherited<private>():tuple(member_info) = external {}

    (/Verse.org/Chat/text_channel:)Chat_text_channel_Variance<private>(:member_info, :member_info, :member_info):tuple() = external {}

    # The color of system and platform messages sent to the chat feed.
    # For example, when a user starts writing to a chat channel, a system message tells them so, "Now chatting in Team Red."
    var SystemMessageColor<public>:color = external {}

    # Message color and name presentation for the channel.
    # A member carrying their own `MessageStyle` overrides this one.
    var MessageStyle<public>:text_message_style = external {}

    # Allows users to communicate on the channel.
    Enable<override><native>():void

    # Disables users from communicating on the channel.
    Disable<override><native>():void

    # Returns if any user can communicate on the channel.
    IsEnabled<override><native>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4240}` (usable in projects uploaded with v42.40 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SystemMessageColor` | `color` | Color of system messages such as "Now chatting in …". |
| `MessageStyle` | `text_message_style` | Color of messages and the label after the name. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Allows writing. |
| `Disable` | Stops everyone from writing while keeping the members. |
| `IsEnabled` | Succeeds if not stopped. Enabled by default. |
| `Chat_text_channel_Variance`, `Chat_text_channel_Variance_Inherited` | Internal to the engine. Cannot be called. |

## Related
- [Chat channels](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
- [voice_channel](../voice_channel/README.md)
