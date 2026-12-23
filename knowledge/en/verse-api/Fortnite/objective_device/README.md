# objective_device

> Summary: Provides a collection of destructible devices that you can select from to use as objectives in your game.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Provides a collection of destructible devices that you can select from to use as objectives in your game.
objective_device<public> := class<concrete><final>(creative_device_base, healthful, damageable, healable):
    GetHealth<override>()<transacts>:float = external {}

    SetHealth<override>(Health:float)<transacts>:void = external {}

    GetMaxHealth<override>()<transacts>:float = external {}

    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    Damage<override>(Amount:float):void = external {}

    Damage<override>(Args:damage_args):void = external {}

    DamagedEvent<override>():listenable(damage_result) = external {}

    Heal<override>(Amount:float):void = external {}

    Heal<override>(Args:healing_args):void = external {}

    HealedEvent<override>():listenable(healing_result) = external {}

    # Signaled when this device has been destroyed by an `agent`.
    # Sends the `agent` that destroyed this device.
    DestroyedEvent<public>:listenable(agent) = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Activates an objective pulse at `Agent`'s location pointing toward this device.
    ActivateObjectivePulse<public>(Agent:agent):void = external {}

    # Deactivates the objective pulse at `Agent`'s location.
    DeactivateObjectivePulse<public>(Agent:agent):void = external {}

    # Destroys the objective item. This is done regardless of the visibility or health of the item.
    Destroy<public>(Agent:agent):void = external {}

    # Sets the device either invulnerable or damageable
    SetInvulnerable<public>(Invulnerable:logic):void = external {}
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
<!-- CHK:BEGIN -->
