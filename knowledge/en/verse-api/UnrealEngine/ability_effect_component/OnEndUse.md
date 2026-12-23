# ability_effect_component.OnEndUse

> Summary: ability_effect_component.OnEndUse
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Use → the reason given to OnEndUse when the effect entity is RemoveFromParent'd` → `afterEffectEntityRemoved: active=0 log=` (because the custom component was not attached)
- Partially verified (v44.00, in the editor): `Use with method (c) → RemoveFromParent the effect entity → the reason of OnEndUse` → `active=0 log=BeginUse,EndUse(other)`
- Verified (v44.00, in the editor; success of Cancel and the call order): `(c) RemoveFromEntity on the default AbilityComponent, then AddComponents: attached? → Use → 0.1 s → which calls arrived → Cancel → which calls arrived` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onenduse_example := class(ability_effect_component):
    OnEndUse<override>(Reason:?cancel_reason)<transacts>:void =
        if (R := Reason?, ability_ended[R]):
            Print("ended normally")
        else:
            Print("cancelled")
```
