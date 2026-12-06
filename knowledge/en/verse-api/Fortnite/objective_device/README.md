# objective_device

> Summary: Provides a collection of destructible devices that you can select from to use as objectives in your game.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Provides a collection of destructible devices that you can select from to use as objectives in your game.
objective_device<public> := class<concrete><final>(creative_device_base, healthful, damageable, healable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(agent) = external {}` | Signaled when this device has been destroyed by an `agent`. Sends the `agent` that destroyed this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetHealth](GetHealth.md) |  |
| [SetHealth](SetHealth.md) |  |
| [GetMaxHealth](GetMaxHealth.md) |  |
| [SetMaxHealth](SetMaxHealth.md) |  |
| [Damage](Damage.md) |  |
| [DamagedEvent](DamagedEvent.md) |  |
| [Heal](Heal.md) |  |
| [HealedEvent](HealedEvent.md) |  |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
| [ActivateObjectivePulse](ActivateObjectivePulse.md) | Activates an objective pulse at `Agent`'s location pointing toward this device. |
| [DeactivateObjectivePulse](DeactivateObjectivePulse.md) | Deactivates the objective pulse at `Agent`'s location. |
| [Destroy](Destroy.md) | Destroys the objective item. This is done regardless of the visibility or health of the item. |
| [SetInvulnerable](SetInvulnerable.md) | Sets the device either invulnerable or damageable |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Health as placed` → `health=100.000000/100.000000`
