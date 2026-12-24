# voice_channel
> Summary: A voice chat room for chosen members. Verse can also tell who is speaking.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## How to use it
A radio. Events tell you when to show a mark above the person speaking.

(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

radio_member := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

RadioName<localizes>:message = "Radio"

radio_component<public> := class<final_super>(component):
    Listeners:agent_group(radio_member) = agent_group(radio_member){}
    var ActiveChannel:?voice_channel(radio_member) = false
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Channel := voice_channel(radio_member):
            Name := RadioName
            Group := Listeners
        Added := Entity.AddChatChannel(Channel)
        if (Added.GetSuccess[]):
            set ActiveChannel = option{Channel}
            set Subscriptions = array:
                Channel.BeginBroadcastEvent().Subscribe(OnSpeakBegin)
                Channel.EndBroadcastEvent().Subscribe(OnSpeakEnd)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        if (Channel := ActiveChannel?):
            Removed := Entity.RemoveChatChannel(Channel)
            if (Removed.GetError[]):
                Print("Could not remove the channel")
        set ActiveChannel = false
        (super:)OnEndSimulation()

    PickUp<public>(Agent:agent):void =
        Listeners.AddMember(Agent, radio_member{})

    PutDown<public>(Agent:agent):void =
        Listeners.RemoveMember(Agent)

    OnSpeakBegin(Agent:agent):void =
        Print("Started speaking")

    OnSpeakEnd(Agent:agent):void =
        Print("Stopped speaking")
```

Registering, and adding and removing members, work the same as for a [text_channel](../text_channel/README.md).

## Behavior and notes
### Listeners
Set `CanBroadcast` in the member info to `false` for people who can hear but not speak, such as an audience. `CanBroadcastChangeEvent()` arrives at that moment with the member and the new value (v44.00).

### Checking who speaks
`IsMemberSpeaking[Agent]` fails both for someone who is not a member and for a member who is silent. To tell "left" from "silent", also look at `GetMemberMap()` of the group.

The events come from functions, so write `BeginBroadcastEvent()` with parentheses before `Subscribe`.

### Limits
Up to 80 members. Players whose parental controls or settings turn voice chat off hear nothing even as members. Do not rely on voice alone for information the game needs; show it on screen as well.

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
| Function | Description |
| --- | --- |
| `BeginBroadcastEvent` | Returns the event sent when a member starts speaking. |
| `EndBroadcastEvent` | Returns the event sent when a member stops speaking. |
| `CanBroadcastChangeEvent` | Returns the event sent when a member's permission to speak changes. |
| `IsMemberSpeaking` | Succeeds if this member is speaking now. |
| `Enable` | Allows speaking. |
| `Disable` | Stops everyone from speaking while keeping the members. |
| `IsEnabled` | Succeeds if not stopped. Enabled by default. |
| `Chat_voice_channel_Variance`, `Chat_voice_channel_Variance_Inherited` | Internal to the engine. Cannot be called. |

## Related
- [Chat channels](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
