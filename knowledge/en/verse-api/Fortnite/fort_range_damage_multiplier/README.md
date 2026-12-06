# fort_range_damage_multiplier

> Summary: Struct that defines a range based damage multiplier
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Armory`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Struct that defines a range based damage multiplier
fort_range_damage_multiplier<native><public> := struct<concrete>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Range` `@editable` | `Range<native><public>:float = external {}` | The distance at which to apply the damage multiplier |
| `DamageMultiplier` `@editable` | `DamageMultiplier<native><public>:float = external {}` | The multiplier applied to the damage at the specified range |
