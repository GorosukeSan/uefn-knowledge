# ability_effect_component.OnBeginUse

> Summary: ability_effect_component.OnBeginUse
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
OnBeginUse<native_callable><protected>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The order in which the effect components were called after Use` → `log=`
