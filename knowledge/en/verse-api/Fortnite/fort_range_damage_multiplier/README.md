# fort_range_damage_multiplier

> Summary: Struct that defines a range based damage multiplier
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Armory`

## Declaration
```verse
# Struct that defines a range based damage multiplier
fort_range_damage_multiplier<native><public> := struct<concrete>:
    @editable_number(float) {MinValue := option {0.000000}}
    # The distance at which to apply the damage multiplier
    Range<native><public>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10.000000}}
    # The multiplier applied to the damage at the specified range
    DamageMultiplier<native><public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Range` `@editable` | `Range<native><public>:float = external {}` | The distance at which to apply the damage multiplier |
| `DamageMultiplier` `@editable` | `DamageMultiplier<native><public>:float = external {}` | The multiplier applied to the damage at the specified range |
