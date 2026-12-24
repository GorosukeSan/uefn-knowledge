# member_info_interface

> Summary: The base for the information each member carries in an [agent_group](../agent_group/README.md). Only classes that inherit from it can be used as member info.
> Applies to: UEFN v44.10 | Module: `/Verse.org/AgentGroup`

## When to use it
It is empty, so there is nothing you must implement. Write `score_info := class(member_info_interface)` and add the fields you want, such as points or a role.

If the roster goes to a channel or a map, inherit from the interface made for it instead. They all inherit from `member_info_interface`.

| Where the roster goes | Inherit from |
| --- | --- |
| Your own code only | `member_info_interface` |
| [text_channel](../text_channel/README.md) | [has_text_member_info](../has_text_member_info/README.md) |
| [voice_channel](../voice_channel/README.md) | [has_voice_member_info](../has_voice_member_info/README.md) |
| [map_layer](../../Fortnite/map_layer/README.md) | [has_map_member_info](../../Fortnite/has_map_member_info/README.md) |

## How to use it
A class can inherit from several of these at once. This example passes the same roster to a text channel and a voice channel.

(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

# Info for a member who can both write and speak
crew_member<public> := class(has_text_member_info, has_voice_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false
    var CanBroadcast<override>:logic = true

CrewRoomName<localizes>:message = "Crew"

# One roster, passed to both channels
crew_rooms<public> := class:
    Members<public>:agent_group(crew_member) = agent_group(crew_member){}

    MakeTextRoom<public>():text_channel(crew_member) =
        text_channel(crew_member):
            Name := CrewRoomName
            Group := Members

    MakeVoiceRoom<public>():voice_channel(crew_member) =
        voice_channel(crew_member):
            Name := CrewRoomName
            Group := Members
```

Anyone you add to `Members` belongs to both rooms. Register the channels with `AddChatChannel` before using them ([steps](../../../uefn/04_Gameplay_Platform/ChatChannels.md)).

For a small example that only keeps points, see the [agent_group sample](../agent_group/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as being usable as member info in an agent group
member_info_interface<native><public> := interface:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Related
- [agent_group](../agent_group/README.md)
- [agent_group_interface](../agent_group_interface/README.md)
