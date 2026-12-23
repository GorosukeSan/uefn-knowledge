# ability.Use

> Summary: ability.Use
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Use x2 and check the effect entity's parent, ActiveEffects, the number of MakeAbility calls, and how the component is called` → `first: effect parentIsArg=true ctx=set second=some active=2 madeEffects=2 madeContexts=2 log=` (because the custom component was not attached)
- Verified (v44.00, in the editor; Use return value and the call of OnBeginUse): `(c) RemoveFromEntity on the default AbilityComponent, then AddComponents: attached? → Use → 0.1 s → which calls arrived → Cancel → which calls arrived` → `removed getComp=same abilityComp=builtin comps=1 | use=sameEffect active=0 log=BeginUse | cancel=ok active=0 log=BeginUse,CanCancel,EndUse(ability_ended)`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

UseDash(Dash:ability(dash_context, dash_effect), User:entity):void =
    Context := dash_context{Instigator := option{User}}
    # 使えなかったときは false が返る
    Result := Dash.Use(User, Context)
    if (Effect := Result?):
        Print("ability started")
    else:
        Print("ability could not be used")
```
