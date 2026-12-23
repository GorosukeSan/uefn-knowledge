# has_text_member_info

> Summary: Used to specify permissions and other settings for a `text_channel`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Chat`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanSend` | `var CanSend<public>:logic = external {}` | Determines if the participant can send text messages to the channel. If false, the participant can still see users and messages in the text chat widget. |
| `MessageStyle` | `var MessageStyle<public>:?text_message_style = external {}` | The text styling for this participant in the channel. If false, `MessageStyle` as defined by the channel is used. |

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

using { /Verse.org/Colors }

chat_info := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

# 参加者に専用の色を付ける
Tint(G:agent_group(chat_info), A:agent):void =
    if (I := G.GetMemberMap()[A]):
        set I.MessageStyle = option{text_message_style{TextColor := NamedColors.Red, ContextMessage := false}}
```
