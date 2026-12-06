# shooting_range_target_device

> Summary: A single customizable pop up target that can be hit by `agent`s to trigger various events.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A single customizable pop up target that can be hit by `agent`s to trigger various events.
shooting_range_target_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BullseyeHitEvent` | `BullseyeHitEvent<public>:listenable(tuple()) = external {}` | Signaled when the target is hit in the bullseye area. |
| `HitEvent` | `HitEvent<public>:listenable(tuple()) = external {}` | Signaled when the target is hit by an `agent`. |
| `KnockdownEvent` | `KnockdownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target takes enough damage to get knocked down. |
| `HopUpEvent` | `HopUpEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves up slightly, making it harder to hit. |
| `HopDownEvent` | `HopDownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves down slightly, making it harder to hit. |
| `PopUpEvent` | `PopUpEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves from laying flat to standing upright. |
| `PopDownEvent` | `PopDownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves from standing upright to laying flat. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the target to its initial settings. |
| [HopUp](HopUp.md) | Moves an active (standing upright) target up slightly, in an effort to make it harder to hit. |
| [HopDown](HopDown.md) | Moves an active (standing upright) target down slightly, in an effort to make it harder to hit. |
| [PopUp](PopUp.md) | Causes a target to transition from lying flat (inactive) to standing upright (active). |
| [PopDown](PopDown.md) | Causes a target to transition from standing upright (active) to lying flat (inactive). |
