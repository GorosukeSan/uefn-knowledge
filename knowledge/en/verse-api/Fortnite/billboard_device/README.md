# billboard_device

> Summary: Used to display custom text messages on a billboard.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to display custom text messages on a billboard.
billboard_device<public> := class<concrete><final>(creative_device_base):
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
