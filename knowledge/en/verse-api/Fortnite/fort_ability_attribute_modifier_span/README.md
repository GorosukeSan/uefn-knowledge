# fort_ability_attribute_modifier_span

> Summary: A part that changes speed, gravity, or maximum health and shield during a stretch of an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for boosts with a clear start and end, such as five seconds of speed. Set `BeginTime` and `EndTime`, and put it into a [fort_template_ability](../fort_template_ability/README.md); that page has a full example.

To leave the effect for a while after the ability ends, use [attribute_modifier_point](../fort_ability_attribute_modifier_point/README.md), which has a `Duration`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier_span<native><public> := class<concrete><final>(fort_ability_timeline_element_span):
    @editable {}
    AttributeModifiers<native><public>:[]fort_attribute_modifier = external {}

    @editable {}
    ApplyToInstigator<native><public>:logic = external {}

    @editable {}
    ApplyToTargets<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AttributeModifiers` | `[]fort_attribute_modifier` | The changes to apply ([fort_attribute_modifier](../fort_attribute_modifier/README.md)). |
| `ApplyToInstigator` | `logic` | Whether it affects the user. |
| `ApplyToTargets` | `logic` | Whether it affects the targets. |
