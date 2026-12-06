# ability.MakeAbility

> Summary: ability.MakeAbility
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
MakeAbility<public>()<transacts>:ability_effect_type
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Call the derived class's MakeAbility directly` → `direct: comps=1 hasEffectComp=yes madeEffects=1`
