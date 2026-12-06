# character_device

> Summary: Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
character_device<public> := class<concrete>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `InteractedWithEvent` | `InteractedWithEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` interacts with this device. Sends the `agent` that interacted with this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Show](Show.md) | Shows this device. |
| [Hide](Hide.md) | Hides this device. |
| [PlayEmote](PlayEmote.md) | Plays an emote on the character created by this device. |
