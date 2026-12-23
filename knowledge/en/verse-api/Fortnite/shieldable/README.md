# shieldable

> Summary: Implemented by Fortnite objects that have shields. A shield is a method of protection that can take incoming damage while leaving the health state unchanged.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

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
| Function | Description (digest) |
| --- | --- |
| [GetShield](GetShield.md) | Returns the shield state of the object. This value will be between 0.0 and `MaxShield` |
| [SetShield](SetShield.md) | Sets the shield state of the object. * Shield state will be clamped between 0.0 and `MaxShield`. |
| [GetMaxShield](GetMaxShield.md) | Returns the maximum shield state of the object. This value will be between 0.0 and Inf. |
| [SetMaxShield](SetMaxShield.md) | Sets the maximum shield state of the object. * MaxShield will be clamped between 0.0 and Inf. * Current shield state wil |
| [DamagedShieldEvent](DamagedShieldEvent.md) | Signaled when the shield is damaged. |
| [HealedShieldEvent](HealedShieldEvent.md) | Signaled when the shield is healed. |

## Notes
- Cannot be implemented from user code because of `<epic_internal>`.
