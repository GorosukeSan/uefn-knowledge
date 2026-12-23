# damageable

> Summary: Implemented by Fortnite objects that can be damaged.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Implemented by Fortnite objects that can be damaged.
damageable<native><public> := interface<epic_internal>:
    # Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
    # Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
    Damage<public>(Amount:float):void

    # Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
    Damage<public>(Args:damage_args):void

    # Signaled when damage is applied to the `damageable` object.
    DamagedEvent<public>():listenable(damage_result)
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Damage](Damage.md) | Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage. Use `Damag |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the `damageable` object. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
