# loot_weight_calculator_fixed

> Summary: The simplest choice: always the same weight.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Set it in an option's `WeightCalculator`, as in `loot_weight_calculator_fixed{Weight := 3.0}`. An option without one counts as 1.0, so your baseline options do not need it.

Weights are ratios to the other options. An option set to 0 never came out in testing (v44.00), so you can switch something off without deleting it.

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
| Field | Type | Description |
| --- | --- | --- |
| `Weight` | `type {_X:float where 0.000000 <= _X, _X <= Inf}` | The weight, 0 or more. `Inf` is allowed. |

## Functions
| Function | Description |
| --- | --- |
| `GetWeight` | Returns `Weight`. |
