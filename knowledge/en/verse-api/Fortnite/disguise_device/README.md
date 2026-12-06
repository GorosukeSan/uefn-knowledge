# disguise_device

> Summary: Used to apply a cosmetic disguise to the player. The disguise to apply is defined on the device, as are the conditions for when the disguise breaks.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to apply a cosmetic disguise to the player.
# The disguise to apply is defined on the device, as are the conditions for when the disguise breaks.
disguise_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ApplyDisguiseEvent` | `ApplyDisguiseEvent<public>:listenable(player) = external {}` | Signaled when a disguise from this device is successfully applied to `player`. |
| `ApplyAnyDisguiseEvent` | `ApplyAnyDisguiseEvent<public>:listenable(player) = external {}` | Signaled when any disguise is successfully applied to `player`. Includes disguises applied by any disguise device, or by a disguise kit. |
| `BreakDisguiseEvent` | `BreakDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}` | Signaled when a disguise applied by this device on `player` is broken. The second optional `agent` describes who broke the disguise (the damage source if broken |
| `BreakAnyDisguiseEvent` | `BreakAnyDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}` | Signaled when any applied disguise on `player` is broken. Includes disguises applied by any disguise device, or by a disguise kit. The second optional `agent` d |
| `RemoveDisguiseEvent` | `RemoveDisguiseEvent<public>:listenable(player) = external {}` | Signaled when a disguise applied by this device on `player` is removed. Removal can occur from calling the *Remove Disguise* function, or from getting replaced |
| `RemoveAnyDisguiseEvent` | `RemoveAnyDisguiseEvent<public>:listenable(player) = external {}` | Signaled when any applied disguise on `player` is removed. Includes disguises applied by any disguise device, or by a disguise kit. Removal can occur from calli |
| `ShouldApplyDisguiseOnPlayerSpawn` | `var ShouldApplyDisguiseOnPlayerSpawn<public>:logic = external {}` | Maps to the user option for *Should Apply Disguise on Spawn*. If this is true, the device will apply a disguise to the player as soon as they spawn, so long as |

## Functions
| Function | Description (digest) |
| --- | --- |
| [ApplyDisguise](ApplyDisguise.md) | Applies the disguise to the provided `player`. If the provided `player` does not pass the device's filter settings, or i |
| [RemoveDisguise](RemoveDisguise.md) | Removes the disguise applied by this device, if it exists, from the provided `player`. |
| [RemoveAnyDisguise](RemoveAnyDisguise.md) | Removes any applied disguise from `player`. Includes disguises applied by any disguise device, or by a disguise kit. |
| [IsDisguiseApplied](IsDisguiseApplied.md) | Succeeds if the provided `player` has a disguise applied from this device. |
| [IsAnyDisguiseApplied](IsAnyDisguiseApplied.md) | Succeeds if the provided `player` has any disguise applied. Includes disguises applied by any disguise device, or by a d |
| [Enable](Enable.md) | Enables this device, allowing it to listen for inputs. |
| [Disable](Disable.md) | Disables this device, preventing it from listening to inputs. Disguises applied by this device are not removed when the |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it is disabled. |
