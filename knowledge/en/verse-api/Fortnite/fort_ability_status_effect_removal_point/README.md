# fort_ability_status_effect_removal_point

> Summary: fort_ability_status_effect_removal_point
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_removal_point<native><public> := class<final>(fort_ability_timeline_element_point):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StatusEffects` `@editable` | `StatusEffects<native><public>:[]concrete_subtype(fort_ability_status_effect_point) = external {}` |  |
