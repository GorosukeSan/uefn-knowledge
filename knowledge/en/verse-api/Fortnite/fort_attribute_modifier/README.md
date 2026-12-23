# fort_attribute_modifier

> Summary: fort_attribute_modifier
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_attribute_modifier<native><public> := struct<concrete>:
    @editable {}
    Attribute<native><public>:fort_ability_attribute = external {}

    @editable {}
    Modifier<native><public>:fort_ability_attribute_modifier = external {}

    @editable {}
    Value<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Attribute` `@editable` | `Attribute<native><public>:fort_ability_attribute = external {}` |  |
| `Modifier` `@editable` | `Modifier<native><public>:fort_ability_attribute_modifier = external {}` |  |
| `Value` `@editable` | `Value<native><public>:float = external {}` |  |
