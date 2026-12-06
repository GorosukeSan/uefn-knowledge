# chat_channel

> Summary: chat_channel
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
chat_channel<native><public>(member_info:subtype(member_info_interface)) := class<unique><abstract><internal>(enableable):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` | `Name<public>:message` |  |
| `Group` | `Group<public>:agent_group_interface(member_info)` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Chat_chat_channel_Variance](Chat_chat_channel_Variance.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Notes
- Cannot be used directly from user code because of `<internal>`.
