# damageable

> Summary: Implemented by Fortnite objects that can be damaged.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Implemented by Fortnite objects that can be damaged.
damageable<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Damage](Damage.md) | Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage. Use `Damag |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the `damageable` object. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
