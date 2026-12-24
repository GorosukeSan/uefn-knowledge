# fort_ability_animation_element_span

> Summary: A part that plays an animation on the character during an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it to move the body with the ability: swinging a sword, holding a charge pose. To land the hit mid-swing, add a [fort_ability_damage_point](../fort_ability_damage_point/README.md) to the same ability and match its `Time`.

`EaseIn` and `EaseOut` are the seconds used to blend with the normal pose. With 0 the change is abrupt.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_animation_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
    @editable {}
    AnimationSequence<native><public>:animation_sequence = external {}

    @editable {}
    AnimationLayer<native><public>:play_animation_layer = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    (/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseIn<native><public>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    (/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseOut<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AnimationSequence` | `animation_sequence` | The animation to play. |
| `AnimationLayer` | `play_animation_layer` | The layer it plays on, for example to move only the upper body. |
| `EaseIn` | `float` | Blend time at the start, in seconds. |
| `EaseOut` | `float` | Blend time at the end, in seconds. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
