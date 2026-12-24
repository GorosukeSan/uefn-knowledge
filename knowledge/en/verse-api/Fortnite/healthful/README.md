# healthful

> Summary: Reads and directly sets current and maximum health. `fort_character` has it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Use it for a custom health bar, to give everyone the same health at the start of a round, or for a role with 200 health.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Turns whoever presses the button into a high-health role
tank_role_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    TankHealth:float = 200.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Character.SetMaxHealth(TankHealth)
            Character.SetHealth(TankHealth)
```

The length of a health bar is `GetHealth() / GetMaxHealth()`.

## Behavior and notes
`SetHealth(0.0)` does not eliminate anyone, because the value never goes below 1.0. Use `Damage` of [damageable](../damageable/README.md) for that.

`SetMaxHealth` also moves current health in proportion. At 100 health, a maximum of 50 brought health to 50, and setting it back to 100 brought health back to 100 (v44.00). Call `SetHealth` with the value you need after changing the maximum.

A respawn gives the player a new character. Check the maximum with `GetMaxHealth()` and set it again if it differs.

## Declaration
```verse
# Implemented by Fortnite objects that have health state and can be eliminated.
healthful<native><public> := interface<epic_internal>:
    # Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
    GetHealth<public>()<transacts>:float

    # Sets the health state of the object to `Health`.
    #  * Health state will be clamped between 1.0 and `GetMaxHealth`.
    #  * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
    SetHealth<public>(Health:float)<transacts>:void

    # Returns the maximum health of the object. This value will be between 1.0 and Inf.
    GetMaxHealth<public>()<transacts>:float

    # Sets the maximum health state of the object.
    #  * MaxHealth will be clamped between 1.0 and Inf.
    #  * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
    SetMaxHealth<public>(MaxHealth:float)<transacts>:void
```

## Functions
| Function | Description |
| --- | --- |
| `GetHealth` | Current health. |
| `SetHealth` | Sets health, kept between 1.0 and the maximum. |
| `GetMaxHealth` | Maximum health. |
| `SetMaxHealth` | Changes the maximum. Current health scales with it. |
