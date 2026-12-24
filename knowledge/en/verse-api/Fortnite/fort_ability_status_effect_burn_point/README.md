# fort_ability_status_effect_burn_point

> Summary: A part that sets the target on fire and deals damage little by little.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for a firebomb or the extra effect of a flaming sword. `DamagePerSecond` sets the rate and the inherited `StatusEffectDuration` the length, so the total is roughly the two multiplied.

```verse
Burn := fort_ability_status_effect_burn_point:
    Time := 0.0
    DamagePerSecond := 5.0
    StatusEffectDuration := 4.0
```

To put the fire out, for example in water, use [removal_point](../fort_ability_status_effect_removal_point/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_burn_point<native><public> := class<final>(fort_ability_status_effect_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var DamagePerSecond<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DamagePerSecond` | `float` | Damage per second, 0 or more. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
