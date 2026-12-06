# grind_rail_device

> Summary: Used to create customizable Grind Rails.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to create customizable Grind Rails.
grind_rail_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StartedGrindingEvent` | `StartedGrindingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` starts grinding on this `grind_rail_device`. |
| `EndedGrindingEvent` | `EndedGrindingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` starts grinding on this `grind_rail_device`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device, letting players grind on the rail. |
| [Disable](Disable.md) | Disables this device, preventing players from grinding on the rail. |
| [SetRailColor](SetRailColor.md) | Sets the color of the Grind Rail. |
| [Hide](Hide.md) | Hides the track. Players can still grind on the track if it is enabled. |
| [Show](Show.md) | Make this track visible. |
