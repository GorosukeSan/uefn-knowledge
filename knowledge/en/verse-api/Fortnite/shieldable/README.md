# shieldable

> Summary: Reads and sets current and maximum shield. `fort_character` has it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Use it to give out shield only, to play without shields, or to play a sound the moment a shield breaks.

```verse
# Waits until the shield breaks
WaitForBreak(Character:fort_character)<suspends>:void =
    loop:
        Character.DamagedShieldEvent().Await()
        if (Character.GetShield() <= 0.0):
            break
```

For a mode without shields, use `SetMaxShield(0.0)`. While the maximum is 0, the shield stays at 0.

## Behavior and notes
Values above the maximum are cut off: `SetMaxShield(30.0)` followed by `SetShield(80.0)` gave 30 (v44.00). To raise both, change the maximum first.

When one hit breaks the shield and reaches health, `DamagedShieldEvent` carries only the shield part and `DamagedEvent` of [damageable](../damageable/README.md) only the health part (v44.00). Add the two for the total damage.

## Declaration
```verse
# Implemented by Fortnite objects that have shields. A shield is a method of protection that can take incoming damage while leaving the health state unchanged.
shieldable<native><public> := interface<epic_internal>:
    # Returns the shield state of the object. This value will be between 0.0 and `MaxShield`
    GetShield<public>()<transacts>:float

    # Sets the shield state of the object.
    #  * Shield state will be clamped between 0.0 and `MaxShield`.
    SetShield<public>(Shield:float)<transacts>:void

    # Returns the maximum shield state of the object. This value will be between 0.0 and Inf.
    GetMaxShield<public>()<transacts>:float

    # Sets the maximum shield state of the object.
    #  * MaxShield will be clamped between 0.0 and Inf.
    #  * Current shield state will be scaled up or down based on the scale difference between the old and new MaxShield state.
    SetMaxShield<public>(MaxShield:float)<transacts>:void

    # Signaled when the shield is damaged.
    DamagedShieldEvent<public>():listenable(damage_result)

    # Signaled when the shield is healed.
    HealedShieldEvent<public>():listenable(healing_result)
```

## Functions
| Function | Description |
| --- | --- |
| `GetShield` | Current shield. |
| `SetShield` | Sets the shield, kept between 0 and the maximum. |
| `GetMaxShield` | Maximum shield. |
| `SetMaxShield` | Changes the maximum. The digest says current shield scales with it. |
| `DamagedShieldEvent` | Fires with a [damage_result](../damage_result/README.md) when the shield goes down. |
| `HealedShieldEvent` | Fires with a [healing_result](../healing_result/README.md) when the shield is restored. |
