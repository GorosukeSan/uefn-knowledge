# fort_ability_status_effect_point

> Summary: fort_ability_status_effect_point
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_point<native><public> := class(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var StatusEffectDuration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StatusEffectDuration` `@editable` | `var StatusEffectDuration<native><public>:float = external {}` |  |
