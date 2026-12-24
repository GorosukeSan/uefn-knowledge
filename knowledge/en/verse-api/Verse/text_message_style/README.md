# text_message_style

> Summary: The text color of messages in a [text_channel](../text_channel/README.md) and the label shown after the sender's name.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## When to use it
Use it to give a team its color, or to show a role such as "Leader" or "Spectating" next to a name. There are two places to set it.

- `MessageStyle` on the channel, for everyone in the room
- `MessageStyle` in the member info ([has_text_member_info](../has_text_member_info/README.md)), for one member. This one takes precedence

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

team_text_member<public> := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

TeamTag<localizes>:message = "Blue Team"
LeaderTag<localizes>:message = "Leader"

# The style for everyone in the room
SetTeamStyle<public>(Channel:text_channel(team_text_member)):void =
    set Channel.MessageStyle = text_message_style:
        TextColor := NamedColors.DodgerBlue
        ContextMessage := option{TeamTag}

# A different style for the leader only. Does nothing for someone not in the room
MarkLeader<public>(Team:agent_group(team_text_member), Leader:agent):void =
    if (Current := Team.GetMemberMap()[Leader]):
        LeaderStyle := text_message_style:
            TextColor := NamedColors.Gold
            ContextMessage := option{LeaderTag}
        NewInfo := team_text_member:
            CanSend := Current.CanSend
            MessageStyle := option{LeaderStyle}
        Team.AddMember(Leader, NewInfo)
```

The chat shows "Name [Blue Team]: hello". The square brackets are added for you, so put only the text inside them in `ContextMessage`.

To change leaders, call `AddMember` again for the previous leader with `MessageStyle` set to `false`. They go back to the style of the team.

## Behavior and notes
Only messages written after the change are affected. Messages already on screen keep their color.

Created without any values, the text is light gray and there is no label (v44.00).

The fields cannot be changed afterwards. Even to change only the color, make a new `text_message_style` and swap it in.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4240}
# Defines text message styling for text messages in a `text_channel`.
# Only affects new messages.
text_message_style<native><public> := class<concrete>:
    # The text color of messages sent to the chat feed.
    TextColor<native><public>:color = external {}

    # A message printed after a user's name in the chat feed.
    # This message is always wrapped in square brackets "[]".
    # If false, no extra message is added to the message.
    # For example, in the message "Jonesy [Tilted Towers]: gg", the text "Tilted Towers" would be the message provided here.
    ContextMessage<native><public>:?message = external {}
```

- `@available {MinUploadedAtFNVersion := 4240}` (usable in projects uploaded with v42.40 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TextColor` | `color` | Text color of the messages. |
| `ContextMessage` | `?message` | Label shown after the name in `[ ]`. `false` shows none. |

## Related
- [Chat channels](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
