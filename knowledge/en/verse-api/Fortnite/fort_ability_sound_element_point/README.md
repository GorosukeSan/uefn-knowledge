# fort_ability_sound_element_point

> Summary: A part that plays a sound at a set time in an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for short sounds such as an activation or a hit. Give it the same `Time` as the damage or particle part and they line up. For a sound that should stop with the ability, use [sound_element_span](../fort_ability_sound_element_span/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_sound_element_point<native><public> := class(fort_ability_timeline_element_point):
    @editable {}
    Sound<native><public>:sound_wave = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Sound` | `sound_wave` | The sound to play. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
