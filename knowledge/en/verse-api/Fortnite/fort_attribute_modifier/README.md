# fort_attribute_modifier

> Summary: A struct that says which value to change, how, and by how much. Write one to make a player faster or raise maximum health in an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
List them in `AttributeModifiers` of [attribute_modifier_span](../fort_ability_attribute_modifier_span/README.md) or [attribute_modifier_point](../fort_ability_attribute_modifier_point/README.md). With two entries you can change speed and gravity together.

```verse
array:
    fort_attribute_modifier:
        Attribute := fort_ability_attribute.Speed
        Modifier := fort_ability_attribute_modifier.Multiply
        Value := 1.3
    fort_attribute_modifier:
        Attribute := fort_ability_attribute.Gravity
        Modifier := fort_ability_attribute_modifier.Multiply
        Value := 0.5
```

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
| Field | Type | Description |
| --- | --- | --- |
| `Attribute` | `fort_ability_attribute` | The value to change ([fort_ability_attribute](../fort_ability_attribute/README.md)). |
| `Modifier` | `fort_ability_attribute_modifier` | How to change it ([fort_ability_attribute_modifier](../fort_ability_attribute_modifier/README.md)). |
| `Value` | `float` | The amount to add, the multiplier, or the replacement value. |
