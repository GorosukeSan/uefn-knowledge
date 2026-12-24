# fort_wedge_ability_target_query

> Summary: Targets everyone inside a wedge in front.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for abilities that catch a nearby group, such as a sweep or a shockwave. `Radius` is the reach, `Angle` the width, and `Height` the vertical thickness.

```verse
# 90 degrees in front, up to 4 m
set Ability.TargetQuery = option:
    fort_wedge_ability_target_query:
        Targets := array{fort_target_query_affiliation.Hostile}
        Radius := 400.0
        Angle := DegreesToRadians(90.0)
        Height := 200.0
```

`Angle` is in radians, not degrees; writing `90.0` is out of range. To cover all around, use the maximum of about 6.283.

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
| Field | Type | Description |
| --- | --- | --- |
| `Targets` | `[]fort_target_query_affiliation` | Who may be targeted ([fort_target_query_affiliation](../fort_target_query_affiliation/README.md)). |
| `Radius` | `float` | How far it reaches, in cm. |
| `Angle` | `float` | Opening of the wedge in radians, 0 to about 6.283. |
| `Height` | `float` | Vertical thickness in cm. |
| `HeightOffset` | `float` | How far to shift the wedge up or down, in cm. |
