# fort_ability_timeline_element_span

> Summary: fort_ability_timeline_element_span
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `BeginTime` `@editable` | `var BeginTime<override>:float = external {}` |  |
| `EndTime` `@editable` | `var EndTime<override>:float = external {}` |  |
