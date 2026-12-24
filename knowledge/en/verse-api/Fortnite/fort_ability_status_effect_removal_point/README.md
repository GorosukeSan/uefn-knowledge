# fort_ability_status_effect_removal_point

> Summary: A part that clears chosen kinds of status effects from the target.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for an antidote or an ability that puts out fire. List the types to clear in `StatusEffects`. For burning only, write `array{fort_ability_status_effect_burn_point}`. These are types, so do not add `{}`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_removal_point<native><public> := class<final>(fort_ability_timeline_element_point):
    @editable {}
    StatusEffects<native><public>:[]concrete_subtype(fort_ability_status_effect_point) = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StatusEffects` | `[]concrete_subtype(fort_ability_status_effect_point)` | The types of status effects to clear. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
