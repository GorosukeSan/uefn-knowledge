# ability_effect_component.OnEndUse

> Summary: ability_effect_component.OnEndUse
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Use → the reason given to OnEndUse when the effect entity is RemoveFromParent'd` → `afterEffectEntityRemoved: active=0 log=`
