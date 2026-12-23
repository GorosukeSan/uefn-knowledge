# fort_template_ability

> Summary: fort_template_ability
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability<native><public> := class(ability(ability_context, fort_template_ability_effect)):
    var ActiveEffects<override>:[]fort_template_ability_effect = external {}

    MakeContext<override>()<transacts>:ability_context = external {}

    MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}

    @editable {}
    var InputTrigger<native><public>:?input_action(logic) = external {}

    @editable {}
    var TargetQuery<native><public>:?ability_target_query = external {}

    @editable {}
    var AbilityElements<native><public>:[](/Verse.org:)Timeline.timeline_element = external {}

    var SpecHandle<native><public>:fort_ability_spec_handle = external {}

    OnRep_SpecHandle<native><public>():void
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ActiveEffects` | `var ActiveEffects<override>:[]fort_template_ability_effect = external {}` |  |
| `InputTrigger` `@editable` | `var InputTrigger<native><public>:?input_action(logic) = external {}` |  |
| `TargetQuery` `@editable` | `var TargetQuery<native><public>:?ability_target_query = external {}` |  |
| `AbilityElements` `@editable` | `var AbilityElements<native><public>:[](/Verse.org:)Timeline.timeline_element = external {}` |  |
| `SpecHandle` | `var SpecHandle<native><public>:fort_ability_spec_handle = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeContext](MakeContext.md) |  |
| [MakeAbility](MakeAbility.md) |  |
| [OnRep_SpecHandle](OnRep_SpecHandle.md) |  |

## Behavior in the editor
- With Verse alone you can pass the asset and show it on a character's body part. `EndTime := Inf` finishes immediately (verified (v44.10, in the editor)). → AbilityParticles
