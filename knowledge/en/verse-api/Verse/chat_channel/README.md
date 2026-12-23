# chat_channel

> Summary: chat_channel
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Chat`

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

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

vinfo := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# どの種類のチャンネルでも、基底の chat_channel で止められる
Mute(C:chat_channel(vinfo)):void =
    C.Disable()
```
