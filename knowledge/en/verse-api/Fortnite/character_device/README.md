# character_device

> Summary: Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
character_device<public> := class<concrete>(creative_device_base):
    # Signaled when an `agent` interacts with this device.
    # Sends the `agent` that interacted with this device.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device.
    Show<public>():void = external {}

    # Hides this device.
    Hide<public>():void = external {}

    # Plays an emote on the character created by this device.
    PlayEmote<public>():void = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- According to the official docs, the character can be interacted with only when Interact Type is Send Event Only (default Do Not Interact). Only then do Interaction Text (up to 150 characters) and Interact Time appear. To use `InteractedWithEvent`, set Interact Type to Send Event Only first.
