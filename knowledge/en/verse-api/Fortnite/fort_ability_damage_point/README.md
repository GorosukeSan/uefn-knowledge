# fort_ability_damage_point

> Summary: fort_ability_damage_point
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_damage_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    Amount<native><public>:float = external {}

    @editable {}
    Behavior<native><public>:fort_damage_behavior = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Amount` `@editable` | `Amount<native><public>:float = external {}` |  |
| `Behavior` `@editable` | `Behavior<native><public>:fort_damage_behavior = external {}` |  |
