# billboard_device

> Summary: Used to display custom text messages on a billboard.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to display custom text messages on a billboard.
billboard_device<public> := class<concrete><final>(creative_device_base):
    # Shows the billboard text.
    ShowText<public>():void = external {}

    # Hides the billboard text.
    HideText<public>():void = external {}

    # Updates the device display to show the current *Text*.
    UpdateDisplay<public>():void = external {}

    # Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
    SetShowBorder<public>(Show:logic):void = external {}

    # Returns `true` if the device border is enabled.
    GetShowBorder<public>()<transacts>:logic = external {}

    # Sets the device *Text*.
    SetText<public>(Text:message):void = external {}

    # Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
    SetTextSize<public>(Size:int):void = external {}

    # Returns the *Text Size* of the device *Text*.
    GetTextSize<public>()<transacts>:int = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [ShowText](ShowText.md) | Shows the billboard text. |
| [HideText](HideText.md) | Hides the billboard text. |
| [UpdateDisplay](UpdateDisplay.md) | Updates the device display to show the current *Text*. |
| [SetShowBorder](SetShowBorder.md) | Sets the visibility of the device border mesh. This also determines whether the device collision is enabled. |
| [GetShowBorder](GetShowBorder.md) | Returns `true` if the device border is enabled. |
| [SetText](SetText.md) | Sets the device *Text*. |
| [SetTextSize](SetTextSize.md) | Sets the *Text Size* of the device *Text*. Clamped to range [8, 24]. |
| [GetTextSize](GetTextSize.md) | Returns the *Text Size* of the device *Text*. |

## Behavior in the editor
<!-- CHK:BEGIN -->
