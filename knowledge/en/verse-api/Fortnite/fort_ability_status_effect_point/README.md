# fort_ability_status_effect_point

> Summary: The base of the parts that apply status effects such as burning. It holds only `StatusEffectDuration`, the length.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
What you add is a subclass. Burning is [burn_point](../fort_ability_status_effect_burn_point/README.md), and the same module also has `fort_ability_status_effect_slap_point`, `fort_ability_status_effect_icy_feet_point` and `fort_ability_status_effect_pepper_point`. The official documentation describes pepper as a movement speed boost.

To clear an effect early, use [removal_point](../fort_ability_status_effect_removal_point/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_point<native><public> := class(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var StatusEffectDuration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StatusEffectDuration` | `float` | How many seconds the effect lasts. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
