# fort_ability_attribute_modifier_point

> Summary: A part that changes speed, maximum health and so on for a set number of seconds from one moment.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
It suits an ability that itself finishes quickly but leaves its effect for `Duration` seconds. If the ability and its effect last equally long, [attribute_modifier_span](../fort_ability_attribute_modifier_span/README.md) is clearer.

Two `logic` values choose between the user and the targets. To speed up teammates, set `ApplyToTargets := true` and choose the targets through the ability's `TargetQuery` or `Targets` in `ability_context`.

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
| Field | Type | Description |
| --- | --- | --- |
| `AttributeModifiers` | `[]fort_attribute_modifier` | The changes to apply ([fort_attribute_modifier](../fort_attribute_modifier/README.md)). |
| `ApplyToInstigator` | `logic` | Whether it affects the user. |
| `ApplyToTargets` | `logic` | Whether it affects the targets. |
| `Duration` | `float` | How many seconds the effect lasts. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
