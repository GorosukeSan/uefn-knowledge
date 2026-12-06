# ability

> Summary: Lives in the scene graph and is the high level description of an ability. Knows if an ability can run, cooldowns, distance and targeting requirements etc...
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Lives in the scene graph and is the high level description of an ability.
# Knows if an ability can run, cooldowns, distance and targeting requirements etc...
ability<native><public>(context_type:subtype(ability_context), ability_effect_type:subtype(ability_effect)) := class<abstract>(has_icon):
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Abilities_ability_VarVariance` | `var (/UnrealEngine.com/Abilities/ability:)Abilities_ability_VarVariance<private>:?tuple(ability_effect_type) = external {}` |  |
| `BeginUseEvent` | `BeginUseEvent<native><public>:listenable(entity) = external {}` |  |
| `EndUseEvent` | `EndUseEvent<native><public>:listenable(entity) = external {}` |  |
| `ActiveEffects` | `var<private> ActiveEffects<native><public>:[]ability_effect_type = external {}` |  |
| `Icon` | `var Icon<override>:texture = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Abilities_ability_Variance](Abilities_ability_Variance.md) |  |
| [Use](Use.md) |  |
| [CanUse](CanUse.md) |  |
| [MakeContext](MakeContext.md) |  |
| [MakeAbility](MakeAbility.md) |  |
