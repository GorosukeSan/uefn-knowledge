# loot_weight_calculator_fixed

> Summary: A `loot_weight_calculator` that returns the same weight for every `loot_context`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_weight_calculator` that returns the same weight for every `loot_context`.
loot_weight_calculator_fixed<public> := class<final>(loot_weight_calculator):
    @editable_number(float) {MinValue := option {0.000000}}
    # The weight returned by `GetWeight`.
    Weight<public>:type {_X:float where 0.000000 <= _X, _X <= Inf} = external {}

    # Returns `Weight`, ignoring `Context`.
    GetWeight<override><final>(Context:loot_context)<transacts>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Weight` `@editable` | `Weight<public>:type {_X:float where 0.000000 <= _X, _X <= Inf} = external {}` | The weight returned by `GetWeight`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetWeight](GetWeight.md) | Returns `Weight`, ignoring `Context`. |

## Notes
- Experimental (`@experimental`) feature.
