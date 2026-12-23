# fort_ability_attribute_modifier_point

> Summary: fort_ability_attribute_modifier_point
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier_point<native><public> := class<concrete><final>(fort_ability_timeline_element_point):
    @editable {}
    AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}

    @editable {}
    ApplyToInstigator<native><public>:logic = external {}

    @editable {}
    ApplyToTargets<native><public>:logic = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    Duration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AttributeModifiers` `@editable` | `AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}` |  |
| `ApplyToInstigator` `@editable` | `ApplyToInstigator<native><public>:logic = external {}` |  |
| `ApplyToTargets` `@editable` | `ApplyToTargets<native><public>:logic = external {}` |  |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` |  |
