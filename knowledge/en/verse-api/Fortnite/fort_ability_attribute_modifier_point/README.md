# fort_ability_attribute_modifier_point

> Summary: fort_ability_attribute_modifier_point
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier_point<native><public> := class<concrete><final>(fort_ability_timeline_element_point):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AttributeModifiers` `@editable` | `AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}` |  |
| `ApplyToInstigator` `@editable` | `ApplyToInstigator<native><public>:logic = external {}` |  |
| `ApplyToTargets` `@editable` | `ApplyToTargets<native><public>:logic = external {}` |  |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` |  |
