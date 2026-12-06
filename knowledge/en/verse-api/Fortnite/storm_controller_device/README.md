# storm_controller_device

> Summary: Base class for various specialized storm devices. See also: * `basic_storm_controller_device` * `advanced_storm_controller_device`
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Base class for various specialized storm devices. See also: * `basic_storm_controller_device` * `advanced_storm_controller_device`
storm_controller_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PhaseEndedEvent` | `PhaseEndedEvent<public>:listenable(tuple()) = external {}` | Signaled when storm resizing ends. Use this with the *On Finish Behavior* option for better controls. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GenerateStorm](GenerateStorm.md) | Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`. |
| [DestroyStorm](DestroyStorm.md) | Destroys the storm. |
| [TeleportTo](TeleportTo.md) | Teleports the `storm_controller_device` to the specified `Position` and `Rotation`. Existing storms will not target the |
| [MoveTo](MoveTo.md) | Moves the `storm_controller_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Exis |

## Notes
- Because of `<epic_internal>`, it cannot be inherited or used directly from user code.
