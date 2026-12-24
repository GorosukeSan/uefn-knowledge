# Creating text and voice chat channels from Verse

> Summary: use `text_channel` / `voice_channel` in `/Verse.org/Chat` to set who talks to whom per room or team, whether members can speak (`CanSend` / `CanBroadcast`), colors and labels, and to detect who is speaking. Nothing works without an `agent_group`, registration with `AddChatChannel` and `Enable`.
> Applies to: UEFN v44.00

## Problem / Background
- Creating a channel does nothing by itself. It needs a set of members (`agent_group`), registration with the simulation (`AddChatChannel`) and enabling.
- Member information is an interface (`has_text_member_info` / `has_voice_member_info`), so you write the implementing class yourself.

## Solution

### 1. Order of assembly
This component opens one channel for a room, adds people who join and removes those who leave (type-checked, v44.00).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }

room_text_member := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

room_chat_component<public> := class<final_super>(component):

    RoomName<localizes>:message = "Room"

    var Group:?agent_group(room_text_member) = false
    var Channel:?text_channel(room_text_member) = false
    var ChatHost:?entity = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        NewGroup := agent_group(room_text_member){}
        NewChannel := text_channel(room_text_member){Name := RoomName, Group := NewGroup}
        if (Simulation := Entity.GetSimulationEntity[]):
            Added := Simulation.AddChatChannel(NewChannel)
            if (Added.GetSuccess[]):
                NewChannel.Enable()
                set Group = option{NewGroup}
                set Channel = option{NewChannel}
                set ChatHost = option{Simulation}
            else:
                Print("AddChatChannel failed")

    # Unregisters the channel when the room closes
    OnEndSimulation<override>():void =
        if (Host := ChatHost?, RoomChannel := Channel?):
            Removed := Host.RemoveChatChannel(RoomChannel)
            if (not Removed.GetSuccess[]):
                Print("RemoveChatChannel failed")
        set Group = false
        set Channel = false
        set ChatHost = false
        (super:)OnEndSimulation()

    Join<public>(Member:agent):void =
        if (RoomGroup := Group?):
            Added := RoomGroup.AddMember(Member, room_text_member{})
            if (not Added.GetSuccess[]):
                Print("AddMember failed")

    Leave<public>(Member:agent):void =
        if (RoomGroup := Group?):
            Removed := RoomGroup.RemoveMember(Member)
            if (not Removed.GetSuccess[]):
                Print("RemoveMember failed")
```
- Limits are 100 members for text and 80 for voice. `AddChatChannel` fails if the group already exceeds the limit at registration time, and also if it is already registered. It returns a `result`, so log failures.
- Members leave with `Group.RemoveMember(Agent)`. When closing a room, also call `RemoveChatChannel`.
- The channel name is a `message` (a string cannot be used).

### 2. Change permission and looks per member
- Speaking permission is `CanSend` for text and `CanBroadcast` for voice. Even when false, members can still read or listen.
- Color and label come from `text_message_style` (`TextColor`, `ContextMessage`). `ContextMessage` is shown in `[ ]` after the name. A member's `MessageStyle` takes priority over the channel's. Changes apply to new messages only.
- Calling `AddMember` again for the same agent replaces the member info. Use this to apply a role change or a `CanSend` change.

### 3. Detecting who is speaking
- `voice_channel` `BeginBroadcastEvent()` / `EndBroadcastEvent()` give the agent who starts or stops talking, and `CanBroadcastChangeEvent()` reports permission changes. `IsMemberSpeaking[Agent]` tells whether someone is speaking now.
- When checking who is speaking, join with a second device.

### 4. What you cannot do (digest as of v44.00)
- There is no API to read the text of a sent message from Verse. It cannot be used for passwords or chat commands.

### 5. Island settings, reach and cleanup
- **Required island setting**: `Text Chat Scope` in Island Settings. With `All`, Verse channels decide who sees whose messages. With `Team`, people in the same channel but different island teams do not see each other. `None` turns off all text chat on the island, including Verse channels.
- **Out of reach**: Verse channels cannot override party chat, whispers, or a player's platform or account settings. Players whose chat is disabled by parental controls receive nothing even when registered.
- **Muting does not affect Game Chat**: a member with `CanSend` false can still write in the island's standard Game Chat. `Disable` also stops only the Verse channel. It does not fully silence anyone.
- **Reset**: rejoining and being eliminated give new member info, so reapply per-player styles (a leader color, for example).
- **Pausing is different from removing**: `Disable` / `Enable` stop anyone from sending while keeping members (good for cutscenes or lobbies). `GetTextChannels` returns all Verse channels of the island. `RemoveChatChannel` unregisters it and players return to the default Game Chat. To recreate, empty the agent group before registering again (otherwise the new channel reuses the group and everyone returns to the old room).
- **Late joiners and eliminations**: subscribe to eliminations for late joiners too (otherwise an eliminated player stays in the team chat).

## Anti-patterns
- Assuming the channel is connected without checking the `AddChatChannel` result.

## Related
- [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md) (voice_channel for talking to AI NPCs)
- Official documentation (as of 2026-12-17): [Text Channels](https://dev.epicgames.com/documentation/fortnite/text-channels)
