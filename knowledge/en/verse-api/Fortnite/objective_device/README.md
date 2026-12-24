# objective_device

> Summary: Places an object to destroy or protect. It has health, which Verse can change, and it can be made invulnerable.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a base core, a machine that opens the way when destroyed, or something to defend. Health works through `healthful`, `damageable` and `healable`, so the code looks the same as for a character. For an objective that takes time to disarm, use [timed_objective_device](../timed_objective_device/README.md).

## How to use it
In this example the core is invulnerable until the generator is shut down, and destroying it ends the game.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

base_core_device := class(creative_device):

    @editable
    Generator:button_device = button_device{}

    @editable
    Core:objective_device = objective_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    @editable
    EndGame:end_game_device = end_game_device{}

    @editable
    CoreHealth:float = 500.0

    ExposedText<localizes>:message = "The core is exposed"

    OnBegin<override>()<suspends>:void =
        Core.SetMaxHealth(CoreHealth)
        Core.SetInvulnerable(true)
        Generator.InteractedWithEvent.Await()
        Core.SetInvulnerable(false)
        HUDMessage.Show(ExposedText)
        Destroyer := Core.DestroyedEvent.Await()
        EndGame.Activate(Destroyer)
```

While invulnerable, `Damage` does not reduce the health (v44.00). Players cannot easily see that the core has become vulnerable, so the example tells them at the same time.

`DestroyedEvent` is a field, while `DamagedEvent()` and `HealedEvent()` are functions. To receive hits, call it with parentheses, as in `Core.DamagedEvent().Subscribe(OnDamaged)`. The amount is in `Amount` of the [damage_result](../damage_result/README.md) you receive.

### Setting the health
Change the maximum with `SetMaxHealth`. Doubling the maximum at full health doubled the current health too (v44.00). `SetHealth` stops at the maximum even if you pass a larger value.

### Destroying it from code
`Destroy(Agent)` destroys the object at once, whatever its health or visibility. `DestroyedEvent` arrives in this case too (v44.00), so the ending can stay in one place. The player you pass becomes the one who destroyed it.

## Behavior and notes
- The default health was 100 (v44.00).
- `HealedEvent` arrived even when `Heal` was called at full health (v44.00). If you count heals, check first that the health is below the maximum.
- Hiding the object with `Hide` did not change its health (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `DestroyedEvent` | `listenable(agent)` | Arrives when the object is destroyed. Sends the player who destroyed it. |

## Functions
| Function | Description |
| --- | --- |
| `GetHealth` | Returns the current health. |
| `SetHealth` | Sets the health, up to the maximum. |
| `GetMaxHealth` | Returns the maximum health. |
| `SetMaxHealth` | Sets the maximum health. |
| `Damage` | Deals damage by amount, or with `damage_args` to include details such as the instigator. |
| `Heal` | Heals by amount, or with `healing_args`. |
| `DamagedEvent` | Returns the event that sends a `damage_result` on damage. |
| `HealedEvent` | Returns the event that sends a `healing_result` on healing. |
| `SetInvulnerable` | `true` makes it invulnerable, `false` lets it take damage. |
| `Destroy` | Destroys the object regardless of health or visibility. |
| `Show` | Shows the object. |
| `Hide` | Hides the object. |
| `ActivateObjectivePulse` | Starts a pulse at the player's location pointing toward this device. |
| `DeactivateObjectivePulse` | Stops the pulse for the player. |

## Related
- [Health and damage](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
- [timed_objective_device, which is decided by time](../timed_objective_device/README.md)
