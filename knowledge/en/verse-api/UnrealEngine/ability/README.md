# ability

> Summary: Lives in the scene graph and is the high level description of an ability. Knows if an ability can run, cooldowns, distance and targeting requirements etc...
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Lives in the scene graph and is the high level description of an ability.
# Knows if an ability can run, cooldowns, distance and targeting requirements etc...
ability<native><public>(context_type:subtype(ability_context), ability_effect_type:subtype(ability_effect)) := class<abstract>(has_icon):
    (/UnrealEngine.com/Abilities/ability:)Abilities_ability_Variance<private>(:context_type, :ability_effect_type, :context_type, :context_type):tuple(ability_effect_type, context_type, ability_effect_type) = external {}

    var (/UnrealEngine.com/Abilities/ability:)Abilities_ability_VarVariance<private>:?tuple(ability_effect_type) = external {}

    Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}

    CanUse<public>(AbilityEffectParent:entity, AbilityContext:context_type)<decides><reads>:void = external {}

    BeginUseEvent<native><public>:listenable(entity) = external {}

    EndUseEvent<native><public>:listenable(entity) = external {}

    MakeContext<public>()<transacts>:context_type

    MakeAbility<public>()<transacts>:ability_effect_type

    var<private> ActiveEffects<native><public>:[]ability_effect_type = external {}

    var Icon<override>:texture = external {}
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
