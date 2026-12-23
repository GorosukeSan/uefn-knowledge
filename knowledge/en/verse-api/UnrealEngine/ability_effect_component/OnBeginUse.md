# ability_effect_component.OnBeginUse

> Summary: ability_effect_component.OnBeginUse
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
OnBeginUse<native_callable><protected>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The order in which the effect components were called after Use` → `log=` (because the custom component was not attached)
- Partially verified (v44.00, in the editor): `(a) AddComponents on ability_effect{}: was it attached → Use → 0.1 seconds → how it is called → Cancel → how it is called` → ` getComp=none abilityComp=builtin comps=1 | use=sameEffect active=1 log= | cancel=fail active=1 log=`
- Partially verified (v44.00, in the editor): `(b) ability_effect{AbilityComponent := custom}: was it attached → Use → 0.1 seconds → how it is called → Cancel → how it is called` → ` getComp=none abilityComp=mine comps=1 | use=sameEffect active=1 log= | cancel=fail active=1 log=`
- Verified (v44.00, in the editor; GetComponent and the call order): `(c) RemoveFromEntity on the default AbilityComponent, then AddComponents: attached? → Use → 0.1 s → which calls arrived → Cancel → which calls arrived` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginuse_example := class(ability_effect_component):
    OnBeginUse<override>()<transacts>:void =
        Print("effect started")
```
