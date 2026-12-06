# automated_turret_device

> Summary: Used to create a customizable turret that can search for nearby targets.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to create a customizable turret that can search for nearby targets.
automated_turret_device<public> := class<concrete><final>(creative_device_base, healthful, healable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(?agent) = external {}` | Triggers when someone enters the activation radius while nobody else is there. Sends the activating `agent`. If the activator is a non-agent then `false` is ret |
| `DamagedEvent` | `DamagedEvent<public>:listenable(?agent) = external {}` | Triggers when the turret is damaged. Sends the triggering `agent`. If the activator is a non-agent then `false` is returned. |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(?agent) = external {}` | Triggers when the turret is destroyed. Sends the triggering `agent`. If the activator is a non-agent then `false` is returned. |
| `TargetFoundEvent` | `TargetFoundEvent<public>:listenable(agent) = external {}` | Triggers when the turret finds a target. Sends the `agent` that was found. |
| `TargetLostEvent` | `TargetLostEvent<public>:listenable(agent) = external {}` | Triggers when the turret loses a target. Sends the `agent` that was lost. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetHealth](GetHealth.md) |  |
| [SetHealth](SetHealth.md) |  |
| [GetMaxHealth](GetMaxHealth.md) |  |
| [SetMaxHealth](SetMaxHealth.md) |  |
| [Heal](Heal.md) |  |
| [HealedEvent](HealedEvent.md) |  |
| [Enable](Enable.md) | Enables the turret to rotate, target, and track. |
| [Disable](Disable.md) | Disables the turret, causing it to close and ignore its activation radius. |
| [UseDefaultTeam](UseDefaultTeam.md) | Set the turret to the Default Team. * Only usable if `Possible Targets` is not set to `Everyone`. |
| [UseTeamWildlifeAndCreatures](UseTeamWildlifeAndCreatures.md) | Set the turret to the Wildlife & Creatures team. * Only usable if `Possible Targets` is not set to `Everyone`. |
| [SetTeam](SetTeam.md) | Set the turret to the same team as the supplied `Agent`. * Only usable if `Possible Targets` is not set to `Everyone`. |
| [GetTarget](GetTarget.md) | Returns the `agent` currently targeted by the device. |
| [SetTarget](SetTarget.md) | Set the supplied `Agent` as the turret's target. * The target will only change if `Agent` is within the activation radiu |
| [ClearTarget](ClearTarget.md) | Clears the turret's current target and returns the turret to searching for targets. * If the current target is still in |
| [SetDamage](SetDamage.md) | Sets the amount of damage the turret will do per shot to targets to `Damage`. |
| [SetActivationRange](SetActivationRange.md) | Sets the range in meters at which the turret will activate to `Range`. This is clamped between `2.0` and `100.0` meters. |
| [SetTargetRange](SetTargetRange.md) | Sets the range in meters at which the turret will target to `Range`. This is clamped between `2.0` and `100.0` meters. S |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Health and target as placed` → `health=2000.000000/2000.000000 target=none`
