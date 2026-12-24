# has_voice_member_info

> Summary: The interface that decides, for each member of a [voice_channel](../voice_channel/README.md), whether they can speak.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## When to use it
A `voice_channel` takes a class that inherits from this interface as its member info. Make one class of your own and override `CanBroadcast`. If everyone may speak, setting it to `true` is all you need.

## How to use it
A talk show with a single microphone: only one person can speak at a time.

(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

# Listen only at first
stage_member<public> := class(has_voice_member_info):
    var CanBroadcast<override>:logic = false

# Lets only Speaker talk. Fails for someone not in the room and keeps the current speaker
PassMic<public>(Stage:agent_group(stage_member), Speaker:agent)<transacts><decides>:void =
    Members := Stage.GetMemberMap()
    Members[Speaker]
    for (Member -> Info : Members):
        set Info.CanBroadcast = logic{Member = Speaker}
```

Call it as `if (PassMic[Stage, Guest])`. When the speaker leaves the room, nobody can speak, so call `PassMic` again for one of the remaining members.

## Behavior and notes
Changing `CanBroadcast` with `set` takes effect as is. The channel's `CanBroadcastChangeEvent()` then sends the member and the new value (v44.00), so you can subscribe to it to show "you have the microphone".

Members with `false` still hear the others. To stop them from hearing, take them out of the room with `RemoveMember`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Used to specify permissions and other settings for a voice_channel.
has_voice_member_info<native><public> := interface(member_info_interface):
    # Determines if the participant can send voice messages to the channel.
    # If false, the participant can still hear those who are broadcasting and see users in the social overlay panel.
    var CanBroadcast<public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CanBroadcast` | `logic` | Whether the member can speak. |

## Related
- [has_text_member_info](../has_text_member_info/README.md)
- [agent_group](../agent_group/README.md)
