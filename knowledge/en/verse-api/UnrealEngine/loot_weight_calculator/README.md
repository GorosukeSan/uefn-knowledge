# loot_weight_calculator

> Summary: Computes how likely an option is each time a draw happens. Write the formula in `GetWeight` of a subclass.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Use it to change odds by who opens the chest or how the match is going. If the odds never change, [loot_weight_calculator_fixed](../loot_weight_calculator_fixed/README.md) is enough. This example favors the team that is behind.

```verse
comeback_weight := class(loot_weight_calculator):
    Behind:score_board

    GetWeight<override>(Context:loot_context)<transacts>:float =
        if (Behind.IsLosing[Context]):
            5.0
        else:
            1.0
```

`score_board` stands for a class of your own. An option that returns 0 or less never comes out. Returning `Inf` makes it certain, so you can also build a guarantee such as "after ten misses".

The weight is computed once per `SelectLoot`. It does not change partway through a draw of three.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Calculates the selection weight of a `weighted_loot_entry`.
# Override `GetWeight` in a subclass to vary an entry's weight based on the `loot_context`.
loot_weight_calculator<public> := class<abstract>:
    # Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
    # Entries with a weight of `0.0` or less are never selected.
    # An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
    GetWeight<public>(Context:loot_context)<transacts>:float
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| `GetWeight` | Returns the weight of the option. |
