# fort_ability_timeline_element_span

> Summary: The base type for things that last over a stretch of an ability. Particles and attribute changes derive from it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
You never use it directly. Every `..._span` has a start and an end in seconds. To insert your own code, subclass [fort_ability_span](../fort_ability_span/README.md).

## Behavior and notes
A particle span with `EndTime := Inf` did not keep going; it finished right away. When the same ability had a point at 0.5 seconds, it ended there (v44.10). To keep something until you stop it, use a long time such as `100000.0`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_timeline_element_span<native><public> := class<concrete>((/Verse.org:)Timeline.timeline_element_span):
    @editable_number(float) {MinValue := option {0.000000}}
    var BeginTime<override>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    var EndTime<override>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeginTime` | `float` | When it starts, in seconds. |
| `EndTime` | `float` | When it ends, in seconds. Must not be less than `BeginTime`. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
