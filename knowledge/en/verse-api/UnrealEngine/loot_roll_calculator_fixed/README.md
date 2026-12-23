# loot_roll_calculator_fixed

> Summary: A `loot_roll_calculator` that returns the same number of selections for every `loot_context`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_roll_calculator` that returns the same number of selections for every `loot_context`.
loot_roll_calculator_fixed<public> := class<final>(loot_roll_calculator):
    @editable_number(int) {MinValue := option {0}}
    # The number of selections returned by `GetRollCount`.
    Rolls<public>:type {_X:int where 0 <= _X} = external {}

    # Returns `Rolls`, ignoring `Context`.
    GetRollCount<override><final>(Context:loot_context)<transacts>:int = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Rolls` `@editable` | `Rolls<public>:type {_X:int where 0 <= _X} = external {}` | The number of selections returned by `GetRollCount`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetRollCount](GetRollCount.md) | Returns `Rolls`, ignoring `Context`. |

## Notes
- Experimental (`@experimental`) feature.
