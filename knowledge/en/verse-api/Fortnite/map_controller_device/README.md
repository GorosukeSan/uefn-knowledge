# map_controller_device

> Summary: Used to control the behavior of the map & minimap. Activation for a given `agent` can occur automatically via the device's *Activate Automatically* user option, by the `agent` entering and exiting the device's volume if using the *Activate on Trigger* user option, or via events from other devices or verse. When more than one map controller is activated for a given `agent`, the one with the highest *Map Priority* user option applies.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to control the behavior of the map & minimap.
# Activation for a given `agent` can occur automatically via the device's *Activate Automatically* user option, by the `agent` entering and exiting the device's volume if using the *Activate on Trigger* user option, or via events from other devices or verse.
# When more than one map controller is activated for a given `agent`, the one with the highest *Map Priority* user option applies.
map_controller_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Activate](Activate.md) | Adds the map controller to the provided `Agent`'s map controller stack. If multiple map controllers are active for an `a |
| [Deactivate](Deactivate.md) | Removes the map controller from the provided `Agent`'s map controller stack. The next highest priority active map contro |
| [Enable](Enable.md) | Enables the device. Enabling the device will allow it to be activated, both by incoming events, and by trigger if using |
| [Disable](Disable.md) | Disables the device. Disabling the device will deactivate it for all `agents` in the experience, turn off the trigger fu |
| [SetCaptureBoxSize](SetCaptureBoxSize.md) | Sets the *Capture Box Size* (in meters). *Capture Box Size* refers to the length and width of the area used for both the |
| [GetCaptureBoxSize](GetCaptureBoxSize.md) | Returns the *Capture Box Size* (in meters). |
