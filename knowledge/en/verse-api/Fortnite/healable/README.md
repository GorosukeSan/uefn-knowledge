# healable

> Summary: Implemented by Fortnite objects that can be healed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Implemented by Fortnite objects that can be healed.
healable<native><public> := interface<epic_internal>:
    # Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing.
    # Use `Heal(:healing_args):void` when healing is being applied from a known instigator and source.
    Heal<public>(Amount:float):void

    # Cause `Args.Amount` damage to the `damageable` object. Setting `Amount` to less than 0 will cause no damage.
    Heal<public>(Args:healing_args):void

    # Signaled when healing is applied to the `healable` object.
    HealedEvent<public>():listenable(healing_result)
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Heal](Heal.md) | Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing. Use `Heal(:he |
| [HealedEvent](HealedEvent.md) | Signaled when healing is applied to the `healable` object. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
