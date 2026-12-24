# chat_channel

> Summary: The parent class shared by text and voice channels. Use it to write one function that stops or reopens either kind of room.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## When to use it
You cannot create or inherit from this type. Make a room with [text_channel](../text_channel/README.md) or [voice_channel](../voice_channel/README.md). `chat_channel` is the type for arguments and arrays that accept a room of either kind.

`AddChatChannel` and `RemoveChatChannel` also take this type, which is why the same functions register both text and voice.

## How to use it
A function that stops all talk in the given rooms during a cutscene.

(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

# Stops the talk for Seconds. Always turns it back on, even when cut short
HoldTalk<public>(Channels:[]chat_channel(member_info_interface), Seconds:float)<suspends>:void =
    # Leave out rooms that were already closed, so they are not opened by mistake
    Paused := for (Channel : Channels, Channel.IsEnabled[]):
        Channel
    for (Channel : Paused):
        Channel.Disable()
    defer:
        for (Channel : Paused):
            Channel.Enable()
    Sleep(Seconds)
```

You can mix text and voice, as in `HoldTalk(array{TextRoom, VoiceRoom}, 8.0)`. With `member_info_interface` as the type argument, rooms whose member info classes differ fit in the same array.

If two calls for the same room overlap in time, the talk comes back when the first one ends, because the second call leaves out rooms that are already stopped. To keep a room quiet for longer, make it a single call.

## Behavior and notes
A new channel is enabled. `Disable` keeps the members in the roster, so `Enable` alone brings the conversation back.

After `Disable` through a `chat_channel` variable, `IsEnabled[]` through a `voice_channel` variable fails too (v44.00). Both variables refer to the same room.

Only the channels you pass are stopped. The standard chat of the island is not affected.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
chat_channel<native><public>(member_info:subtype(member_info_interface)) := class<unique><abstract><internal>(enableable):
    (/Verse.org/Chat/chat_channel:)Chat_chat_channel_Variance<private>():tuple(member_info) = external {}

    Name<public>:message

    @available {MinUploadedAtFNVersion := 4000}
    Group<public>:agent_group_interface(member_info)

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    IsEnabled<override>()<transacts><decides>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Name` | `message` | Name of the room. Given when you create it. |
| `Group` | `agent_group_interface(member_info)` | Members of the room. Read-only here; add and remove through the original `agent_group`. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Allows talking. |
| `Disable` | Stops the talk while keeping the members. |
| `IsEnabled` | Succeeds if the channel is not stopped. Call it with `[]`. |

## Related
- [agent_group_interface](../agent_group_interface/README.md)
- [Chat channels](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
