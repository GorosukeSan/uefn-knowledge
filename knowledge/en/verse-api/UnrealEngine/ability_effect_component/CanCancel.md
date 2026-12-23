# ability_effect_component.CanCancel

> Summary: ability_effect_component.CanCancel
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Abilities`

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
- Partially verified (v44.00, in the editor): `Cancel on a component whose CanCancel fails` → `cancelWhenCanCancelFails=fail active=1 log=` (because the custom component was not attached)
- Partially verified (v44.00, in the editor): `Cancel on a component whose CanCancel fails, using method (c)` → `cancel=fail active=1 log=BeginUse`
- Verified (v44.00, in the editor; success of Cancel and the call order): `(c) RemoveFromEntity on the default AbilityComponent, then AddComponents: attached? → Use → 0.1 s → which calls arrived → Cancel → which calls arrived` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

cancancel_example := class(ability_effect_component):
    # 取り消しを拒否する（失敗する）
    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void =
        false?
```
