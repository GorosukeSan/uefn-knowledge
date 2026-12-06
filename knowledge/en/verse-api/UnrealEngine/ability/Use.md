# ability.Use

> Summary: ability.Use
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Use x2 and check the effect entity's parent, ActiveEffects, the number of MakeAbility calls, and how the component is called` → `first: effect parentIsArg=true ctx=set second=some active=2 madeEffects=2 madeContexts=2 log=`
