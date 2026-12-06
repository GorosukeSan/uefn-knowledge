# fort_template_ability

> Summary: fort_template_ability
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability<native><public> := class(ability(ability_context, fort_template_ability_effect)):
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
