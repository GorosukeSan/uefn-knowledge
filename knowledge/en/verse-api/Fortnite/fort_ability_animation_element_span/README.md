# fort_ability_animation_element_span

> Summary: fort_ability_animation_element_span
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AnimationSequence` `@editable` | `AnimationSequence<native><public>:animation_sequence = external {}` |  |
| `AnimationLayer` `@editable` | `AnimationLayer<native><public>:play_animation_layer = external {}` |  |
| `EaseIn` `@editable` | `(/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseIn<native><public>:float = external {}` |  |
| `EaseOut` `@editable` | `(/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseOut<native><public>:float = external {}` |  |
