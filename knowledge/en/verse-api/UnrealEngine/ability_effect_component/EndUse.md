# ability_effect_component.EndUse

> Summary: ability_effect_component.EndUse
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
EndUse<final><native_callable><protected>(Reason:?cancel_reason)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Use → EndUse(false) from the derived class` → `active=1 log=` (because the custom component was not attached)
- Partially verified (v44.00, in the editor): `Use with method (c) → EndUse(false) from the derived class → how it is called, ActiveEffects` → `active=0 log=BeginUse,EndUse(none)`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

enduse_example := class(ability_effect_component):
    Finish()<transacts>:void =
        # 理由なし（false）で終わらせる
        EndUse(false)
```
