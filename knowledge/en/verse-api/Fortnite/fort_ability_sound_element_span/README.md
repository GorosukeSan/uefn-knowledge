# fort_ability_sound_element_span

> Summary: A part that plays a sound over a stretch of an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for sounds tied to a period, such as wind while flying or a hum while charging. Even for a sound that keeps going, avoid `EndTime := Inf` and give a long time. To play something once, [sound_element_point](../fort_ability_sound_element_point/README.md) is enough.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_sound_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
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
