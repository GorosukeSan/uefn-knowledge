# fort_ability_damage_point

> Summary: fort_ability_damage_point
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_damage_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Amount` `@editable` | `Amount<native><public>:float = external {}` |  |
| `Behavior` `@editable` | `Behavior<native><public>:fort_damage_behavior = external {}` |  |
