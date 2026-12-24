# ability_effect_component.Cancel

> Summary: ability_effect_component.Cancel
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
Cancel<final><public>(Reason:cancel_reason)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `Use → Cancel[ability_ended{}]` → `cancel=fail active=1 log=` (because the custom component was not attached)
- v44.00: `(c) RemoveFromEntity on the default AbilityComponent, then AddComponents: attached? → Use → 0.1 s → which calls arrived → Cancel → which calls arrived` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Stop(Effect:ability_effect_component)<transacts>:void =
    # Fails unless CanCancel allows it
    if (Effect.Cancel[ability_ended{}]):
        Print("cancelled")
    else:
        Print("cancel refused")
```
