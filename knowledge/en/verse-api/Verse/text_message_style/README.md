# text_message_style

> Summary: Defines text message styling for text messages in a `text_channel`. Only affects new messages.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TextColor` | `TextColor<native><public>:color = external {}` | The text color of messages sent to the chat feed. |
| `ContextMessage` | `ContextMessage<native><public>:?message = external {}` | A message printed after a user's name in the chat feed. This message is always wrapped in square brackets "[]". If false, no extra message is added to the messa |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of text_message_style{}` → `textColor=(R=0.651417,G=0.651358,B=0.651358) context=none`
