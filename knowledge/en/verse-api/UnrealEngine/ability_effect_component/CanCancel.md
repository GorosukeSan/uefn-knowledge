# ability_effect_component.CanCancel

> Summary: ability_effect_component.CanCancel
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Cancel on a component whose CanCancel fails` → `cancelWhenCanCancelFails=fail active=1 log=`
