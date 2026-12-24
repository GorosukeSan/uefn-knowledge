# fort_range_damage_multiplier

> Summary: A struct that says how damage scales at one distance. List several to make a gun that weakens with range.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## When to use it
Pass an array of them to `SetRangeDamageMultiplier` of [fort_trace_weapon_component](../fort_trace_weapon_component/README.md). It replaces the original list, so write every distance you need. `assault_rifle_template` comes with five entries (v44.00).

```verse
Weapon.SetRangeDamageMultiplier(array:
    fort_range_damage_multiplier{Range := 0.0, DamageMultiplier := 1.0}
    fort_range_damage_multiplier{Range := 5000.0, DamageMultiplier := 0.6}
    fort_range_damage_multiplier{Range := 10000.0, DamageMultiplier := 0.3}
)
```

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
| Field | Type | Description |
| --- | --- | --- |
| `Range` | `float` | The distance this multiplier applies at. |
| `DamageMultiplier` | `float` | Damage multiplier, 0 to 10. |
