# map_controller_device

> Summary: Used to control the behavior of the map & minimap. Activation for a given `agent` can occur automatically via the device's *Activate Automatically* user option, by the `agent` entering and exiting the device's volume if using the *Activate on Trigger* user option, or via events from other devices or verse. When more than one map controller is activated for a given `agent`, the one with the highest *Map Priority* user option applies.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to control the behavior of the map & minimap.
# Activation for a given `agent` can occur automatically via the device's *Activate Automatically* user option, by the `agent` entering and exiting the device's volume if using the *Activate on Trigger* user option, or via events from other devices or verse.
# When more than one map controller is activated for a given `agent`, the one with the highest *Map Priority* user option applies.
map_controller_device<public> := class<concrete><final>(creative_device_base):
    # Adds the map controller to the provided `Agent`'s map controller stack.
    # If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
    Activate<public>(Agent:agent):void = external {}

    # Adds the map controller to all `agent`s in the experience.
    # If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
    Activate<public>():void = external {}

    # Removes the map controller from the provided `Agent`'s map controller stack.
    # The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
    Deactivate<public>(Agent:agent):void = external {}

    # Removes the map controller from all `agent`s in the experience.
    # The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
    Deactivate<public>():void = external {}

    # Enables the device.
    # Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
    Enable<public>():void = external {}

    # Disables the device.
    # Disabling the device will deactivate it for all `agents` in the experience, turn off the trigger functionality, and prevent it from responding to events.
    Disable<public>():void = external {}

    # Sets the *Capture Box Size* (in meters).
    # *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
    # Value is clamped between `25.0` and `2500.0` meters.
    SetCaptureBoxSize<public>(Size:float):void = external {}

    # Returns the *Capture Box Size* (in meters).
    GetCaptureBoxSize<public>()<transacts>:float = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `IsActiveFor for each order of a priority 1 layer (seen by P) and map_controller_device.Activate(P), and a priority -1 layer` → `before=1 afterControllerActivate=1 prio-1=1 prio100=1 afterDeactivate=1`
- Partially verified (v44.00, in the editor): `Layer of priority 1 and map_controller_device.Activate(P). IsActiveFor after waiting 0.5 seconds each: layer only → Activate the device → layer -1 → 0 → 100 → Deactivate the device → priority 0 without re-adding the layer` → `layer1 en=1 act=1 | +controller en=1 act=1 | prio-1 en=1 act=0 | prio0 en=1 act=1 | prio100 en=1 act=1 | prio-1,deactivated en=1 act=1`
- Verified (v44.00, in the editor; IsActiveFor and the screen): priority against map_layer: an activated device is treated like a layer of priority 0. It loses to a layer of priority 1 and wins over -1.
