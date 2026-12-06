# text_channel

> Summary: A `text_channel` defines a group of agents who can communicate via text chat. An agent can be a member of more than one `text_channel`. Text channels can accommodate 100 members of the channel's `Group`. Agents beyond this limit are not included in the chat. A chat participant in a `text_channel` may be restricted from text chat based on parental controls and/or user settings.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Chat`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4240}
# A `text_channel` defines a group of agents who can communicate via text chat.
# An agent can be a member of more than one `text_channel`.
# Text channels can accommodate 100 members of the channel's `Group`. Agents beyond this limit are not included in the chat.
# A chat participant in a `text_channel` may be restricted from text chat based on parental controls and/or user settings.
text_channel<native><public>(member_info:subtype(has_text_member_info)) := class<final>(chat_channel(member_info)):
```

- `@available {MinUploadedAtFNVersion := 4240}` (usable in projects uploaded with v42.40 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SystemMessageColor` | `var SystemMessageColor<public>:color = external {}` | The color of system and platform messages sent to the chat feed. For example, when a user starts writing to a chat channel, a system message tells them so, "Now |
| `MessageStyle` | `var MessageStyle<public>:text_message_style = external {}` | Message color and name presentation for the channel. A member carrying their own `MessageStyle` overrides this one. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Chat_text_channel_Variance_Inherited](Chat_text_channel_Variance_Inherited.md) |  |
| [Chat_text_channel_Variance](Chat_text_channel_Variance.md) |  |
| [Enable](Enable.md) | Allows users to communicate on the channel. |
| [Disable](Disable.md) | Disables users from communicating on the channel. |
| [IsEnabled](IsEnabled.md) | Returns if any user can communicate on the channel. |
