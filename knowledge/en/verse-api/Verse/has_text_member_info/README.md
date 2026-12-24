# has_text_member_info

> Summary: The interface that decides, for each member of a [text_channel](../text_channel/README.md), whether they can write and how their text looks.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## When to use it
A `text_channel` takes a class that inherits from this interface as its member info. Make one class of your own and override `CanSend` and `MessageStyle`. You can add fields of your own, such as points or a role.

## How to use it
A debate room where the members allowed to write change along the way.

(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

debate_member<public> := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

# Switches whether a member can write. Does nothing for someone who already left
SetCanSend<public>(Room:agent_group(debate_member), Member:agent, NewCanSend:logic):void =
    if (Current := Room.GetMemberMap()[Member]):
        NewInfo := debate_member:
            CanSend := NewCanSend
            # Keep the current color and label
            MessageStyle := Current.MessageStyle
        Room.AddMember(Member, NewInfo)
```

To change a member, make a new info and call `AddMember` again. Writing to the existing info with `set` is not enough for the chat to follow. For someone who is already a member, the count stays the same and only the info is replaced. The previous info is gone after that, so copy over the values you want to keep.

For a room where most people only read, make the default of `CanSend` `false` in your class and add the speakers with `true`.

## Behavior and notes
Members with `CanSend` set to `false` still see the members and messages of the room. This does not stop them from writing in the standard chat of the island.

When `MessageStyle` is `false`, the style of the channel is used. Give it a [text_message_style](../text_message_style/README.md) to show that member in a different color with their own label.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4240}
# Used to specify permissions and other settings for a `text_channel`.
has_text_member_info<native><public> := interface(member_info_interface):
    # Determines if the participant can send text messages to the channel.
    # If false, the participant can still see users and messages in the text chat widget.
    var CanSend<public>:logic = external {}

    # The text styling for this participant in the channel.
    # If false, `MessageStyle` as defined by the channel is used.
    var MessageStyle<public>:?text_message_style = external {}
```

- `@available {MinUploadedAtFNVersion := 4240}` (usable in projects uploaded with v42.40 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CanSend` | `logic` | Whether the member can write. |
| `MessageStyle` | `?text_message_style` | Style for this member only. `false` uses the style of the channel. |

## Related
- [has_voice_member_info](../has_voice_member_info/README.md)
- [agent_group](../agent_group/README.md)
