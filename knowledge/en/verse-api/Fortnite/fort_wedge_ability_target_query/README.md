# fort_wedge_ability_target_query

> Summary: fort_wedge_ability_target_query
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_wedge_ability_target_query<native><public> := class<concrete>(ability_target_query):
    @editable {}
    Targets<native><public>:[]fort_target_query_affiliation = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    Radius<native><public>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {6.283185}}
    Angle<native><public>:float = external {}

    @available {MinUploadedAtFNVersion := 4300}
    @editable_number(float) {MinValue := option {0.000000}}
    Height<native><public>:float = external {}

    @available {MinUploadedAtFNVersion := 4300}
    @editable {}
    HeightOffset<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Targets` `@editable` | `Targets<native><public>:[]fort_target_query_affiliation = external {}` |  |
| `Radius` `@editable` | `Radius<native><public>:float = external {}` |  |
| `Angle` `@editable` | `Angle<native><public>:float = external {}` |  |
| `Height` `@editable` | `Height<native><public>:float = external {}` |  |
| `HeightOffset` `@editable` | `HeightOffset<native><public>:float = external {}` |  |
