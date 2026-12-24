# fort_ability_timeline_element_point

> Summary: The base type for things that happen at one moment of an ability. Damage, healing and other parts derive from it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
You never use it directly. It is enough to know that every `..._point` has `Time`, the seconds since the ability started. To insert your own code, subclass [fort_ability_point](../fort_ability_point/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_timeline_element_point<native><public> := class<concrete>((/Verse.org:)Timeline.timeline_element_point):
    var Time<override>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Time` | `float` | Seconds after the ability starts. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
