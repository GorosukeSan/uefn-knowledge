# ability.Abilities_ability_Variance

> Summary: ability.Abilities_ability_Variance
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
(/UnrealEngine.com/Abilities/ability:)Abilities_ability_Variance<private>(:context_type, :ability_effect_type, :context_type, :context_type):tuple(ability_effect_type, context_type, ability_effect_type) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<private>` (used to tell the compiler about type variance).

## Notes
- Cannot be called from user code because of `<private>`.
