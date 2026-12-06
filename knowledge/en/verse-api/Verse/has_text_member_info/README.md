# has_text_member_info

> Summary: Used to specify permissions and other settings for a `text_channel`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Chat`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4240}
# Used to specify permissions and other settings for a `text_channel`.
has_text_member_info<native><public> := interface(member_info_interface):
```

- `@available {MinUploadedAtFNVersion := 4240}` (usable in projects uploaded with v42.40 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanSend` | `var CanSend<public>:logic = external {}` | Determines if the participant can send text messages to the channel. If false, the participant can still see users and messages in the text chat widget. |
| `MessageStyle` | `var MessageStyle<public>:?text_message_style = external {}` | The text styling for this participant in the channel. If false, `MessageStyle` as defined by the channel is used. |
